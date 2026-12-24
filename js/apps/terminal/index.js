import { commands, findCommand } from './commands.js';

export default {
  id: 'terminal',
  hash: 'terminal',
  icon: 'terminal',
  title: 'Terminal — davi@os:~',
  shortTitle: 'Terminal',
  desktopIcon: { label: 'Terminal', tone: '' },
  width: 470,
  height: 360,
  flush: true,
  position: (w, h, width, height) => ({
    left: Math.max(120, w - width - 34),
    top: Math.max(36, Math.round((h - height) * 0.62))
  }),
  // No celular, focar o campo abriria o teclado virtual sem pedido.
  onFocus(el, { compact }) {
    if (!compact) el.querySelector('.terminal-input').focus();
  },
  render(container, system) {
    container.innerHTML = `
      <div class="terminal-wrap">
        <div class="terminal-output" aria-live="polite"></div>
        <div class="terminal-chips" aria-label="Atalhos de comandos">
          <button type="button" class="term-chip" data-cmd="help">help</button>
          <button type="button" class="term-chip" data-cmd="neofetch">neofetch</button>
          <button type="button" class="term-chip" data-cmd="projetos">projetos</button>
          <button type="button" class="term-chip" data-cmd="riseup">riseup</button>
          <button type="button" class="term-chip" data-cmd="sudo contratar">sudo contratar</button>
        </div>
        <form class="terminal-form" autocomplete="off">
          <label class="term-prompt" for="term-input-field">davi@os:~$</label>
          <input id="term-input-field" class="terminal-input" type="text" placeholder="digite help..." spellcheck="false" aria-label="Comando do terminal">
        </form>
      </div>
    `;

    const output = container.querySelector('.terminal-output');
    const input = container.querySelector('.terminal-input');
    const history = [];
    let position = 0;

    function print(text, className = '') {
      const line = document.createElement('p');
      line.className = `term-line ${className}`.trim();
      line.textContent = text;
      output.append(line);
      output.scrollTop = output.scrollHeight;
    }
    const clear = () => output.replaceChildren();

    function run(text) {
      if (!text.trim()) return;
      history.push(text);
      position = history.length;
      print(`davi@os:~$ ${text}`, 'term-line--cmd');
      const found = findCommand(text);
      if (found) found.command.run({ print, clear, system, argument: found.argument });
      else print(`Comando não encontrado: "${text}". Digite help para ver a lista.`, 'term-muted');
    }

    print('DaviOS v2.0 — terminal interativo', 'term-prompt');
    print('davi@os:~$ whoami', 'term-line--cmd');
    print('davi-steil · Python · FastAPI · MySQL · Google Gemini', 'term-ok');
    print('Busco estágio/júnior. Clique num atalho abaixo ou digite help.', 'term-muted');

    container.querySelector('.terminal-form').addEventListener('submit', event => {
      event.preventDefault();
      const text = input.value;
      input.value = '';
      run(text);
    });
    input.addEventListener('keydown', event => {
      const step = { ArrowUp: -1, ArrowDown: 1 }[event.key];
      if (!step || !history.length) return;
      event.preventDefault();
      position = Math.min(Math.max(position + step, 0), history.length);
      input.value = history[position] ?? '';
    });
    container.querySelectorAll('[data-cmd]').forEach(chip => {
      chip.addEventListener('click', () => run(chip.dataset.cmd));
    });
  }
};
