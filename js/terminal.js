/* Terminal interativo e Paleta de Comandos (Ctrl/Cmd + K) do DaviOS. */

window.DaviTerminal = (function () {
  function mount(container, actions) {
    const p = window.DAVI_DATA.profile;
    const d = window.DAVI_DATA;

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
    const form = container.querySelector('.terminal-form');
    const input = container.querySelector('.terminal-input');
    const historyList = [];
    let historyIdx = 0;

    function print(text, cls = '') {
      const line = document.createElement('p');
      line.className = `term-line ${cls}`.trim();
      line.textContent = text;
      output.appendChild(line);
      output.scrollTop = output.scrollHeight;
    }

    function runCommand(raw) {
      const cmd = raw.trim().toLowerCase();
      if (!cmd) return;

      historyList.push(raw);
      historyIdx = historyList.length;
      print(`davi@os:~$ ${raw}`, 'term-line--cmd');

      if (cmd === 'help' || cmd === 'ajuda') {
        print('Comandos disponíveis:', 'term-amber');
        print('  whoami          — resumo rápido');
        print('  neofetch        — ficha técnica do DaviOS');
        print('  ls / projetos   — abre pasta ~/Projetos/');
        print('  riseup          — abre o estudo de caso RiseUp');
        print('  sobre / skills  — formação, stack e cursos');
        print('  cv / curriculo  — abre o currículo (A4/PDF)');
        print('  contato / email — copia o e-mail de contato');
        print('  tema [nome]     — obsidian | crt | midnight | paper-dark');
        print('  lixeira         — bugs corrigidos e easter eggs');
        print('  sudo contratar  — teste por sua conta e risco');
        print('  clear           — limpa a tela');
        return;
      }

      if (cmd === 'whoami') {
        print(`${p.name} — ${p.role}`, 'term-ok');
        print(p.goal);
        print(`Local: ${p.location} | ${p.english}`);
        return;
      }

      if (cmd === 'neofetch') {
        print([
          '  ┌───────┐   DaviOS v2.0 (x86_64-web)',
          '  │ DS.   │   ------------------------',
          '  └───────┘   Papel: Back-end (Estágio/Jr)',
          '              Stack: Python · FastAPI · MySQL',
          '              IA:    Google Gemini · Pytest',
          '              Web:   React · TS · JS · CSS',
          '              Curso: CC @ UCB (2026–2029)',
          '              Prêmio: 2º/10 UCB + Porto Digital',
          '              Inglês: B2 (Cambridge)'
        ].join('\n'), 'term-prompt');
        return;
      }

      if (cmd === 'ls') {
        print('LEIA-ME.txt  Projetos/  RiseUp_Case/  Sobre_Mim.md  Curriculo.pdf  Contato  Lixeira', 'term-ok');
        return;
      }

      if (cmd === 'projetos' || cmd === 'projects' || cmd === 'cd projetos') {
        actions.openApp('projetos');
        print('Abrindo ~/Projetos/...', 'term-ok');
        return;
      }

      if (cmd === 'riseup') {
        actions.openApp('riseup');
        print('Abrindo estudo de caso RiseUp (dados fictícios)...', 'term-ok');
        return;
      }

      if (cmd === 'sobre' || cmd === 'skills' || cmd === 'cat sobre_mim.md') {
        actions.openApp('sobre');
        print('Abrindo Sobre_Mim.md...', 'term-ok');
        return;
      }

      if (cmd === 'cv' || cmd === 'curriculo' || cmd === 'currículo' || cmd === 'resume') {
        actions.openApp('curriculo');
        print('Abrindo Curriculo_Davi_Steil.pdf...', 'term-ok');
        return;
      }

      if (cmd === 'contato' || cmd === 'contact') {
        actions.openApp('contato');
        print(`Abrindo Contato (${p.email})...`, 'term-ok');
        return;
      }

      if (cmd === 'email' || cmd === 'mail') {
        actions.copyEmail();
        print(`E-mail copiado: ${p.email}`, 'term-ok');
        return;
      }

      if (cmd === 'lixeira' || cmd === 'trash') {
        actions.openApp('lixeira');
        print('Abrindo Lixeira...', 'term-amber');
        return;
      }

      if (cmd === 'tema' || cmd.startsWith('tema ')) {
        const arg = cmd.replace('tema', '').trim();
        const valid = d.themes.map(t => t.id);
        if (valid.includes(arg)) {
          actions.setTheme(arg);
          print(`Tema alterado para "${arg}".`, 'term-ok');
        } else {
          print(`Use: tema ${valid.join(' | ')}`, 'term-amber');
        }
        return;
      }

      if (cmd === 'sudo contratar' || cmd === 'sudo hire' || cmd === 'sudo hire davi') {
        print('[sudo] permissão concedida com entusiasmo.', 'term-ok');
        print(`Copiando ${p.email} e abrindo canais de contato...`, 'term-amber');
        actions.copyEmail();
        actions.openApp('contato');
        if (window.DaviUI && window.DaviUI.celebrate) {
          window.DaviUI.celebrate();
        }
        return;
      }

      if (cmd === 'clear' || cmd === 'cls') {
        output.innerHTML = '';
        return;
      }

      print(`Comando não encontrado: "${raw}". Digite help para ver a lista.`, 'term-muted');
    }

    // Mensagem inicial convidativa (já mostra personalidade nos 5s!)
    print('DaviOS v2.0 — terminal interativo', 'term-prompt');
    print('davi@os:~$ whoami', 'term-line--cmd');
    print('davi-steil · Python · FastAPI · MySQL · Google Gemini', 'term-ok');
    print('Busco estágio/júnior. Clique num atalho abaixo ou digite help.', 'term-muted');

    form.addEventListener('submit', e => {
      e.preventDefault();
      const val = input.value;
      input.value = '';
      runCommand(val);
    });

    input.addEventListener('keydown', e => {
      if (e.key === 'ArrowUp' && historyList.length) {
        e.preventDefault();
        historyIdx = Math.max(0, historyIdx - 1);
        input.value = historyList[historyIdx] || '';
      } else if (e.key === 'ArrowDown' && historyList.length) {
        e.preventDefault();
        historyIdx = Math.min(historyList.length, historyIdx + 1);
        input.value = historyList[historyIdx] || '';
      }
    });

    container.querySelectorAll('[data-cmd]').forEach(chip => {
      chip.addEventListener('click', () => runCommand(chip.dataset.cmd));
    });
  }

  return { mount };
})();
