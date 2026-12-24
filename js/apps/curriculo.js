import { esc, externalLink } from '../core/html.js';
import { profile } from '../data/profile.js';
import { connectActions } from './actions.js';

/** @type {import('../types').App} */
export default {
  id: 'curriculo',
  hash: 'curriculo',
  icon: 'curriculo',
  tone: 'cobalt',
  title: 'Curriculo_Davi_Steil.pdf',
  shortTitle: 'Currículo',
  description: 'PDF de uma página',
  keywords: 'cv resume curriculum baixar download',
  desktopIcon: 'Curriculo.pdf',
  width: 640,
  height: 540,
  render(container, system) {
    container.innerHTML = `
      <div class="stack">
        <div>
          <h3 class="lead">Currículo em uma página A4</h3>
          <p class="text">PDF com texto selecionável, pronto para enviar ou imprimir.</p>
          <div class="actions">
            ${externalLink(profile.resumePdfPath, 'Abrir PDF', 'btn btn-primary')}
            ${externalLink(profile.resumePath, 'Versão web', 'btn')}
            <button type="button" class="btn" data-copy-email>Copiar e-mail</button>
          </div>
        </div>
        <section>
          <h3 class="heading">O que está nele</h3>
          <ul class="rows">
            <li><strong>Objetivo</strong><span>Estágio ou vaga júnior, com foco em back-end (Python, FastAPI, MySQL e integração com IA).</span></li>
            <li><strong>Destaque</strong><span>${esc(profile.award)}.</span></li>
            <li><strong>Testes</strong><span>RiseUp com 8 testes aprovados, checagem de tipos e build limpo em ambiente local.</span></li>
            <li><strong>Formação</strong><span>${esc(profile.education)}.</span></li>
            <li><strong>Idiomas</strong><span>${esc(profile.english)}.</span></li>
          </ul>
        </section>
        <p class="hint">O telefone não aparece na versão pública.</p>
      </div>
    `;
    connectActions(container, system);
  }
};
