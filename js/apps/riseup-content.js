/* Conteúdo usado pela janela do RiseUp e pela página riseup.html. */
import { find, findAll } from '../core/dom.js';
import { esc, externalLink } from '../core/html.js';
import { profile } from '../data/profile.js';
import { riseup } from '../data/riseup.js';
import { connectActions } from './actions.js';

/** @param {{ standalone: boolean }} options */
export function renderRiseUpContent({ standalone }) {
  const r = riseup;
  const hasScreens = r.screens.some(s => s.ready);

  const screensHtml = r.screens.map(s => `
    <figure class="gallery-card${s.wide ? ' gallery-card--wide' : ''}">
      ${s.ready ? `
      <div class="gallery-media" data-screen-title="${esc(s.title)}" data-screen-desc="${esc(s.desc)}">
        <button type="button" class="gallery-zoom" aria-label="Ampliar ${esc(s.title)}">
          <img src="${esc(s.file)}" alt="${esc(s.desc)}" loading="lazy">
        </button>
      </div>` : ''}
      <figcaption class="gallery-caption">
        <strong>${esc(s.title)}</strong>
        <p>${esc(s.desc)}</p>
      </figcaption>
    </figure>
  `).join('');

  return `
    <div class="case-content">
      <header>
        <div class="case-top-badges">
          <span class="tag">${esc(r.program)}</span>
          <span class="tag">Código privado · sem demo online</span>
          <span class="tag">${esc(r.period)}</span>
        </div>
        ${standalone
          ? `<h1 class="case-hero-title">${esc(r.title)}</h1>`
          : `<h3 class="case-hero-title">${esc(r.title)}</h3>`}
        <p class="case-subtitle">${esc(r.overview)}</p>
      </header>

      <div class="case-meta-grid">
        <div class="case-meta-card">
          <small>Meu foco</small>
          <strong>IA (Gemini) + back-end &amp; segurança</strong>
        </div>
        <div class="case-meta-card">
          <small>Banco de dados</small>
          <strong>${esc(r.database)}</strong>
        </div>
        <div class="case-meta-card">
          <small>Stack</small>
          <strong>Python · FastAPI · React/TS</strong>
        </div>
        <div class="case-meta-card">
          <small>Formato</small>
          <strong>Projeto em equipe</strong>
        </div>
      </div>

      <section class="case-block">
        <p class="meta">Problema</p>
        <h2>Organizar a operação real em um único lugar</h2>
        <p>${esc(r.problem)}</p>
      </section>

      <section class="case-block">
        <p class="meta">Minha atuação</p>
        <h2>O que eu construí e revisei na equipe</h2>
        <ul class="case-bullets">
          ${r.contributions.map(item => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </section>

      <section class="case-block">
        <p class="meta">Arquitetura</p>
        <h2>Fluxo entre interface, API, banco e IA</h2>
        <div class="arch-diagram" role="img" aria-label="Diagrama conceitual: React e TypeScript enviam requisições para FastAPI em Python, que conversa com MySQL e Google Gemini">
          <div class="arch-node">
            <strong>Interface Web</strong>
            <span>React · TypeScript</span>
          </div>
          <div class="arch-arrow" aria-hidden="true">→</div>
          <div class="arch-node">
            <strong>API Back-end</strong>
            <span>Python · FastAPI · Segurança</span>
          </div>
          <div class="arch-arrow" aria-hidden="true">→</div>
          <div class="arch-node">
            <strong>Dados &amp; IA</strong>
            <span>MySQL + Google Gemini</span>
          </div>
        </div>
        <p class="hint">Diagrama conceitual sem endpoints, credenciais nem trechos de código privado.</p>
      </section>

      <section class="case-block">
        <p class="meta">Verificação</p>
        <h2>Evidência do estado testado localmente</h2>
        <div class="qa-strip">
          ${r.qaHighlights.map(q => `
            <div class="qa-card">
              <strong>${esc(q.value)}</strong>
              <span>${esc(q.label)}</span>
            </div>
          `).join('')}
        </div>
      </section>

      <section class="case-block">
        <p class="meta">Módulos</p>
        <h2>${hasScreens ? 'Telas com dados fictícios' : 'O que a plataforma cobre'}</h2>
        <div class="case-callout">${esc(r.privacyNote)}${hasScreens ? ` ${esc(r.screensNote)}` : ''}</div>
        <div class="gallery-grid">${screensHtml}</div>
      </section>

      <section class="case-block">
        <h2>Principais aprendizados</h2>
        <ul class="case-bullets">
          ${r.learnings.map(item => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </section>

      <footer class="case-actions-footer">
        ${standalone
          ? `<a class="btn btn-primary" href="index.html">← Voltar para a Área de Trabalho</a>`
          : externalLink('riseup.html', 'Abrir link compartilhável', 'btn')}
        <button type="button" class="btn${standalone ? '' : ' btn-primary'}" data-copy-email>Copiar e-mail para conversar</button>
        ${externalLink(profile.linkedin, 'LinkedIn', 'btn')}
      </footer>
    </div>
  `;
}

/**
 * Liga os botões e o zoom das capturas; se um arquivo falhar, fica só a descrição do módulo.
 * @param {HTMLElement} container
 * @param {Pick<import('../types').System, 'copyEmail' | 'openLightbox'>} system
 */
export function connectRiseUpContent(container, system) {
  findAll('.gallery-media', container).forEach(box => {
    const img = /** @type {HTMLImageElement} */ (find('img', box));
    img.addEventListener('error', () => box.remove(), { once: true });
    find('.gallery-zoom', box).addEventListener('click', () => {
      system.openLightbox(img.currentSrc || img.src, box.dataset.screenTitle ?? '', box.dataset.screenDesc ?? '');
    });
  });
  connectActions(container, system);
}
