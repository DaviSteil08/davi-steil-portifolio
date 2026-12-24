# Arquitetura do DaviOS

## Camadas

| Pasta | Responsabilidade | Pode depender de |
| --- | --- | --- |
| `js/data` | Textos, projetos, temas e ícones | nada |
| `js/core` | Janelas, geometria, endereços, busca e preferências | `data` |
| `js/shell` | Papel de parede, barra de tarefas, menus, busca e avisos | `core`, `data` |
| `js/apps` | Conteúdo de cada janela | `core`, `data` |
| `js/main.js` | Liga tudo | todas |

Um aplicativo não conhece o gerenciador de janelas. Ele recebe `System`, um conjunto pequeno de ações (abrir, fechar, copiar e-mail), e por isso pode ser testado ou trocado sozinho.

## Decisões

**Tipos sem build.** O TypeScript confere o JavaScript pelos comentários JSDoc e por `js/types.d.ts`, em modo estrito. O navegador recebe os mesmos arquivos que estão no repositório.

**Uma fonte de estado.** `window-manager.js` guarda ordem, foco e posição das janelas. Barra de tarefas e ícones só acompanham.

**Uma fonte de conteúdo.** Projetos vivem em `data/projects.js`. A exceção é o resumo estático em `index.html`, que precisa existir sem JavaScript; um teste confere se ele acompanha os dados.

**Falhas isoladas.**

| O que falha | O que a pessoa vê |
| --- | --- |
| Um aplicativo | Um aviso na janela dele; o resto funciona |
| Um módulo no carregamento, ou JavaScript desligado | Resumo com projetos e contato |
| `localStorage` bloqueado ou com dado inválido | O layout e o tema padrão |
| Uma captura do RiseUp | A descrição do módulo |

**Nada de terceiros.** As fontes ficam no próprio site. A política de segurança (CSP) em cada página só aceita arquivos do próprio endereço.

## Precisa de back-end?

Hoje, não. O conteúdo muda pouco e é público, o contato é por e-mail e LinkedIn, e as preferências são só de quem visita. Um servidor traria custo, manutenção e superfície de ataque sem resolver um problema real.

Faria sentido quando existir uma destas necessidades:

1. **Formulário de contato**, se o e-mail não bastar.
2. **StatusPulse**, o monitor das demos citado em "Temas e sistema". É o melhor candidato, porque precisa rodar fora do navegador e mostraria back-end de verdade.

Um desenho possível, ainda não implementado:

```text
GET  /api/status     situação das demos, com horário da última checagem
POST /api/contato    nome, e-mail e mensagem; limite por IP e campo-isca
```

- API em FastAPI, em outro repositório, com validação por Pydantic e testes com Pytest.
- CORS liberado só para o endereço do portfólio; segredos em variáveis de ambiente.
- O site continua estático. Se a API não responder, o bloco some e o e-mail continua à mostra.
- A CSP do site precisaria de `connect-src` com o endereço da API.
