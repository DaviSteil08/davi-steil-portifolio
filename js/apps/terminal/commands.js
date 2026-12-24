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
        '              Prêmio: 2º/10 UCB + Porto Digital',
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
    takesArgument: true,
    run({ print, system, argument }) {
      if (themeIds.includes(argument)) {
        system.setTheme(argument);
        print(`Tema alterado para "${argument}".`, 'term-ok');
      } else {
        print(`Use: tema ${themeIds.join(' | ')}`, 'term-amber');
      }
    }
  },
  opens(['lixeira', 'trash'], 'bugs corrigidos e easter eggs', 'lixeira', 'Abrindo Lixeira...', 'term-amber'),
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
      if (command.takesArgument && input.startsWith(`${name} `)) return { command, argument: input.slice(name.length).trim() };
    }
  }
  return null;
}
