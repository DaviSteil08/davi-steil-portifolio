import { esc } from '../core/html.js';
import { projects } from '../data/projects.js';

export default {
  id: 'projetos',
  hash: 'projetos',
  icon: 'projetos',
  title: 'Explorador — ~/Projetos/',
  shortTitle: 'Projetos',
  desktopIcon: { label: 'Projetos/', tone: 'tone-amber' },
  pinned: true,
  width: 780,
  height: 540,
  flush: true,
  render(container, { openApp }) {
    const cards = projects.map(proj => {
      const isCase = proj.type === 'case-study';
      const visualContent = proj.id === 'retrosound'
        ? `<span class="thumb-top">33⅓ RPM · VINIL</span><span class="thumb-main">RetroSound</span><span class="thumb-vinyl" aria-hidden="true"></span>`
        : proj.id === 'weather'
          ? `<span class="thumb-top">OPEN-METEO · CANVAS</span><span class="thumb-main">24° · Clima</span>`
          : `<span class="thumb-top">RESIDÊNCIA · MYSQL · IA</span><span class="thumb-main">RiseUp<br>Dona Cuca</span>`;

      const thumbEl = isCase
        ? `<a href="#riseup" class="project-thumb ${proj.thumbClass}" data-open-riseup tabindex="-1" aria-hidden="true">${visualContent}</a>`
        : `<a href="${esc(proj.demoUrl)}" target="_blank" rel="noreferrer" class="project-thumb ${proj.thumbClass}" tabindex="-1" aria-hidden="true">${visualContent}</a>`;

      const actions = isCase
        ? `<button type="button" class="btn btn-primary btn-sm" data-open-riseup>Ler estudo de caso</button>
           <a class="btn btn-sm" href="riseup.html" target="_blank" rel="noreferrer">Abrir página ↗</a>`
        : `<a class="btn btn-primary btn-sm" href="${esc(proj.demoUrl)}" target="_blank" rel="noreferrer">Ver demo no ar ↗</a>
           <a class="btn btn-sm" href="${esc(proj.repoUrl)}" target="_blank" rel="noreferrer">Código ↗</a>`;

      return `
        <article class="project-card">
          ${thumbEl}
          <div class="project-info">
            <div class="project-info-head">
              <h3>${esc(proj.title)}</h3>
              <span class="tag${isCase ? ' tag--amber' : ' tag--accent'}">${esc(proj.period)}</span>
            </div>
            <p>${esc(proj.summary)}</p>
            <div class="tag-row">
              ${proj.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
            </div>
            <div class="project-actions">${actions}</div>
          </div>
        </article>
      `;
    }).join('');

    container.innerHTML = `
      <div class="explorer-bar">
        <div class="explorer-path">~/DaviSteil/<b>Projetos</b></div>
        <span>1 projeto em equipe · 2 projetos próprios</span>
      </div>
      <div class="window-body">
        <div class="projects-grid">${cards}</div>
      </div>
    `;

    container.querySelectorAll('[data-open-riseup]').forEach(el => {
      el.addEventListener('click', e => {
        e.preventDefault();
        openApp('riseup');
      });
    });
  }
};
