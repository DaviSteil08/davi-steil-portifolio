/* Gerenciador de janelas do DaviOS.
   Suporta: abrir, fechar, minimizar, restaurar, maximizar, arrastar (Pointer Events),
   foco com z-index dinâmico, sincronização com a barra de tarefas e URL via hash (#riseup). */

window.WindowManager = (function () {
  const state = {
    windows: new Map(), // id -> { el, meta, minimized, maximized, z }
    topZ: 10,
    focusedId: null,
    openCount: 0,
    onChange: null
  };

  let layerEl = null;
  let taskbarEl = null;

  function isMobile() {
    return window.matchMedia('(max-width: 767px)').matches;
  }

  function init({ layer, taskbar, onChange }) {
    layerEl = layer;
    taskbarEl = taskbar;
    state.onChange = onChange;

    window.addEventListener('resize', () => {
      state.windows.forEach(entry => clampToViewport(entry.el));
    });
  }

  function clampToViewport(el) {
    if (isMobile() || el.classList.contains('is-maximized')) return;
    const desktop = layerEl.getBoundingClientRect();
    const rect = el.getBoundingClientRect();
    const maxLeft = Math.max(8, desktop.width - Math.min(rect.width, desktop.width - 16) - 8);
    const maxTop = Math.max(8, desktop.height - 56);
    const currentLeft = parseFloat(el.style.left) || 120;
    const currentTop = parseFloat(el.style.top) || 32;
    el.style.left = `${Math.min(Math.max(8, currentLeft), maxLeft)}px`;
    el.style.top = `${Math.min(Math.max(8, currentTop), maxTop)}px`;
  }

  function defaultBounds(meta) {
    const w = layerEl.clientWidth || window.innerWidth;
    const h = layerEl.clientHeight || window.innerHeight - 46;
    const width = Math.min(meta.width || 620, Math.max(300, w - 32));
    const height = Math.min(meta.height || 500, Math.max(260, h - 28));

    if (meta.position && typeof meta.position === 'function') {
      const pos = meta.position(w, h, width, height);
      return {
        left: Math.max(8, Math.min(pos.left, w - width - 8)),
        top: Math.max(8, Math.min(pos.top, h - height - 8)),
        width,
        height
      };
    }

    const offset = (state.openCount % 5) * 26;
    const left = Math.max(120, Math.round((w - width) / 2) + offset - 20);
    const top = Math.max(20, Math.round((h - height) / 2) + offset - 20);
    return {
      left: Math.max(8, Math.min(left, w - width - 8)),
      top: Math.max(8, Math.min(top, h - height - 8)),
      width,
      height
    };
  }

  function open(meta, options = {}) {
    const { updateHash = true, silent = false } = options;

    if (state.windows.has(meta.id)) {
      const existing = state.windows.get(meta.id);
      if (existing.minimized) {
        existing.minimized = false;
        existing.el.classList.remove('is-minimized');
      }
      focus(meta.id, { updateHash });
      if (meta.onFocus) meta.onFocus(existing.el);
      return existing.el;
    }

    const el = document.createElement('section');
    el.className = 'os-window';
    el.id = `win-${meta.id}`;
    el.dataset.appId = meta.id;
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', isMobile() ? 'true' : 'false');
    el.setAttribute('aria-labelledby', `win-title-${meta.id}`);
    el.tabIndex = -1;

    const bounds = defaultBounds(meta);
    el.style.width = `${bounds.width}px`;
    el.style.height = `${bounds.height}px`;
    el.style.left = `${bounds.left}px`;
    el.style.top = `${bounds.top}px`;

    const icons = window.DAVI_DATA.icons;
    el.innerHTML = `
      <header class="window-titlebar" data-drag-handle>
        <div class="window-title-group">
          ${icons[meta.icon] || icons.readme}
          <h2 class="window-title" id="win-title-${meta.id}">${meta.title}</h2>
        </div>
        <div class="window-controls">
          <button type="button" class="win-btn win-btn--min" data-action="min" aria-label="Minimizar ${meta.title}" title="Minimizar">${icons.min}</button>
          <button type="button" class="win-btn win-btn--max" data-action="max" aria-label="Maximizar ${meta.title}" title="Maximizar">${icons.max}</button>
          <button type="button" class="win-btn win-btn--close" data-action="close" aria-label="Fechar ${meta.title}" title="Fechar (Esc)">${icons.close}</button>
        </div>
      </header>
      <div class="window-body${meta.flush ? ' window-body--flush' : ''}"></div>
    `;

    const bodyEl = el.querySelector('.window-body');
    meta.render(bodyEl);

    // Foco ao clicar em qualquer ponto da janela
    el.addEventListener('pointerdown', () => focus(meta.id, { updateHash: false }));

    // Botões minimizar / maximizar / fechar
    el.querySelector('[data-action="min"]').addEventListener('click', e => {
      e.stopPropagation();
      minimize(meta.id);
    });
    el.querySelector('[data-action="max"]').addEventListener('click', e => {
      e.stopPropagation();
      toggleMaximize(meta.id);
    });
    el.querySelector('[data-action="close"]').addEventListener('click', e => {
      e.stopPropagation();
      close(meta.id);
    });

    // Duplo clique na barra de título maximiza/restaura
    const titlebar = el.querySelector('.window-titlebar');
    titlebar.addEventListener('dblclick', e => {
      if (e.target.closest('button') || isMobile()) return;
      toggleMaximize(meta.id);
    });

    // Arrastar janela
    enableDrag(el, titlebar, meta.id);

    layerEl.appendChild(el);
    state.openCount += 1;
    state.windows.set(meta.id, {
      el,
      meta,
      minimized: false,
      maximized: Boolean(meta.startMaximized),
      z: ++state.topZ
    });

    if (meta.startMaximized && !isMobile()) {
      el.classList.add('is-maximized');
    }

    focus(meta.id, { updateHash });
    if (meta.onOpen) meta.onOpen(el);
    if (!silent) renderTaskbar();
    return el;
  }

  function enableDrag(el, handle, id) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let originLeft = 0;
    let originTop = 0;

    handle.addEventListener('pointerdown', e => {
      if (e.button !== 0 || e.target.closest('button') || isMobile()) return;
      const entry = state.windows.get(id);
      if (!entry || entry.maximized) return;

      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      originLeft = parseFloat(el.style.left) || 0;
      originTop = parseFloat(el.style.top) || 0;
      el.classList.add('is-dragging');
      handle.setPointerCapture(e.pointerId);
      focus(id, { updateHash: false });
    });

    handle.addEventListener('pointermove', e => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      el.style.left = `${originLeft + dx}px`;
      el.style.top = `${originTop + dy}px`;
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('is-dragging');
      clampToViewport(el);
    };

    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
  }

  function focus(id, options = {}) {
    const entry = state.windows.get(id);
    if (!entry) return;
    state.windows.forEach(item => item.el.classList.remove('is-focused'));
    entry.z = ++state.topZ;
    entry.el.style.zIndex = String(entry.z);
    entry.el.classList.add('is-focused');
    state.focusedId = id;

    if (options.updateHash && entry.meta.hash && window.location.hash !== `#${entry.meta.hash}`) {
      history.pushState({ app: id }, '', `#${entry.meta.hash}`);
    }

    renderTaskbar();
    if (state.onChange) state.onChange();
  }

  function minimize(id) {
    const entry = state.windows.get(id);
    if (!entry) return;
    entry.minimized = true;
    entry.el.classList.add('is-minimized');
    entry.el.classList.remove('is-focused');
    if (state.focusedId === id) {
      focusTopVisible();
    }
    renderTaskbar();
  }

  function toggleMaximize(id) {
    const entry = state.windows.get(id);
    if (!entry) return;
    entry.maximized = !entry.maximized;
    entry.el.classList.toggle('is-maximized', entry.maximized);
    focus(id, { updateHash: false });
  }

  function close(id) {
    const entry = state.windows.get(id);
    if (!entry) return;
    entry.el.remove();
    state.windows.delete(id);

    if (state.focusedId === id) {
      focusTopVisible();
    }
    if (entry.meta.hash && window.location.hash === `#${entry.meta.hash}`) {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    renderTaskbar();
  }

  function closeActive() {
    if (!state.focusedId) return false;
    const entry = state.windows.get(state.focusedId);
    if (!entry || entry.minimized) return false;
    close(state.focusedId);
    return true;
  }

  function closeAll() {
    Array.from(state.windows.keys()).forEach(id => {
      const entry = state.windows.get(id);
      if (entry) entry.el.remove();
    });
    state.windows.clear();
    state.focusedId = null;
    renderTaskbar();
  }

  function focusTopVisible() {
    let best = null;
    state.windows.forEach(item => {
      if (!item.minimized && (!best || item.z > best.z)) {
        best = item;
      }
    });
    state.focusedId = best ? best.meta.id : null;
    if (best) best.el.classList.add('is-focused');
  }

  function toggleFromTaskbar(id) {
    const entry = state.windows.get(id);
    if (!entry) return;
    if (entry.minimized) {
      entry.minimized = false;
      entry.el.classList.remove('is-minimized');
      focus(id, { updateHash: true });
    } else if (state.focusedId === id) {
      minimize(id);
    } else {
      focus(id, { updateHash: true });
    }
  }

  function renderTaskbar() {
    if (!taskbarEl) return;
    taskbarEl.innerHTML = '';
    const icons = window.DAVI_DATA.icons;

    state.windows.forEach((entry, id) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'task-item';
      if (state.focusedId === id && !entry.minimized) btn.classList.add('is-active');
      if (entry.minimized) btn.classList.add('is-minimized');
      btn.title = entry.meta.title;
      btn.setAttribute('aria-pressed', String(state.focusedId === id && !entry.minimized));
      btn.innerHTML = `${icons[entry.meta.icon] || icons.readme}<span>${entry.meta.shortTitle || entry.meta.title}</span>`;
      btn.addEventListener('click', () => toggleFromTaskbar(id));
      taskbarEl.appendChild(btn);
    });
  }

  return {
    init,
    open,
    close,
    closeActive,
    closeAll,
    minimize,
    focus,
    toggleMaximize,
    isMobile,
    hasOpen: id => state.windows.has(id)
  };
})();
