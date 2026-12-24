import { connectRiseUpContent, renderRiseUpContent } from './riseup-content.js';

/** @type {import('../types').App} */
export default {
  id: 'riseup',
  hash: 'riseup',
  icon: 'riseup',
  tone: 'mata',
  title: 'RiseUp — Estudo de caso',
  shortTitle: 'RiseUp',
  description: 'Estudo de caso da Padaria Dona Cuca',
  keywords: 'padaria dona cuca python fastapi mysql gemini residencia',
  desktopIcon: 'RiseUp',
  width: 840,
  height: 580,
  flush: true,
  render(container, system) {
    container.innerHTML = `
      <div class="toolbar">
        <span class="path">Projetos / RiseUp</span>
        <span>Código privado</span>
      </div>
      <div class="window-body">${renderRiseUpContent({ standalone: false })}</div>
    `;
    connectRiseUpContent(container, system);
  }
};
