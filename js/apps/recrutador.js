import { esc } from '../core/html.js';
import { profile, skills, experiences } from '../data/profile.js';
import { projects } from '../data/projects.js';

export default {
  id: 'recrutador',
  hash: 'lista',
  icon: 'lista',
  title: 'Modo Recrutador — Resumo em 30s',
  shortTitle: 'Resumo',
  width: 820,
  height: 580,
  startMaximized: true,
  render(container, { openApp, closeApp, copyEmail }) {
    container.innerHTML = `
      <div class="recruiter-view">
        <div class="recruiter-header">
          <div>
            <h2>${esc(profile.fullName)} — Back-end (Estágio / Júnior)</h2>
            <p style="margin:4px 0 0;font-size:0.9rem;color:var(--muted);">${esc(profile.education)} · ${esc(profile.location)} · ${esc(profile.english)}</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-copy-email>Copiar e-mail</button>
            <a class="btn btn-sm" href="${esc(profile.resumePath)}" target="_blank" rel="noreferrer">Currículo (A4/PDF) ↗</a>
            <a class="btn btn-sm" href="${esc(profile.linkedin)}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          </div>
        </div>

        <section class="recruiter-section">
          <h3>Projetos principais</h3>
          ${projects.map(proj => `
            <div class="recruiter-row">
              <div class="project-info-head">
                <strong>${esc(proj.title)}</strong>
                <span class="tag">${esc(proj.badge)}</span>
              </div>
              <p style="margin:6px 0;font-size:0.88rem;color:var(--ink-secondary);">${esc(proj.summary)}</p>
              <div class="project-actions">
                ${proj.type === 'case-study'
                  ? `<button type="button" class="btn btn-sm btn-primary" data-go="riseup">Abrir estudo de caso</button>`
                  : `<a class="btn btn-sm btn-primary" href="${esc(proj.demoUrl)}" target="_blank" rel="noreferrer">Demo ↗</a>
                     <a class="btn btn-sm" href="${esc(proj.repoUrl)}" target="_blank" rel="noreferrer">GitHub ↗</a>`}
              </div>
            </div>
          `).join('')}
        </section>

        <section class="recruiter-section">
          <h3>Destaques &amp; experiência</h3>
          ${experiences.map(exp => `
            <div class="recruiter-row">
              <div class="timeline-item-head">
                <strong>${esc(exp.title)}</strong>
                <span>${esc(exp.period)}</span>
              </div>
              <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">${esc(exp.desc)}</p>
            </div>
          `).join('')}
        </section>

        <section class="recruiter-section">
          <h3>Stack</h3>
          <div class="tag-row">
            ${skills.flatMap(s => s.items).map(i => `<span class="tag">${esc(i)}</span>`).join('')}
          </div>
        </section>

        <div class="project-actions">
          <button type="button" class="btn btn-sm" data-back-desktop>← Voltar para a experiência de PC interativo</button>
        </div>
      </div>
    `;
    container.querySelector('[data-copy-email]').addEventListener('click', copyEmail);
    container.querySelectorAll('[data-go]').forEach(btn => {
      btn.addEventListener('click', () => openApp(btn.dataset.go));
    });
    container.querySelector('[data-back-desktop]').addEventListener('click', () => {
      closeApp('recrutador');
    });
  }
};
