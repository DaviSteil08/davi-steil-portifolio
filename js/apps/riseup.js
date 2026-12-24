import { connectRiseUpContent, renderRiseUpContent } from './riseup-content.js';

export default {
  id: 'riseup',
  hash: 'riseup',
  icon: 'riseup',
  title: 'RiseUp — Estudo de Caso',
  shortTitle: 'RiseUp',
  desktopIcon: { label: 'RiseUp Case', tone: 'tone-ok' },
  width: 820,
  height: 580,
  flush: true,
  render(container, system) {
    container.innerHTML = `
      <div class="explorer-bar">
        <div class="explorer-path">~/Projetos/<b>RiseUp_Estudo_de_Caso</b></div>
        <span>Código privado · dados fictícios</span>
      </div>
      <div class="window-body">${renderRiseUpContent({ standalone: false })}</div>
    `;
    connectRiseUpContent(container, system);
  }
};
