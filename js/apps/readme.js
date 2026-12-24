import { esc } from '../core/html.js';
import { projects } from '../data/projects.js';
import { connectActions } from './actions.js';
import { renderCover } from './project-cover.js';

/** @type {import('../types').App} */
export default {
  id: 'readme',
  hash: 'inicio',
  icon: 'readme',
  tone: 'cobalt',
  title: 'LEIA-ME',
  shortTitle: 'LEIA-ME',
  description: 'Resumo em 30 segundos',
  keywords: 'inicio apresentacao resumo comece',
  desktopIcon: 'LEIA-ME',
  width: 584,
  height: 560,
  position: (w, h, width, height) => ({
    left: Math.min(Math.max(216, Math.round((w - width) * 0.3)), Math.max(216, w - 480 - width)),
    top: Math.round((h - height) * 0.42)
  }),
  render(container, system) {
    container.innerHTML = `
      <div class="stack readme">
        <div>
          <h3 class="lead">Construo o que roda por trás da tela.</h3>
          <p class="text">
            Sou <strong>Davi Steil</strong>, estudante de Ciência da Computação na UCB, com foco em back-end.
            No RiseUp, projeto em equipe, integrei o Google Gemini com FastAPI e MySQL e apoiei a segurança do back-end.
          </p>
        </div>

        <dl class="facts">
          <div class="fact"><dt>Projeto Access</dt><dd>2º lugar / 10 finalistas</dd></div>
          <div class="fact"><dt>Residência</dt><dd>UCB + Porto Digital</dd></div>
          <div class="fact"><dt>Idioma</dt><dd>Inglês B2 (Cambridge)</dd></div>
        </dl>

        <section>
          <h3 class="heading">Três projetos para ver agora</h3>
          <div class="shelf">
            ${projects.map(project => `
              <button type="button" class="shelf-item" data-project="${esc(project.id)}">
                ${renderCover(project)}
                <strong>${esc(project.shortTitle)}</strong>
                <small>${esc(project.tags.slice(0, 2).join(' · '))}</small>
              </button>
            `).join('')}
          </div>
        </section>

        <div class="actions">
          <button type="button" class="btn btn-primary" data-open="projetos">Ver projetos</button>
          <button type="button" class="btn" data-open="curriculo">Currículo</button>
          <button type="button" class="btn" data-open="contato">Falar comigo</button>
        </div>
      </div>
    `;
    connectActions(container, system);
  }
};
