import { setTheme } from '../core/preferences.js';
import { showToast } from './feedback.js';

/* Menu Iniciar e painel do relógio: só um aberto por vez. */
export function createMenus({ openApp, reboot }) {
  const menus = [
    { button: document.getElementById('startBtn'), panel: document.getElementById('startMenu') },
    { button: document.getElementById('clockBtn'), panel: document.getElementById('trayPopover') }
  ];

  function setOpen(menu, open) {
    menu.panel.hidden = !open;
    menu.button.setAttribute('aria-expanded', String(open));
  }
  const closeAll = () => menus.forEach(menu => setOpen(menu, false));

  for (const menu of menus) {
    menu.button.addEventListener('click', () => {
      const willOpen = menu.panel.hidden;
      closeAll();
      setOpen(menu, willOpen);
      if (willOpen) menu.panel.querySelector('button').focus();
    });
  }
  document.addEventListener('click', event => {
    if (!menus.some(({ button, panel }) => button.contains(event.target) || panel.contains(event.target))) closeAll();
  });

  document.querySelectorAll('[data-open-app]').forEach(button => {
    button.addEventListener('click', () => openApp(button.dataset.openApp));
  });
  document.getElementById('rebootBtn').addEventListener('click', () => {
    closeAll();
    reboot();
  });
  document.querySelectorAll('[data-theme-btn]').forEach(button => {
    button.addEventListener('click', () => {
      setTheme(button.dataset.themeBtn);
      showToast(`Tema alterado: ${button.textContent.trim()}`);
    });
  });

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
