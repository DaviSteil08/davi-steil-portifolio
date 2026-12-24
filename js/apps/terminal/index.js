import { closest, find } from '../../core/dom.js';
import { OS_VERSION } from '../../data/profile.js';
import { completeCommand, findCommand } from './commands.js';

/** @type {import('../../types').App} */
export default {
  id: 'terminal',
  hash: 'terminal',
  icon: 'terminal',
  tone: 'grafite',
  title: 'Terminal — davi@os:~',
  shortTitle: 'Terminal',
  description: 'Navegue por comandos',
  keywords: 'console shell comandos linha',
  desktopIcon: 'Terminal',
  pinned: true,
  width: 560,
  height: 400,
  flush: true,
  // No celular, focar o campo abriria o teclado virtual sem pedido.
  onFocus(el, { compact }) {
    if (!compact) find('.terminal-input', el).focus();
  },
  render(container, system) {
    container.innerHTML = `
      <div class="terminal-wrap">
        <div class="terminal-output" aria-live="polite"></div>
        <div class="terminal-chips" aria-label="Atalhos de comandos">
          <button type="button" class="term-chip" data-cmd="help">help</button>
          <button type="button" class="term-chip" data-cmd="neofetch">neofetch</button>
          <button type="button" class="term-chip" data-cmd="projetos">projetos</button>
          <button type="button" class="term-chip" data-cmd="buscar python">buscar python</button>
          <button type="button" class="term-chip" data-cmd="sudo contratar">sudo contratar</button>
        </div>
        <form class="terminal-form" autocomplete="off">
          <label class="term-prompt" for="term-input-field">davi@os:~$</label>
          <input id="term-input-field" class="terminal-input" type="text" placeholder="digite help..." spellcheck="false" autocapitalize="none" enterkeyhint="send" aria-label="Comando do terminal">
        </form>
      </div>
    `;

    const output = find('.terminal-output', container);
    const input = /** @type {HTMLInputElement} */ (find('.terminal-input', container));
    /** @type {string[]} */
    const history = [];
    let position = 0;

    /** @type {import('./commands.js').Print} */
    function print(text, className = '') {
      const line = document.createElement('p');
      line.className = `term-line ${className}`.trim();
      line.textContent = text;
      output.append(line);
      output.scrollTop = output.scrollHeight;
    }
    const clear = () => output.replaceChildren();

    /** @param {string} text */
    function run(text) {
      if (!text.trim()) return;
      history.push(text);
      position = history.length;
      print(`davi@os:~$ ${text}`, 'term-line--cmd');
      const found = findCommand(text);
      if (found) found.command.run({ print, clear, system, argument: found.argument });
      else print(`Comando não encontrado: "${text}". Digite help para ver a lista.`, 'term-muted');
    }

    print(`DaviOS ${OS_VERSION} — terminal interativo`, 'term-prompt');
    print('davi@os:~$ whoami', 'term-line--cmd');
    print('davi-steil · Python · FastAPI · MySQL · Google Gemini', 'term-ok');
    print('Busco estágio/júnior. Clique num atalho abaixo ou digite help.', 'term-muted');

    find('.terminal-form', container).addEventListener('submit', event => {
      event.preventDefault();
      const text = input.value;
      input.value = '';
      run(text);
    });
    /* Tab completa só quando há o que completar; senão, segue para o próximo
       controle, e o teclado nunca fica preso no terminal. */
    let lastSuggestion = '';
    /** @param {KeyboardEvent} event */
    function complete(event) {
      const completion = completeCommand(input.value);
      // Pedir de novo a mesma lista de opções libera o Tab.
      if (!completion || (completion.options.length && input.value === lastSuggestion)) return;
      event.preventDefault();
      input.value = completion.text;
      lastSuggestion = completion.options.length ? completion.text : '';
      if (completion.options.length) print(completion.options.join('   '), 'term-muted');
    }

    input.addEventListener('input', () => { lastSuggestion = ''; });
    input.addEventListener('keydown', event => {
      if (event.key === 'Tab' && !event.shiftKey) {
        complete(event);
        return;
      }
      const step = event.key === 'ArrowUp' ? -1 : event.key === 'ArrowDown' ? 1 : 0;
      if (!step || !history.length) return;
      event.preventDefault();
      position = Math.min(Math.max(position + step, 0), history.length);
      input.value = history[position] ?? '';
    });
    find('.terminal-chips', container).addEventListener('click', event => {
      const command = closest(event, '[data-cmd]')?.dataset.cmd;
      if (command) run(command);
    });
  }
};
