/* Aplicativos do DaviOS, na ordem dos ícones. O contrato está em js/types.d.ts
   (App). Para criar um, exporte o objeto em um arquivo e inclua-o aqui: ícone,
   Menu Iniciar, busca e endereço são criados a partir dele. */
import readme from './readme.js';
import projetos from './projetos.js';
import riseup from './riseup.js';
import sobre from './sobre.js';
import competencias from './competencias.js';
import curriculo from './curriculo.js';
import contato from './contato.js';
import terminal from './terminal/index.js';
import lixeira from './lixeira.js';
import sistema from './sistema.js';
import recrutador from './recrutador.js';

export const apps = [readme, projetos, riseup, sobre, competencias, curriculo, contato, terminal, lixeira, sistema, recrutador];
