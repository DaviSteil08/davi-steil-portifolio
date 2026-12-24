import { icons } from '../data/icons.js';

/* Aplicativos fixados, sempre visíveis, seguidos das demais janelas abertas. */
export function createTaskbar({ apps, windowManager, openApp }) {
  const root = document.getElementById('taskbarApps');
  const buttons = new Map();

  function createButton(app) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'task-item';
    button.dataset.taskId = app.id;
    button.title = app.title;
    button.innerHTML = `${icons[app.icon]}<span>${app.shortTitle}</span>`;
    button.addEventListener('click', () => {
      if (windowManager.getState().focusedId === app.id) windowManager.minimize(app.id);
      else openApp(app.id);
    });
    buttons.set(app.id, button);
    root.append(button);
    return button;
  }

  apps.filter(app => app.pinned).forEach(createButton);

  // Atualiza os botões no lugar: recriá-los tiraria o foco do teclado da barra.
  windowManager.subscribe(({ focusedId, windows }) => {
    const open = new Map(windows.map(win => [win.id, win]));
    for (const app of apps) {
      const win = open.get(app.id);
      if (!win && !app.pinned) {
        buttons.get(app.id)?.remove();
        buttons.delete(app.id);
        continue;
      }
      const button = buttons.get(app.id) ?? createButton(app);
      const active = app.id === focusedId;
      const status = !win ? '' : win.minimized ? ', minimizado' : active ? ', em uso' : ', aberto';
      button.classList.toggle('is-open', Boolean(win));
      button.classList.toggle('is-active', active);
      button.classList.toggle('is-minimized', Boolean(win?.minimized));
      button.setAttribute('aria-label', app.shortTitle + status);
    }
  });

  return { getButton: id => buttons.get(id) };
}
