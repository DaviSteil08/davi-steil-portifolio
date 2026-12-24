/* Capa de um projeto: a captura da demo ou, sem captura autorizada, um esquema. */
/** @import { Project } from '../types' */
import { esc } from '../core/html.js';

/** @param {Project} project */
export function renderCover({ cover, id, shortTitle }) {
  if (cover) {
    return `<img class="project-cover" src="${esc(cover.src)}" width="${cover.width}" height="${cover.height}" alt="${esc(cover.alt)}" loading="lazy" decoding="async">`;
  }
  return `
    <div class="project-cover project-cover--scheme" data-project-cover="${esc(id)}" aria-hidden="true">
      <strong>${esc(shortTitle)}</strong>
      <div class="scheme"><i>React</i><i>FastAPI</i><i>MySQL</i><i>Gemini</i></div>
    </div>`;
}
