/* Aplicativos embutidos do DaviOS.
   Todos usam exclusivamente dados verificados de window.DAVI_DATA. */

window.DaviApps = (function () {
  function esc(str) {
    return String(str).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function renderRiseUpContent(options = {}) {
    const r = window.DAVI_DATA.riseup;
    const standalone = Boolean(options.standalone);

    const screensHtml = r.screens.map(s => `
      <figure class="gallery-card${s.wide ? ' gallery-card--wide' : ''}">
        <div class="gallery-media" data-screen-src="${esc(s.file)}" data-screen-title="${esc(s.title)}" data-screen-desc="${esc(s.desc)}">
          ${s.ready
            ? `<img src="${esc(s.file)}" alt="${esc(s.title)} — ${esc(s.desc)}" loading="lazy" data-lightbox-img>`
            : `<div class="gallery-placeholder">
                 <div class="gallery-placeholder-top">
                   <span>${esc(s.title)}</span>
                   <span>dados fictícios</span>
                 </div>
                 <div class="gallery-wire" aria-hidden="true"><span></span><span></span><span></span></div>
                 <div class="gallery-placeholder-note">Slot pronto: envie ${esc(s.file)}</div>
               </div>`}
        </div>
        <figcaption class="gallery-caption">
          <strong>${esc(s.title)}</strong>
          <p>${esc(s.desc)}</p>
        </figcaption>
      </figure>
    `).join('');

    return `
      <div class="case-content">
        <header>
          <div class="case-top-badges">
            <span class="tag tag--accent">${esc(r.program)}</span>
            <span class="tag tag--amber">Código privado · sem demo online</span>
            <span class="tag">${esc(r.period)}</span>
          </div>
          ${standalone
            ? `<h1 class="case-hero-title">${esc(r.title)}</h1>`
            : `<h3 class="case-hero-title">${esc(r.title)}</h3>`}
          <p class="case-subtitle">${esc(r.overview)}</p>
        </header>

        <div class="case-meta-grid">
          <div class="case-meta-card">
            <small>Meu foco</small>
            <strong>IA (Gemini) + back-end &amp; segurança</strong>
          </div>
          <div class="case-meta-card">
            <small>Banco de dados</small>
            <strong>${esc(r.database)}</strong>
          </div>
          <div class="case-meta-card">
            <small>Stack</small>
            <strong>Python · FastAPI · React/TS</strong>
          </div>
          <div class="case-meta-card">
            <small>Parceria</small>
            <strong>Back-end com Guilherme Rabello</strong>
          </div>
        </div>

        <section class="case-block">
          <span class="section-label">01 / Problema</span>
          <h2>Organizar a operação real em um único lugar</h2>
          <p>${esc(r.problem)}</p>
        </section>

        <section class="case-block">
          <span class="section-label">02 / Minha atuação real</span>
          <h2>O que eu construí e revisei na equipe</h2>
          <ul class="case-bullets">
            ${r.contributions.map(item => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </section>

        <section class="case-block">
          <span class="section-label">03 / Arquitetura em alto nível</span>
          <h2>Fluxo entre interface, API, banco e IA</h2>
          <div class="arch-diagram" aria-label="Diagrama conceitual: React e TypeScript enviam requisições para FastAPI em Python, que conversa com MySQL e Google Gemini">
            <div class="arch-node">
              <strong>Interface Web</strong>
              <span>React · TypeScript</span>
            </div>
            <div class="arch-arrow" aria-hidden="true">→</div>
            <div class="arch-node">
              <strong>API Back-end</strong>
              <span>Python · FastAPI · Segurança</span>
            </div>
            <div class="arch-arrow" aria-hidden="true">→</div>
            <div class="arch-node">
              <strong>Dados &amp; IA</strong>
              <span>MySQL + Google Gemini</span>
            </div>
          </div>
          <p style="font-size:0.84rem;color:var(--muted);">Diagrama conceitual sem endpoints, credenciais nem trechos de código privado.</p>
        </section>

        <section class="case-block">
          <span class="section-label">04 / Verificação e qualidade</span>
          <h2>Evidência do estado testado localmente</h2>
          <div class="qa-strip">
            ${r.qaHighlights.map(q => `
              <div class="qa-card">
                <strong>${esc(q.value)}</strong>
                <span>${esc(q.label)}</span>
              </div>
            `).join('')}
          </div>
        </section>

        <section class="case-block">
          <span class="section-label">05 / Telas da plataforma (dados fictícios)</span>
          <h2>5 módulos autorizados pela equipe</h2>
          <div class="case-callout">${esc(r.privacyNote)}</div>
          <div class="gallery-grid">${screensHtml}</div>
        </section>

        <section class="case-block">
          <span class="section-label">06 / Principais aprendizados</span>
          <ul class="case-bullets">
            ${r.learnings.map(item => `<li>${esc(item)}</li>`).join('')}
          </ul>
        </section>

        <footer class="case-actions-footer">
          ${standalone
            ? `<a class="btn btn-primary" href="index.html">← Voltar para a Área de Trabalho</a>`
            : `<a class="btn" href="riseup.html" target="_blank" rel="noreferrer">Abrir link compartilhável ↗</a>`}
          <button type="button" class="btn${standalone ? '' : ' btn-primary'}" data-copy-email>Copiar e-mail para conversar</button>
          <a class="btn" href="${esc(window.DAVI_DATA.profile.linkedin)}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        </footer>
      </div>
    `;
  }

  /* Substitui imagens ainda não enviadas por um wireframe honesto, sem ícone quebrado */
  function hydrateRiseUpGallery(rootEl) {
    rootEl.querySelectorAll('.gallery-media').forEach(box => {
      const img = box.querySelector('img');
      if (!img) return;

      const applyFallback = () => {
        const file = box.dataset.screenSrc || '';
        const title = box.dataset.screenTitle || 'Captura';
        box.innerHTML = `
          <div class="gallery-placeholder">
            <div class="gallery-placeholder-top">
              <span>${esc(title)}</span>
              <span>dados fictícios</span>
            </div>
            <div class="gallery-wire" aria-hidden="true">
              <span></span><span></span><span></span>
            </div>
            <div class="gallery-placeholder-note">Slot pronto: adicione ${esc(file)}</div>
          </div>
        `;
      };

      img.addEventListener('error', applyFallback, { once: true });
      if (img.complete && img.naturalWidth === 0) {
        applyFallback();
      } else {
        img.addEventListener('click', () => {
          if (window.DaviUI && window.DaviUI.openLightbox) {
            window.DaviUI.openLightbox(
              img.currentSrc || img.src,
              box.dataset.screenTitle,
              box.dataset.screenDesc
            );
          }
        });
      }
    });

    rootEl.querySelectorAll('[data-copy-email]').forEach(btn => {
      btn.addEventListener('click', () => window.DaviUI && window.DaviUI.copyEmail());
    });
  }

  function buildRegistry(helpers) {
    const { openApp, copyEmail, setTheme, getTheme, openRecruiterMode, openCmdPalette } = helpers;
    const d = window.DAVI_DATA;
    const p = d.profile;

    return {
      readme: {
        id: 'readme',
        hash: 'inicio',
        icon: 'readme',
        title: 'LEIA-ME.txt — Davi Steil',
        shortTitle: 'LEIA-ME',
        width: 610,
        height: 510,
        position: (w, h, width, height) => ({
          left: Math.max(132, Math.round((w - width - 340) * 0.42) + 100),
          top: Math.max(28, Math.round((h - height) * 0.42))
        }),
        render(container) {
          container.innerHTML = `
            <div class="readme-hero">
              <div class="readme-top">
                <div class="ds-monogram" aria-hidden="true">DS<span>.</span></div>
                <div class="readme-identity">
                  <h1>Davi Steil</h1>
                  <p class="readme-role">${esc(p.role)}</p>
                </div>
              </div>

              <p class="readme-pitch">
                Estudante de Ciência da Computação na UCB. <strong>${esc(p.goal)}</strong>
                No meu projeto em equipe (RiseUp), integrei Google Gemini com FastAPI e MySQL e apoiei a segurança do back-end.
              </p>

              <div class="readme-highlights">
                <div class="highlight-cell">
                  <small>Reconhecimento</small>
                  <strong>2º lugar / 10 finalistas</strong>
                </div>
                <div class="highlight-cell">
                  <small>Residência</small>
                  <strong>UCB + Porto Digital</strong>
                </div>
                <div class="highlight-cell">
                  <small>Idioma</small>
                  <strong>Inglês B2 (Cambridge)</strong>
                </div>
              </div>

              <div class="readme-actions">
                <button type="button" class="btn btn-primary" data-go="projetos">Ver Projetos</button>
                <button type="button" class="btn" data-go="riseup">Caso RiseUp</button>
                <button type="button" class="btn" data-go="curriculo">Currículo</button>
                <button type="button" class="btn" data-copy-email>Copiar e-mail</button>
              </div>

              <div class="readme-footer">
                <span><i class="status-dot" aria-hidden="true"></i> Disponível para estágio e júnior</span>
                <span>${esc(p.location)} · arraste as janelas ou abra o Terminal</span>
              </div>
            </div>
          `;
          container.querySelectorAll('[data-go]').forEach(btn => {
            btn.addEventListener('click', () => openApp(btn.dataset.go));
          });
          container.querySelector('[data-copy-email]').addEventListener('click', copyEmail);
        }
      },

      projetos: {
        id: 'projetos',
        hash: 'projetos',
        icon: 'projetos',
        title: 'Explorador — ~/Projetos/',
        shortTitle: 'Projetos',
        width: 780,
        height: 540,
        flush: true,
        render(container) {
          const cards = d.projects.map(proj => {
            const isCase = proj.type === 'case-study';
            const visualContent = proj.id === 'retrosound'
              ? `<span class="thumb-top">33⅓ RPM · VINIL</span><span class="thumb-main">RetroSound</span><span class="thumb-vinyl" aria-hidden="true"></span>`
              : proj.id === 'weather'
                ? `<span class="thumb-top">OPEN-METEO · CANVAS</span><span class="thumb-main">24° · Clima</span>`
                : `<span class="thumb-top">RESIDÊNCIA · MYSQL · IA</span><span class="thumb-main">RiseUp<br>Dona Cuca</span>`;

            const thumbEl = isCase
              ? `<a href="#riseup" class="project-thumb ${proj.thumbClass}" data-open-riseup tabindex="-1" aria-hidden="true">${visualContent}</a>`
              : `<a href="${esc(proj.demoUrl)}" target="_blank" rel="noreferrer" class="project-thumb ${proj.thumbClass}" tabindex="-1" aria-hidden="true">${visualContent}</a>`;

            const actions = isCase
              ? `<button type="button" class="btn btn-primary btn-sm" data-open-riseup>Ler estudo de caso</button>
                 <a class="btn btn-sm" href="riseup.html" target="_blank" rel="noreferrer">Abrir página ↗</a>`
              : `<a class="btn btn-primary btn-sm" href="${esc(proj.demoUrl)}" target="_blank" rel="noreferrer">Ver demo no ar ↗</a>
                 <a class="btn btn-sm" href="${esc(proj.repoUrl)}" target="_blank" rel="noreferrer">Código ↗</a>`;

            return `
              <article class="project-card">
                ${thumbEl}
                <div class="project-info">
                  <div class="project-info-head">
                    <h3>${esc(proj.title)}</h3>
                    <span class="tag${isCase ? ' tag--amber' : ' tag--accent'}">${esc(proj.period)}</span>
                  </div>
                  <p>${esc(proj.summary)}</p>
                  <div class="tag-row">
                    ${proj.tags.map(t => `<span class="tag">${esc(t)}</span>`).join('')}
                  </div>
                  <div class="project-actions">${actions}</div>
                </div>
              </article>
            `;
          }).join('');

          container.innerHTML = `
            <div class="explorer-bar">
              <div class="explorer-path">~/DaviSteil/<b>Projetos</b></div>
              <span>1 projeto em equipe · 2 projetos próprios</span>
            </div>
            <div class="window-body">
              <div class="projects-grid">${cards}</div>
            </div>
          `;

          container.querySelectorAll('[data-open-riseup]').forEach(el => {
            el.addEventListener('click', e => {
              e.preventDefault();
              openApp('riseup');
            });
          });
        }
      },

      riseup: {
        id: 'riseup',
        hash: 'riseup',
        icon: 'riseup',
        title: 'RiseUp — Estudo de Caso',
        shortTitle: 'RiseUp',
        width: 820,
        height: 580,
        flush: true,
        render(container) {
          container.innerHTML = `
            <div class="explorer-bar">
              <div class="explorer-path">~/Projetos/<b>RiseUp_Estudo_de_Caso</b></div>
              <span>Código privado · dados fictícios</span>
            </div>
            <div class="window-body">${renderRiseUpContent({ standalone: false })}</div>
          `;
          hydrateRiseUpGallery(container);
        }
      },

      sobre: {
        id: 'sobre',
        hash: 'sobre',
        icon: 'sobre',
        title: 'Sobre_Mim.md — Competências',
        shortTitle: 'Sobre',
        width: 680,
        height: 540,
        render(container) {
          container.innerHTML = `
            <div class="about-stack">
              <div>
                <span class="section-label">Quem sou</span>
                <h2>Gosto de entender como as coisas funcionam por trás da tela.</h2>
                <p style="margin-top:8px;">
                  Sou ${esc(p.fullName)}, estudante de Ciência da Computação em Brasília. Meu foco principal é <strong>back-end</strong> — APIs, banco de dados, integração com IA e segurança — mas também construo interfaces limpas para entregar o projeto completo.
                </p>
              </div>

              <div>
                <span class="section-label">Competências técnicas</span>
                <div class="skills-columns">
                  ${d.skills.map(s => `
                    <div class="skill-group">
                      <h3>${esc(s.group)}</h3>
                      <div class="tag-row">${s.items.map(i => `<span class="tag">${esc(i)}</span>`).join('')}</div>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div>
                <span class="section-label">Experiências &amp; formação</span>
                <div class="timeline-list">
                  <div class="timeline-item">
                    <div class="timeline-item-head">
                      <strong>${esc(p.education)}</strong>
                      <span>Em andamento</span>
                    </div>
                    <p>Base em lógica de programação (C), estruturação de software, projetos em equipe e inclusão digital.</p>
                  </div>
                  ${d.experiences.map(exp => `
                    <div class="timeline-item">
                      <div class="timeline-item-head">
                        <strong>${esc(exp.title)}</strong>
                        <span>${esc(exp.period)}</span>
                      </div>
                      <p>${esc(exp.desc)}</p>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div>
                <span class="section-label">Cursos &amp; idiomas</span>
                <div class="timeline-list">
                  ${d.courses.map(c => `
                    <div class="timeline-item">
                      <div class="timeline-item-head">
                        <strong>${esc(c.name)} — ${esc(c.org)}</strong>
                        <span>${esc(c.status)}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          `;
        }
      },

      curriculo: {
        id: 'curriculo',
        hash: 'curriculo',
        icon: 'curriculo',
        title: 'Curriculo_Davi_Steil.pdf',
        shortTitle: 'Currículo',
        width: 680,
        height: 540,
        flush: true,
        render(container) {
          container.innerHTML = `
            <div class="explorer-bar">
              <div class="explorer-path">~/Documentos/<b>Curriculo_Davi_Steil.html</b></div>
              <span>Versão pública (sem telefone)</span>
            </div>
            <div class="window-body">
              <div class="about-stack">
                <div class="contact-email-card">
                  <div>
                    <strong style="display:block;font-family:var(--font-display);font-size:1.1rem;">Versão A4 otimizada para ATS (Gupy / LinkedIn)</strong>
                    <span style="font-size:0.84rem;color:var(--muted);">1 página limpa, pesquisável e pronta para imprimir/salvar em PDF.</span>
                  </div>
                  <div style="display:flex;gap:8px;flex-wrap:wrap;">
                    <a class="btn btn-primary btn-sm" href="${esc(p.resumePath)}" target="_blank" rel="noreferrer">Abrir / Salvar PDF ↗</a>
                    <button type="button" class="btn btn-sm" data-copy-email>Copiar e-mail</button>
                  </div>
                </div>

                <div class="privacy-note">
                  Por privacidade, o número de telefone não aparece na versão pública deste portfólio nem no currículo público online. Contato direto por e-mail ou LinkedIn.
                </div>

                <div class="timeline-list">
                  <div class="timeline-item">
                    <div class="timeline-item-head"><strong>Objetivo</strong><span>Estágio / Júnior</span></div>
                    <p>Desenvolvimento de Software com foco em Back-end (Python, FastAPI, MySQL e integração com IA).</p>
                  </div>
                  <div class="timeline-item">
                    <div class="timeline-item-head"><strong>Destaque</strong><span>2º / 10</span></div>
                    <p>${esc(p.award)}.</p>
                  </div>
                  <div class="timeline-item">
                    <div class="timeline-item-head"><strong>Qualidade &amp; testes</strong><span>Pytest</span></div>
                    <p>RiseUp com 8 testes aprovados, checagem de tipos e build limpo em ambiente local.</p>
                  </div>
                  <div class="timeline-item">
                    <div class="timeline-item-head"><strong>Idiomas</strong><span>B2</span></div>
                    <p>${esc(p.english)}.</p>
                  </div>
                </div>
              </div>
            </div>
          `;
          container.querySelector('[data-copy-email]').addEventListener('click', copyEmail);
        }
      },

      terminal: {
        id: 'terminal',
        hash: 'terminal',
        icon: 'terminal',
        title: 'Terminal — davi@os:~',
        shortTitle: 'Terminal',
        width: 470,
        height: 360,
        flush: true,
        position: (w, h, width, height) => ({
          left: Math.max(120, w - width - 34),
          top: Math.max(36, Math.round((h - height) * 0.62))
        }),
        render(container) {
          if (window.DaviTerminal) {
            window.DaviTerminal.mount(container, { openApp, copyEmail, setTheme, openCmdPalette });
          }
        },
        onFocus(el) {
          const input = el.querySelector('.terminal-input');
          if (input && !window.WindowManager.isMobile()) input.focus();
        }
      },

      contato: {
        id: 'contato',
        hash: 'contato',
        icon: 'contato',
        title: 'Contato — Vamos conversar',
        shortTitle: 'Contato',
        width: 540,
        height: 410,
        render(container) {
          container.innerHTML = `
            <div class="contact-box">
              <div>
                <span class="section-label">Canais diretos</span>
                <h2 style="margin:0;font-family:var(--font-display);font-size:1.45rem;letter-spacing:-0.03em;">Vamos construir algo bem feito?</h2>
                <p style="margin:6px 0 0;font-size:0.9rem;color:var(--ink-secondary);">
                  Aberto a conversas sobre oportunidades de <strong>estágio</strong> ou <strong>vaga júnior</strong> em desenvolvimento de software, especialmente back-end.
                </p>
              </div>

              <div class="contact-email-card">
                <div>
                  <small class="section-label" style="margin-bottom:2px;">E-mail</small>
                  <code>${esc(p.email)}</code>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary btn-sm" data-copy-email>Copiar</button>
                  <a class="btn btn-sm" href="mailto:${esc(p.email)}">Enviar ↗</a>
                </div>
              </div>

              <div class="contact-links-grid">
                <a class="contact-tile" href="${esc(p.linkedin)}" target="_blank" rel="noreferrer">
                  <strong>LinkedIn ↗</strong>
                  <span>/in/davi-steil</span>
                </a>
                <a class="contact-tile" href="${esc(p.github)}" target="_blank" rel="noreferrer">
                  <strong>GitHub ↗</strong>
                  <span>@DaviSteil08</span>
                </a>
              </div>

              <div class="privacy-note">
                Sem telefone exposto publicamente para evitar spam. Se quiser marcar uma conversa rápida, me chame por e-mail ou LinkedIn!
              </div>
            </div>
          `;
          container.querySelector('[data-copy-email]').addEventListener('click', copyEmail);
        }
      },

      lixeira: {
        id: 'lixeira',
        hash: 'lixeira',
        icon: 'lixeira',
        title: 'Lixeira — Histórico & Easter Eggs',
        shortTitle: 'Lixeira',
        width: 560,
        height: 440,
        flush: true,
        render(container) {
          container.innerHTML = `
            <div class="explorer-bar">
              <div class="explorer-path">~/Sistema/<b>Lixeira</b></div>
              <span>${d.trashItems.length} itens</span>
            </div>
            <div class="window-body">
              <div class="trash-list">
                ${d.trashItems.map(item => `
                  <article class="trash-item">
                    <div class="trash-item-head">
                      <span>${esc(item.name)}</span>
                      <span class="tag">${esc(item.tag)}</span>
                    </div>
                    <p>${esc(item.desc)}</p>
                  </article>
                `).join('')}
              </div>
              <p style="margin:14px 0 0;font-size:0.82rem;color:var(--muted);">
                Dica nerd: abra o Terminal e digite <code>sudo contratar</code> ou pressione <code>Ctrl+K</code>.
              </p>
            </div>
          `;
        }
      },

      sistema: {
        id: 'sistema',
        icon: 'sistema',
        title: 'Sobre este computador',
        shortTitle: 'Sistema',
        width: 480,
        height: 410,
        render(container) {
          const current = getTheme();
          container.innerHTML = `
            <div class="about-stack">
              <div class="readme-top">
                <div class="ds-monogram" aria-hidden="true">DS<span>.</span></div>
                <div>
                  <h2 style="margin:0;font-size:1.3rem;">DaviOS v2.0</h2>
                  <p style="color:var(--accent);font-size:0.85rem;">HTML semântico + CSS + JavaScript puro</p>
                </div>
              </div>
              <div class="timeline-list">
                <div class="timeline-item">
                  <div class="timeline-item-head"><strong>Filosofia</strong><span>Sem bloat</span></div>
                  <p>Zero framework pesado, zero build obrigatório, acessível por teclado e pensado para abrir rápido no app do LinkedIn.</p>
                </div>
                <div class="timeline-item">
                  <div class="timeline-item-head"><strong>Próximo projeto no roadmap</strong><span>Em planejamento</span></div>
                  <p>StatusPulse — monitor em Python/FastAPI para acompanhar o uptime das demos públicas e evitar links 404.</p>
                </div>
              </div>
              <div>
                <span class="section-label">Tema do desktop</span>
                <div class="theme-swatches">
                  ${d.themes.map(t => `
                    <button type="button" class="theme-swatch${current === t.id ? ' is-active' : ''}" data-pick-theme="${t.id}">
                      <i style="background:${t.dot}"></i><span>${esc(t.label)}</span>
                    </button>
                  `).join('')}
                </div>
              </div>
            </div>
          `;
          container.querySelectorAll('[data-pick-theme]').forEach(btn => {
            btn.addEventListener('click', () => {
              setTheme(btn.dataset.pickTheme);
              container.querySelectorAll('[data-pick-theme]').forEach(b => {
                b.classList.toggle('is-active', b.dataset.pickTheme === btn.dataset.pickTheme);
              });
            });
          });
        }
      },

      recrutador: {
        id: 'recrutador',
        hash: 'lista',
        icon: 'lista',
        title: 'Modo Recrutador — Resumo em 30s',
        shortTitle: 'Resumo',
        width: 820,
        height: 580,
        startMaximized: true,
        render(container) {
          container.innerHTML = `
            <div class="recruiter-view">
              <div class="recruiter-header">
                <div>
                  <h2>${esc(p.fullName)} — Back-end (Estágio / Júnior)</h2>
                  <p style="margin:4px 0 0;font-size:0.9rem;color:var(--muted);">${esc(p.education)} · ${esc(p.location)} · ${esc(p.english)}</p>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" class="btn btn-primary btn-sm" data-copy-email>Copiar e-mail</button>
                  <a class="btn btn-sm" href="${esc(p.resumePath)}" target="_blank" rel="noreferrer">Currículo (A4/PDF) ↗</a>
                  <a class="btn btn-sm" href="${esc(p.linkedin)}" target="_blank" rel="noreferrer">LinkedIn ↗</a>
                </div>
              </div>

              <section class="recruiter-section">
                <h3>Projetos principais</h3>
                ${d.projects.map(proj => `
                  <div class="recruiter-row">
                    <div class="project-info-head">
                      <strong>${esc(proj.title)}</strong>
                      <span class="tag">${esc(proj.badge)}</span>
                    </div>
                    <p style="margin:6px 0;font-size:0.88rem;color:var(--ink-secondary);">${esc(proj.summary)}</p>
                    <div class="project-actions">
                      ${proj.type === 'case-study'
                        ? `<button type="button" class="btn btn-sm btn-primary" data-go="riseup">Abrir estudo de caso</button>`
                        : `<a class="btn btn-sm btn-primary" href="${esc(proj.demoUrl)}" target="_blank" rel="noreferrer">Demo ↗</a>
                           <a class="btn btn-sm" href="${esc(proj.repoUrl)}" target="_blank" rel="noreferrer">GitHub ↗</a>`}
                    </div>
                  </div>
                `).join('')}
              </section>

              <section class="recruiter-section">
                <h3>Destaques &amp; experiência</h3>
                ${d.experiences.map(exp => `
                  <div class="recruiter-row">
                    <div class="timeline-item-head">
                      <strong>${esc(exp.title)}</strong>
                      <span>${esc(exp.period)}</span>
                    </div>
                    <p style="margin:0;font-size:0.86rem;color:var(--ink-secondary);">${esc(exp.desc)}</p>
                  </div>
                `).join('')}
              </section>

              <section class="recruiter-section">
                <h3>Stack</h3>
                <div class="tag-row">
                  ${d.skills.flatMap(s => s.items).map(i => `<span class="tag">${esc(i)}</span>`).join('')}
                </div>
              </section>

              <div class="project-actions">
                <button type="button" class="btn btn-sm" data-back-desktop>← Voltar para a experiência de PC interativo</button>
              </div>
            </div>
          `;
          container.querySelector('[data-copy-email]').addEventListener('click', copyEmail);
          container.querySelectorAll('[data-go]').forEach(btn => {
            btn.addEventListener('click', () => openApp(btn.dataset.go));
          });
          container.querySelector('[data-back-desktop]').addEventListener('click', () => {
            window.WindowManager.close('recrutador');
          });
        }
      }
    };
  }

  return {
    buildRegistry,
    renderRiseUpContent,
    hydrateRiseUpGallery
  };
})();
