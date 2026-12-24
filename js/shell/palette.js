/* Busca rápida de aplicativos, ações e temas (Ctrl/Cmd + K). */
import { createModal } from '../core/focus.js';
import { esc } from '../core/html.js';
import { setTheme } from '../core/preferences.js';
import { profile } from '../data/profile.js';
import { themes } from '../data/themes.js';
import { copyEmail, showToast } from './feedback.js';

export function createPalette({ openApp, onOpen }) {
  const backdrop = document.getElementById('cmdBackdrop');
  const input = document.getElementById('cmdInput');
  const list = document.getElementById('cmdList');
  const modal = createModal(backdrop);

  const items = [
    { label: 'LEIA-ME — Resumo e botões principais', hint: 'app', run: () => openApp('readme') },
    { label: 'Projetos — RiseUp, Weather App e RetroSound', hint: 'pasta', run: () => openApp('projetos') },
    { label: 'RiseUp — Estudo de Caso (Padaria Dona Cuca)', hint: 'case', run: () => openApp('riseup') },
    { label: 'Sobre & Competências — UCB, cursos e stack', hint: 'md', run: () => openApp('sobre') },
    { label: 'Currículo — Versão A4 / PDF (ATS-friendly)', hint: 'pdf', run: () => openApp('curriculo') },
    { label: 'Terminal interativo — help, neofetch, sudo contratar', hint: 'sh', run: () => openApp('terminal') },
    { label: 'Contato — E-mail, LinkedIn e GitHub', hint: 'mail', run: () => openApp('contato') },
    { label: 'Modo Recrutador — Lista limpa em 30s', hint: 'lista', run: () => openApp('recrutador') },
    { label: `Copiar e-mail (${profile.email})`, hint: 'ação', run: copyEmail },
    { label: 'Lixeira — Bugs corrigidos & easter eggs', hint: 'extra', run: () => openApp('lixeira') },
    ...themes.map(({ id, label }, index) => ({
      label: `Tema: ${label}${index === 0 ? ' (padrão)' : ''}`,
      hint: 'tema',
      run() {
        setTheme(id);
        showToast(`Tema: ${label}`);
      }
    }))
  ];
  let matches = items;
  let selected = 0;

  function select(index) {
    selected = index;
    [...list.querySelectorAll('.cmd-item')].forEach((node, i) => {
      node.classList.toggle('is-active', i === index);
      if (i === index) node.scrollIntoView({ block: 'nearest' });
    });
  }

  function run(item) {
    modal.close();
    item.run();
  }

  function render() {
    const query = input.value.trim().toLowerCase();
    matches = items.filter(({ label, hint }) => `${label}\n${hint}`.toLowerCase().includes(query));
    list.innerHTML = matches.length
      ? matches.map(({ label, hint }) => `<button type="button" class="cmd-item"><span>${esc(label)}</span><small>${esc(hint)}</small></button>`).join('')
      : '<div class="cmd-empty">Nenhum comando encontrado.</div>';
    list.querySelectorAll('.cmd-item').forEach((node, i) => node.addEventListener('click', () => run(matches[i])));
    select(0);
  }

  input.addEventListener('input', render);
  input.addEventListener('keydown', event => {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step && matches.length) {
      event.preventDefault();
      select((selected + step + matches.length) % matches.length);
    } else if (event.key === 'Enter' && matches.length) {
      event.preventDefault();
      run(matches[selected]);
    }
  });
  backdrop.addEventListener('click', event => { if (event.target === backdrop) modal.close(); });

  function open() {
    onOpen();
    input.value = '';
    render();
    modal.open(input);
  }
  document.getElementById('cmdTrigger').addEventListener('click', open);

  return { close: modal.close, toggle: () => (modal.isOpen ? modal.close() : open()) };
}
