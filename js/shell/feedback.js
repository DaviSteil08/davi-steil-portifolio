/* Avisos rápidos, cópia do e-mail e confete. */
import { profile } from '../data/profile.js';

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

export function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  getLayer('toast-container', { 'aria-live': 'polite' }).append(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

/* Navegadores internos de aplicativos nem sempre oferecem a API de cópia. */
function legacyCopy(text) {
  const field = document.createElement('textarea');
  field.value = text;
  field.style.position = 'fixed';
  field.style.opacity = '0';
  const previous = document.activeElement;
  document.body.append(field);
  field.select();
  const copied = document.execCommand('copy');
  field.remove();
  previous?.focus({ preventScroll: true });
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
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = getLayer('confetti-layer', { 'aria-hidden': 'true' });
  const colors = ['#67d4c4', '#e6b86e', '#8bb8e8', '#6fd3a3', '#eef2f6'];
  for (let i = 0; i < 42; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.background = colors[i % colors.length];
    piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 180}px`);
    piece.style.animationDuration = `${1.4 + Math.random() * 1.4}s`;
    piece.style.animationDelay = `${Math.random() * 0.25}s`;
    layer.append(piece);
    setTimeout(() => piece.remove(), 3200);
  }
}
