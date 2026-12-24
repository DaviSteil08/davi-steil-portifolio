/* Script clássico, carregado no <head>, antes da primeira pintura.
   1. Aplica o tema salvo; sem escolha, segue o sistema. A chave é a de core/preferences.js.
   2. Mostra o resumo estático (#staticProfile) se a interface não puder iniciar:
      sem JavaScript, a classe "js" não existe; com falha, ela é retirada. */
(function () {
  const root = document.documentElement;
  let saved = null;
  try { saved = localStorage.getItem('davios-theme'); } catch { /* armazenamento bloqueado */ }
  root.dataset.theme = saved || (matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'obsidian');

  root.classList.add('js');
  // Erro de rede em qualquer módulo chega ao <script>; erro de execução chega à janela.
  addEventListener('error', event => {
    const failed = event.target === window || event.target instanceof HTMLScriptElement;
    if (failed && !root.dataset.ready) root.classList.remove('js');
  }, true);
})();
