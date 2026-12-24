/* Dados reais e verificados do portfólio de Davi Steil.
   Nota de privacidade: nenhum telefone, token, credencial local ou
   link privado quebrado (404) é exposto aqui. */

window.DAVI_DATA = {
  profile: {
    name: 'Davi Steil',
    fullName: 'Davi Pereira Steil',
    role: 'Back-end com Python, FastAPI & IA',
    goal: 'Busco estágio ou vaga júnior em Desenvolvimento de Software.',
    location: 'Brasília – DF',
    email: 'davipsteil@gmail.com',
    linkedin: 'https://www.linkedin.com/in/davi-steil',
    github: 'https://github.com/DaviSteil08',
    portfolioUrl: 'https://davisteil08.github.io/davi-steil-portifolio/',
    resumePath: 'curriculo/Curriculo_Davi_Steil.html',
    education: 'Bacharelado em Ciência da Computação — UCB (mar/2026 – dez/2029)',
    award: '2º lugar / 10 finalistas · Residência UCB + Porto Digital',
    english: 'Inglês B2 · Cambridge English'
  },

  themes: [
    { id: 'obsidian', label: 'Obsidiana', dot: '#67d4c4' },
    { id: 'crt', label: 'Fósforo CRT', dot: '#73e2a7' },
    { id: 'midnight', label: 'Meia-noite', dot: '#7ec2f4' },
    { id: 'paper-dark', label: 'Papel Escuro', dot: '#e6b86e' }
  ],

  skills: [
    {
      group: 'Linguagens',
      items: ['Python', 'JavaScript', 'SQL', 'C', 'TypeScript (projeto)']
    },
    {
      group: 'Back-end & IA',
      items: ['FastAPI', 'APIs REST', 'Google Gemini', 'Pytest', 'MySQL']
    },
    {
      group: 'Front-end',
      items: ['React', 'HTML5', 'CSS3', 'Bootstrap 5', 'Canvas']
    },
    {
      group: 'Qualidade & Fluxo',
      items: ['Git', 'GitHub', 'Testes de integração', 'Revisão de segurança']
    }
  ],

  experiences: [
    {
      title: 'RiseUp — Padaria Dona Cuca (Residência UCB + Porto Digital)',
      period: 'ago – dez 2026',
      desc: 'Integração da IA (Google Gemini) ao back-end em Python/FastAPI com banco MySQL, implementação conjunta no back-end com Guilherme Rabello e apoio na revisão e melhorias de segurança.'
    },
    {
      title: 'Residência Tecnológica — UCB e Porto Digital (2º lugar / 10 finalistas)',
      period: '2026',
      desc: 'Solução educacional inclusiva para lógica de programação e conteúdos STEM. Colaboração nas jornadas de uso, protótipo navegável e documentação.'
    },
    {
      title: 'Monitoria de informática para pessoas idosas — UCB',
      period: 'mar – jul 2026',
      desc: 'Iniciativa coletiva de inclusão digital, apoiando aulas de tecnologia básica e explicando ferramentas digitais de forma clara e acessível.'
    }
  ],

  courses: [
    { name: 'Introdução ao Pentest', org: 'Desec Security', status: 'Concluído' },
    { name: 'GitHub, Figma e Lean Canvas', org: 'TIC em Trilhas / UCB', status: 'Concluído' },
    { name: 'IA Skills Fest', org: 'Microsoft', status: 'Concluído' },
    { name: 'Cambridge English B2', org: 'Certificação', status: 'Intermediário-avançado' },
    { name: 'Formação Full Stack Web', org: 'Udemy (Jamilton)', status: 'Em andamento' },
    { name: 'Preparação DP-600', org: 'Microsoft', status: 'Em andamento' }
  ],

  projects: [
    {
      id: 'riseup',
      thumbClass: 'project-thumb--riseup',
      badge: 'PROJETO EM EQUIPE · PRIVADO',
      period: 'ago – dez 2026',
      title: 'RiseUp — Padaria Dona Cuca',
      shortTitle: 'RiseUp',
      summary: 'Plataforma de gestão com módulos de vendas, estoque, clientes, financeiro e relatórios com IA. Atuei na integração do Google Gemini com FastAPI e MySQL, no apoio geral ao back-end com Guilherme Rabello e na revisão de segurança.',
      tags: ['Python', 'FastAPI', 'MySQL', 'Google Gemini', 'React', 'TypeScript', 'Pytest'],
      type: 'case-study'
    },
    {
      id: 'weather',
      thumbClass: 'project-thumb--weather',
      badge: 'DEMO NO AR · CÓDIGO ABERTO',
      period: '2026',
      title: 'The Weather App',
      shortTitle: 'Weather App',
      summary: 'Aplicação climática com busca por cidade e autocomplete, geolocalização, previsão horária, favoritos com LocalStorage, busca otimizada com debounce e animações contextuais em Canvas.',
      tags: ['JavaScript', 'Open-Meteo API', 'Geocoding API', 'Canvas', 'LocalStorage'],
      demoUrl: 'https://davisteil08.github.io/The-Weather-App/',
      repoUrl: 'https://github.com/DaviSteil08/The-Weather-App',
      type: 'live'
    },
    {
      id: 'retrosound',
      thumbClass: 'project-thumb--retro',
      badge: 'DEMO NO AR · CÓDIGO ABERTO',
      period: '2026',
      title: 'RetroSound',
      shortTitle: 'RetroSound',
      summary: 'Boutique virtual conceitual de discos de vinil e vitrolas, com identidade visual inspirada em lojas clássicas, acervo responsivo e páginas de detalhe por álbum (incluindo Abbey Road).',
      tags: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'Font Awesome'],
      demoUrl: 'https://davisteil08.github.io/RetroSound/',
      repoUrl: 'https://github.com/DaviSteil08/RetroSound',
      type: 'live'
    }
  ],

  riseup: {
    title: 'RiseUp — Padaria Dona Cuca',
    period: 'ago – dez 2026',
    program: 'Residência Tecnológica · UCB + Porto Digital',
    database: 'MySQL',
    status: 'Código privado · estudo de caso com capturas autorizadas',
    overview: 'Sistema web de gestão para apoiar a rotina da padaria conectando operação, estoque, financeiro e relatórios assistidos por IA. Desenvolvido em equipe com foco em organização e confiabilidade no dia a dia.',
    problem: 'Centralizar controles de operação da padaria em uma única aplicação web, reduzindo dependência de processos dispersos e facilitando a leitura de dados com relatórios apoiados por IA.',
    contributions: [
      'Integração de Inteligência Artificial com Google Gemini ao back-end em Python e FastAPI.',
      'Implementação conjunta no back-end com Guilherme Rabello, conectando rotas, regras de negócio, banco MySQL e interface em React/TypeScript.',
      'Apoio na revisão e segurança do back-end: conferência dos fluxos existentes, identificação de erros e implementação de melhorias importantes.',
      'Participação nos testes de integração e correções até o ambiente local compilar e validar sem erros.'
    ],
    qaHighlights: [
      { value: '8 testes', label: 'Aprovados no ambiente local (Pytest)' },
      { value: 'Typecheck OK', label: 'Checagem de tipos sem erros' },
      { value: 'Build limpo', label: 'Compilação concluída sem falhas' }
    ],
    privacyNote: 'Por privacidade, o código-fonte permanece privado e as telas de vendas, clientes e configurações ficaram fora deste portfólio (elas exibem nomes, contatos e campos de token).',
    screensNote: 'As capturas abaixo foram autorizadas pela equipe e usam dados fictícios.',
    screens: [
      {
        file: 'assets/riseup/01-acesso.png',
        title: '01 · Tela de acesso',
        desc: 'Entrada autenticada da plataforma — sem exposição de credenciais locais ou tokens.',
        wide: false,
        ready: false
      },
      {
        file: 'assets/riseup/02-painel.png',
        title: '02 · Painel principal',
        desc: 'Visão geral da operação com atalhos diretos para os módulos da padaria.',
        wide: false,
        ready: false
      },
      {
        file: 'assets/riseup/03-estoque.png',
        title: '03 · Módulo de estoque',
        desc: 'Controle visual de itens e organização da disponibilidade de produtos.',
        wide: false,
        ready: false
      },
      {
        file: 'assets/riseup/04-financeiro.png',
        title: '04 · Módulo financeiro',
        desc: 'Acompanhamento de movimentações financeiras em ambiente com dados fictícios.',
        wide: false,
        ready: false
      },
      {
        file: 'assets/riseup/05-relatorios-ia.png',
        title: '05 · Relatórios com IA (Google Gemini)',
        desc: 'Integração entre back-end FastAPI, dados em MySQL e geração de análises assistidas por IA.',
        wide: true,
        ready: false
      }
    ],
    learnings: [
      'Trabalhar em equipe em um sistema real exige alinhar contratos entre front-end, API e banco o tempo inteiro.',
      'Integrar IA vai além de enviar um prompt: é preciso validar contexto, tratar falhas e pensar na segurança dos dados.',
      'Revisar o back-end com olhar de segurança desde cedo evita retrabalho grande na reta final da entrega.'
    ]
  },

  trashItems: [
    {
      name: 'hello_world.c',
      tag: 'NOSTALGIA',
      desc: 'Onde tudo começou: listas de lógica de programação em C na faculdade. Ainda públicas no GitHub para mostrar a evolução real.'
    },
    {
      name: 'link_privado_404.url',
      tag: 'CORRIGIDO',
      desc: 'Um antigo botão do RiseUp apontava para um repositório privado e dava erro 404. Substituído por este estudo de caso honesto e navegável.'
    },
    {
      name: 'fonte_5px_ilegiveis.css',
      tag: 'CORRIGIDO',
      desc: 'Na primeira versão do portfólio existiam rótulos de 5,4px no celular. Banidos para sempre — agora tudo tem no mínimo 12px.'
    },
    {
      name: 'ideia_todo_list_generica.txt',
      tag: 'DESCARTADO',
      desc: 'Em vez de mais uma lista de tarefas comum, o próximo projeto back-end será um monitor real de status das minhas demos.'
    }
  ],

  icons: {
    readme: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h5"/></svg>`,
    projetos: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`,
    riseup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2L3 7v10l9 5 9-5V7z"/><path d="M12 22V12"/><path d="M21 7l-9 5-9-5"/></svg>`,
    sobre: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></svg>`,
    curriculo: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h4"/></svg>`,
    terminal: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M7 9l3 3-3 3"/><path d="M13 15h4"/></svg>`,
    contato: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>`,
    lixeira: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M6 6l1 14h10l1-14"/></svg>`,
    lista: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>`,
    sistema: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>`,
    min: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14"/></svg>`,
    max: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="14" height="14" rx="1.5"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`
  },

  desktopIcons: [
    { id: 'readme', label: 'LEIA-ME.txt', tone: 'tone-accent' },
    { id: 'projetos', label: 'Projetos/', tone: 'tone-amber' },
    { id: 'riseup', label: 'RiseUp Case', tone: 'tone-ok' },
    { id: 'sobre', label: 'Sobre & Stack', tone: 'tone-info' },
    { id: 'curriculo', label: 'Curriculo.pdf', tone: 'tone-accent' },
    { id: 'terminal', label: 'Terminal', tone: '' },
    { id: 'contato', label: 'Contato', tone: 'tone-amber' },
    { id: 'lixeira', label: 'Lixeira', tone: '' }
  ]
};
