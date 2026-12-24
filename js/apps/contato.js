import { esc, externalLink } from '../core/html.js';
import { monogram } from '../data/icons.js';
import { profile } from '../data/profile.js';
import { connectActions } from './actions.js';

/* Assuntos prontos: abrem o e-mail de quem visita com a mensagem iniciada. */
const SUBJECTS = [
  { label: 'Vaga de estágio', subject: 'Vaga de estágio', body: 'Olá, Davi! Vi seu portfólio e gostaria de falar sobre uma vaga de estágio em ' },
  { label: 'Vaga júnior', subject: 'Vaga júnior', body: 'Olá, Davi! Vi seu portfólio e gostaria de falar sobre uma vaga júnior em ' },
  { label: 'Conversar sobre um projeto', subject: 'Seu portfólio', body: 'Olá, Davi! Vi seu portfólio e gostaria de saber mais sobre o projeto ' }
];

/** @type {(subject: string, body: string) => string} */
const mailto = (subject, body) => `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

/** @type {import('../types').App} */
export default {
  id: 'contato',
  hash: 'contato',
  icon: 'contato',
  tone: 'ceu',
  title: 'Contato',
  shortTitle: 'Contato',
  description: 'E-mail, LinkedIn e GitHub',
  keywords: 'falar mensagem recrutador vaga estagio junior email mail',
  desktopIcon: 'Contato',
  pinned: true,
  width: 580,
  height: 500,
  render(container, system) {
    container.innerHTML = `
      <div class="stack">
        <div class="business-card">
          <div class="business-card-mark">${monogram}</div>
          <div>
            <h3>${esc(profile.name)}</h3>
            <p>${esc(profile.role)}</p>
          </div>
          <p class="business-card-email">${esc(profile.email)}</p>
        </div>

        <div class="actions">
          <button type="button" class="btn btn-primary" data-copy-email>Copiar e-mail</button>
          ${externalLink(profile.linkedin, 'LinkedIn', 'btn')}
          ${externalLink(profile.github, 'GitHub', 'btn')}
        </div>

        <section>
          <h3 class="heading">Começar um e-mail sobre</h3>
          <div class="actions">
            ${SUBJECTS.map(({ label, subject, body }) => `<a class="btn btn-sm" href="${esc(mailto(subject, body))}">${esc(label)}</a>`).join('')}
          </div>
        </section>

        <p class="hint">Por privacidade, meu telefone não fica público. Posso informar por e-mail ou LinkedIn.</p>
      </div>
    `;
    connectActions(container, system);
  }
};
