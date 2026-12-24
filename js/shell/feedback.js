/* Avisos rápidos, cópia do e-mail e confete. */
import { reducedMotion } from '../core/dom.js';
import { profile } from '../data/profile.js';

/** @type {(className: string, attributes: Record<string, string>) => Element} */
function getLayer(className, attributes) {
  let layer = document.querySelector(`.${className}`);
  if (!layer) {
    layer = document.createElement('div');
    layer.className = className;
    for (const [name, value] of Object.entries(attributes)) layer.setAttribute(name, value);
    document.body.append(layer);
  }
  return layer;
}

/** @param {string} message */
export function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  getLayer('toast-container', { role: 'status' }).append(toast);
  setTimeout(() => {
    toast.classList.add('is-leaving');
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

/* Navegadores internos de aplicativos nem sempre oferecem a API de cópia. */
/** @param {string} text */
function legacyCopy(text) {
  const field = document.createElement('textarea');
  field.value = text;
  field.className = 'sr-only';
  const previous = document.activeElement;
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
  return copied;
}

export async function copyEmail() {
  let copied = true;
  try {
    await navigator.clipboard.writeText(profile.email);
  } catch {
    copied = legacyCopy(profile.email);
  }
  showToast(copied ? `E-mail copiado: ${profile.email}` : `E-mail: ${profile.email}`);
}

export function celebrate() {
  if (reducedMotion()) return;
  const layer = getLayer('confetti-layer', { 'aria-hidden': 'true' });
  for (let i = 0; i < 42; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.dataset.tone = ['cobalt', 'ipe', 'terra', 'mata', 'ceu'][i % 5];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 180}px`);
    piece.style.animationDuration = `${1.4 + Math.random() * 1.4}s`;
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    layer.append(piece);
    setTimeout(() => piece.remove(), 3200);
  }
}
