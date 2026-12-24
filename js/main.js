/* Inicialização do DaviOS: ícones do desktop, barra de tarefas, Menu Iniciar,
   relógio ao vivo (Brasília), temas, paleta Ctrl/Cmd+K, toast, lightbox e confete. */

(function () {
  const THEME_KEY = 'davios-theme';
  const d = window.DAVI_DATA;
  const p = d.profile;

  const isStandaloneCase = document.body.dataset.page === 'riseup';

  /* Utilitários globais de UI */
  function getTheme() {
    return document.documentElement.dataset.theme || 'obsidian';
  }

  function setTheme(themeId) {
    const valid = d.themes.some(t => t.id === themeId) ? themeId : 'obsidian';
    document.documentElement.dataset.theme = valid;
    try {
      localStorage.setItem(THEME_KEY, valid);
    } catch (_) {}
    document.querySelectorAll('[data-theme-btn]').forEach(btn => {
      btn.classList.toggle('is-active', btn.dataset.themeBtn === valid);
    });
  }

  function showToast(msg) {
    let wrap = document.querySelector('.toast-container');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.className = 'toast-container';
      wrap.setAttribute('aria-live', 'polite');
      document.body.appendChild(wrap);
    }
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    wrap.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s';
      setTimeout(() => toast.remove(), 260);
    }, 2800);
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(p.email);
      showToast(`E-mail copiado: ${p.email}`);
    } catch (_) {
      const ta = document.createElement('textarea');
      ta.value = p.email;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (__) {}
      ta.remove();
      showToast(`E-mail pronto: ${p.email}`);
    }
  }

  function celebrate() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let layer = document.querySelector('.confetti-layer');
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'confetti-layer';
      layer.setAttribute('aria-hidden', 'true');
      document.body.appendChild(layer);
    }
    const colors = ['#67d4c4', '#e6b86e', '#8bb8e8', '#6fd3a3', '#eef2f6'];
    for (let i = 0; i < 42; i++) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.setProperty('--drift', `${(Math.random() - 0.5) * 180}px`);
      piece.style.animationDuration = `${1.4 + Math.random() * 1.4}s`;
      piece.style.animationDelay = `${Math.random() * 0.25}s`;
      layer.appendChild(piece);
      setTimeout(() => piece.remove(), 3200);
    }
  }

  /* Diálogos modais: o restante da página fica inerte e o foco volta ao fechar. */
  function createModal(el) {
    const background = document.querySelectorAll('.os-shell, .case-shell-page, .skip-link');
    let previous = null;
    return {
      open(focusTarget) {
        previous = document.activeElement;
        el.hidden = false;
        background.forEach(node => { node.inert = true; });
        focusTarget.focus();
      },
      close() {
        if (el.hidden) return false;
        el.hidden = true;
        background.forEach(node => { node.inert = false; });
        if (previous && previous.isConnected) previous.focus({ preventScroll: true });
        return true;
      }
    };
  }

  function setupLightbox() {
    const box = document.getElementById('lightbox');
    if (!box) return { openLightbox: () => {}, closeLightbox: () => false };
    const img = box.querySelector('img');
    const titleEl = box.querySelector('[data-lb-title]');
    const descEl = box.querySelector('[data-lb-desc]');
    const closeBtn = box.querySelector('[data-lb-close]');
    const modal = createModal(box);

    function openLightbox(src, title, desc) {
      img.src = src;
      img.alt = title || 'Captura do RiseUp';
      titleEl.textContent = title || '';
      descEl.textContent = desc || '';
      modal.open(closeBtn);
    }

    function closeLightbox() {
      if (!modal.close()) return false;
      img.removeAttribute('src');
      return true;
    }

    closeBtn.addEventListener('click', closeLightbox);
    box.addEventListener('click', e => {
      if (e.target === box) closeLightbox();
    });

    return { openLightbox, closeLightbox };
  }

  function updateClock() {
    const now = new Date();
    let timeStr = '--:--';
    let dateStr = '';
    try {
      timeStr = new Intl.DateTimeFormat('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'America/Sao_Paulo'
      }).format(now);
      dateStr = new Intl.DateTimeFormat('pt-BR', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        timeZone: 'America/Sao_Paulo'
      }).format(now);
    } catch (_) {
      timeStr = now.toTimeString().slice(0, 5);
    }
    document.querySelectorAll('[data-clock-time]').forEach(el => { el.textContent = timeStr; });
    document.querySelectorAll('[data-clock-date]').forEach(el => { el.textContent = dateStr; });
  }

  /* Inicialização comum */
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) setTheme(saved);
  } catch (_) {}

  const lb = setupLightbox();
  window.DaviUI = {
    copyEmail,
    showToast,
    setTheme,
    getTheme,
    celebrate,
    openLightbox: lb.openLightbox
  };

  updateClock();
  setInterval(updateClock, 20000);

  /* Se for a página direta riseup.html, monta o conteúdo na casca do SO */
  if (isStandaloneCase) {
    const host = document.getElementById('riseupStandalone');
    if (host) {
      host.innerHTML = window.DaviApps.renderRiseUpContent({ standalone: true });
      window.DaviApps.hydrateRiseUpGallery(host);
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') lb.closeLightbox();
    });
    return;
  }

  /* =========================================================
     Desktop Interativo (index.html)
     ========================================================= */
  const layer = document.getElementById('windowLayer');
  const taskbarApps = document.getElementById('taskbarApps');
  const iconsEl = document.getElementById('desktopIcons');
  const startBtn = document.getElementById('startBtn');
  const startMenu = document.getElementById('startMenu');
  const clockBtn = document.getElementById('clockBtn');
  const trayPopover = document.getElementById('trayPopover');
  const cmdBackdrop = document.getElementById('cmdBackdrop');
  const cmdInput = document.getElementById('cmdInput');
  const cmdList = document.getElementById('cmdList');
  const rebootOverlay = document.getElementById('rebootOverlay');
  const cmdModal = createModal(cmdBackdrop);

  let registry = {};

  function openApp(id, options = {}) {
    closeMenus();
    const meta = registry[id];
    if (!meta) return;
    window.WindowManager.open(meta, options);
  }

  function closeMenus() {
    if (startMenu) {
      startMenu.hidden = true;
      startBtn.setAttribute('aria-expanded', 'false');
    }
    if (trayPopover) {
      trayPopover.hidden = true;
      clockBtn.setAttribute('aria-expanded', 'false');
    }
  }

  /* Paleta Ctrl/Cmd + K */
  const paletteItems = [
    { label: 'LEIA-ME — Resumo e botões principais', hint: 'app', run: () => openApp('readme') },
    { label: 'Projetos — RiseUp, Weather App e RetroSound', hint: 'pasta', run: () => openApp('projetos') },
    { label: 'RiseUp — Estudo de Caso (Padaria Dona Cuca)', hint: 'case', run: () => openApp('riseup') },
    { label: 'Sobre & Competências — UCB, cursos e stack', hint: 'md', run: () => openApp('sobre') },
    { label: 'Currículo — Versão A4 / PDF (ATS-friendly)', hint: 'pdf', run: () => openApp('curriculo') },
    { label: 'Terminal interativo — help, neofetch, sudo contratar', hint: 'sh', run: () => openApp('terminal') },
    { label: 'Contato — E-mail, LinkedIn e GitHub', hint: 'mail', run: () => openApp('contato') },
    { label: 'Modo Recrutador — Lista limpa em 30s', hint: 'lista', run: () => openApp('recrutador') },
    { label: 'Copiar e-mail (davipsteil@gmail.com)', hint: 'ação', run: () => copyEmail() },
    { label: 'Lixeira — Bugs corrigidos & easter eggs', hint: 'extra', run: () => openApp('lixeira') },
    { label: 'Tema: Obsidiana (padrão)', hint: 'tema', run: () => { setTheme('obsidian'); showToast('Tema: Obsidiana'); } },
    { label: 'Tema: Fósforo CRT', hint: 'tema', run: () => { setTheme('crt'); showToast('Tema: Fósforo CRT'); } },
    { label: 'Tema: Meia-noite', hint: 'tema', run: () => { setTheme('midnight'); showToast('Tema: Meia-noite'); } },
    { label: 'Tema: Papel Escuro', hint: 'tema', run: () => { setTheme('paper-dark'); showToast('Tema: Papel Escuro'); } }
  ];

  let cmdIndex = 0;
  let cmdFiltered = paletteItems;

  function renderCmdList() {
    const q = (cmdInput.value || '').trim().toLowerCase();
    cmdFiltered = q
      ? paletteItems.filter(it => it.label.toLowerCase().includes(q) || it.hint.toLowerCase().includes(q))
      : paletteItems;
    cmdIndex = 0;

    if (!cmdFiltered.length) {
      cmdList.innerHTML = '<div class="cmd-empty">Nenhum comando encontrado.</div>';
      return;
    }

    cmdList.innerHTML = cmdFiltered.map((it, idx) => `
      <button type="button" class="cmd-item${idx === 0 ? ' is-active' : ''}" data-cmd-idx="${idx}">
        <span>${it.label}</span>
        <small>${it.hint}</small>
      </button>
    `).join('');

    cmdList.querySelectorAll('[data-cmd-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const picked = cmdFiltered[Number(btn.dataset.cmdIdx)];
        closeCmdPalette();
        if (picked) picked.run();
      });
    });
  }

  function openCmdPalette() {
    closeMenus();
    cmdInput.value = '';
    renderCmdList();
    cmdModal.open(cmdInput);
  }

  function closeCmdPalette() {
    return cmdModal.close();
  }

  cmdInput.addEventListener('input', renderCmdList);
  cmdInput.addEventListener('keydown', e => {
    const nodes = Array.from(cmdList.querySelectorAll('.cmd-item'));
    if (e.key === 'ArrowDown' && nodes.length) {
      e.preventDefault();
      cmdIndex = (cmdIndex + 1) % nodes.length;
      nodes.forEach((n, i) => n.classList.toggle('is-active', i === cmdIndex));
      nodes[cmdIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp' && nodes.length) {
      e.preventDefault();
      cmdIndex = (cmdIndex - 1 + nodes.length) % nodes.length;
      nodes.forEach((n, i) => n.classList.toggle('is-active', i === cmdIndex));
      nodes[cmdIndex].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && cmdFiltered[cmdIndex]) {
      e.preventDefault();
      const picked = cmdFiltered[cmdIndex];
      closeCmdPalette();
      picked.run();
    }
  });
  cmdBackdrop.addEventListener('click', e => {
    if (e.target === cmdBackdrop) closeCmdPalette();
  });

  /* Boot opcional no botão "Reiniciar" (nunca roda ao abrir a página!) */
  function playReboot() {
    closeMenus();
    if (!rebootOverlay) return;
    rebootOverlay.hidden = false;
    rebootOverlay.innerHTML = '';
    const lines = [
      '[ OK ] Encerrando sessão atual...',
      '[ OK ] Verificando integridade dos links públicos (zero 404)...',
      '[ OK ] Carregando projetos: RiseUp, Weather App, RetroSound...',
      '[ OK ] Bem-vindo de volta ao DaviOS v2.0.'
    ];
    lines.forEach((txt, i) => {
      setTimeout(() => {
        const pEl = document.createElement('p');
        pEl.textContent = txt;
        rebootOverlay.appendChild(pEl);
      }, i * 260);
    });
    setTimeout(() => {
      rebootOverlay.hidden = true;
      window.WindowManager.closeAll();
      if (!window.WindowManager.isMobile()) openApp('terminal', { updateHash: false });
      openApp('readme', { updateHash: false });
    }, 1350);
  }

  /* Monta registry de apps e gerenciador de janelas */
  window.WindowManager.init({
    layer,
    taskbar: taskbarApps,
    // No celular o aplicativo cobre a tela: o que está atrás sai da navegação por teclado.
    onChange({ compact, focusedId }) {
      document.querySelectorAll('.mobile-statusbar, .mobile-welcome, .desktop-icons, .mobile-dock, .skip-link')
        .forEach(el => { el.inert = compact && focusedId !== null; });
    }
  });

  registry = window.DaviApps.buildRegistry({
    openApp,
    copyEmail,
    setTheme,
    getTheme,
    openRecruiterMode: () => openApp('recrutador'),
    openCmdPalette
  });

  /* Renderiza ícones da área de trabalho */
  iconsEl.innerHTML = d.desktopIcons.map(ic => `
    <button type="button" class="desktop-icon" data-app-id="${ic.id}" aria-label="Abrir ${ic.label}">
      <span class="desktop-icon-glyph ${ic.tone}">${d.icons[ic.id] || d.icons.readme}</span>
      <span class="desktop-icon-label">${ic.label}</span>
    </button>
  `).join('');

  iconsEl.querySelectorAll('.desktop-icon').forEach(btn => {
    btn.addEventListener('click', () => {
      iconsEl.querySelectorAll('.desktop-icon').forEach(b => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      openApp(btn.dataset.appId);
    });
  });

  /* Deseleciona ícones e fecha menus ao clicar no papel de parede */
  document.getElementById('desktop').addEventListener('pointerdown', e => {
    if (e.target.id === 'desktop' || e.target === iconsEl) {
      iconsEl.querySelectorAll('.desktop-icon').forEach(b => b.classList.remove('is-selected'));
      closeMenus();
    }
  });

  /* Menu Iniciar */
  startBtn.addEventListener('click', e => {
    e.stopPropagation();
    const willOpen = startMenu.hidden;
    closeMenus();
    startMenu.hidden = !willOpen;
    startBtn.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) startMenu.querySelector('button').focus();
  });

  startMenu.querySelectorAll('[data-open-app]').forEach(btn => {
    btn.addEventListener('click', () => openApp(btn.dataset.openApp));
  });

  const rebootBtn = document.getElementById('rebootBtn');
  if (rebootBtn) rebootBtn.addEventListener('click', playReboot);

  /* Popover do relógio / temas */
  clockBtn.addEventListener('click', e => {
    e.stopPropagation();
    const willOpen = trayPopover.hidden;
    closeMenus();
    trayPopover.hidden = !willOpen;
    clockBtn.setAttribute('aria-expanded', String(willOpen));
  });

  document.querySelectorAll('[data-theme-btn]').forEach(btn => {
    btn.classList.toggle('is-active', btn.dataset.themeBtn === getTheme());
    btn.addEventListener('click', () => {
      setTheme(btn.dataset.themeBtn);
      showToast(`Tema alterado: ${btn.textContent.trim()}`);
    });
  });

  /* Botões rápidos da barra, dock mobile e cartão mobile */
  document.querySelectorAll('[data-quick-open]').forEach(btn => {
    btn.addEventListener('click', () => openApp(btn.dataset.quickOpen));
  });
  document.querySelectorAll('[data-quick-copy]').forEach(btn => {
    btn.addEventListener('click', copyEmail);
  });
  const cmdTrigger = document.getElementById('cmdTrigger');
  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdPalette);

  /* Atalhos globais de teclado (Esc seguro — não rouba foco quando nada está aberto!) */
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdBackdrop.hidden) openCmdPalette();
      else closeCmdPalette();
      return;
    }

    if (e.key === 'Escape') {
      if (lb.closeLightbox()) return;
      if (closeCmdPalette()) return;
      if (startMenu && !startMenu.hidden) {
        closeMenus();
        startBtn.focus();
        return;
      }
      if (trayPopover && !trayPopover.hidden) {
        closeMenus();
        clockBtn.focus();
        return;
      }
      // Fecha só a janela em que o foco está, e nunca durante a digitação.
      const win = e.target.closest('.os-window');
      if (win && !e.target.closest('input, textarea')) window.WindowManager.close(win.dataset.appId);
    }
  });

  document.addEventListener('click', e => {
    if (!e.target.closest('#startMenu') && !e.target.closest('#startBtn') &&
        !e.target.closest('#trayPopover') && !e.target.closest('#clockBtn')) {
      closeMenus();
    }
  });

  /* Navegação por hash (#riseup, #projetos, #lista etc.) */
  function appFromHash() {
    const hash = window.location.hash.slice(1).toLowerCase();
    const meta = Object.values(registry).find(app => app.hash === hash);
    return meta ? meta.id : null;
  }

  window.addEventListener('popstate', () => {
    const id = appFromHash();
    // No celular, Voltar sai do aplicativo aberto.
    if (window.WindowManager.isMobile()) window.WindowManager.closeExcept(id);
    if (id) openApp(id, { updateHash: false });
  });

  /* Estado inicial: no desktop abre LEIA-ME + Terminal; no celular fica no launcher.
     Um link direto abre por último, para ficar à frente. */
  const linkedApp = appFromHash();
  if (!window.WindowManager.isMobile()) {
    const quietly = { updateHash: false, moveFocus: false };
    if (!linkedApp) openApp('terminal', quietly);
    openApp('readme', quietly);
  }
  if (linkedApp) openApp(linkedApp, { updateHash: false });
})();
