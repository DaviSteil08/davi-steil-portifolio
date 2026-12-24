# Davi Steil — Portfólio Interativo (DaviOS)

Portfólio pessoal em formato de **computador interativo** (`DaviOS`), construído com **HTML semântico, CSS e JavaScript puro** (sem frameworks pesados nem build obrigatório).

Sou estudante de Ciência da Computação na UCB com foco em **Back-end** e busco uma oportunidade de **estágio ou vaga júnior**.

## Acessar

- **Portfólio:** https://davisteil08.github.io/davi-steil-portifolio/
- **Estudo de caso RiseUp:** https://davisteil08.github.io/davi-steil-portifolio/riseup.html
- **Currículo (A4 / PDF público, sem telefone):** https://davisteil08.github.io/davi-steil-portifolio/curriculo/Curriculo_Davi_Steil.pdf
- **LinkedIn:** https://www.linkedin.com/in/davi-steil
- **GitHub:** https://github.com/DaviSteil08
- **E-mail:** davipsteil@gmail.com

## Recursos do DaviOS

- **Área de trabalho real (desktop):** ícones clicáveis, Menu Iniciar, barra de tarefas fixa, relógio ao vivo de Brasília (`UTC-3`), cinco temas (um claro e quatro escuros) e janelas que **abrem, fecham, minimizam, maximizam, arrastam, redimensionam e alternam foco**. Pelo teclado, use as setas no ícone da barra de título; com Shift, redimensionam. A posição, o tamanho e o tema ficam salvos no navegador.
- **Regra dos 5 segundos:** a janela `LEIA-ME.txt` já abre na entrada com foco profissional, destaque de `2º lugar / 10 finalistas` com o projeto Access (Residência UCB + Porto Digital) e atalhos em 1 clique para Projetos, RiseUp, Currículo e e-mail.
- **Terminal interativo + Paleta `Ctrl/Cmd+K`:** comandos `help`, `whoami`, `neofetch`, `projetos`, `riseup`, `sobre`, `cv`, `email`, `tema`, `lixeira` e `sudo contratar`, com histórico (↑ ↓) e autocomplete (Tab).
- **Modo Recrutador:** visão em lista limpa em tela cheia para leitura em 30 segundos.
- **Mobile (`DaviOS Pocket`):** abaixo de `768px`, vira um launcher com apps em tela cheia, dock fixo e navegação confortável no navegador interno do LinkedIn.

## Projetos em destaque

- **RiseUp — Padaria Dona Cuca** *(equipe, código privado — Residência Tecnológica UCB + Porto Digital, ago–dez 2026)* — Python, FastAPI, MySQL, Google Gemini, React/TypeScript e Pytest. Minha atuação envolveu integração da IA (Google Gemini) com o back-end, implementação do back-end em equipe e apoio na revisão/segurança do back-end (8 testes aprovados, typecheck e build limpos no ambiente local). Apresentado em estudo de caso; as capturas entram quando forem autorizadas.
- **The Weather App** *(pessoal, código aberto)* — JavaScript, Open-Meteo API, Geocoding API, Canvas, LocalStorage e debounce. [Demo](https://davisteil08.github.io/The-Weather-App/) · [Código](https://github.com/DaviSteil08/The-Weather-App)
- **RetroSound** *(pessoal, código aberto)* — HTML5, CSS3, Bootstrap 5, JavaScript e Font Awesome. [Demo](https://davisteil08.github.io/RetroSound/) · [Código](https://github.com/DaviSteil08/RetroSound)

## Estrutura

```text
├── index.html                    # Desktop interativo DaviOS
├── riseup.html                   # Estudo de caso compartilhável (mesma casca visual)
├── favicon.svg                   # Monograma vetorial DS.
├── css/                          # tokens, desktop, windows, case-study e mobile
├── js/
│   ├── main.js                   # Monta o desktop; riseup-page.js monta riseup.html
│   ├── core/                     # Janelas, geometria, endereços, foco e preferências
│   ├── shell/                    # Barra de tarefas, menus, busca, ícones e avisos
│   ├── apps/                     # Um arquivo por aplicativo (contrato em apps/index.js)
│   └── data/                     # Textos, projetos, temas e ícones
├── curriculo/
│   ├── Curriculo_Davi_Steil.html # Currículo na web (sem telefone); fonte do PDF
│   └── Curriculo_Davi_Steil.pdf  # Uma página A4, gerada por npm run curriculo
└── assets/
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

Os testes abrem o site em um Chromium real e conferem janelas, foco do teclado, histórico do celular, layout salvo, contraste dos temas, tamanho dos controles e a versão sem JavaScript. O registro de cada ciclo está em [`docs/validacao.md`](docs/validacao.md).

## Currículo

Edite `curriculo/Curriculo_Davi_Steil.html` e rode `npm run curriculo` para atualizar o PDF. Um teste falha se o PDF ficar desatualizado ou passar de uma página.

## Publicação

Cada push em `main` roda os testes no GitHub Actions. O site só é publicado se todos passarem, e só com os arquivos do site: `docs/`, `tests/` e `scripts/` ficam de fora. Pull requests rodam os testes sem publicar.
