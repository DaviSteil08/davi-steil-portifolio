import { themes } from '../data/themes.js';
import { closest } from './dom.js';
import { getTheme, setTheme } from './preferences.js';

/**
 * Botões de tema, usados no painel do relógio e em "Temas e sistema".
 * A amostra usa as cores do próprio tema (data-theme em css/tokens.css).
 * @param {HTMLElement} container
 * @param {(label: string) => void} [onPick]
 */
export function mountThemePicker(container, onPick) {
  container.innerHTML = themes.map(({ id, label }) => `
    <button type="button" class="theme-swatch" data-theme-btn="${id}" aria-pressed="${id === getTheme()}">
      <i class="theme-preview" data-theme="${id}" aria-hidden="true"></i><span>${label}</span>
    </button>
  `).join('');
  container.addEventListener('click', event => {
    const button = closest(event, '[data-theme-btn]');
    if (!button?.dataset.themeBtn) return;
    setTheme(button.dataset.themeBtn);
    onPick?.(themes.find(theme => theme.id === getTheme())?.label ?? '');
  });
}
