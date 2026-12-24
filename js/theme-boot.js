/* Script clássico, carregado no <head>: aplica o tema salvo antes da primeira
   pintura. Sem escolha salva, segue o sistema. A chave é a de core/preferences.js. */
(function () {
  let saved = null;
  try { saved = localStorage.getItem('davios-theme'); } catch { /* armazenamento bloqueado */ }
  const system = matchMedia('(prefers-color-scheme: light)').matches ? 'claro' : 'obsidian';
  document.documentElement.dataset.theme = saved || system;
})();
