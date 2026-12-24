/* Ações que os aplicativos repetem, ligadas por atributo no HTML:
   data-open="id", data-project="id", data-copy-email e data-reset-layout. */
/** @import { AppId, System } from '../types' */
import { closest } from '../core/dom.js';

/**
 * @param {HTMLElement} container
 * @param {Pick<System, 'copyEmail'> & Partial<System>} system
 */
export function connectActions(container, system) {
  container.addEventListener('click', event => {
    const button = closest(event, '[data-open], [data-project], [data-copy-email], [data-reset-layout]');
    if (!button) return;
    const { open, project } = button.dataset;
    if (open) system.openApp?.(/** @type {AppId} */ (open));
    else if (project) system.openProject?.(project);
    else if ('copyEmail' in button.dataset) system.copyEmail();
    else system.resetLayout?.();
  });
}
