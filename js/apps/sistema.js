import { esc } from '../core/html.js';
import { themes } from '../data/themes.js';

export default {
  id: 'sistema',
  hash: 'sistema',
  icon: 'sistema',
  title: 'Sobre este computador',
  shortTitle: 'Sistema',
  width: 480,
  height: 410,
  render(container, { setTheme, getTheme }) {
    const current = getTheme();
    container.innerHTML = `
      <div class="about-stack">
        <div class="readme-top">
          <div class="ds-monogram" aria-hidden="true">DS<span>.</span></div>
          <div>
            <h2 style="margin:0;font-size:1.3rem;">DaviOS v2.0</h2>
            <p style="color:var(--accent);font-size:0.85rem;">HTML semântico + CSS + JavaScript puro</p>
          </div>
        </div>
        <div class="timeline-list">
          <div class="timeline-item">
            <div class="timeline-item-head"><strong>Filosofia</strong><span>Sem bloat</span></div>
            <p>Zero framework pesado, zero build obrigatório, acessível por teclado e pensado para abrir rápido no app do LinkedIn.</p>
          </div>
          <div class="timeline-item">
            <div class="timeline-item-head"><strong>Próximo projeto no roadmap</strong><span>Em planejamento</span></div>
            <p>StatusPulse — monitor em Python/FastAPI para acompanhar o uptime das demos públicas e evitar links 404.</p>
          </div>
        </div>
        <div>
          <span class="section-label">Tema do desktop</span>
          <div class="theme-swatches">
            ${themes.map(t => `
              <button type="button" class="theme-swatch${current === t.id ? ' is-active' : ''}" data-pick-theme="${t.id}">
                <i style="background:${t.dot}"></i><span>${esc(t.label)}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;
    container.querySelectorAll('[data-pick-theme]').forEach(btn => {
      btn.addEventListener('click', () => {
        setTheme(btn.dataset.pickTheme);
        container.querySelectorAll('[data-pick-theme]').forEach(b => {
          b.classList.toggle('is-active', b.dataset.pickTheme === btn.dataset.pickTheme);
        });
      });
    });
  }
};
