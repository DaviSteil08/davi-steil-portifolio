/* Tema e layout salvos neste navegador. O armazenamento pode estar bloqueado
   ou conter dados antigos: na dúvida, vale o padrão. */
import { themes } from '../data/themes.js';

const THEME_KEY = 'davios-theme'; // também lida por theme-boot.js
const LAYOUT_KEY = 'davios-layout';

function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* segue sem salvar */ }
}

/* ---- Tema ---- */

export const getTheme = () => document.documentElement.dataset.theme;

export function applyTheme(id) {
  const theme = themes.some(item => item.id === id) ? id : themes[0].id;
  document.documentElement.dataset.theme = theme;
  const background = getComputedStyle(document.documentElement).getPropertyValue('--desktop-bg').trim();
  document.querySelector('meta[name="theme-color"]').content = background;
  document.querySelectorAll('[data-theme-btn]').forEach(button => {
    const active = button.dataset.themeBtn === theme;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
}

export function setTheme(id) {
  applyTheme(id);
  write(THEME_KEY, getTheme());
}

/* ---- Layout das janelas: { rects: { id: rect }, open: [{ id, minimized, maximized }] } ---- */

const isRect = rect => ['left', 'top', 'width', 'height'].every(name => Number.isFinite(rect?.[name]));

export function loadLayout(knownIds) {
  try {
    const { rects, open } = JSON.parse(localStorage.getItem(LAYOUT_KEY));
    return {
      rects: Object.fromEntries(Object.entries(rects).filter(([id, rect]) => knownIds.includes(id) && isRect(rect))),
      open: open.filter(({ id }, index) => knownIds.includes(id) && open.findIndex(item => item.id === id) === index)
    };
  } catch {
    return null;
  }
}

export const saveLayout = layout => write(LAYOUT_KEY, JSON.stringify(layout));
