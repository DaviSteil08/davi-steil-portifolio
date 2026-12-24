/* Fonte única do estado das janelas: abertas, ordem, foco, minimizada,
   maximizada e posição. A interface acompanha por subscribe(). */
/** @import { App, AppId, DesktopState, Layout, Rect, SnapZone } from '../types' */
import { fitRect, initialRect, moveRect, resizeRect, snapRect, snapZone } from './geometry.js';
import { canFocus } from './focus.js';
import { createFrame } from './window-frame.js';

/**
 * @typedef {{
 *   app: App,
 *   frame: ReturnType<typeof createFrame>,
 *   opener: Element | null,
 *   view: { show(param: string): void } | null,
 *   param: string,
 *   rect: Rect | null,
 *   beforeSnap: Rect | null,
 *   minimized: boolean,
 *   maximized: boolean
 * }} Win
 */

/**
 * - mount(app, body): monta o conteúdo do aplicativo
 * - requestClose(id): fechar pela interface passa por aqui, por causa do histórico
 * - fallbackFocus(id): elemento que recebe o foco quando a janela some
 * @param {{
 *   layer: HTMLElement,
 *   compactQuery: MediaQueryList,
 *   mount(app: App, body: HTMLElement): { show(param: string): void } | null,
 *   requestClose(id: AppId): void,
 *   fallbackFocus(id: AppId, reason: 'minimize' | 'close'): HTMLElement | undefined
 * }} options
 */
