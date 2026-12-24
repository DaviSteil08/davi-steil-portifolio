import { closest } from '../core/dom.js';
import { esc, externalLink } from '../core/html.js';
import { experiences, profile, skills } from '../data/profile.js';
import { projects } from '../data/projects.js';
import { connectActions } from './actions.js';

/** @type {import('../types').App} */
export default {
  id: 'recrutador',
  hash: 'lista',
  icon: 'lista',
  tone: 'ipe',
  title: 'Modo Recrutador',
  shortTitle: 'Modo Recrutador',
  description: 'Tudo em uma página, para leitura rápida',
  keywords: 'resumo lista rh recrutamento',
  width: 820,
  height: 580,
  startMaximized: true,
  render(container, system) {
    container.innerHTML = `
      <div class="recruiter">
        <header>
          <div>
            <h3 class="lead">${esc(profile.fullName)}</h3>
            <p class="text"><strong>${esc(profile.role)}</strong> · Estágio ou vaga júnior</p>
            <p class="text">${esc(profile.education)} · ${esc(profile.location)} · ${esc(profile.english)}</p>
          </div>
          <div class="actions">
            <button type="button" class="btn btn-primary" data-copy-email>Copiar e-mail</button>
            ${externalLink(profile.resumePdfPath, 'Currículo (PDF)', 'btn')}
            ${externalLink(profile.linkedin, 'LinkedIn', 'btn')}
          </div>
        </header>

        <section>
          <h3 class="heading">Projetos</h3>
          <div class="recruiter-projects">
            ${projects.map(project => `
              <article>
                <h4>${esc(project.title)}</h4>
                <p class="meta">${project.kind === 'equipe' ? 'Em equipe' : 'Individual'} · ${esc(project.status)}</p>
                <p class="text">${esc(project.summary)}</p>
                <div class="actions">
                  <button type="button" class="btn btn-sm" data-project="${esc(project.id)}">Estudo de caso</button>
                  ${project.links.demo ? externalLink(project.links.demo, 'Demo') : ''}
                  ${project.links.repo ? externalLink(project.links.repo, 'Código') : ''}
                </div>
              </article>
            `).join('')}
          </div>
        </section>

        <div class="recruiter-columns">
          <section>
            <h3 class="heading">Experiências</h3>
            <ol class="timeline">
              ${experiences.map(({ title, period, desc }) => `
                <li><p class="meta">${esc(period)}</p><h4>${esc(title)}</h4><p class="text">${esc(desc)}</p></li>
              `).join('')}
            </ol>
          </section>
          <section>
            <h3 class="heading">Tecnologias</h3>
            <dl class="stack-list">
              ${skills.map(({ group, items }) => `<div><dt>${esc(group)}</dt><dd>${esc(items.map(item => item.name).join(', '))}</dd></div>`).join('')}
            </dl>
          </section>
        </div>

        <button type="button" class="btn btn-sm" data-leave>Ir para a área de trabalho</button>
      </div>
    `;
    connectActions(container, system);
    container.addEventListener('click', event => {
      if (closest(event, '[data-leave]')) system.closeApp('recrutador');
    });
  }
};
