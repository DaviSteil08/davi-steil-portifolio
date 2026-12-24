import { findAll } from '../core/dom.js';

const part = /** @param {Intl.DateTimeFormatOptions} options */ options =>
  new Intl.DateTimeFormat('pt-BR', { ...options, timeZone: 'America/Sao_Paulo' });
const time = part({ hour: '2-digit', minute: '2-digit' });
const date = part({ day: '2-digit', month: '2-digit', year: 'numeric' });

/* Relógio de Brasília. */
export function startClock() {
  const update = () => {
    const now = new Date();
    findAll('[data-clock-time]').forEach(el => { el.textContent = time.format(now); });
    findAll('[data-clock-date]').forEach(el => { el.textContent = date.format(now); });
  };
  update();
  setInterval(update, 20000);
}
