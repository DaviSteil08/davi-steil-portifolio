/* Cálculos de posição e tamanho das janelas, sem acesso à página. */
/** @import { App, Area, Rect, SnapZone } from '../types' */

export const MIN_WIDTH = 320;
export const MIN_HEIGHT = 220;
const MARGIN = 8;
const GRAB_MARGIN = 140; // largura da barra de título que sempre fica alcançável
const TITLEBAR = 48;
const SNAP_DISTANCE = 6;

/** @type {(value: number, min: number, max: number) => number} */
const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max));

/**
 * Mantém a janela dentro de um tamanho possível e com a barra de título à mão.
 * @param {Rect} rect
 * @param {Area} area
 * @returns {Rect}
 */
export function fitRect(rect, area) {
  const width = clamp(rect.width, MIN_WIDTH, area.width - MARGIN * 2);
  const height = clamp(rect.height, MIN_HEIGHT, area.height - MARGIN * 2);
  return {
    width,
    height,
    left: clamp(rect.left, GRAB_MARGIN - width, area.width - GRAB_MARGIN),
    top: clamp(rect.top, 0, area.height - TITLEBAR)
  };
}

/** @type {(rect: Rect, dx: number, dy: number, area: Area) => Rect} */
export function moveRect(rect, dx, dy, area) {
  return fitRect({ ...rect, left: rect.left + dx, top: rect.top + dy }, area);
}

/**
 * direction combina n, s, e, w. A borda oposta à arrastada não se move.
 * @type {(rect: Rect, direction: string, dx: number, dy: number, area: Area) => Rect}
 */
export function resizeRect(rect, direction, dx, dy, area) {
  const next = { ...rect };
  const right = rect.left + rect.width;
  const bottom = rect.top + rect.height;
  const maxWidth = area.width - MARGIN * 2;
  const maxHeight = area.height - MARGIN * 2;

  if (direction.includes('e')) {
    next.width = clamp(rect.width + dx, MIN_WIDTH, Math.min(maxWidth, area.width - rect.left));
  }
  if (direction.includes('s')) {
    next.height = clamp(rect.height + dy, MIN_HEIGHT, Math.min(maxHeight, area.height - rect.top));
  }
  if (direction.includes('w')) {
    next.width = clamp(rect.width - dx, MIN_WIDTH, Math.min(maxWidth, right));
    next.left = right - next.width;
  }
  if (direction.includes('n')) {
    next.height = clamp(rect.height - dy, MIN_HEIGHT, Math.min(maxHeight, bottom));
    next.top = bottom - next.height;
  }
  return next;
}

/**
 * Encaixe sugerido quando o ponteiro encosta em uma borda da área de trabalho.
 * @type {(x: number, y: number, area: Area) => SnapZone | null}
 */
export function snapZone(x, y, area) {
  if (y <= SNAP_DISTANCE) return 'max';
  if (x <= SNAP_DISTANCE) return 'left';
  if (x >= area.width - SNAP_DISTANCE) return 'right';
  return null;
}

/** @type {(zone: SnapZone, area: Area) => Rect} */
export function snapRect(zone, area) {
  const full = { left: MARGIN, top: MARGIN, width: area.width - MARGIN * 2, height: area.height - MARGIN * 2 };
  if (zone === 'max') return full;
  const width = Math.max(MIN_WIDTH, Math.floor((area.width - MARGIN * 3) / 2));
  return { ...full, width, left: zone === 'left' ? MARGIN : area.width - MARGIN - width };
}

/**
 * Posição de abertura: a sugerida pelo aplicativo ou o centro, em cascata.
 * @type {(app: Pick<App, 'width' | 'height' | 'position'>, area: Area, openCount: number) => Rect}
 */
export function initialRect(app, area, openCount) {
  const width = Math.min(app.width, area.width - 32);
  const height = Math.min(app.height, area.height - 28);
  const offset = (openCount % 5) * 26 - 20;
  const { left, top } = app.position
    ? app.position(area.width, area.height, width, height)
    : {
      left: Math.max(120, Math.round((area.width - width) / 2) + offset),
      top: Math.max(20, Math.round((area.height - height) / 2) + offset)
    };
  return {
    width,
    height,
    left: clamp(left, MARGIN, area.width - width - MARGIN),
    top: clamp(top, MARGIN, area.height - height - MARGIN)
  };
}
