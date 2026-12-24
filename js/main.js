/* Monta o DaviOS: liga aplicativos, janelas, endereços e interface. */
/** @import { App, AppId, System } from './types' */
import { renderAppError } from './apps/app-error.js';
import { apps } from './apps/index.js';
import { closest, find, findAll } from './core/dom.js';
import { applyTheme, getTheme, loadLayout, saveLayout, setTheme } from './core/preferences.js';
import { createRouter } from './core/router.js';
import { createSearch } from './core/search.js';
import { createWindowManager } from './core/window-manager.js';
import { findProject } from './data/projects.js';
import { startClock } from './shell/clock.js';
import { createDesktop } from './shell/desktop.js';
import { celebrate, copyEmail, showToast } from './shell/feedback.js';
import { createLightbox } from './shell/lightbox.js';
import { createMenus } from './shell/menus.js';
import { createPalette } from './shell/palette.js';
import { playReboot } from './shell/reboot.js';
import { buildSearchIndex } from './shell/search-index.js';
import { createTaskbar } from './shell/taskbar.js';
import { paintWallpaper } from './shell/wallpaper.js';

const appById = /** @param {AppId} id */ id => {
  const app = apps.find(item => item.id === id);
  if (!app) throw new Error(`Aplicativo desconhecido: ${id}`);
  return app;
};

applyTheme(getTheme()); // troca um valor salvo inválido e ajusta a cor do navegador
paintWallpaper(find('.wallpaper'));
startClock();

const lightbox = createLightbox();

/* O que cada aplicativo pode pedir ao sistema. */
/** @type {System} */
const system = {
  openApp, closeApp, openProject, goUp, copyEmail, celebrate, setTheme, resetLayout,
  search: text => search(text),
  openLightbox: lightbox.open
};

/* Um aplicativo com defeito mostra um aviso na própria janela, sem afetar os outros. */
/** @type {(app: App, body: HTMLElement) => { show(param: string): void } | null} */
function mount(app, body) {
  try {
    return app.render(body, system) || null;
  } catch (error) {
    console.error(`Falha ao abrir ${app.id}`, error);
    renderAppError(body, system);
    return null;
  }
}

const windowManager = createWindowManager({
  layer: find('#windowLayer'),
  // Telas estreitas e celulares deitados: um aplicativo por vez, em tela cheia.
  // A mesma condição está em css/mobile.css.
  compactQuery: matchMedia('(max-width: 767px), (max-height: 480px)'),
  mount,
  requestClose: closeApp,
  fallbackFocus: (id, reason) => (reason === 'minimize' ? taskbar.getButton(id) : desktop.getIcon(id) ?? taskbar.getButton(id))
});

const router = createRouter(apps, route => {
  // No celular, Voltar sai do aplicativo aberto.
  if (windowManager.isCompact()) windowManager.closeExcept(route?.app.id);
  if (route) windowManager.open(route.app, { param: route.param });
});

const desktop = createDesktop({ apps, windowManager, openApp });
const taskbar = createTaskbar({ apps, windowManager, openApp, closeApp });
const menus = createMenus({ apps, openApp, reboot: () => playReboot(restart) });
const search = createSearch(buildSearchIndex({ apps, openApp, openProject }));
const palette = createPalette({ search, onOpen: menus.closeAll });

/**
 * Sem param, uma janela já aberta volta na tela em que estava.
 * @type {(id: AppId, param?: string) => void}
 */
function openApp(id, param) {
  const app = appById(id);
  menus.closeAll();
  router.record({ app, param: windowManager.open(app, { param }) });
}

/** Abre o estudo de caso: no aplicativo próprio do projeto ou na pasta. @param {string} id */
function openProject(id) {
  const project = findProject(id);
  if (project?.app) openApp(project.app);
  else openApp('projetos', id);
}

/** Volta à tela principal de um aplicativo. @param {AppId} id */
function goUp(id) {
  if (router.canGoUpIn(id)) router.back();
  else openApp(id, '');
}

/** No celular, fechar equivale a Voltar; o roteador remove a janela em seguida. @param {AppId} id */
function closeApp(id) {
  if (windowManager.isCompact() && router.canGoBackFrom(id)) {
    router.leave(id);
  } else {
    windowManager.close(id);
    router.forget(appById(id));
  }
}

/* Primeira tela: LEIA-ME ao lado da identidade no desktop; tela inicial no celular. */
/** @param {{ moveFocus?: boolean }} [options] */
function openWelcome(options) {
  if (windowManager.isCompact()) return;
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
  /** @type {ReturnType<typeof setTimeout> | undefined} */
  let timer;
  const save = () => {
    clearTimeout(timer);
    timer = undefined;
    if (!windowManager.isCompact()) saveLayout(windowManager.getLayout());
  };
  windowManager.subscribe(() => { timer ??= setTimeout(save, 300); });
  addEventListener('pagehide', () => { if (timer) save(); });
}

findAll('[data-quick-open]').forEach(button => {
  button.addEventListener('click', () => openApp(/** @type {AppId} */ (button.dataset.quickOpen)));
});
findAll('[data-quick-copy]').forEach(button => button.addEventListener('click', copyEmail));

document.addEventListener('keydown', event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    palette.toggle();
  } else if (event.key === 'F6' && !palette.isOpen() && windowManager.focusNext()) {
    event.preventDefault();
  } else if (event.key === 'Escape') {
    if (lightbox.close() || palette.close() || menus.dismiss()) return;
    // Fecha só a janela em que o foco está, e nunca durante a digitação.
    const win = closest(event, '.os-window');
    if (win && !closest(event, 'input, textarea, select')) closeApp(/** @type {AppId} */ (win.dataset.appId));
  }
});

const linked = router.current();
const restored = restoreSession();
// Recarregar mantém a ordem das janelas; um link direto abre à frente.
const [navigation] = /** @type {PerformanceNavigationTiming[]} */ (performance.getEntriesByType('navigation'));
const reloaded = navigation?.type === 'reload';
if (linked && !(restored && reloaded)) {
  if (!restored && !windowManager.isCompact()) windowManager.open(appById('readme'), { moveFocus: false });
  windowManager.open(linked.app, { param: linked.param });
} else if (!restored) {
  openWelcome({ moveFocus: false });
}
keepSession();
document.documentElement.dataset.ready = 'true';
