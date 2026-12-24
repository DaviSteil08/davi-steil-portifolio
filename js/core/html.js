/** @type {Record<string, string>} */
const ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** @param {unknown} text */
export const esc = text => String(text).replace(/[&<>"']/g, char => ENTITIES[char]);

/**
 * Link para fora do site, sempre em nova aba.
 * @param {string} href
 * @param {string} label
 * @param {string} [className]
 */
export const externalLink = (href, label, className = 'btn btn-sm') =>
  `<a class="${className}" href="${esc(href)}" target="_blank" rel="noreferrer">${esc(label)}<span aria-hidden="true"> ↗</span></a>`;
