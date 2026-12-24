/* Animação opcional do botão "Reiniciar". Nunca roda ao carregar a página. */
import { find } from '../core/dom.js';
import { OS_VERSION } from '../data/profile.js';

const LINES = ['Fechando janelas', 'Restaurando o layout padrão', `Iniciando o DaviOS ${OS_VERSION}`];

/** @param {() => void} onDone */
export function playReboot(onDone) {
  const overlay = find('#rebootOverlay');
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
  }, 1100);
}
