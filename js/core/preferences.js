/* Preferências salvas neste navegador. O armazenamento pode estar bloqueado. */
import { themes } from '../data/themes.js';

const THEME_KEY = 'davios-theme';

export const getTheme = () => document.documentElement.dataset.theme;

export function setTheme(id) {
  const theme = themes.some(item => item.id === id) ? id : themes[0].id;
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* segue sem salvar */ }
  document.querySelectorAll('[data-theme-btn]').forEach(button => {
    button.classList.toggle('is-active', button.dataset.themeBtn === theme);
  });
}

export function restoreTheme() {
  let saved = null;
  try { saved = localStorage.getItem(THEME_KEY); } catch { /* usa o padrão */ }
  setTheme(saved ?? getTheme());
}
