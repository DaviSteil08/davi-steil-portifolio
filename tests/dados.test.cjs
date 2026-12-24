/* Conteúdo: contrato dos dados, promessas do site e lógica pura, sem navegador. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.resolve(__dirname, '..');
const read = name => fs.readFileSync(path.join(ROOT, name), 'utf8');
const load = name => import(path.join(ROOT, 'js', name));
const filled = value => typeof value === 'string' && value.trim() !== '';

/* Largura e altura no cabeçalho de um .webp (formato VP8). */
const webpSize = name => {
  const file = fs.readFileSync(path.join(ROOT, name));
  assert.equal(file.toString('latin1', 8, 16), 'WEBPVP8 ', name);
  return [file.readUInt16LE(26) & 0x3fff, file.readUInt16LE(28) & 0x3fff];
};

test('projetos: todo item cumpre o contrato e leva a algum lugar', async () => {
  const { projects } = await load('data/projects.js');
  assert.deepEqual(projects.map(project => project.id), ['riseup', 'weather', 'retrosound']);
  for (const project of projects) {
    for (const field of ['title', 'shortTitle', 'status', 'period', 'summary']) assert.ok(filled(project[field]), `${project.id}.${field}`);
    assert.match(project.id, /^[a-z0-9-]+$/);
    assert.equal(new Set(project.tags).size, project.tags.length, `${project.id}: tecnologia repetida`);
    assert.ok(project.tags.length);
    assert.ok(project.app || project.study, `${project.id}: sem estudo de caso`);
    assert.ok(Object.values(project.links).some(Boolean), `${project.id}: sem link`);
    for (const link of [project.links.demo, project.links.repo].filter(Boolean)) assert.equal(new URL(link).protocol, 'https:');
    if (project.cover) {
      assert.ok(filled(project.cover.alt));
      assert.deepEqual(webpSize(project.cover.src), [project.cover.width, project.cover.height]);
    }
  }
});

test('competências: toda tecnologia tem um projeto ou uma explicação', async () => {
  const { projectsWith } = await load('data/projects.js');
  const { skills } = await load('data/profile.js');
  for (const { name, note } of skills.flatMap(group => group.items)) assert.ok(projectsWith(name).length || filled(note), `${name}: sem projeto nem explicação`);
});

test('o resumo estático acompanha os dados', async () => {
  const { projects } = await load('data/projects.js');
  const { profile } = await load('data/profile.js');
  const page = read('index.html');
  const summary = page.slice(page.indexOf('id="staticProfile"'));
  for (const text of [profile.name, profile.email, profile.linkedin, profile.github, profile.resumePdfPath]) assert.ok(summary.includes(text), text);
  for (const { title, links } of projects) {
    for (const text of [title, ...Object.values(links).filter(Boolean)]) assert.ok(summary.includes(text), text);
  }
});

test('o site não afirma experiência em tecnologias que o Davi não usa', () => {
  const files = ['index.html', 'riseup.html', 'README.md', 'curriculo/Curriculo_Davi_Steil.html',
    ...['js', 'docs'].flatMap(folder => fs.readdirSync(path.join(ROOT, folder), { recursive: true }).map(name => path.join(folder, name)))]
    .filter(name => fs.statSync(path.join(ROOT, name)).isFile());
  const forbidden = new RegExp(['C#', '\\.NET\\b', 'dotnet', 'csharp'].join('|'), 'i');
  assert.deepEqual(files.filter(name => forbidden.test(read(name))), []);
});

test('nenhuma página pede arquivos a outros sites', () => {
  for (const name of ['index.html', 'riseup.html', 'curriculo/Curriculo_Davi_Steil.html']) {
    const loaded = [...read(name).matchAll(/<(?:script|img|link)[^>]*?(?:src|href)="(https?:[^"]+)"/g)].map(match => match[0])
      .filter(tag => !tag.includes('rel="canonical"'));
    assert.deepEqual(loaded, [], name);
  }
});

test('busca: ignora acentos e maiúsculas e encontra pelas tecnologias', async () => {
  const { buildSearchIndex } = await load('shell/search-index.js');
  const { createSearch } = await load('core/search.js');
  const { apps } = await load('apps/index.js');
  const search = createSearch(buildSearchIndex({ apps }));
  const labels = text => search(text).map(entry => entry.label);
  for (const [text, expected] of [['python', /RiseUp/], ['FASTAPI', /RiseUp/], ['mysql', /RiseUp/], ['vinil', /RetroSound/],
    ['clima', /Weather/], ['curriculo', /Currículo|Curriculo/], ['CURRÍCULO', /Currículo|Curriculo/], ['competencias', /Competências/],
    ['ingles', /./], ['email', /mail/i], ['tema claro', /Claro/i]]) {
    assert.ok(labels(text).some(label => expected.test(label)), `${text}: ${labels(text)}`);
  }
  assert.deepEqual(labels('xyzxyz'), []);
});

test('encaixe: bordas e cantos escolhem a área certa', async () => {
  const { snapZone, snapRect } = await load('core/geometry.js');
  const area = { width: 1200, height: 700 };
  assert.equal(snapZone(600, 300, area), null);
  assert.equal(snapZone(600, 0, area), 'max');
  const left = snapZone(0, 350, area);
  const right = snapZone(1200, 350, area);
  assert.deepEqual([left, right], ['left', 'right']);
  const [a, b] = [snapRect(left, area), snapRect(right, area)];
  assert.equal(a.width, b.width);
  assert.ok(a.left >= 0 && a.left + a.width <= b.left && b.left + b.width <= area.width, 'lado a lado, sem sobrepor');
});
