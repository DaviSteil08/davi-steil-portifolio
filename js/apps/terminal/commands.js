/* Comandos do terminal. A ajuda é gerada desta lista.
   run recebe { print, clear, system, argument }. */
/** @import { AppId, System } from '../../types' */
import { OS_VERSION, profile } from '../../data/profile.js';
import { findProject, projects } from '../../data/projects.js';
import { themes } from '../../data/themes.js';

const themeIds = themes.map(theme => theme.id);

/**
 * @typedef {(text: string, className?: string) => void} Print
 * @typedef {{
 *   names: string[],
 *   usage?: string,
 *   description: string,
 *   argumentOptions?: string[],
 *   freeArgument?: boolean,
 *   run(context: { print: Print, clear(): void, system: System, argument: string }): void
 * }} Command
 */

/* Comando que só abre um aplicativo. */
/** @type {(names: string[], description: string, appId: AppId, message: string, tone?: string) => Command} */
const opens = (names, description, appId, message, tone = 'term-ok') => ({
  names,
  description,
  run({ print, system }) {
    system.openApp(appId);
    print(message, tone);
  }
});

/** @type {Command[]} */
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
        `  ┌───────┐   DaviOS ${OS_VERSION} (web)`,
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
    run: ({ print }) => print(`LEIA-ME  Projetos/{${projects.map(project => project.id).join(',')}}  Sobre  Competencias  Curriculo.pdf  Contato  Lixeira`, 'term-ok')
  },
  opens(['projetos', 'projects', 'cd projetos'], 'abre a pasta ~/Projetos/', 'projetos', 'Abrindo ~/Projetos/...'),
  {
    names: ['abrir', 'open'],
    usage: 'abrir [projeto]',
    description: projects.map(project => project.id).join(' | '),
    argumentOptions: projects.map(project => project.id),
    run({ print, system, argument }) {
      const project = findProject(argument);
      if (project) {
        system.openProject(project.id);
        print(`Abrindo ${project.shortTitle}...`, 'term-ok');
      } else {
        print(`Use: abrir ${projects.map(item => item.id).join(' | ')}`, 'term-amber');
      }
    }
  },
  {
    names: ['buscar', 'grep'],
    usage: 'buscar [texto]',
    description: 'procura em projetos, tecnologias e cursos',
    freeArgument: true,
    run({ print, system, argument }) {
      if (!argument) {
        print('Use: buscar python', 'term-amber');
        return;
      }
      const found = system.search(argument).slice(0, 6);
      if (!found.length) print(`Nada encontrado para "${argument}".`, 'term-muted');
      for (const { group, label } of found) print(`${group}: ${label}`, 'term-ok');
    }
  },
  opens(['riseup'], 'abre o estudo de caso RiseUp', 'riseup', 'Abrindo o estudo de caso RiseUp...'),
  opens(['sobre', 'about'], 'formação, experiências e cursos', 'sobre', 'Abrindo Sobre...'),
  opens(['competencias', 'competências', 'skills'], 'tecnologias e onde usei cada uma', 'competencias', 'Abrindo Competências...'),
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

/** @type {(text: string) => { command: Command, argument: string } | null} */
export function findCommand(text) {
  const input = text.trim().toLowerCase();
  for (const command of commands) {
    for (const name of command.names) {
      if (input === name) return { command, argument: '' };
      if ((command.argumentOptions || command.freeArgument) && input.startsWith(`${name} `)) return { command, argument: input.slice(name.length).trim() };
    }
  }
  return null;
}

/** @param {string[]} words */
function commonPrefix(words) {
  let prefix = words[0];
  while (!words.every(word => word.startsWith(prefix))) prefix = prefix.slice(0, -1);
  return prefix;
}

/**
 * Autocomplete: null se não há o que completar. options traz as alternativas
 * quando ainda há mais de uma.
 * @type {(text: string) => { text: string, options: string[] } | null}
 */
export function completeCommand(text) {
  const input = text.trimStart().toLowerCase();
  if (!input) return null;

  let options = commands.flatMap(({ names, argumentOptions = [], freeArgument }) => {
    const command = names.find(name => name.startsWith(input));
    // Um nome por comando basta: "pro" sugere projetos, não projetos e projects.
    if (command) return argumentOptions.length || freeArgument ? `${command} ` : command;
    return argumentOptions.map(option => `${names[0]} ${option}`).filter(option => option.startsWith(input));
  });
  // Texto igual a um comando inteiro: nada a completar.
  if (options.includes(input)) options = options.filter(option => option !== input && option.trim() !== input);
  if (!options.length) return null;

  const completed = commonPrefix(options);
  if (options.length === 1 && completed === input) return null;
  return { text: completed, options: options.length > 1 ? options.map(option => option.trim()) : [] };
}
