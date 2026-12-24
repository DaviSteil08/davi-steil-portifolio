/* Ícones em uma única grade de 24 px e um único traço. */
/** @param {string} paths */
const line = paths => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;

/** @type {Record<string, string>} */
export const icons = {
  readme: line('<path d="M6 3h8l5 5v11a2 2 0 0 1-2 2H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5"/><path d="M9 13h6M9 17h4"/>'),
  projetos: line('<path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 11h18"/>'),
  riseup: line('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12v9"/><path d="M20 7.5L12 12 4 7.5"/>'),
  weather: line('<path d="M7 18a4 4 0 0 1-.4-8A5.5 5.5 0 0 1 17 9.6 4.2 4.2 0 0 1 17 18z"/>'),
  retrosound: line('<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 6a6 6 0 0 1 6 6"/>'),
  sobre: line('<circle cx="12" cy="8" r="4"/><path d="M4 20c1.4-4 4.7-6 8-6s6.6 2 8 6"/>'),
  competencias: line('<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5"/><path d="M3 17l9 5 9-5"/>'),
  curriculo: line('<rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="9" cy="9" r="1.8"/><path d="M14 8h3M14 11h3M7 15h10M7 18h6"/>'),
  terminal: line('<rect x="2.5" y="4" width="19" height="16" rx="2"/><path d="M7 9l3 3-3 3"/><path d="M13 15h4"/>'),
  contato: line('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7.5L12 13l8.5-5.5"/>'),
  lixeira: line('<path d="M4 6h16"/><path d="M9 6V4h6v2"/><path d="M6 6l1 14h10l1-14"/><path d="M10 10.5v5.5M14 10.5v5.5"/>'),
  lista: line('<path d="M9 6h11M9 12h11M9 18h11"/><path d="M4 6h.01M4 12h.01M4 18h.01"/>'),
  sistema: line('<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>'),
  busca: line('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>'),
  copiar: line('<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
  link: line('<path d="M14 4h6v6"/><path d="M20 4l-9 9"/><path d="M18 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4"/>'),
  tema: line('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17a8.5 8.5 0 0 0 0-17z" fill="currentColor"/>'),
  curso: line('<path d="M12 5L2.5 9.5 12 14l9.5-4.5z"/><path d="M6.5 11.5V16c1.5 1.6 3.4 2.4 5.5 2.4s4-.8 5.5-2.4v-4.5"/>'),
  voltar: line('<path d="M19 12H5"/><path d="M11 6l-6 6 6 6"/>'),
  min: line('<path d="M6 12h12"/>'),
  max: line('<rect x="6" y="6" width="12" height="12" rx="1.5"/>'),
  restore: line('<path d="M9 9V7a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1h-2"/><rect x="6" y="9" width="9" height="9" rx="1"/>'),
  close: line('<path d="M7 7l10 10M17 7L7 17"/>')
};

/**
 * Ícone de aplicativo: o desenho sobre o ladrilho da sua cor (css/desktop.css).
 * @param {{ icon: string, tone: import('../types').Tone }} item
 */
export const appIcon = ({ icon, tone }) => `<span class="app-icon" data-tone="${tone}" aria-hidden="true">${icons[icon]}</span>`;

/* Marca DS: um D, um S e um ponto, só com retas e quartos de círculo.
   É a mesma forma do papel de parede (js/shell/wallpaper.js) e do favicon. */
export const DS_PATHS = {
  d: 'M30 30H110A120 120 0 0 1 110 270H30Z',
  s: 'M500 30H380A60 60 0 0 0 380 150H440A60 60 0 0 1 440 270H320'
};

export const monogram = `<svg class="ds-mark" viewBox="0 0 640 300" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="60"><path d="${DS_PATHS.d}"/><path d="${DS_PATHS.s}"/></g><circle class="ds-dot" cx="590" cy="268" r="32"/></svg>`;
