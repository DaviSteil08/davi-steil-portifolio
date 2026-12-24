# Registro de validação

## Ciclo 6: revisão profunda (24/12/2026)

### Problemas corrigidos

- A busca não achava "python", "fastapi", "mysql", "vinil" nem "curriculo" sem acento. Agora procura em projetos, tecnologias, cursos e ações.
- Se um módulo falhasse, a página ficava vazia. Agora aparece o resumo com projetos e contato.
- Um aplicativo com erro não abria e não avisava. Agora o aviso aparece na janela dele.
- Com as janelas fechadas, o nome sumia da tela. Agora faz parte da área de trabalho.
- RetroSound e The Weather App só tinham um cartão. Agora têm estudo de caso e endereço próprio.
- Competências não tinha aplicativo.
- As fontes vinham do Google. Agora ficam no site, e a CSP bloqueia arquivos de outros endereços.
- Um tema salvo inválido voltou a ser trocado pelo padrão (erro criado e corrigido neste ciclo).

### Novidades

- Papel de parede, ícones, temas e tipografia próprios, a partir dos azulejos com o monograma DS.
- Encaixe de janelas nas bordas, F6 para alternar, Mostrar área de trabalho e fechar com o botão do meio.
- Tipos conferidos em modo estrito, ESLint e testes de dados. O workflow roda os três.

### Testes

- `npm run check` em uma cópia limpa, com `npm ci`: lint e tipos sem avisos, 133 testes aprovados.
- Testes novos: contrato dos projetos, resumo estático igual aos dados, tecnologias que não podem ser citadas, busca, encaixe, F6, endereços dos estudos de caso, falhas de módulo e de aplicativo, pedidos a outros sites e enquadramento em nove tamanhos de tela.
- O contraste foi medido nos cinco temas, agora também sobre o papel de parede.
- Revisão visual em computador (de 1024 a 1920 px de largura) e em celular, em pé e deitado.

### Limitações

- Só Chromium, com toque e celulares emulados. Faltam Safari, Firefox, aparelhos reais e leitores de tela.
- A capa do Weather App usa dados de exemplo, porque a API do clima não era acessível durante a captura. A legenda diz isso.
- O contraste não foi medido ao passar o mouse, na marca do papel de parede, no currículo nem na ampliação de imagens.

## Ciclo 5: currículo e publicação segura (24/12/2026)

### Feito

- O currículo tem um PDF real, de uma página A4 e com texto selecionável. Antes, o ícone dizia PDF, mas abria uma página web que ocupava duas folhas ao imprimir. O texto só mudou nas correções listadas abaixo.
- `npm run curriculo` gera o PDF a partir da versão web, que ganhou textos e botões maiores no celular.
- O aplicativo Currículo não promete mais compatibilidade com Gupy e LinkedIn, porque isso não foi testado.
- O workflow roda os testes em cada pull request e em cada push em `main`, e só publica se passarem.
- O site publicado leva só os arquivos do site; `docs/`, `tests/` e `scripts/` ficam de fora.
- Correções informadas por Davi: o 2º lugar é do projeto Access, não do RiseUp, e o site não cita mais colegas de equipe pelo nome.

### Testes

- A suíte completa passou em um clone limpo, com `npm ci`, como no GitHub Actions.
- Novos testes conferem se o PDF está atualizado e tem uma página, a leitura no celular e a lista de arquivos publicados.
- O workflow passou no `actionlint`.
- Responderam 200: as demos de RetroSound e The Weather App, o repositório do portfólio e as três versões citadas na Lixeira.
- Os repositórios de RetroSound e The Weather App constam como públicos na busca do GitHub.

### Limitações

- A segunda execução no GitHub achou um botão que passava da tela no Modo Recrutador, em celulares de 360 px com fonte mais larga. Os botões agora quebram a linha, e um teste repete o caso.
- A primeira execução no GitHub parou no limite de 10 minutos, baixando fontes extras do sistema que os testes não usam. O workflow agora instala só o navegador.
- O LinkedIn bloqueia a verificação automática. Davi confirmou o endereço `davi-steil`.
- `riseup.html`, o currículo e a imagem de compartilhamento só existirão no endereço público depois da publicação.

## Ciclo 4: terminal e Lixeira (24/12/2026)

### Feito

- Tab completa comandos e temas no terminal. Com mais de uma opção, mostra a lista.
- Tab só age quando há algo a completar; nos demais casos segue para o próximo controle, e o teclado não fica preso.
- A Lixeira passou a ter cinco itens do histórico deste repositório, cada um com tentativa, resultado e aprendizado. Quatro têm link para o código da época.
- Saíram dois itens que o repositório não comprova: `hello_world.c` e `ideia_todo_list_generica.txt`.

### Testes

- Todos os cenários de `npm test` passaram, incluindo os novos de autocomplete, histórico, comandos da ajuda e Lixeira.
- Um teste confere se os commits citados na Lixeira existem no histórico do Git.

### Limitações

