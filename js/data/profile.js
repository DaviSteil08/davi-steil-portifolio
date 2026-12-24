/* Perfil público. Não inclua telefone, tokens nem credenciais. */

export const profile = {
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
  resumePdfPath: 'curriculo/Curriculo_Davi_Steil.pdf',
  education: 'Bacharelado em Ciência da Computação — UCB (mar/2026 – dez/2029)',
  award: '2º lugar / 10 finalistas com o projeto Access · Residência UCB + Porto Digital',
  english: 'Inglês B2 · Cambridge English'
};

export const skills = [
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
];

export const experiences = [
  {
    title: 'RiseUp — Padaria Dona Cuca (Residência UCB + Porto Digital)',
    period: 'ago – dez 2026',
    desc: 'Integração da IA (Google Gemini) ao back-end em Python/FastAPI com banco MySQL, implementação do back-end em equipe e apoio na revisão e melhorias de segurança.'
  },
  {
    title: 'Access — Residência Tecnológica UCB + Porto Digital (2º lugar / 10 finalistas)',
    period: '2026',
    desc: 'Primeiro projeto da Residência: solução educacional inclusiva para lógica de programação e conteúdos STEM. Colaboração nas jornadas de uso, protótipo navegável e documentação.'
  },
  {
    title: 'Monitoria de informática para pessoas idosas — UCB',
    period: 'mar – jul 2026',
    desc: 'Iniciativa coletiva de inclusão digital, apoiando aulas de tecnologia básica e explicando ferramentas digitais de forma clara e acessível.'
  }
];

export const courses = [
  { name: 'Introdução ao Pentest', org: 'Desec Security', status: 'Concluído' },
  { name: 'GitHub, Figma e Lean Canvas', org: 'TIC em Trilhas / UCB', status: 'Concluído' },
  { name: 'IA Skills Fest', org: 'Microsoft', status: 'Concluído' },
  { name: 'Cambridge English B2', org: 'Certificação', status: 'Intermediário-avançado' },
  { name: 'Formação Full Stack Web', org: 'Udemy (Jamilton)', status: 'Em andamento' },
  { name: 'Preparação DP-600', org: 'Microsoft', status: 'Em andamento' }
];
