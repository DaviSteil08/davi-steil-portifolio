/* Fonte única do estado das janelas: abertas, ordem, foco, minimizada,
   maximizada e posição. A interface acompanha por subscribe(). */
import { fitRect, initialRect, moveRect, resizeRect } from './geometry.js';
import { canFocus } from './focus.js';
import { createFrame } from './window-frame.js';

/* - mount(app, body): monta o conteúdo do aplicativo
   - requestClose(id): fechar pela interface passa por aqui, por causa do histórico
   - fallbackFocus(id): elemento que recebe o foco quando a janela some */
export function createWindowManager({ layer, compactQuery, mount, requestClose, fallbackFocus }) {
  const windows = new Map(); // id -> { app, frame, opener, rect, minimized, maximized }
  const rects = new Map(); // id -> posição escolhida pela pessoa, mesmo com a janela fechada
  const listeners = new Set();
  let order = []; // da mais ao fundo para a mais à frente
  let focusedId = null;
  let openCount = 0;

  const isCompact = () => compactQuery.matches;
  const area = () => ({ width: layer.clientWidth, height: layer.clientHeight });
  const topVisible = () => order.filter(id => !windows.get(id).minimized).at(-1) ?? null;

  function getState() {
    const focused = windows.get(focusedId);
    return {
      compact: isCompact(),
      focusedId,
      // O que está atrás de uma janela que ocupa tudo não deve receber foco.
      desktopCovered: Boolean(focused) && (isCompact() || focused.maximized),
      windows: [...windows].map(([id, { minimized }]) => ({ id, minimized }))
    };
  }

  function render() {
    const compact = isCompact();
    windows.forEach((win, id) => {
      if (!compact) win.rect ??= rects.get(id) ?? initialRect(win.app, area(), openCount);
      win.frame.update({
        // O tamanho escolhido é guardado; só a exibição se ajusta a telas menores.
        rect: compact ? null : fitRect(win.rect, area()),
        focused: id === focusedId,
        minimized: win.minimized,
        maximized: win.maximized,
        compact,
        zIndex: 10 + order.indexOf(id)
      });
    });
    listeners.forEach(listener => listener(getState()));
  }

  function focusInside({ app, frame }) {
    frame.el.focus({ preventScroll: true });
    app.onFocus?.(frame.el, { compact: isCompact() });
  }

  function open(app, { moveFocus = true } = {}) {
    if (!windows.has(app.id)) {
      const frame = createFrame(app, {
        activate: () => { if (focusedId !== app.id) activate(app.id); },
        minimize: () => minimize(app.id),
        toggleMaximize: () => toggleMaximize(app.id),
        close: () => requestClose(app.id),
        beginGesture: () => beginGesture(app.id)
      });
      windows.set(app.id, {
        app,
        frame,
        opener: document.activeElement,
        rect: null,
        minimized: false,
        maximized: Boolean(app.startMaximized)
      });
      mount(app, frame.body);
      layer.append(frame.el);
    }
    activate(app.id);
    openCount += 1;
    if (moveFocus) focusInside(windows.get(app.id));
  }

  function activate(id) {
    const win = windows.get(id);
    if (!win) return;
    win.minimized = false;
    order = [...order.filter(other => other !== id), id];
    focusedId = id;
    render();
  }

  function minimize(id) {
    const win = windows.get(id);
    const hadFocus = win.frame.el.contains(document.activeElement);
    win.minimized = true;
    if (focusedId === id) focusedId = topVisible();
    render();
    if (hadFocus) fallbackFocus(id, 'minimize')?.focus();
  }

  function toggleMaximize(id) {
    if (isCompact()) return;
    const win = windows.get(id);
    win.maximized = !win.maximized;
    activate(id);
  }

  /* Remove a janela e devolve o foco a quem a abriu, à próxima janela ou ao ícone. */
  function close(id) {
    const win = windows.get(id);
    if (!win) return;
    const hadFocus = win.frame.el.contains(document.activeElement);
    win.frame.el.remove();
    windows.delete(id);
    order = order.filter(other => other !== id);
    if (focusedId === id) focusedId = topVisible();
    render();
    if (hadFocus) {
      [win.opener, windows.get(focusedId)?.frame.el, fallbackFocus(id, 'close')].find(canFocus)?.focus({ preventScroll: true });
    }
  }

  function closeExcept(keepId) {
    [...order].reverse().filter(id => id !== keepId).forEach(close);
  }

  const getLayout = () => ({
    rects: Object.fromEntries(rects),
    open: order.map(id => ({ id, minimized: windows.get(id).minimized, maximized: windows.get(id).maximized }))
  });

  function restoreLayout(layout, findApp) {
    Object.entries(layout.rects).forEach(([id, rect]) => rects.set(id, rect));
    for (const { id, minimized, maximized } of layout.open) {
      open(findApp(id), { moveFocus: false });
      Object.assign(windows.get(id), { minimized: Boolean(minimized), maximized: Boolean(maximized) });
    }
    focusedId = topVisible();
    render();
  }

  function resetLayout() {
    rects.clear();
    windows.forEach(win => {
      win.rect = null;
      win.maximized = false;
    });
    render();
  }

  function beginGesture(id) {
    const win = windows.get(id);
    if (isCompact() || win.maximized) return null;
    const start = fitRect(win.rect, area());
    const apply = rect => {
      win.rect = rect;
      rects.set(id, rect);
      render();
    };
    return {
      move: (dx, dy) => apply(moveRect(start, dx, dy, area())),
      resize: (direction, dx, dy) => apply(resizeRect(start, direction, dx, dy, area()))
    };
  }

  window.addEventListener('resize', render);
  compactQuery.addEventListener('change', render);

  return {
    open, close, closeExcept, minimize, isCompact, getState, getLayout, restoreLayout, resetLayout,
    subscribe(listener) {
      listeners.add(listener);
      listener(getState());
    }
  };
}
