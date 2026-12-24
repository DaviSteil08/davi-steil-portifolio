import { mountThemePicker } from '../core/theme-picker.js';

export default {
  id: 'sistema',
  hash: 'sistema',
  icon: 'sistema',
  title: 'Sobre este computador',
  shortTitle: 'Sistema',
  desktopIcon: { label: 'Temas e sistema', tone: 'tone-info' },
  width: 480,
  height: 500,
  render(container, { resetLayout }) {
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
          <div class="theme-swatches" data-theme-picker></div>
        </div>
        <div class="desktop-only">
          <span class="section-label">Janelas</span>
          <p style="margin-bottom:10px;">Posição e tamanho ficam salvos neste navegador.</p>
          <button type="button" class="btn btn-sm" data-reset-layout>Restaurar layout padrão</button>
        </div>
      </div>
    `;
    mountThemePicker(container.querySelector('[data-theme-picker]'));
    container.querySelector('[data-reset-layout]').addEventListener('click', resetLayout);
  }
};
