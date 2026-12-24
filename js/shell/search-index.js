/* Tudo o que a busca encontra, montado a partir dos dados do site. */
/** @import { App, AppId, SearchEntry } from '../types' */
import { setTheme } from '../core/preferences.js';
import { courses, experiences, profile, skills } from '../data/profile.js';
import { projects, projectsWith } from '../data/projects.js';
import { themes } from '../data/themes.js';
import { copyEmail, showToast } from './feedback.js';

/**
 * @param {{ apps: App[], openApp(id: AppId, param?: string): void, openProject(id: string): void }} options
 * @returns {SearchEntry[]}
 */
export function buildSearchIndex({ apps, openApp, openProject }) {
  const visit = /** @param {string} url */ url => { window.open(url, '_blank', 'noreferrer'); };

  return [
    ...projects.map(project => /** @type {SearchEntry} */ ({
      group: 'Projetos',
      label: project.title,
      detail: project.summary,
      keywords: `${project.tags.join(' ')} projeto ${project.kind} ${project.status}`,
      icon: project.id,
      tone: 'ipe',
      run: () => openProject(project.id)
    })),
    ...apps.map(app => ({
      group: 'Aplicativos',
      label: app.shortTitle,
      detail: app.description,
      keywords: app.keywords,
      icon: app.icon,
      tone: app.tone,
      run: () => openApp(app.id)
    })),
    ...skills.flatMap(({ group, items }) => items.map(({ name, note }) => /** @type {SearchEntry} */ ({
      group: 'Competências',
      label: name,
      detail: projectsWith(name).map(project => project.shortTitle).join(' · ') || note || '',
      keywords: group,
      icon: 'competencias',
      tone: 'mata',
      run: () => openApp('competencias')
    }))),
    ...[...experiences.map(({ title, period, desc }) => ({ label: title, detail: period, keywords: desc })),
      ...courses.map(({ name, org, status }) => ({ label: name, detail: `${org} · ${status}`, keywords: 'curso certificado' }))
    ].map(item => /** @type {SearchEntry} */ ({ ...item, group: 'Formação e experiência', icon: 'curso', tone: 'ceu', run: () => openApp('sobre') })),
    ...[
      { label: 'Copiar e-mail', detail: profile.email, keywords: 'email mail', icon: 'copiar', run: copyEmail },
      { label: 'Baixar currículo', detail: 'PDF de uma página', keywords: 'cv curriculum', icon: 'curriculo', run: () => visit(profile.resumePdfPath) },
      { label: 'Abrir LinkedIn', detail: 'Perfil em nova aba', icon: 'link', run: () => visit(profile.linkedin) },
      { label: 'Abrir GitHub', detail: 'Repositórios em nova aba', keywords: 'codigo', icon: 'link', run: () => visit(profile.github) }
    ].map(item => /** @type {SearchEntry} */ ({ ...item, group: 'Ações', tone: 'grafite' })),
    ...themes.map(({ id, label }) => /** @type {SearchEntry} */ ({
      group: 'Temas',
      label: `Tema ${label}`,
      detail: 'Troca as cores do sistema',
      keywords: `aparencia cor ${id === 'claro' ? 'light' : 'escuro dark'}`,
      icon: 'tema',
      tone: 'grafite',
      run() {
        setTheme(id);
        showToast(`Tema alterado: ${label}`);
      }
    }))
  ];
}
