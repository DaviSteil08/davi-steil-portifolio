/* Endereços como #projetos ou #projetos/weather. Cada tela aberta vira uma
   entrada no histórico, para o botão Voltar funcionar, principalmente no celular. */
/** @import { App, AppId, Route } from '../types' */

/**
 * @param {App[]} apps
 * @param {(route: Route | null) => void} onNavigate
 */
export function createRouter(apps, onNavigate) {
  const cleanUrl = () => location.pathname + location.search;

  /** @returns {Route | null} */
  function current() {
    const [hash, param = ''] = location.hash.slice(1).toLowerCase().split('/');
    const app = apps.find(item => item.hash === hash);
    return app ? { app, param } : null;
  }

  /* depth: quantas telas seguidas deste aplicativo estão no histórico. */
  const depthOf = /** @param {AppId} id */ id => (history.state?.app === id ? Number(history.state.depth) || 1 : 0);

  addEventListener('popstate', () => onNavigate(current()));

  return {
    current,
    /** @param {Route} route */
    record({ app, param }) {
      const target = `#${app.hash}${param ? `/${param}` : ''}`;
      if (location.hash !== target) history.pushState({ app: app.id, depth: depthOf(app.id) + 1 }, '', target);
    },
    /** Verdadeiro quando Voltar desfaz exatamente a abertura deste aplicativo. @param {AppId} id */
    canGoBackFrom: id => depthOf(id) > 0,
    /** Volta ao ponto anterior à abertura do aplicativo. @param {AppId} id */
    leave: id => history.go(-depthOf(id)),
    /** Verdadeiro quando a tela anterior é do mesmo aplicativo. @param {AppId} id */
    canGoUpIn: id => depthOf(id) > 1,
    back: () => history.back(),
    /** @param {App} app */
    forget(app) {
      if (current()?.app === app) history.replaceState(null, '', cleanUrl());
    }
  };
}
