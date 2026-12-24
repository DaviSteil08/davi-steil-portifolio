/* Conteúdo de uma janela cujo aplicativo falhou: o visitante ainda tem saída. */
import { profile } from '../data/profile.js';
import { externalLink } from '../core/html.js';
import { connectActions } from './actions.js';

/** @type {(container: HTMLElement, system: import('../types').System) => void} */
export function renderAppError(container, system) {
  container.innerHTML = `
    <div class="stack app-error" role="alert">
      <h3 class="lead">Este aplicativo não abriu.</h3>
      <p class="text">Recarregue a página para tentar de novo. O contato e o currículo continuam disponíveis.</p>
      <div class="actions">
        <button type="button" class="btn btn-primary" data-copy-email>Copiar e-mail</button>
        ${externalLink(profile.resumePdfPath, 'Currículo (PDF)', 'btn')}
      </div>
    </div>
  `;
  connectActions(container, system);
}
