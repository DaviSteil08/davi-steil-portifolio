/* Animação opcional do botão "Reiniciar". Nunca roda ao carregar a página. */
const LINES = [
  '[ OK ] Encerrando sessão atual...',
  '[ OK ] Verificando integridade dos links públicos (zero 404)...',
  '[ OK ] Carregando projetos: RiseUp, Weather App, RetroSound...',
  '[ OK ] Bem-vindo de volta ao DaviOS v2.0.'
];

export function playReboot(onDone) {
  const overlay = document.getElementById('rebootOverlay');
  overlay.replaceChildren();
  overlay.hidden = false;
  LINES.forEach((text, index) => {
    setTimeout(() => {
      const line = document.createElement('p');
      line.textContent = text;
      overlay.append(line);
    }, index * 260);
  });
  setTimeout(() => {
    overlay.hidden = true;
    onDone();
  }, 1350);
}
