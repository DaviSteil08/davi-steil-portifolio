import { esc } from '../core/html.js';
import { profile, skills, experiences, courses } from '../data/profile.js';

export default {
  id: 'sobre',
  hash: 'sobre',
  icon: 'sobre',
  title: 'Sobre_Mim.md — Competências',
  shortTitle: 'Sobre',
  desktopIcon: { label: 'Sobre & Stack', tone: 'tone-info' },
  pinned: true,
  width: 680,
  height: 540,
  render(container) {
    container.innerHTML = `
      <div class="about-stack">
        <div>
          <span class="section-label">Quem sou</span>
          <h2>Gosto de entender como as coisas funcionam por trás da tela.</h2>
          <p style="margin-top:8px;">
            Sou ${esc(profile.fullName)}, estudante de Ciência da Computação em Brasília. Meu foco principal é <strong>back-end</strong> — APIs, banco de dados, integração com IA e segurança — mas também construo interfaces limpas para entregar o projeto completo.
          </p>
        </div>

        <div>
          <span class="section-label">Competências técnicas</span>
          <div class="skills-columns">
            ${skills.map(s => `
              <div class="skill-group">
                <h3>${esc(s.group)}</h3>
                <div class="tag-row">${s.items.map(i => `<span class="tag">${esc(i)}</span>`).join('')}</div>
              </div>
            `).join('')}
          </div>
        </div>

        <div>
          <span class="section-label">Experiências &amp; formação</span>
          <div class="timeline-list">
            <div class="timeline-item">
              <div class="timeline-item-head">
                <strong>${esc(profile.education)}</strong>
                <span>Em andamento</span>
              </div>
              <p>Base em lógica de programação (C), estruturação de software, projetos em equipe e inclusão digital.</p>
            </div>
            ${experiences.map(exp => `
              <div class="timeline-item">
                <div class="timeline-item-head">
                  <strong>${esc(exp.title)}</strong>
                  <span>${esc(exp.period)}</span>
                </div>
                <p>${esc(exp.desc)}</p>
              </div>
            `).join('')}
          </div>
        </div>

        <div>
          <span class="section-label">Cursos &amp; idiomas</span>
          <div class="timeline-list">
            ${courses.map(c => `
              <div class="timeline-item">
                <div class="timeline-item-head">
                  <strong>${esc(c.name)} — ${esc(c.org)}</strong>
                  <span>${esc(c.status)}</span>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;
  }
};
