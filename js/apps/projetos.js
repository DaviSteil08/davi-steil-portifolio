/* Explorador de projetos: a pasta, com filtro por tecnologia, e o estudo de
   caso de cada um em #projetos/<id>. Tudo vem de data/projects.js. */
/** @import { Project } from '../types' */
import { find } from '../core/dom.js';
import { esc, externalLink } from '../core/html.js';
import { icons } from '../data/icons.js';
import { findProject, projects, projectsWith, projectTags } from '../data/projects.js';
import { connectActions } from './actions.js';
import { renderCover } from './project-cover.js';

const KIND = { equipe: 'Em equipe', individual: 'Individual' };

/** @param {Project} project */
const renderLinks = ({ links }) => [
  links.demo && externalLink(links.demo, 'Ver demo', 'btn btn-primary btn-sm'),
  links.repo && externalLink(links.repo, 'Código'),
  links.page && externalLink(links.page, 'Abrir página')
].filter(Boolean).join('');

/** @param {string[]} tags */
const renderTags = tags => `<ul class="tags" aria-label="Tecnologias">${tags.map(tag => `<li class="tag">${esc(tag)}</li>`).join('')}</ul>`;

/** @param {Project} project */
const renderCard = project => `
  <article class="project-card" data-identity="${esc(project.id)}">
    ${renderCover(project)}
    <div class="project-info">
      <p class="meta">${KIND[project.kind]} · ${esc(project.status)} · ${esc(project.period)}</p>
      <h3>${esc(project.title)}</h3>
      <p class="text">${esc(project.summary)}</p>
      ${renderTags(project.tags)}
      <div class="actions">
        <button type="button" class="btn btn-sm" data-project="${esc(project.id)}">Ler estudo de caso</button>
        ${renderLinks(project)}
      </div>
    </div>
  </article>
`;

/** @param {string} tag */
const renderFolder = tag => `
  <div class="toolbar">
    <span class="path">Projetos</span>
    <label class="filter">Tecnologia
      <select data-filter>
        <option value="">Todas</option>
        ${projectTags.map(item => `<option${item === tag ? ' selected' : ''}>${esc(item)}</option>`).join('')}
      </select>
    </label>
  </div>
  <div class="window-body">
    <p class="sr-only" role="status" data-count></p>
    <div class="projects-grid"></div>
  </div>
`;

/** @param {Project & { study: NonNullable<Project['study']> }} project */
const renderStudy = project => `
  <div class="toolbar">
    <button type="button" class="btn btn-sm btn-ghost" data-up>${icons.voltar} Projetos</button>
    <span class="path">${esc(project.shortTitle)}</span>
  </div>
  <div class="window-body study" data-identity="${esc(project.id)}">
    <header class="study-hero">
      <div>
        <p class="meta">${KIND[project.kind]} · ${esc(project.period)}</p>
        <h3 tabindex="-1">${esc(project.title)}</h3>
        <p>${esc(project.summary)}</p>
        <div class="actions">${renderLinks(project)}</div>
      </div>
      <figure>
        ${renderCover(project)}
        ${project.cover?.note ? `<figcaption>${esc(project.cover.note)}</figcaption>` : ''}
      </figure>
    </header>
    <div class="study-content">
      <section><h4>Contexto</h4><p>${esc(project.study.problem)}</p></section>
      <section><h4>O que faz</h4><ul>${project.study.features.map(item => `<li>${esc(item)}</li>`).join('')}</ul></section>
      <section>
        <h4>Decisões no código</h4>
        <div class="decisions">
          ${project.study.decisions.map(({ title, text }) => `<article><h5>${esc(title)}</h5><p>${esc(text)}</p></article>`).join('')}
        </div>
      </section>
      <section><h4>Tecnologias</h4>${renderTags(project.tags)}</section>
    </div>
  </div>
`;

/** @type {import('../types').App} */
export default {
  id: 'projetos',
  hash: 'projetos',
  icon: 'projetos',
  tone: 'ipe',
  title: 'Projetos',
  shortTitle: 'Projetos',
  description: 'RiseUp, Weather App e RetroSound',
  keywords: 'pasta portfolio trabalhos cases estudos demo codigo',
  desktopIcon: 'Projetos',
  pinned: true,
  width: 860,
  height: 580,
  flush: true,
  render(container, system) {
    let tag = '';

    function showCards() {
      const list = tag ? projectsWith(tag) : projects;
      find('.projects-grid', container).innerHTML = list.map(renderCard).join('');
      find('[data-count]', container).textContent = `${list.length} ${list.length === 1 ? 'projeto' : 'projetos'}`;
    }

    connectActions(container, system);
    container.addEventListener('click', event => {
      if (event.target instanceof Element && event.target.closest('[data-up]')) system.goUp('projetos');
    });
    container.addEventListener('change', event => {
      if (!(event.target instanceof HTMLSelectElement)) return;
      tag = event.target.value;
      showCards();
    });

    /** @param {string} param */
    function show(param) {
      const project = findProject(param);
      if (project?.study) {
        const hadFocus = container.contains(document.activeElement);
        container.innerHTML = renderStudy({ ...project, study: project.study });
        if (hadFocus) find('h3', container).focus({ preventScroll: true });
        return;
      }
      container.innerHTML = renderFolder(tag);
      showCards();
    }

    show('');
    return { show };
  }
};
