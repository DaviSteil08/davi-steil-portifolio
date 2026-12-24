import { esc } from '../core/html.js';
import { monogram } from '../data/icons.js';
import { courses, experiences, profile } from '../data/profile.js';
import { connectActions } from './actions.js';

/** @type {import('../types').App} */
export default {
  id: 'sobre',
  hash: 'sobre',
  icon: 'sobre',
  tone: 'terra',
  title: 'Sobre mim',
  shortTitle: 'Sobre',
  description: 'Formação, experiências e cursos',
  keywords: 'quem sou bio ucb faculdade universidade residencia access monitoria ingles',
  desktopIcon: 'Sobre mim',
  pinned: true,
  width: 760,
  height: 560,
  render(container, system) {
    container.innerHTML = `
      <div class="about">
        <aside class="badge">
          <div class="badge-mark">${monogram}</div>
          <h3>${esc(profile.fullName)}</h3>
          <p>${esc(profile.role)}</p>
          <dl>
            <div><dt>Curso</dt><dd>Ciência da Computação, UCB</dd></div>
            <div><dt>Cidade</dt><dd>${esc(profile.location)}</dd></div>
            <div><dt>Idioma</dt><dd>${esc(profile.english)}</dd></div>
            <div><dt>Busco</dt><dd>Estágio ou vaga júnior</dd></div>
          </dl>
        </aside>

        <div class="stack">
          <section>
            <h3 class="lead">Gosto de entender como as coisas funcionam por trás da tela.</h3>
            <p class="text">
              Meu foco é <strong>back-end</strong>: APIs, banco de dados, integração com IA e segurança.
              Também construo interfaces, para entregar o projeto completo.
            </p>
            <div class="actions">
              <button type="button" class="btn btn-sm" data-open="competencias">Ver competências</button>
              <button type="button" class="btn btn-sm" data-open="curriculo">Currículo</button>
            </div>
          </section>

          <section>
            <h3 class="heading">Formação e experiências</h3>
            <ol class="timeline">
              <li>
                <p class="meta">Em andamento</p>
                <h4>${esc(profile.education)}</h4>
                <p class="text">Base em lógica de programação (C), estruturação de software, projetos em equipe e inclusão digital.</p>
              </li>
              ${experiences.map(({ title, period, desc }) => `
                <li>
                  <p class="meta">${esc(period)}</p>
                  <h4>${esc(title)}</h4>
                  <p class="text">${esc(desc)}</p>
                </li>
              `).join('')}
            </ol>
          </section>

          <section>
            <h3 class="heading">Cursos e idiomas</h3>
            <ul class="rows">
              ${courses.map(({ name, org, status }) => `
                <li><strong>${esc(name)}</strong><span>${esc(org)}</span><em>${esc(status)}</em></li>
              `).join('')}
            </ul>
          </section>
        </div>
      </div>
    `;
    connectActions(container, system);
  }
};
