/* Endereços como #projetos. Cada aplicativo aberto vira uma entrada no
   histórico, para o botão Voltar funcionar, principalmente no celular. */
export function createRouter(apps, onNavigate) {
  const cleanUrl = () => location.pathname + location.search;

  function current() {
    const hash = location.hash.slice(1).toLowerCase();
    return apps.find(app => app.hash === hash) ?? null;
  }

  addEventListener('popstate', () => onNavigate(current()));

  return {
    current,
    record({ id, hash }) {
      if (location.hash !== `#${hash}`) history.pushState({ app: id }, '', `#${hash}`);
    },
    /* Verdadeiro quando Voltar desfaz exatamente a abertura deste aplicativo. */
    canGoBackFrom: ({ id }) => history.state?.app === id,
    back: () => history.back(),
    forget({ hash }) {
      if (location.hash === `#${hash}`) history.replaceState(null, '', cleanUrl());
    }
  };
}
