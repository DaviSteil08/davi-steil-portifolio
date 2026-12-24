# Davi Steil — Portfólio Interativo (DaviOS)

Portfólio pessoal em formato de **computador interativo** (`DaviOS`), construído com **HTML semântico, CSS e JavaScript puro** (sem frameworks pesados nem build obrigatório).

Sou estudante de Ciência da Computação na UCB com foco em **Back-end** e busco uma oportunidade de **estágio ou vaga júnior**.

## Acessar

- **Portfólio:** https://davisteildev.github.io/davisteildev-portifolio/
- **Estudo de caso RiseUp:** https://davisteildev.github.io/davisteildev-portifolio/riseup.html
- **Currículo (A4 / PDF público, sem telefone):** https://davisteildev.github.io/davisteildev-portifolio/curriculo/Curriculo_Davi_Steil.pdf
- **LinkedIn:** https://www.linkedin.com/in/davi-steil
- **GitHub:** https://github.com/davisteildev
- **E-mail:** davipsteil@gmail.com

## Recursos do DaviOS

- **Área de trabalho:** papel de parede próprio, feito de azulejos com quartos de círculo que formam o monograma DS. Nome, foco e contato ficam sempre nela.
- **Janelas:** abrem, fecham, minimizam, maximizam, redimensionam e encaixam nas bordas da tela. Posição, tamanho e tema ficam salvos no navegador.
- **Projetos:** pasta com filtro por tecnologia e um estudo de caso para cada projeto, com endereço próprio, como `#projetos/weather`.
- **Competências:** cada tecnologia leva aos projetos que a usam.
- **Busca (`Ctrl/Cmd+K`):** encontra projetos, tecnologias, cursos e ações, com ou sem acento.
- **Terminal:** `help` lista os comandos. Tem histórico (↑ ↓) e autocomplete (Tab).
- **Modo Recrutador:** tudo em uma página, para leitura rápida.
- **Celular:** um aplicativo por vez, em tela cheia, e o botão Voltar funciona como se espera.
- **Teclado:** F6 alterna janelas, Esc fecha, e as setas movem a janela com o foco no ícone da barra de título.

## Projetos em destaque

- **RiseUp — Padaria Dona Cuca** *(equipe, código privado — Residência Tecnológica UCB + Porto Digital, ago–dez 2026)* — Python, FastAPI, MySQL, Google Gemini, React/TypeScript e Pytest. Minha atuação envolveu integração da IA (Google Gemini) com o back-end, implementação do back-end em equipe e apoio na revisão/segurança do back-end (8 testes aprovados, typecheck e build limpos no ambiente local). Apresentado em estudo de caso; as capturas entram quando forem autorizadas.
- **The Weather App** *(pessoal, código aberto)* — JavaScript, Open-Meteo API, Geocoding API, Canvas, LocalStorage e debounce. [Demo](https://davisteildev.github.io/The-Weather-App/) · [Código](https://github.com/davisteildev/The-Weather-App)
- **RetroSound** *(pessoal, código aberto)* — HTML5, CSS3, Bootstrap 5, JavaScript e Font Awesome. [Demo](https://davisteildev.github.io/RetroSound/) · [Código](https://github.com/davisteildev/RetroSound)

## Estrutura

```text
├── index.html                    # Desktop interativo DaviOS
├── riseup.html                   # Estudo de caso compartilhável (mesma casca visual)
├── favicon.svg                   # Monograma vetorial DS.
├── css/                          # tokens (temas), desktop, windows, apps, case-study e mobile
├── js/
│   ├── main.js                   # Monta o desktop; riseup-page.js monta riseup.html
│   ├── types.d.ts                # Contratos: projeto, aplicativo, layout e busca
│   ├── core/                     # Janelas, geometria, endereços, busca e preferências
│   ├── shell/                    # Papel de parede, barra de tarefas, menus, busca e avisos
│   ├── apps/                     # Um arquivo por aplicativo (a lista está em apps/index.js)
│   └── data/                     # Textos, projetos, temas e ícones
├── curriculo/
│   ├── Curriculo_Davi_Steil.html # Currículo na web (sem telefone); fonte do PDF
│   └── Curriculo_Davi_Steil.pdf  # Uma página A4, gerada por npm run curriculo
└── assets/
    ├── fonts/                    # Archivo e IBM Plex Mono, com as licenças
    ├── projetos/                 # Capas dos projetos (960x600)
    ├── og-preview.png            # Preview 1200x630 para LinkedIn/Open Graph
    └── riseup/                   # Espaço para 5 capturas autorizadas (ainda não incluídas)
```

## Executar localmente

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000`. Abrir o `index.html` com dois cliques não funciona, porque o navegador bloqueia módulos JavaScript fora de um servidor.

## Testes

```bash
npm ci
npx playwright install chromium
npm test
```

`npm run check` roda também o lint e a checagem de tipos. O site em si não tem dependências nem etapa de build: os pacotes servem só para verificar o código.

Os testes abrem o site em um Chromium real e conferem janelas, foco do teclado, histórico do celular, layout salvo, contraste dos temas, tamanho dos controles, falhas de carregamento e a versão sem JavaScript. O registro de cada ciclo está em [`docs/validacao.md`](docs/validacao.md).

## Adicionar um projeto

1. Inclua um item em `js/data/projects.js`, seguindo o contrato `Project` de `js/types.d.ts`.
2. Se houver captura, salve um `.webp` de 960x600 em `assets/projetos/`.
3. Acrescente título e links ao resumo estático no fim de `index.html`.
4. Rode `npm run check`: os testes apontam campo vazio, link ausente e resumo desatualizado.

Pasta, busca, terminal, competências e Modo Recrutador leem essa lista. As decisões de arquitetura estão em [`docs/arquitetura.md`](docs/arquitetura.md).

## Currículo

Edite `curriculo/Curriculo_Davi_Steil.html` e rode `npm run curriculo` para atualizar o PDF. Um teste falha se o PDF ficar desatualizado ou passar de uma página.

## Publicação

Cada push em `main` roda lint, tipos e testes no GitHub Actions. O site só é publicado se tudo passar, e só com os arquivos do site: `docs/`, `tests/` e `scripts/` ficam de fora. Pull requests rodam os testes sem publicar.
