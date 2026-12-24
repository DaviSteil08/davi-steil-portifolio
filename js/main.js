/* Monta o DaviOS: liga aplicativos, janelas, endereços e interface. */
import { apps } from './apps/index.js';
import { loadLayout, saveLayout, setTheme } from './core/preferences.js';
import { createRouter } from './core/router.js';
import { createWindowManager } from './core/window-manager.js';
import { startClock } from './shell/clock.js';
import { createDesktop } from './shell/desktop.js';
import { celebrate, copyEmail, showToast } from './shell/feedback.js';
import { createLightbox } from './shell/lightbox.js';
import { createMenus } from './shell/menus.js';
import { createPalette } from './shell/palette.js';
import { playReboot } from './shell/reboot.js';
import { createTaskbar } from './shell/taskbar.js';

const appById = id => apps.find(app => app.id === id);

startClock();

const lightbox = createLightbox();

/* O que cada aplicativo pode pedir ao sistema. */
const system = { openApp, closeApp, copyEmail, celebrate, setTheme, resetLayout, openLightbox: lightbox.open };

const windowManager = createWindowManager({
  layer: document.getElementById('windowLayer'),
  // Telas estreitas e celulares deitados: um aplicativo por vez, em tela cheia.
  // A mesma condição está em css/mobile.css.
  compactQuery: matchMedia('(max-width: 767px), (max-height: 480px)'),
  mount: (app, body) => app.render(body, system),
  requestClose: closeApp,
  fallbackFocus: (id, reason) => (reason === 'minimize' ? taskbar.getButton(id) : desktop.getIcon(id) ?? taskbar.getButton(id))
});

const router = createRouter(apps, app => {
  // No celular, Voltar sai do aplicativo aberto.
  if (windowManager.isCompact()) windowManager.closeExcept(app?.id);
  if (app) windowManager.open(app);
});

const desktop = createDesktop({ apps, windowManager, openApp });
const taskbar = createTaskbar({ apps, windowManager, openApp });
const menus = createMenus({ openApp, reboot: () => playReboot(restart) });
const palette = createPalette({ openApp, onOpen: menus.closeAll });

function openApp(id, options) {
  const app = appById(id);
  menus.closeAll();
  windowManager.open(app, options);
  router.record(app);
}

/* No celular, fechar equivale a Voltar; o roteador remove a janela em seguida. */
function closeApp(id) {
  const app = appById(id);
  if (windowManager.isCompact() && router.canGoBackFrom(app)) {
    router.back();
  } else {
    windowManager.close(id);
    router.forget(app);
  }
}

/* Primeira tela: LEIA-ME e terminal no desktop; tela inicial no celular. */
function openWelcome(options) {
  if (windowManager.isCompact()) return;
  windowManager.open(appById('terminal'), options);
  windowManager.open(appById('readme'), options);
}

function restart() {
  windowManager.closeExcept(null);
  windowManager.resetLayout();
  openWelcome();
}

function resetLayout() {
  windowManager.resetLayout();
  showToast('Layout padrão restaurado');
}

/* Reabre as janelas da última visita. O layout salvo é do desktop: o celular
   não o usa nem o altera. */
function restoreSession() {
  const layout = windowManager.isCompact() ? null : loadLayout(apps.map(app => app.id));
  if (!layout) return false;
  windowManager.restoreLayout(layout, appById);
  // A apresentação nunca fica fora da primeira tela.
  if (!windowManager.getState().focusedId) windowManager.open(appById('readme'), { moveFocus: false });
  return true;
}

function keepSession() {
  let timer = null;
  const save = () => {
    clearTimeout(timer);
    timer = null;
    if (!windowManager.isCompact()) saveLayout(windowManager.getLayout());
  };
  windowManager.subscribe(() => { timer ??= setTimeout(save, 300); });
  addEventListener('pagehide', () => { if (timer) save(); });
}

document.querySelectorAll('[data-quick-open]').forEach(button => {
  button.addEventListener('click', () => openApp(button.dataset.quickOpen));
});
document.querySelectorAll('[data-quick-copy]').forEach(button => button.addEventListener('click', copyEmail));

document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    palette.toggle();
  } else if (event.key === 'Escape') {
    if (lightbox.close() || palette.close() || menus.dismiss()) return;
    // Fecha só a janela em que o foco está, e nunca durante a digitação.
    const win = event.target.closest('.os-window');
    if (win && !event.target.closest('input, textarea')) closeApp(win.dataset.appId);
  }
});

const linkedApp = router.current();
const restored = restoreSession();
// Recarregar mantém a ordem das janelas; um link direto abre à frente.
const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload';
if (linkedApp && !(restored && reloaded)) {
  if (!restored && !windowManager.isCompact()) windowManager.open(appById('readme'), { moveFocus: false });
  windowManager.open(linkedApp);
} else if (!restored) {
  openWelcome({ moveFocus: false });
}
keepSession();
