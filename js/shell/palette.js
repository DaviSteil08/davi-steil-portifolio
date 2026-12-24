/* Busca do sistema (Ctrl/Cmd + K): projetos, aplicativos, tecnologias e ações.
   O foco fica no campo; a opção ativa é anunciada por aria-activedescendant. */
/** @import { SearchEntry } from '../types' */
import { closest, find, findAll } from '../core/dom.js';
import { createModal } from '../core/focus.js';
import { esc } from '../core/html.js';
import { appIcon } from '../data/icons.js';

const LIMIT = 9;
/* Sem texto, a busca sugere o que interessa a quem acabou de chegar. */
const SUGGESTED = ['Projetos', 'Ações'];

/** @param {{ search(text: string): SearchEntry[], onOpen(): void }} options */
export function createPalette({ search, onOpen }) {
  const backdrop = find('#cmdBackdrop');
  const input = /** @type {HTMLInputElement} */ (find('#cmdInput'));
  const list = find('#cmdList');
  const status = find('#cmdStatus');
  const modal = createModal(backdrop);
  /** @type {SearchEntry[]} */
  let matches = [];
  let selected = 0;

  /** @param {number} index */
  function select(index) {
    selected = index;
    findAll('[role="option"]', list).forEach((node, i) => {
      node.setAttribute('aria-selected', String(i === index));
      if (i === index) node.scrollIntoView({ block: 'nearest' });
    });
    if (matches.length) input.setAttribute('aria-activedescendant', `cmd-${index}`);
    else input.removeAttribute('aria-activedescendant');
  }

  /** @param {SearchEntry | undefined} entry */
  function run(entry) {
    if (!entry) return;
    modal.close();
    entry.run();
  }

  function render() {
    const text = input.value.trim();
    const found = text ? search(text).slice(0, LIMIT) : search('').filter(entry => SUGGESTED.includes(entry.group));
    // Reúne por grupo, na ordem em que o melhor resultado de cada grupo aparece.
    const groups = [...new Set(found.map(entry => entry.group))];
    matches = groups.flatMap(group => found.filter(entry => entry.group === group));

    list.innerHTML = groups.map((group, position) => `
      <div role="group" aria-labelledby="cmd-group-${position}">
        <div class="cmd-group" id="cmd-group-${position}">${esc(group)}</div>
        ${matches.map((entry, index) => (entry.group !== group ? '' : `
          <div class="cmd-item" role="option" id="cmd-${index}" data-index="${index}">
            ${appIcon(entry)}<span class="cmd-text"><strong>${esc(entry.label)}</strong><small>${esc(entry.detail)}</small></span>
          </div>`)).join('')}
      </div>
    `).join('');
    status.textContent = matches.length
      ? `${matches.length} ${matches.length === 1 ? 'resultado' : 'resultados'}`
      : `Nada encontrado para "${text}". Tente uma tecnologia, como Python, ou o nome de um projeto.`;
    status.classList.toggle('is-empty', !matches.length);
    select(0);
  }

  input.addEventListener('input', render);
  input.addEventListener('keydown', event => {
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (step && matches.length) {
      event.preventDefault();
      select((selected + step + matches.length) % matches.length);
    } else if (event.key === 'Enter' && !event.isComposing) {
      event.preventDefault();
      run(matches[selected]);
    }
  });
  list.addEventListener('click', event => run(matches[Number(closest(event, '[data-index]')?.dataset.index)]));
  backdrop.addEventListener('click', event => { if (event.target === backdrop) modal.close(); });

  function open() {
    onOpen();
    input.value = '';
    render();
    modal.open(input);
  }
  findAll('[data-open-search]').forEach(button => button.addEventListener('click', open));

  return { isOpen: () => modal.isOpen, close: modal.close, toggle: () => (modal.isOpen ? modal.close() : open()) };
}
