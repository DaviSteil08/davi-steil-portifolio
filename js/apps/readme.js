import { esc } from '../core/html.js';
import { profile } from '../data/profile.js';

export default {
  id: 'readme',
  hash: 'inicio',
  icon: 'readme',
  title: 'LEIA-ME.txt — Davi Steil',
  shortTitle: 'LEIA-ME',
  desktopIcon: { label: 'LEIA-ME.txt', tone: 'tone-accent' },
  width: 610,
  height: 510,
  position: (w, h, width, height) => ({
    left: Math.max(132, Math.round((w - width - 340) * 0.42) + 100),
    top: Math.max(28, Math.round((h - height) * 0.42))
  }),
  render(container, { openApp, copyEmail }) {
    container.innerHTML = `
      <div class="readme-hero">
        <div class="readme-top">
          <div class="ds-monogram" aria-hidden="true">DS<span>.</span></div>
          <div class="readme-identity">
            <h1>Davi Steil</h1>
            <p class="readme-role">${esc(profile.role)}</p>
          </div>
        </div>

        <p class="readme-pitch">
          Estudante de Ciência da Computação na UCB. <strong>${esc(profile.goal)}</strong>
          No meu projeto em equipe (RiseUp), integrei Google Gemini com FastAPI e MySQL e apoiei a segurança do back-end.
        </p>

        <div class="readme-highlights">
          <div class="highlight-cell">
            <small>Projeto Access</small>
            <strong>2º lugar / 10 finalistas</strong>
          </div>
          <div class="highlight-cell">
            <small>Residência</small>
            <strong>UCB + Porto Digital</strong>
          </div>
          <div class="highlight-cell">
            <small>Idioma</small>
            <strong>Inglês B2 (Cambridge)</strong>
          </div>
        </div>

        <div class="readme-actions">
          <button type="button" class="btn btn-primary" data-go="projetos">Ver Projetos</button>
          <button type="button" class="btn" data-go="riseup">Caso RiseUp</button>
          <button type="button" class="btn" data-go="curriculo">Currículo</button>
          <button type="button" class="btn" data-copy-email>Copiar e-mail</button>
        </div>

        <div class="readme-footer">
          <span><i class="status-dot" aria-hidden="true"></i> Disponível para estágio e júnior</span>
          <span>${esc(profile.location)} · arraste as janelas ou abra o Terminal</span>
        </div>
      </div>
    `;
    container.querySelectorAll('[data-go]').forEach(btn => {
      btn.addEventListener('click', () => openApp(btn.dataset.go));
    });
    container.querySelector('[data-copy-email]').addEventListener('click', copyEmail);
  }
};
