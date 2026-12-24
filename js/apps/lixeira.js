import { esc } from '../core/html.js';
import { trashItems } from '../data/experiments.js';

export default {
  id: 'lixeira',
  hash: 'lixeira',
  icon: 'lixeira',
  title: 'Lixeira — Histórico & Easter Eggs',
  shortTitle: 'Lixeira',
  desktopIcon: { label: 'Lixeira', tone: '' },
  width: 560,
  height: 440,
  flush: true,
  render(container) {
    container.innerHTML = `
      <div class="explorer-bar">
        <div class="explorer-path">~/Sistema/<b>Lixeira</b></div>
        <span>${trashItems.length} itens</span>
      </div>
      <div class="window-body">
        <div class="trash-list">
          ${trashItems.map(item => `
            <article class="trash-item">
              <div class="trash-item-head">
                <span>${esc(item.name)}</span>
                <span class="tag">${esc(item.tag)}</span>
              </div>
              <p>${esc(item.desc)}</p>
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
