import { find } from '../core/dom.js';
import { createModal } from '../core/focus.js';

/* Ampliação das capturas dos projetos. */
export function createLightbox() {
  const box = find('#lightbox');
  const img = /** @type {HTMLImageElement} */ (find('img', box));
  const closeButton = find('[data-lb-close]', box);
  const modal = createModal(box);

  function close() {
    if (!modal.close()) return false;
    img.removeAttribute('src');
    return true;
  }

  closeButton.addEventListener('click', close);
  box.addEventListener('click', event => { if (event.target === box) close(); });

  return {
    close,
    /** @type {(src: string, title: string, description: string) => void} */
    open(src, title, description) {
      img.src = src;
      img.alt = title;
      find('[data-lb-title]', box).textContent = title;
      find('[data-lb-desc]', box).textContent = description;
      modal.open(closeButton);
    }
  };
}
