/* Conteúdo usado pela janela do RiseUp e pela página riseup.html. */
import { esc } from '../core/html.js';
import { profile } from '../data/profile.js';
import { riseup } from '../data/riseup.js';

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
          <span class="tag tag--accent">${esc(r.program)}</span>
          <span class="tag tag--amber">Código privado · sem demo online</span>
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
          <small>Parceria</small>
          <strong>Back-end com Guilherme Rabello</strong>
        </div>
      </div>

      <section class="case-block">
        <span class="section-label">01 / Problema</span>
        <h2>Organizar a operação real em um único lugar</h2>
        <p>${esc(r.problem)}</p>
      </section>

      <section class="case-block">
        <span class="section-label">02 / Minha atuação real</span>
        <h2>O que eu construí e revisei na equipe</h2>
        <ul class="case-bullets">
          ${r.contributions.map(item => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </section>

      <section class="case-block">
        <span class="section-label">03 / Arquitetura em alto nível</span>
        <h2>Fluxo entre interface, API, banco e IA</h2>
        <div class="arch-diagram" aria-label="Diagrama conceitual: React e TypeScript enviam requisições para FastAPI em Python, que conversa com MySQL e Google Gemini">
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
        <p style="font-size:0.84rem;color:var(--muted);">Diagrama conceitual sem endpoints, credenciais nem trechos de código privado.</p>
      </section>

      <section class="case-block">
        <span class="section-label">04 / Verificação e qualidade</span>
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
        <span class="section-label">05 / Módulos da plataforma</span>
        <h2>${hasScreens ? 'Telas com dados fictícios' : 'O que a plataforma cobre'}</h2>
        <div class="case-callout">${esc(r.privacyNote)}${hasScreens ? ` ${esc(r.screensNote)}` : ''}</div>
        <div class="gallery-grid">${screensHtml}</div>
      </section>

      <section class="case-block">
        <span class="section-label">06 / Principais aprendizados</span>
        <ul class="case-bullets">
          ${r.learnings.map(item => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </section>

      <footer class="case-actions-footer">
        ${standalone
          ? `<a class="btn btn-primary" href="index.html">← Voltar para a Área de Trabalho</a>`
          : `<a class="btn" href="riseup.html" target="_blank" rel="noreferrer">Abrir link compartilhável ↗</a>`}
        <button type="button" class="btn${standalone ? '' : ' btn-primary'}" data-copy-email>Copiar e-mail para conversar</button>
        <a class="btn" href="${esc(profile.linkedin)}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
      </footer>
    </div>
  `;
}

/* Liga os botões e o zoom das capturas; se um arquivo falhar, fica só a descrição do módulo. */
export function connectRiseUpContent(rootEl, { copyEmail, openLightbox }) {
  rootEl.querySelectorAll('.gallery-media').forEach(box => {
    const img = box.querySelector('img');
    img.addEventListener('error', () => box.remove(), { once: true });
    box.querySelector('.gallery-zoom').addEventListener('click', () => {
      openLightbox(img.currentSrc || img.src, box.dataset.screenTitle, box.dataset.screenDesc);
    });
  });

  rootEl.querySelectorAll('[data-copy-email]').forEach(btn => {
    btn.addEventListener('click', copyEmail);
  });
}
