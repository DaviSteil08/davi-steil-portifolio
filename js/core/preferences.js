/* Tema e layout salvos neste navegador. O armazenamento pode estar bloqueado
   ou conter dados antigos: na dúvida, vale o padrão. */
/** @import { AppId, Layout } from '../types' */
import { themes } from '../data/themes.js';
import { find, findAll } from './dom.js';

const THEME_KEY = 'davios-theme'; // também lida por theme-boot.js
const LAYOUT_KEY = 'davios-layout';

/** @type {(key: string, value: string) => void} */
function write(key, value) {
  try { localStorage.setItem(key, value); } catch { /* segue sem salvar */ }
}

/* ---- Tema ---- */

export const getTheme = () => document.documentElement.dataset.theme ?? themes[0].id;

/** @param {string} id */
export function applyTheme(id) {
  const theme = themes.some(item => item.id === id) ? id : themes[0].id;
  document.documentElement.dataset.theme = theme;
  const background = getComputedStyle(document.documentElement).getPropertyValue('--desktop-bg').trim();
  find('meta[name="theme-color"]').setAttribute('content', background);
  findAll('[data-theme-btn]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.themeBtn === theme));
  });
}

/** @param {string} id */
export function setTheme(id) {
  applyTheme(id);
  write(THEME_KEY, getTheme());
}

/* ---- Layout das janelas ---- */

const isRect = /** @param {any} rect */ rect => ['left', 'top', 'width', 'height'].every(name => Number.isFinite(rect?.[name]));

/**
 * @param {AppId[]} knownIds
 * @returns {Layout | null}
 */
export function loadLayout(knownIds) {
  try {
    const { rects, open } = JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? 'null');
    return {
      rects: Object.fromEntries(Object.entries(rects).filter(([id, rect]) => knownIds.some(known => known === id) && isRect(rect))),
      open: open.filter((/** @type {{ id: AppId }} */ { id }, /** @type {number} */ index) => knownIds.includes(id)
        && open.findIndex((/** @type {{ id: AppId }} */ item) => item.id === id) === index)
    };
  } catch {
    return null;
  }
}

/** @param {Layout} layout */
export const saveLayout = layout => write(LAYOUT_KEY, JSON.stringify(layout));
