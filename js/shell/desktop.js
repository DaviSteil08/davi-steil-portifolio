import { icons } from '../data/icons.js';

/* Ícones da área de trabalho (no celular, a grade da tela inicial). */
export function createDesktop({ apps, windowManager, openApp }) {
  const root = document.getElementById('desktopIcons');
  const buttons = new Map();
  const select = id => buttons.forEach((button, key) => button.classList.toggle('is-selected', key === id));

  for (const { id, icon, desktopIcon } of apps.filter(app => app.desktopIcon)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'desktop-icon';
    button.dataset.appId = id;
    button.setAttribute('aria-label', `Abrir ${desktopIcon.label}`);
    button.innerHTML = `<span class="desktop-icon-glyph ${desktopIcon.tone}">${icons[icon]}</span><span class="desktop-icon-label">${desktopIcon.label}</span>`;
    button.addEventListener('click', () => {
      select(id);
      openApp(id);
    });
    buttons.set(id, button);
    root.append(button);
  }

  document.getElementById('desktop').addEventListener('pointerdown', event => {
    if (event.target.id === 'desktop' || event.target === root) select(null);
  });

  // O que está coberto por uma janela em tela cheia sai da navegação por teclado.
  const behind = document.querySelectorAll('.mobile-statusbar, .mobile-welcome, .desktop-icons, .mobile-dock');
  const skipLink = document.querySelector('.skip-link');
  windowManager.subscribe(({ desktopCovered }) => {
    behind.forEach(el => { el.inert = desktopCovered; });
    skipLink.inert = desktopCovered;
  });

  return { getIcon: id => buttons.get(id) };
}
