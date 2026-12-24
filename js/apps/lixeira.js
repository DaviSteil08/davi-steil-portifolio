import { esc } from '../core/html.js';
import { experiments } from '../data/experiments.js';

const REPO = 'https://github.com/DaviSteil08/davi-steil-portifolio';

export default {
  id: 'lixeira',
  hash: 'lixeira',
  icon: 'lixeira',
  title: 'Lixeira — Experimentos e aprendizados',
  shortTitle: 'Lixeira',
  desktopIcon: { label: 'Lixeira', tone: '' },
  width: 560,
  height: 500,
  flush: true,
  render(container) {
    container.innerHTML = `
      <div class="explorer-bar">
        <div class="explorer-path">~/Sistema/<b>Lixeira</b></div>
        <span>${experiments.length} itens</span>
      </div>
      <div class="window-body">
        <div class="trash-list">
          ${experiments.map(item => `
            <article class="trash-item">
              <div class="trash-item-head">
                <h3>${esc(item.name)}</h3>
                <span class="tag">${esc(item.period)}</span>
              </div>
              <dl>
                <div><dt>Tentativa</dt><dd>${esc(item.tried)}</dd></div>
                <div><dt>O que aconteceu</dt><dd>${esc(item.happened)}</dd></div>
                <div><dt>Aprendizado</dt><dd>${esc(item.learned)}</dd></div>
              </dl>
              ${item.commit ? `<a class="trash-link" href="${REPO}/tree/${item.commit}" target="_blank" rel="noreferrer">Ver o código dessa versão ↗</a>` : ''}
            </article>
          `).join('')}
        </div>
        <p style="margin:14px 0 0;font-size:0.82rem;color:var(--muted);">
          Dica nerd: abra o Terminal e digite <code>sudo contratar</code> ou pressione <code>Ctrl+K</code>.
        </p>
      </div>
    `;
  }
};
