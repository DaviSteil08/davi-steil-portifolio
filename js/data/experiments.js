/* Itens da Lixeira: só o que o histórico do repositório comprova.
   commit (opcional) é a versão pública em que o item pode ser visto. */

export const experiments = [
  {
    name: 'primeira_pagina.html',
    period: 'mar 2026',
    tried: 'Publicar a primeira versão deste site: uma página única, em inglês, com três projetos citados só pelo nome.',
    happened: 'A largura era fixa em 700 px, maior que a tela de um celular, nenhum projeto podia ser aberto e o currículo apontava para um arquivo que não estava no repositório.',
    learned: 'Um portfólio precisa caber no celular e levar a algo que a pessoa possa abrir.',
    commit: 'c80c6b0'
  },
  {
    name: 'painel_com_numeros.html',
    period: 'dez 2026',
    tried: 'Ilustrar o RiseUp com um painel de exemplo, com vendas do dia, estoque e clientes.',
    happened: 'Os valores eram só de exemplo, mas pareciam resultados reais da padaria. Saíram na versão seguinte.',
    learned: 'Ilustração tem que ser identificada como ilustração, e número só entra quando é real.',
    commit: 'c92a962'
  },
  {
    name: 'letras_de_5px.css',
    period: 'dez 2026',
    tried: 'Usar rótulos minúsculos nas prévias dos projetos e nos detalhes da página.',
    happened: 'Em celulares estreitos, alguns textos chegavam a 5,4 px e ficavam ilegíveis.',
    learned: 'O texto agora tem no mínimo 12 px no celular, e um teste automático confere isso.',
    commit: '9931de3'
  },
  {
    name: 'link_privado.url',
    period: 'dez 2026',
    tried: 'Levar o botão do RiseUp direto ao repositório do projeto.',
    happened: 'O repositório é privado, então quem clicava encontrava um erro 404.',
    learned: 'Quando o código não pode ser aberto, um estudo de caso explica melhor o que foi feito.',
    commit: '9931de3'
  },
  {
    name: 'voltar_sem_efeito.js',
    period: 'dez 2026',
    tried: 'Abrir cada aplicativo em tela cheia no celular, com um endereço próprio.',
    happened: 'O botão Voltar mudava o endereço, mas o aplicativo continuava na tela.',
    learned: 'Endereço e tela precisam mudar juntos. Agora Voltar fecha o aplicativo, e há um teste para isso.'
  }
];