export function createWindowManager({ layer, compactQuery, mount, requestClose, fallbackFocus }) {
  /** @type {Map<AppId, Win>} */
  const windows = new Map();
  /** Posição escolhida pela pessoa, mesmo com a janela fechada. @type {Map<AppId, Rect>} */
  const rects = new Map();
  /** @type {Set<(state: DesktopState) => void>} */
  const listeners = new Set();
  /** Da mais ao fundo para a mais à frente. @type {AppId[]} */
  let order = [];
  /** @type {AppId | null} */
  let focusedId = null;
  /** Janelas que "Mostrar área de trabalho" escondeu. @type {AppId[]} */
  let hiddenByDesktop = [];
  let openCount = 0;

  const preview = document.createElement('div');
  preview.className = 'snap-preview';
  preview.hidden = true;
  layer.append(preview);

  const isCompact = () => compactQuery.matches;
  const area = () => ({ width: layer.clientWidth, height: layer.clientHeight });
  const topVisible = () => order.filter(id => !windows.get(id)?.minimized).at(-1) ?? null;

  /** @returns {DesktopState} */
  function getState() {
    const focused = focusedId && windows.get(focusedId);
    return {
      compact: isCompact(),
      focusedId,
      // O que está atrás de uma janela que ocupa tudo não deve receber foco.
      desktopCovered: Boolean(focused) && (isCompact() || Boolean(focused && focused.maximized)),
      windows: [...windows].map(([id, { minimized }]) => ({ id, minimized }))
    };
  }

  function render() {
    const compact = isCompact();
    windows.forEach((win, id) => {
      if (!compact) win.rect ??= rects.get(id) ?? initialRect(win.app, area(), openCount);
      win.frame.update({
        // O tamanho escolhido é guardado; só a exibição se ajusta a telas menores.
        rect: compact || !win.rect ? null : fitRect(win.rect, area()),
        focused: id === focusedId,
        minimized: win.minimized,
        maximized: win.maximized,
        compact,
        zIndex: 10 + order.indexOf(id)
      });
    });
    listeners.forEach(listener => listener(getState()));
  }

  /** @param {Win} win */
  function focusInside({ app, frame }) {
    frame.el.focus({ preventScroll: true });
    app.onFocus?.(frame.el, { compact: isCompact() });
  }

  /**
   * param escolhe a tela interna; sem ele, uma janela já aberta fica onde está.
   * Devolve a tela interna que ficou à mostra.
   * @param {App} app
   * @param {{ moveFocus?: boolean, param?: string }} [options]
   */
  function open(app, { moveFocus = true, param } = {}) {
    let win = windows.get(app.id);
    if (!win) {
      const frame = createFrame(app, {
        activate: () => { if (focusedId !== app.id) activate(app.id); },
        minimize: () => minimize(app.id),
        toggleMaximize: () => toggleMaximize(app.id),
        close: () => requestClose(app.id),
        beginGesture: () => beginGesture(app.id)
      });
      win = {
        app,
        frame,
        opener: document.activeElement,
        view: mount(app, frame.body),
        param: '',
        rect: null,
        beforeSnap: null,
        minimized: false,
        maximized: Boolean(app.startMaximized)
      };
      windows.set(app.id, win);
      layer.append(frame.el);
    }
    if (param !== undefined && win.view) {
      win.view.show(param);
      win.param = param;
    }
    activate(app.id);
    openCount += 1;
    if (moveFocus) focusInside(win);
    return win.param;
  }

  /** @param {AppId} id */
  function activate(id) {
    const win = windows.get(id);
    if (!win) return;
    win.minimized = false;
    hiddenByDesktop = [];
    order = [...order.filter(other => other !== id), id];
    focusedId = id;
    render();
  }

  /** @param {AppId} id */
  function minimize(id) {
    const win = windows.get(id);
    if (!win) return;
    const hadFocus = win.frame.el.contains(document.activeElement);
    win.minimized = true;
    if (focusedId === id) focusedId = topVisible();
    render();
    if (hadFocus) fallbackFocus(id, 'minimize')?.focus();
  }

  /* Minimiza tudo; de novo, traz de volta o que foi minimizado aqui. */
  function toggleDesktop() {
    const visible = order.filter(id => !windows.get(id)?.minimized);
    const targets = visible.length ? visible : hiddenByDesktop;
    targets.forEach(id => {
      const win = windows.get(id);
      if (win) win.minimized = visible.length > 0;
    });
    hiddenByDesktop = visible;
    focusedId = topVisible();
    render();
  }

  /** Leva o foco à janela visível mais ao fundo; repetir percorre todas. */
  function focusNext() {
    const next = order.map(id => windows.get(id)).find(win => win && !win.minimized && win.app.id !== focusedId)
      ?? (focusedId ? windows.get(focusedId) : undefined);
    if (!next) return false;
    activate(next.app.id);
    focusInside(next);
    return true;
  }

  /** @param {AppId} id */
  function toggleMaximize(id) {
    const win = windows.get(id);
    if (!win || isCompact()) return;
    win.maximized = !win.maximized;
    activate(id);
  }

  /** Remove a janela e devolve o foco a quem a abriu, à próxima janela ou ao ícone. @param {AppId} id */
  function close(id) {
    const win = windows.get(id);
    if (!win) return;
    const hadFocus = win.frame.el.contains(document.activeElement);
    windows.delete(id);
    order = order.filter(other => other !== id);
    if (focusedId === id) focusedId = topVisible();
    win.frame.remove();
    render();
    if (hadFocus) {
      const next = focusedId ? windows.get(focusedId)?.frame.el : null;
      [win.opener, next, fallbackFocus(id, 'close')].find(canFocus)?.focus({ preventScroll: true });
    }
  }

  /** @param {AppId | null | undefined} keepId */
  function closeExcept(keepId) {
    [...order].reverse().filter(id => id !== keepId).forEach(close);
  }

  /** @returns {Layout} */
  const getLayout = () => ({
    rects: Object.fromEntries(rects),
    open: order.map(id => ({ id, minimized: Boolean(windows.get(id)?.minimized), maximized: Boolean(windows.get(id)?.maximized) }))
  });

  /** @type {(layout: Layout, findApp: (id: AppId) => App) => void} */
  function restoreLayout(layout, findApp) {
    for (const [id, rect] of /** @type {[AppId, Rect][]} */ (Object.entries(layout.rects))) rects.set(id, rect);
    for (const { id, minimized, maximized } of layout.open) {
      open(findApp(id), { moveFocus: false });
      const win = windows.get(id);
      if (win) Object.assign(win, { minimized: Boolean(minimized), maximized: Boolean(maximized) });
    }
    focusedId = topVisible();
    render();
  }

  function resetLayout() {
    rects.clear();
    windows.forEach(win => {
      win.rect = null;
      win.beforeSnap = null;
      win.maximized = false;
    });
    render();
  }

  /** @param {AppId} id */
  function beginGesture(id) {
    const win = windows.get(id);
    if (!win?.rect || isCompact() || win.maximized) return null;
    const { left: offsetX, top: offsetY } = layer.getBoundingClientRect();
    const original = fitRect(win.rect, area());
    const free = win.beforeSnap ? { ...original, width: win.beforeSnap.width, height: win.beforeSnap.height } : original;
    /** @type {SnapZone | null} */
    let zone = null;
    let moved = false;

    /** @param {Rect} rect */
    const apply = rect => {
      win.rect = rect;
      rects.set(id, rect);
      render();
    };
    /** @param {SnapZone | null} next */
    const suggest = next => {
      zone = next;
      preview.hidden = !zone;
      if (!zone) return;
      const rect = snapRect(zone, area());
      preview.style.left = `${rect.left}px`;
      preview.style.top = `${rect.top}px`;
      preview.style.width = `${rect.width}px`;
      preview.style.height = `${rect.height}px`;
    };

    return {
      /** @type {(dx: number, dy: number, pointer?: { x: number, y: number }) => void} */
      move(dx, dy, pointer) {
        moved = true;
        if (!pointer) {
          win.beforeSnap = null;
          apply(moveRect(original, dx, dy, area()));
          return;
        }
        // Sair do encaixe devolve o tamanho anterior, sob o ponteiro.
        const grabX = pointer.x - dx - offsetX;
        const left = grabX - free.width * ((grabX - original.left) / original.width);
        apply(moveRect({ ...free, left }, dx, dy, area()));
        suggest(snapZone(pointer.x - offsetX, pointer.y - offsetY, area()));
      },
      /** @type {(direction: string, dx: number, dy: number) => void} */
      resize(direction, dx, dy) {
        win.beforeSnap = null;
        apply(resizeRect(original, direction, dx, dy, area()));
      },
      end() {
        const target = zone;
        suggest(null);
        if (!moved) return;
        win.beforeSnap = null;
        if (target === 'max') {
          apply(free);
          toggleMaximize(id);
        } else if (target) {
          apply(snapRect(target, area()));
          win.beforeSnap = free;
        }
      },
      cancel: () => suggest(null)
    };
  }

  window.addEventListener('resize', render);
  compactQuery.addEventListener('change', render);

  return {
    open, close, closeExcept, minimize, toggleDesktop, focusNext, isCompact, getState, getLayout, restoreLayout, resetLayout,
    /** @param {(state: DesktopState) => void} listener */
    subscribe(listener) {
      listeners.add(listener);
      listener(getState());
    }
  };
}
