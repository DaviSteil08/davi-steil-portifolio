/* Papel de parede: um painel de azulejos com quartos de círculo, na tradição dos
   painéis modulares de Brasília. Dentro da marca DS, os mesmos azulejos trocam
   de cor. As cores vêm do tema, em css/desktop.css. */
import { DS_PATHS } from '../data/icons.js';

const TILE = 80;
const COLUMNS = 20;
const ROWS = 12;

/* Gerador com semente: o painel é irregular, mas igual em toda visita. */
function createRandom(/** @type {number} */ seed) {
  let state = seed;
  return () => {
    state = (state * 1664525 + 1013904223) % 4294967296;
    return state / 4294967296;
  };
}

/* Quarto de círculo com o centro em um dos cantos do azulejo. */
/** @type {((x: number, y: number) => string)[]} */
const QUARTERS = [
  (x, y) => `M${x} ${y}h${TILE}a${TILE} ${TILE} 0 0 1-${TILE} ${TILE}z`,
  (x, y) => `M${x + TILE} ${y}v${TILE}a${TILE} ${TILE} 0 0 1-${TILE}-${TILE}z`,
  (x, y) => `M${x + TILE} ${y + TILE}h-${TILE}a${TILE} ${TILE} 0 0 1 ${TILE}-${TILE}z`,
  (x, y) => `M${x} ${y + TILE}v-${TILE}a${TILE} ${TILE} 0 0 1 ${TILE} ${TILE}z`
];

function tiles() {
  const random = createRandom(2026);
  const layers = ['', '', ''];
  for (let row = 0; row < ROWS; row += 1) {
    for (let column = 0; column < COLUMNS; column += 1) {
      const shape = QUARTERS[Math.floor(random() * QUARTERS.length)](column * TILE, row * TILE);
      const pick = random();
      layers[pick < 0.62 ? 0 : pick < 0.88 ? 1 : 2] += shape;
    }
  }
  return layers.map((path, index) => `<path class="tile-${index + 1}" d="${path}"/>`).join('');
}

/** @param {HTMLElement} container */
export function paintWallpaper(container) {
  const panel = tiles();
  const size = `width="${TILE * COLUMNS}" height="${TILE * ROWS}"`;
  container.innerHTML = `
    <svg viewBox="0 0 ${TILE * COLUMNS} ${TILE * ROWS}" preserveAspectRatio="xMaxYMin slice">
      <g class="tiles">${panel}</g>
      <mask id="ds-mask" maskUnits="userSpaceOnUse" x="0" y="0" ${size}>
        <g transform="translate(880 80) scale(1.0667)" fill="none" stroke="#fff" stroke-width="60">
          <path d="${DS_PATHS.d}"/><path d="${DS_PATHS.s}"/>
        </g>
      </mask>
      <g class="tiles tiles--mark" mask="url(#ds-mask)"><rect class="tile-base" ${size}/>${panel}</g>
      <circle class="tile-dot" cx="1520" cy="368" r="32"/>
    </svg>
  `;
}
