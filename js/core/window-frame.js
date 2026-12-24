/* Moldura de uma janela: marcação, botões, arraste e redimensionamento.
   Só relata intenções; quem decide o estado é window-manager.js. */
import { icons } from '../data/icons.js';

const DIRECTIONS = ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw'];
const KEY_STEP = 24;
const ARROWS = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

/* on: { activate, minimize, toggleMaximize, close, beginGesture }
   beginGesture() devolve { move(dx, dy), resize(direction, dx, dy) }, ou null
   quando a janela não pode ser movida (maximizada ou no celular). */
export function createFrame(app, on) {
  const el = document.createElement('section');
  el.className = 'os-window';
  el.id = `win-${app.id}`;
  el.dataset.appId = app.id;
  el.setAttribute('role', 'dialog');
  el.setAttribute('aria-labelledby', `win-title-${app.id}`);
  el.tabIndex = -1;
  el.innerHTML = `
    <header class="window-titlebar">
      <div class="window-title-group">
        <button type="button" class="win-grip" aria-label="Mover ${app.title}: setas movem, Shift e setas redimensionam" title="Setas movem · Shift + setas redimensionam">${icons[app.icon]}</button>
        <h2 class="window-title" id="win-title-${app.id}">${app.title}</h2>
      </div>
      <div class="window-controls">
        <button type="button" class="win-btn win-btn--min" data-action="min" aria-label="Minimizar ${app.title}" title="Minimizar">${icons.min}</button>
        <button type="button" class="win-btn win-btn--max" data-action="max">${icons.max}</button>
        <button type="button" class="win-btn win-btn--close" data-action="close" aria-label="Fechar ${app.title}" title="Fechar (Esc)">${icons.close}</button>
      </div>
    </header>
    <div class="window-body${app.flush ? ' window-body--flush' : ''}"></div>
    ${DIRECTIONS.map(direction => `<div class="win-resize win-resize--${direction}" data-direction="${direction}"></div>`).join('')}
  `;

  const titlebar = el.querySelector('.window-titlebar');
  const grip = el.querySelector('.win-grip');
  const maxButton = el.querySelector('[data-action="max"]');

  el.querySelector('[data-action="min"]').addEventListener('click', on.minimize);
  el.querySelector('[data-action="close"]').addEventListener('click', on.close);
  maxButton.addEventListener('click', on.toggleMaximize);
  titlebar.addEventListener('dblclick', event => {
    if (!event.target.closest('button')) on.toggleMaximize();
  });

  // Clicar ou chegar com Tab a uma janela coberta a traz para a frente.
  el.addEventListener('pointerdown', on.activate);
  el.addEventListener('focusin', on.activate);

  titlebar.addEventListener('pointerdown', event => {
    if (!event.target.closest('.win-btn')) trackPointer(event, titlebar);
  });
  el.querySelectorAll('.win-resize').forEach(handle => {
    handle.addEventListener('pointerdown', event => trackPointer(event, handle, handle.dataset.direction));
  });

  function trackPointer(event, source, direction) {
    const gesture = event.button === 0 ? on.beginGesture() : null;
    if (!gesture) return;
    const { pointerId, clientX, clientY } = event;
    const listening = new AbortController();
    const options = { signal: listening.signal };

    source.setPointerCapture(pointerId);
    source.addEventListener('pointermove', move => {
      if (move.pointerId !== pointerId) return;
      const dx = move.clientX - clientX;
      const dy = move.clientY - clientY;
      el.classList.add('is-dragging');
      if (direction) gesture.resize(direction, dx, dy);
      else gesture.move(dx, dy);
    }, options);
    // Cobre soltar, cancelar e perder o ponteiro.
    source.addEventListener('lostpointercapture', end => {
      if (end.pointerId !== pointerId) return;
      el.classList.remove('is-dragging');
      listening.abort();
    }, options);
  }

  grip.addEventListener('keydown', event => {
    const arrow = ARROWS[event.key];
    const gesture = arrow && on.beginGesture();
    if (!gesture) return;
    event.preventDefault();
    const [dx, dy] = arrow.map(value => value * KEY_STEP);
    if (event.shiftKey) gesture.resize('se', dx, dy);
    else gesture.move(dx, dy);
  });

  return {
    el,
    body: el.querySelector('.window-body'),
    update({ rect, focused, minimized, maximized, compact, zIndex }) {
      if (rect) {
        for (const [name, value] of Object.entries(rect)) el.style[name] = `${value}px`;
      }
      el.style.zIndex = zIndex;
      el.classList.toggle('is-focused', focused);
      el.classList.toggle('is-minimized', minimized);
      el.classList.toggle('is-maximized', maximized);
      el.setAttribute('aria-modal', String(compact));
      grip.disabled = compact || maximized;
      const label = maximized ? 'Restaurar' : 'Maximizar';
      maxButton.setAttribute('aria-label', `${label} ${app.title}`);
      maxButton.title = label;
    }
  };
}
