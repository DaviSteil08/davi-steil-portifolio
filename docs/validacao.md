# Registro de validação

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
