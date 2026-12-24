/* Comandos do terminal. A ajuda é gerada desta lista.
   run recebe { print, clear, system, argument }. */
import { profile } from '../../data/profile.js';
import { themes } from '../../data/themes.js';

const themeIds = themes.map(theme => theme.id);

/* Comando que só abre um aplicativo. */
const opens = (names, description, appId, message, tone = 'term-ok') => ({
  names,
  description,
  run({ print, system }) {
    system.openApp(appId);
    print(message, tone);
  }
});

export const commands = [
  {
    names: ['help', 'ajuda'],
    description: 'mostra esta lista',
    run({ print }) {
      print('Comandos disponíveis:', 'term-amber');
      for (const { names, usage = names[0], description } of commands) print(`  ${usage.padEnd(15)} — ${description}`);
      print('Tab completa o comando. As setas ↑ e ↓ repetem os anteriores.', 'term-muted');
    }
  },
  {
    names: ['whoami'],
    description: 'resumo rápido',
    run({ print }) {
      print(`${profile.name} — ${profile.role}`, 'term-ok');
      print(profile.goal);
      print(`Local: ${profile.location} | ${profile.english}`);
    }
  },
  {
    names: ['neofetch'],
    description: 'ficha técnica do DaviOS',
    run({ print }) {
      print([
        '  ┌───────┐   DaviOS v2.0 (x86_64-web)',
        '  │ DS.   │   ------------------------',
        '  └───────┘   Papel: Back-end (Estágio/Jr)',
        '              Stack: Python · FastAPI · MySQL',
        '              IA:    Google Gemini · Pytest',
        '              Web:   React · TS · JS · CSS',
        '              Curso: CC @ UCB (2026–2029)',
        '              Prêmio: 2º/10 com o projeto Access',
        '              Inglês: B2 (Cambridge)'
      ].join('\n'), 'term-prompt');
    }
  },
  {
    names: ['ls'],
    description: 'lista os arquivos',
    run: ({ print }) => print('LEIA-ME.txt  Projetos/  RiseUp_Case/  Sobre_Mim.md  Curriculo.pdf  Contato  Lixeira', 'term-ok')
  },
  opens(['projetos', 'projects', 'cd projetos'], 'abre a pasta ~/Projetos/', 'projetos', 'Abrindo ~/Projetos/...'),
  opens(['riseup'], 'abre o estudo de caso RiseUp', 'riseup', 'Abrindo estudo de caso RiseUp (dados fictícios)...'),
  opens(['sobre', 'skills', 'cat sobre_mim.md'], 'formação, stack e cursos', 'sobre', 'Abrindo Sobre_Mim.md...'),
  opens(['cv', 'curriculo', 'currículo', 'resume'], 'abre o currículo (A4/PDF)', 'curriculo', 'Abrindo Curriculo_Davi_Steil.pdf...'),
  opens(['contato', 'contact'], 'abre os canais de contato', 'contato', `Abrindo Contato (${profile.email})...`),
  {
    names: ['email', 'mail'],
    description: 'copia o e-mail de contato',
    run({ print, system }) {
      system.copyEmail();
      print(`E-mail: ${profile.email}`, 'term-ok');
    }
  },
  {
    names: ['tema'],
    usage: 'tema [nome]',
    description: themeIds.join(' | '),
    argumentOptions: themeIds,
    run({ print, system, argument }) {
      if (themeIds.includes(argument)) {
        system.setTheme(argument);
        print(`Tema alterado para "${argument}".`, 'term-ok');
      } else {
        print(`Use: tema ${themeIds.join(' | ')}`, 'term-amber');
      }
    }
  },
  opens(['lixeira', 'trash'], 'experimentos e aprendizados', 'lixeira', 'Abrindo Lixeira...', 'term-amber'),
  {
    names: ['sudo contratar', 'sudo hire', 'sudo hire davi'],
    description: 'teste por sua conta e risco',
    run({ print, system }) {
      print('[sudo] permissão concedida com entusiasmo.', 'term-ok');
      print(`Copiando ${profile.email} e abrindo canais de contato...`, 'term-amber');
      system.copyEmail();
      system.openApp('contato');
      system.celebrate();
    }
  },
  { names: ['clear', 'cls'], description: 'limpa a tela', run: ({ clear }) => clear() }
];

/* Devolve { command, argument } ou null. */
export function findCommand(text) {
  const input = text.trim().toLowerCase();
  for (const command of commands) {
    for (const name of command.names) {
      if (input === name) return { command, argument: '' };
      if (command.argumentOptions && input.startsWith(`${name} `)) return { command, argument: input.slice(name.length).trim() };
    }
  }
  return null;
}

function commonPrefix(words) {
  let prefix = words[0];
  while (!words.every(word => word.startsWith(prefix))) prefix = prefix.slice(0, -1);
  return prefix;
}

/* Autocomplete: devolve { text, options }, ou null se não há o que completar.
   options traz as alternativas quando ainda há mais de uma. */
export function completeCommand(text) {
  const input = text.trimStart().toLowerCase();
  if (!input) return null;

  let options = commands.flatMap(({ names, argumentOptions = [] }) => {
    const command = names.find(name => name.startsWith(input));
    // Um nome por comando basta: "pro" sugere projetos, não projetos e projects.
    if (command) return argumentOptions.length ? `${command} ` : command;
    return argumentOptions.map(option => `${names[0]} ${option}`).filter(option => option.startsWith(input));
  });
  // Texto igual a um comando inteiro: nada a completar.
  if (options.includes(input)) options = options.filter(option => option !== input && option.trim() !== input);
  if (!options.length) return null;

  const completed = commonPrefix(options);
  if (options.length === 1 && completed === input) return null;
  return { text: completed, options: options.length > 1 ? options.map(option => option.trim()) : [] };
}