- As mesmas dos ciclos anteriores: só Chromium, com toque e celulares emulados.
- Teclados de celular não têm Tab; ali, os atalhos do terminal cumprem esse papel.
- Os links da Lixeira para o GitHub não foram abertos no teste.

## Ciclo 3: temas e preferências (24/12/2026)

### Feito

- Tema Claro, somado aos quatro escuros. Sem escolha salva, o site segue o tema do sistema.
- O tema é aplicado antes da primeira pintura e vale também em `riseup.html`.
- Posição, tamanho, ordem, minimizadas e maximizadas voltam na visita seguinte, só no desktop.
- Se nenhuma janela ficou aberta, o LEIA-ME reabre, para a apresentação estar sempre na primeira tela.
- "Temas e sistema" ganhou ícone, inclusive no celular, e o botão "Restaurar layout padrão".

### Testes

- `npm test` cobre três arquivos: comportamento, layout e temas.
- O contraste é calculado em todo texto dos dez aplicativos, dos menus, da busca, da tela inicial do celular e de `riseup.html`, nos cinco temas, com mínimo de 4,5:1.
- A primeira medição reprovou as dicas dos campos do terminal e da busca, as legendas da busca e os rótulos do tema Papel Escuro. Todos foram corrigidos.
- Dados salvos inválidos e armazenamento bloqueado não quebram a página.

### Limitações

- As mesmas dos ciclos anteriores: só Chromium, com toque e celulares emulados.
- O contraste não foi medido em estados ao passar o mouse, nem em textos decorativos (marca d'água e miniaturas dos projetos).
- O currículo e a visualização ampliada de imagens não entram na medição.

## Ciclo 2: núcleo modular de janelas (24/12/2026)

### Feito

- Os cinco arquivos JavaScript viraram módulos em quatro pastas: `data`, `core`, `apps` e `shell`.
- As janelas têm uma única fonte de estado; a barra de tarefas e os ícones a acompanham.
- As janelas são redimensionadas por bordas e cantos, com mouse ou toque, e pelo teclado.
- Projetos, Sobre e Contato ficam fixos na barra de tarefas.
- Ao reduzir a tela, a janela se ajusta; ao ampliar, recupera o tamanho escolhido.
- O conteúdo se adapta à largura da janela, não só à da tela.
- A ajuda do terminal é gerada da lista de comandos.

### Testes

- Os 58 cenários de `npm test` passaram. Depois disso, dois ajustes de CSS (quebra de linha na barra de caminho e margem no celular) foram cobertos por nova execução dos testes de largura e toque.
- O HTML dos dez aplicativos e de `riseup.html` foi comparado antes e depois da separação em módulos: idêntico.
- Problemas encontrados e corrigidos: Projetos e RiseUp cortavam conteúdo em janelas estreitas.

### Limitações

- As mesmas do ciclo 1: só Chromium, com toque e celulares emulados.
- O site agora precisa de um servidor local para ser aberto no computador.
- Posição e tamanho das janelas ainda não são salvos (ciclo 3).

## Ciclo 1: correções e testes (24/12/2026)

### Corrigido

- Links diretos (`#riseup`, `#contato` e os demais) abrem à frente das outras janelas.
- No celular, Voltar sai do aplicativo aberto, e o botão fechar faz o mesmo.
- O estudo de caso não mostra mais quadros vazios nem nomes de arquivos. Cada captura aparece quando recebe `ready: true` em `js/data.js`.
- Sem JavaScript, `index.html` e `riseup.html` mostram perfil, projetos, atuação e contato.
- Abrir uma janela leva o foco até ela; fechar ou minimizar devolve o foco a um lugar visível.
- A busca Ctrl+K e a ampliação de imagens mantêm o foco dentro do diálogo.
- Esc fecha uma janela só quando o foco está nela, e nunca durante a digitação.
- Celulares deitados usam a interface de celular.
- No celular, controles têm pelo menos 44 px de altura.

### Testes

`npm test` tem 40 cenários em Chromium. Na execução completa, 37 passaram e 3 falharam:

| Falha | Causa | Correção |
| --- | --- | --- |
| Campo do terminal menor que 44 px | Regra não incluía o campo | CSS |
| Rolagem lateral na Lixeira em 360 px | Nome longo e etiqueta não quebravam linha | CSS |
| Medida errada ao maximizar | O teste media durante a animação de entrada | Teste |

Os três passaram ao serem repetidos. A revisão visual ainda revelou o papel de parede cobrindo a versão sem JavaScript. O teste ganhou essa verificação, falhou sem a correção e passou com ela. A suíte completa não foi repetida depois desses ajustes; foram repetidos os testes das partes alteradas.

### Limitações

- Só Chromium, com celulares emulados. Faltam Safari, Firefox, aparelhos reais e leitores de tela.
- O contraste não foi medido neste ciclo.
- Os testes bloqueiam a rede externa. As demos do RetroSound e do Weather App foram conferidas à parte e responderam normalmente; LinkedIn e GitHub não foram conferidos.
- O workflow de publicação ainda não executa os testes (ciclo 5).
