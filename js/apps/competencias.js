/* Competências ligadas às provas: cada tecnologia mostra os projetos que a usam,
   ou onde foi estudada. Não há notas nem níveis. */
import { esc } from '../core/html.js';
import { skills } from '../data/profile.js';
import { projectsWith } from '../data/projects.js';
import { connectActions } from './actions.js';

/** @param {{ name: string, note?: string }} skill */
const renderEvidence = ({ name, note }) => {
  const used = projectsWith(name);
  return used.length
    ? used.map(({ id, shortTitle }) => `<button type="button" class="proof" data-project="${esc(id)}">${esc(shortTitle)}</button>`).join('')
    : `<span class="proof-note">${esc(note ?? '')}</span>`;
};

/** @type {import('../types').App} */
export default {
  id: 'competencias',
  hash: 'competencias',
  icon: 'competencias',
  tone: 'mata',
  title: 'Competências',
  shortTitle: 'Competências',
  description: 'Tecnologias e onde usei cada uma',
  keywords: 'skills habilidades stack tecnologias linguagens ferramentas',
  desktopIcon: 'Competências',
  pinned: true,
  width: 760,
  height: 560,
  render(container, system) {
    container.innerHTML = `
      <div class="stack">
        <div>
          <h3 class="lead">Cada tecnologia, com a prova ao lado.</h3>
          <p class="text">Abra o projeto e veja como ela foi usada.</p>
        </div>
        <div class="skill-groups">
          ${skills.map(({ group, items }) => `
            <section class="skill-group">
              <h3 class="heading">${esc(group)}</h3>
              <ul>${items.map(skill => `<li><strong>${esc(skill.name)}</strong><span class="proofs">${renderEvidence(skill)}</span></li>`).join('')}</ul>
            </section>
          `).join('')}
        </div>
      </div>
    `;
    connectActions(container, system);
  }
};
