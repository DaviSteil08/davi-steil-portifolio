import { createModal } from '../core/focus.js';

/* Ampliação das capturas do RiseUp. */
export function createLightbox() {
  const box = document.getElementById('lightbox');
  const img = box.querySelector('img');
  const closeButton = box.querySelector('[data-lb-close]');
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
    open(src, title, description) {
      img.src = src;
      img.alt = title;
      box.querySelector('[data-lb-title]').textContent = title;
      box.querySelector('[data-lb-desc]').textContent = description;
      modal.open(closeButton);
    }
  };
}
