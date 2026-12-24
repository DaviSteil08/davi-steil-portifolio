import { esc } from '../core/html.js';
import { profile } from '../data/profile.js';

export default {
  id: 'contato',
  hash: 'contato',
  icon: 'contato',
  title: 'Contato — Vamos conversar',
  shortTitle: 'Contato',
  desktopIcon: { label: 'Contato', tone: 'tone-amber' },
  pinned: true,
  width: 540,
  height: 410,
  render(container, { copyEmail }) {
    container.innerHTML = `
      <div class="contact-box">
        <div>
          <span class="section-label">Canais diretos</span>
          <h2 style="margin:0;font-family:var(--font-display);font-size:1.45rem;letter-spacing:-0.03em;">Vamos construir algo bem feito?</h2>
          <p style="margin:6px 0 0;font-size:0.9rem;color:var(--ink-secondary);">
            Aberto a conversas sobre oportunidades de <strong>estágio</strong> ou <strong>vaga júnior</strong> em desenvolvimento de software, especialmente back-end.
          </p>
        </div>

        <div class="contact-email-card">
          <div>
            <small class="section-label" style="margin-bottom:2px;">E-mail</small>
            <code>${esc(profile.email)}</code>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-primary btn-sm" data-copy-email>Copiar</button>
            <a class="btn btn-sm" href="mailto:${esc(profile.email)}">Enviar ↗</a>
          </div>
        </div>

        <div class="contact-links-grid">
          <a class="contact-tile" href="${esc(profile.linkedin)}" target="_blank" rel="noreferrer">
            <strong>LinkedIn ↗</strong>
            <span>/in/davi-steil</span>
          </a>
          <a class="contact-tile" href="${esc(profile.github)}" target="_blank" rel="noreferrer">
            <strong>GitHub ↗</strong>
            <span>@DaviSteil08</span>
          </a>
        </div>

        <div class="privacy-note">
          Sem telefone exposto publicamente para evitar spam. Se quiser marcar uma conversa rápida, me chame por e-mail ou LinkedIn!
        </div>
      </div>
    `;
    container.querySelector('[data-copy-email]').addEventListener('click', copyEmail);
  }
};
