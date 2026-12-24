/* Aplicativos do DaviOS, na ordem dos ícones. Para criar um, exporte:
   - id, hash, icon, title, shortTitle, width, height
   - render(container, system): monta o conteúdo
   Opcionais: desktopIcon { label, tone }, pinned (fixo na barra), flush (sem margem
   interna), startMaximized, position(w, h, width, height) e onFocus(el, { compact }). */
import readme from './readme.js';
import projetos from './projetos.js';
import riseup from './riseup.js';
import sobre from './sobre.js';
import curriculo from './curriculo.js';
import terminal from './terminal/index.js';
import contato from './contato.js';
import lixeira from './lixeira.js';
import sistema from './sistema.js';
import recrutador from './recrutador.js';

export const apps = [readme, projetos, riseup, sobre, curriculo, terminal, contato, lixeira, sistema, recrutador];
