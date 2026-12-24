/* Projetos do portfólio. Para adicionar um, inclua um item aqui: a pasta de
   Projetos, a busca, o terminal, as competências e o Modo Recrutador leem esta
   lista. O contrato está em js/types.d.ts e é conferido por tests/dados.test.cjs.
   Só descreva o que o código ou o estudo de caso comprovam. */

/** @type {import('../types').Project[]} */
export const projects = [
  {
    id: 'riseup',
    title: 'RiseUp — Padaria Dona Cuca',
    shortTitle: 'RiseUp',
    kind: 'equipe',
    status: 'Código privado',
    period: 'ago – dez 2026',
    summary: 'Plataforma de gestão com módulos de vendas, estoque, clientes, financeiro e relatórios com IA. Atuei na integração do Google Gemini com FastAPI e MySQL, no apoio geral ao back-end e na revisão de segurança.',
    tags: ['Python', 'FastAPI', 'APIs REST', 'MySQL', 'SQL', 'Google Gemini', 'React', 'TypeScript', 'Pytest', 'Testes de integração', 'Revisão de segurança'],
    links: { page: 'riseup.html' },
    app: 'riseup'
  },
  {
    id: 'weather',
    title: 'The Weather App',
    shortTitle: 'Weather App',
    kind: 'individual',
    status: 'Demo no ar',
    period: '2026',
    summary: 'Previsão do tempo por cidade ou localização, com autocomplete, próximas horas, sete dias, favoritos e animações em Canvas que mudam com o clima.',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'APIs REST', 'Open-Meteo API', 'Canvas', 'LocalStorage'],
    links: {
      demo: 'https://davisteildev.github.io/The-Weather-App/',
      repo: 'https://github.com/davisteildev/The-Weather-App'
    },
    cover: {
      src: 'assets/projetos/weather.webp',
      width: 960,
      height: 600,
      alt: 'Tela do Weather App com a temperatura atual, a máxima, a mínima e a previsão da semana',
      note: 'Captura da demo com dados de exemplo.'
    },
    study: {
      problem: 'Consultar o clima de uma cidade parece simples, mas há nomes repetidos, respostas que chegam fora de ordem e conexões que falham. O app trata esses casos em vez de supor que tudo dá certo.',
      features: [
        'Busca com até cinco sugestões de cidade, ou pela localização, se a pessoa permitir.',
        'Condições atuais, próximas oito horas e sete dias, com qualidade do ar.',
        'Cidades favoritas salvas no navegador.',
        'Partículas em Canvas para sol, estrelas, chuva, neve e tempestade.'
      ],
      decisions: [
        { title: 'Só a última consulta vale', text: 'Cada pedido recebe um número. Se uma resposta antiga chega depois de uma nova, ela é descartada, e a tela não volta para a cidade anterior.' },
        { title: 'Coordenadas em vez de nomes', text: 'A previsão e os favoritos usam latitude e longitude, porque o mesmo nome pode ser de várias cidades.' },
        { title: 'Menos chamadas à API', text: 'A busca espera 260 ms sem digitação antes de consultar, em vez de chamar a API a cada tecla.' },
        { title: 'Falhas com resposta', text: 'Cidade não encontrada, conexão perdida e localização negada têm mensagens próprias. Sem dados de qualidade do ar, o resto da previsão continua.' }
      ]
    }
  },
  {
    id: 'retrosound',
    title: 'RetroSound',
    shortTitle: 'RetroSound',
    kind: 'individual',
    status: 'Demo no ar',
    period: '2026',
    summary: 'Vitrine conceitual de discos de vinil e vitrolas, com identidade inspirada em lojas clássicas e página de detalhe para cada item.',
    tags: ['JavaScript', 'HTML5', 'CSS3', 'Bootstrap 5', 'Font Awesome'],
    links: {
      demo: 'https://davisteildev.github.io/RetroSound/',
      repo: 'https://github.com/davisteildev/RetroSound'
    },
    cover: {
      src: 'assets/projetos/retrosound.webp',
      width: 960,
      height: 600,
      alt: 'Página inicial da RetroSound, em tons de marrom e dourado, com um disco de vinil e o título "Uma sala para ouvir discos inteiros"'
    },
    study: {
      problem: 'Lojas virtuais costumam ser parecidas. A proposta foi criar uma vitrine com o clima de uma loja de discos, em que a tipografia e as cores contam a história antes dos produtos.',
      features: [
        'Acervo com quatro itens: três discos e uma vitrola.',
        'Página de detalhe com formato, artista, ano e descrição.',
        'Layout responsivo, com menu próprio para telas menores.',
        'Animações reduzidas para quem pede menos movimento no sistema.'
      ],
      decisions: [
        { title: 'Uma página para todos os itens', text: 'O endereço diz qual item mostrar (?album=kind-of-blue), e o JavaScript preenche a mesma página com os dados dele.' },
        { title: 'Endereço errado não quebra', text: 'Se o item não existe no acervo, a página mostra um item padrão em vez de ficar vazia.' },
        { title: 'Bootstrap só como base', text: 'A grade e o menu vêm do Bootstrap 5. As cores, a tipografia e o disco são CSS próprio.' }
      ]
    }
  }
];

/** @param {string} id */
export const findProject = id => projects.find(project => project.id === id);

/** Projetos que usam uma tecnologia. @param {string} tag */
export const projectsWith = tag => projects.filter(project => project.tags.includes(tag));

/** Tecnologias de todos os projetos, das mais usadas às menos usadas. */
export const projectTags = [...new Set(projects.flatMap(project => project.tags))]
  .sort((a, b) => projectsWith(b).length - projectsWith(a).length || a.localeCompare(b, 'pt-BR'));
