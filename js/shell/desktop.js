/** @import { App, AppId } from '../types' */
import { find, findAll } from '../core/dom.js';
import { appIcon } from '../data/icons.js';

/**
 * Ícones da área de trabalho (no celular, a grade da tela inicial).
 * @param {{
 *   apps: App[],
 *   windowManager: ReturnType<typeof import('../core/window-manager.js').createWindowManager>,
 *   openApp(id: AppId): void
 * }} options
 */
export function createDesktop({ apps, windowManager, openApp }) {
  const root = find('#desktopIcons');
  /** @type {Map<AppId, HTMLButtonElement>} */
  const buttons = new Map();

  for (const app of apps.filter(item => item.desktopIcon)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'desktop-icon';
    button.dataset.appId = app.id;
    button.setAttribute('aria-label', `Abrir ${app.desktopIcon}`);
    button.innerHTML = `${appIcon(app)}<span class="desktop-icon-label">${app.desktopIcon}</span>`;
    button.addEventListener('click', () => openApp(app.id));
    buttons.set(app.id, button);
    root.append(button);
  }

  // O que está coberto por uma janela em tela cheia sai da navegação por teclado.
  const behind = findAll('.mobile-statusbar, .identity, .desktop-icons, .mobile-dock, .skip-link');
  windowManager.subscribe(({ desktopCovered }) => {
    behind.forEach(el => { el.inert = desktopCovered; });
  });

  return { getIcon: /** @param {AppId} id */ id => buttons.get(id) };
}
