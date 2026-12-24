/** @import { App, AppId } from '../types' */
import { closest, find } from '../core/dom.js';
import { mountThemePicker } from '../core/theme-picker.js';
import { appIcon } from '../data/icons.js';
import { showToast } from './feedback.js';

/**
 * Menu Iniciar e painel do relógio: só um aberto por vez.
 * @param {{ apps: App[], openApp(id: AppId): void, reboot(): void }} options
 */
export function createMenus({ apps, openApp, reboot }) {
  const list = find('#startMenuList');
  list.innerHTML = apps.map(app => `
    <button type="button" class="start-menu-item" data-open-app="${app.id}">
      ${appIcon(app)}<span><strong>${app.shortTitle}</strong><small>${app.description}</small></span>
    </button>
  `).join('');

  const menus = [
    { button: find('#startBtn'), panel: find('#startMenu') },
    { button: find('#clockBtn'), panel: find('#trayPopover') }
  ];

  /** @type {(menu: typeof menus[number], open: boolean) => void} */
  function setOpen(menu, open) {
    menu.panel.hidden = !open;
    menu.button.setAttribute('aria-expanded', String(open));
  }
  const closeAll = () => menus.forEach(menu => setOpen(menu, false));

  for (const menu of menus) {
    menu.button.addEventListener('click', () => {
      const willOpen = !menu.panel.checkVisibility();
      closeAll();
      setOpen(menu, willOpen);
      if (willOpen) find('button', menu.panel).focus();
    });
  }
  document.addEventListener('click', event => {
    const { target } = event;
    if (target instanceof Node && !menus.some(({ button, panel }) => button.contains(target) || panel.contains(target))) closeAll();
  });

  list.addEventListener('click', event => {
    const id = closest(event, '[data-open-app]')?.dataset.openApp;
    if (id) openApp(/** @type {AppId} */ (id));
  });
  find('#rebootBtn').addEventListener('click', () => {
    closeAll();
    reboot();
  });
  mountThemePicker(find('#trayPopover [data-theme-picker]'), label => showToast(`Tema alterado: ${label}`));

  return {
    closeAll,
    /* Esc: fecha o menu aberto e devolve o foco ao botão. */
    dismiss() {
      const open = menus.find(menu => !menu.panel.hidden);
      if (!open) return false;
      closeAll();
      open.button.focus();
      return true;
    }
  };
}
