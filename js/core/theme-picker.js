import { themes } from '../data/themes.js';
import { applyTheme, getTheme, setTheme } from './preferences.js';

/* Botões de tema, usados no painel do relógio e em "Sobre este computador". */
export function mountThemePicker(container, onPick) {
  container.innerHTML = themes.map(({ id, label, dot }) => `
    <button type="button" class="theme-swatch" data-theme-btn="${id}"><i style="background:${dot}"></i><span>${label}</span></button>
  `).join('');
  container.addEventListener('click', event => {
    const button = event.target.closest('[data-theme-btn]');
    if (!button) return;
    setTheme(button.dataset.themeBtn);
    onPick?.(button.textContent);
  });
  applyTheme(getTheme()); // marca o tema em uso nos botões recém-criados
}
