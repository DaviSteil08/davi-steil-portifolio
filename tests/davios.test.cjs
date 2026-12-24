/* Testes de comportamento do DaviOS em um Chromium real.
   Rodar: npm install && npx playwright install chromium && npm test */
const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png' };
const DESKTOP = { viewport: { width: 1366, height: 768 } };
const PHONE = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
const PHONE_LANDSCAPE = { ...PHONE, viewport: { width: 844, height: 390 } };

let server;
let browser;
let base;

before(async () => {
  server = http.createServer((req, res) => {
    const name = new URL(req.url, 'http://x').pathname;
    const file = path.join(ROOT, name === '/' ? 'index.html' : name);
    if (!file.startsWith(ROOT + path.sep) || !fs.existsSync(file)) return res.writeHead(404).end();
    res.writeHead(200, { 'content-type': TYPES[path.extname(file)] || 'application/octet-stream' });
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = `http://127.0.0.1:${server.address().port}/`;
  browser = await chromium.launch();
});

after(async () => {
  await browser.close();
  server.close();
});

/* Abre a página, bloqueia a rede externa e falha se houver erro de script ou arquivo ausente. */
function scenario(name, options, url, run) {
  test(name, async () => {
    const context = await browser.newContext(options);
    const problems = [];
    await context.route(u => !u.href.startsWith(base), route => route.abort());
    const page = await context.newPage();
    page.on('pageerror', error => problems.push(error.message));
    page.on('response', response => { if (response.status() >= 400) problems.push(response.url()); });
    try {
      await page.goto(base + url);
      await run(page);
      assert.deepEqual(problems, []);
    } finally {
      await context.close();
    }
  });
}

const openWindows = page => page.$$eval('.os-window:not(.is-minimized)', els => els.map(el => el.dataset.appId).sort());
const front = page => page.$eval('.os-window.is-focused', el => el.dataset.appId);
const focusOwner = page => page.evaluate(() => {
  const el = document.activeElement;
  const win = el.closest('.os-window');
  if (win) return `janela:${win.dataset.appId}`;
  if (el.matches('.desktop-icon')) return `icone:${el.dataset.appId}`;
  if (el.matches('.task-item')) return `barra:${el.textContent}`;
  return el.id || el.tagName;
});
const icon = id => `.desktop-icon[data-app-id="${id}"]`;
const control = (id, action) => `#win-${id} [data-action="${action}"]`;

scenario('desktop: a tela inicial mostra LEIA-ME à frente do terminal', DESKTOP, '', async page => {
  assert.deepEqual(await openWindows(page), ['readme', 'terminal']);
  assert.equal(await front(page), 'readme');
});

for (const [hash, id] of [['projetos', 'projetos'], ['riseup', 'riseup'], ['sobre', 'sobre'], ['curriculo', 'curriculo'],
  ['terminal', 'terminal'], ['contato', 'contato'], ['lixeira', 'lixeira'], ['lista', 'recrutador'], ['sistema', 'sistema'], ['inicio', 'readme']]) {
  scenario(`desktop: link direto #${hash} abre à frente`, DESKTOP, `#${hash}`, async page => {
    assert.equal(await front(page), id);
    assert.equal(await focusOwner(page), `janela:${id}`);
  });
}

scenario('desktop: abrir leva o foco à janela e fechar devolve ao ícone', DESKTOP, '', async page => {
  await page.focus(icon('contato'));
  await page.keyboard.press('Enter');
  assert.equal(await focusOwner(page), 'janela:contato');
  await page.click(control('contato', 'close'));
  assert.equal(await focusOwner(page), 'icone:contato');
  assert.equal(new URL(page.url()).hash, '');
});

scenario('desktop: minimizar e restaurar mantém o foco e a barra em sincronia', DESKTOP, '#projetos', async page => {
  await page.click(control('projetos', 'min'));
  assert.equal(await focusOwner(page), 'barra:Projetos');
  assert.ok(!(await openWindows(page)).includes('projetos'));
  await page.keyboard.press('Enter');
  assert.equal(await front(page), 'projetos');
  assert.equal(await focusOwner(page), 'barra:Projetos');
  assert.equal(await page.getAttribute('.task-item.is-active', 'aria-pressed'), 'true');
  await page.click(control('projetos', 'close'));
  assert.equal(await page.locator('.task-item', { hasText: 'Projetos' }).count(), 0);
});

scenario('desktop: maximizar, restaurar e arrastar', DESKTOP, '#contato', async page => {
  const win = page.locator('#win-contato');
  // Mede só depois da animação de entrada, que altera a escala.
  await win.evaluate(el => Promise.all(el.getAnimations().map(a => a.finished)));
  const initial = await win.boundingBox();
  await page.click(control('contato', 'max'));
  assert.ok((await win.boundingBox()).width > initial.width);
  await page.click(control('contato', 'max'));
  assert.deepEqual(await win.boundingBox(), initial);
  await page.mouse.move(initial.x + 200, initial.y + 15);
  await page.mouse.down();
  await page.mouse.move(initial.x + 260, initial.y + 55, { steps: 4 });
  await page.mouse.up();
  const moved = await win.boundingBox();
  assert.equal(Math.round(moved.x - initial.x), 60);
  assert.equal(Math.round(moved.y - initial.y), 40);
});

scenario('desktop: Tab dentro de janela coberta a traz para a frente', DESKTOP, '', async page => {
  await page.focus(control('terminal', 'max'));
  assert.equal(await front(page), 'terminal');
});

scenario('desktop: Esc não fecha durante a digitação, só com o foco na janela', DESKTOP, '#terminal', async page => {
  await page.keyboard.type('abc');
  await page.keyboard.press('Escape');
  assert.ok((await openWindows(page)).includes('terminal'));
  assert.equal(await page.inputValue('.terminal-input'), 'abc');
  await page.focus(control('terminal', 'min'));
  await page.keyboard.press('Escape');
  assert.ok(!(await openWindows(page)).includes('terminal'));
});

scenario('desktop: Ctrl+K prende o foco, devolve ao sair e abre aplicativos', DESKTOP, '', async page => {
  await page.focus('#cmdTrigger');
  await page.keyboard.press('Control+k');
  for (let i = 0; i < 30; i += 1) {
    await page.keyboard.press('Tab');
    assert.ok(await page.evaluate(() => document.activeElement === document.body || Boolean(document.activeElement.closest('.cmd-dialog'))));
  }
  await page.keyboard.press('Escape');
  assert.equal(await focusOwner(page), 'cmdTrigger');
  await page.keyboard.press('Control+k');
  await page.keyboard.type('contato');
  await page.keyboard.press('Enter');
  assert.equal(await focusOwner(page), 'janela:contato');
});

scenario('desktop: menu iniciar abre com foco e Esc devolve ao botão', DESKTOP, '', async page => {
  await page.click('#startBtn');
  assert.equal(await page.evaluate(() => Boolean(document.activeElement.closest('#startMenu'))), true);
  await page.keyboard.press('Escape');
  assert.equal(await focusOwner(page), 'startBtn');
});

scenario('desktop: terminal abre aplicativo e guarda histórico', DESKTOP, '#terminal', async page => {
  await page.keyboard.type('projetos');
  await page.keyboard.press('Enter');
  assert.equal(await front(page), 'projetos');
  await page.focus('.terminal-input');
  await page.keyboard.press('ArrowUp');
  assert.equal(await page.inputValue('.terminal-input'), 'projetos');
});

scenario('desktop: tema escolhido continua após recarregar', DESKTOP, '', async page => {
  await page.click('#clockBtn');
  await page.click('[data-theme-btn="midnight"]');
  await page.reload();
  assert.equal(await page.getAttribute('html', 'data-theme'), 'midnight');
});

for (const [label, options] of [['celular', PHONE], ['celular deitado', PHONE_LANDSCAPE]]) {
  scenario(`${label}: um aplicativo por vez, em tela cheia, e Voltar sai dele`, options, '', async page => {
    assert.deepEqual(await openWindows(page), []);
    await page.tap('.dock-btn[data-quick-open="projetos"]');
    await page.waitForTimeout(300);
    const box = await page.locator('#win-projetos').boundingBox();
    assert.deepEqual([box.x, box.y, box.width, box.height], [0, 0, options.viewport.width, options.viewport.height]);
    assert.equal(await page.$eval('.mobile-dock', el => el.inert), true);
    await page.tap('#win-projetos button[data-open-riseup]');
    assert.equal(await front(page), 'riseup');
    await page.goBack();
    assert.deepEqual(await openWindows(page), ['projetos']);
    await page.goBack();
    assert.deepEqual(await openWindows(page), []);
    assert.equal(await page.$eval('.mobile-dock', el => el.inert), false);
  });
}

scenario('celular: o botão fechar equivale a Voltar', PHONE, '', async page => {
  await page.tap('.dock-btn[data-quick-open="contato"]');
  await page.tap(control('contato', 'close'));
  await page.waitForFunction(() => !document.querySelector('.os-window'));
  assert.equal(new URL(page.url()).hash, '');
});

scenario('celular: link direto fecha para a tela inicial', PHONE, '#contato', async page => {
  assert.equal(await front(page), 'contato');
  await page.tap(control('contato', 'close'));
  assert.deepEqual(await openWindows(page), []);
  assert.equal(new URL(page.url()).hash, '');
});

for (const hash of ['', '#inicio', '#projetos', '#riseup', '#sobre', '#curriculo', '#terminal', '#contato', '#lixeira', '#lista', '#sistema']) {
  scenario(`celular ${hash || 'início'}: toque de 44 px, texto de 12 px e sem rolagem lateral`, { ...PHONE, viewport: { width: 360, height: 740 } }, hash, async page => {
    const found = await page.evaluate(() => {
      const visible = el => el.checkVisibility() && !el.closest('[inert]') && !el.matches('.skip-link');
      const controls = [...document.querySelectorAll('a, button, input')].filter(visible)
        .filter(el => el.offsetHeight < 44).map(el => el.textContent.trim() || el.className);
      const small = [...document.querySelectorAll('body *')].filter(visible)
        .filter(el => [...el.childNodes].some(n => n.nodeType === 3 && n.data.trim()) && parseFloat(getComputedStyle(el).fontSize) < 12)
        .map(el => el.textContent.trim());
      const wide = [...document.querySelectorAll('.window-body, .desktop, html')].filter(el => el.scrollWidth > el.clientWidth).map(el => el.className);
      return { controls, small, wide };
    });
    assert.deepEqual(found, { controls: [], small: [], wide: [] });
  });
}

for (const url of ['#riseup', 'riseup.html']) {
  scenario(`estudo de caso (${url}) não mostra texto interno`, DESKTOP, url, async page => {
    const text = await page.innerText('.case-content');
    assert.match(text, /Google Gemini/);
    assert.doesNotMatch(text, /slot|envie|assets\//i);
  });
}

for (const [url, expected] of [['', ['RiseUp', 'Weather App', 'RetroSound', 'currículo', 'LinkedIn']], ['riseup.html', ['RiseUp', 'Minha atuação']]]) {
  scenario(`sem JavaScript: ${url || 'index.html'} continua legível`, { ...DESKTOP, javaScriptEnabled: false }, url, async page => {
    const box = await page.locator('.noscript-fallback').boundingBox();
    assert.ok(box.y < 100 && box.height > 200);
    // O texto precisa estar pintado, não coberto pelo papel de parede.
    assert.ok(await page.locator('.noscript-fallback h1').evaluate(el => {
      const { x, y } = el.getBoundingClientRect();
      return document.elementsFromPoint(x + 5, y + 5)[0] === el
        && [...document.querySelectorAll('.wallpaper, .wallpaper-watermark')].every(cover => !cover.checkVisibility());
    }));
    const text = await page.locator('.noscript-fallback').innerText();
    for (const word of expected) assert.ok(text.includes(word), word);
  });
}

test('links e arquivos locais existem', () => {
  const missing = [];
  for (const name of ['index.html', 'riseup.html', 'curriculo/Curriculo_Davi_Steil.html']) {
    const html = fs.readFileSync(path.join(ROOT, name), 'utf8');
    for (const [, target] of html.matchAll(/(?:href|src)="([^"#:]+)"/g)) {
      if (!fs.existsSync(path.resolve(ROOT, path.dirname(name), target))) missing.push(`${name} -> ${target}`);
    }
  }
  assert.deepEqual(missing, []);
});
