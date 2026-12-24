import { esc, externalLink } from '../core/html.js';
import { experiments } from '../data/experiments.js';

const REPO = 'https://github.com/davisteildev/davisteildev-portifolio';

/** @type {import('../types').App} */
export default {
  id: 'lixeira',
  hash: 'lixeira',
  icon: 'lixeira',
  tone: 'grafite',
  title: 'Lixeira — Experimentos e aprendizados',
  shortTitle: 'Lixeira',
  description: 'Experimentos e aprendizados',
  keywords: 'erros bugs historico versoes antigas',
  desktopIcon: 'Lixeira',
  width: 640,
  height: 520,
  flush: true,
  render(container) {
    container.innerHTML = `
      <div class="toolbar">
        <span class="path">Lixeira</span>
        <span>${experiments.length} itens</span>
      </div>
      <div class="window-body">
        <div class="stack">
          ${experiments.map(item => `
            <article class="trash-item">
              <header><h3>${esc(item.name)}</h3><span class="meta">${esc(item.period)}</span></header>
              <dl>
                <div><dt>Tentativa</dt><dd>${esc(item.tried)}</dd></div>
                <div><dt>O que aconteceu</dt><dd>${esc(item.happened)}</dd></div>
                <div><dt>Aprendizado</dt><dd>${esc(item.learned)}</dd></div>
              </dl>
              ${item.commit ? externalLink(`${REPO}/tree/${item.commit}`, 'Ver o código dessa versão', 'text-link') : ''}
            </article>
          `).join('')}
        </div>
      </div>
    `;
  }
};
