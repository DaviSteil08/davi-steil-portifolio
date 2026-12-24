import { esc } from '../core/html.js';
import { profile } from '../data/profile.js';

export default {
  id: 'curriculo',
  hash: 'curriculo',
  icon: 'curriculo',
  title: 'Curriculo_Davi_Steil.pdf',
  shortTitle: 'Currículo',
  desktopIcon: { label: 'Curriculo.pdf', tone: 'tone-accent' },
  width: 680,
  height: 540,
  flush: true,
  render(container, { copyEmail }) {
    container.innerHTML = `
      <div class="explorer-bar">
        <div class="explorer-path">~/Documentos/<b>Curriculo_Davi_Steil.pdf</b></div>
        <span>Versão pública (sem telefone)</span>
      </div>
      <div class="window-body">
        <div class="about-stack">
          <div class="contact-email-card">
            <div>
              <strong style="display:block;font-family:var(--font-display);font-size:1.1rem;">Currículo em uma página A4</strong>
              <span style="font-size:0.84rem;color:var(--muted);">PDF com texto selecionável, pronto para enviar ou imprimir.</span>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <a class="btn btn-primary btn-sm" href="${esc(profile.resumePdfPath)}" target="_blank" rel="noreferrer">Abrir PDF ↗</a>
              <a class="btn btn-sm" href="${esc(profile.resumePath)}" target="_blank" rel="noreferrer">Versão web ↗</a>
              <button type="button" class="btn btn-sm" data-copy-email>Copiar e-mail</button>
            </div>
          </div>

          <div class="privacy-note">
            Por privacidade, o número de telefone não aparece na versão pública deste portfólio nem no currículo público online. Contato direto por e-mail ou LinkedIn.
          </div>

          <div class="timeline-list">
            <div class="timeline-item">
              <div class="timeline-item-head"><strong>Objetivo</strong><span>Estágio / Júnior</span></div>
              <p>Desenvolvimento de Software com foco em Back-end (Python, FastAPI, MySQL e integração com IA).</p>
            </div>
            <div class="timeline-item">
              <div class="timeline-item-head"><strong>Destaque</strong><span>2º / 10</span></div>
              <p>${esc(profile.award)}.</p>
            </div>
            <div class="timeline-item">
              <div class="timeline-item-head"><strong>Qualidade &amp; testes</strong><span>Pytest</span></div>
              <p>RiseUp com 8 testes aprovados, checagem de tipos e build limpo em ambiente local.</p>
            </div>
            <div class="timeline-item">
              <div class="timeline-item-head"><strong>Idiomas</strong><span>B2</span></div>
              <p>${esc(profile.english)}.</p>
            </div>
          </div>
        </div>
      </div>
    `;
    container.querySelector('[data-copy-email]').addEventListener('click', copyEmail);
  }
};
