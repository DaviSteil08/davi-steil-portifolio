/* Estudo de caso do RiseUp. Só informações e capturas autorizadas.
   Uma captura aparece no site quando recebe `ready: true`. */

export const riseup = {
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
};
