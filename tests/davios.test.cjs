/* Testes de comportamento do DaviOS em um Chromium real.
   Rodar: npm install && npx playwright install chromium && npm test */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const { ROOT, DESKTOP, PHONE, PHONE_LANDSCAPE, scenario, runScenarios, settled, pageUrl } = require('./helpers.cjs');

const openWindows = page => page.$$eval('.os-window:not(.is-minimized, .is-leaving)', els => els.map(el => el.dataset.appId).sort());
const front = page => page.$eval('.os-window.is-focused', el => el.dataset.appId);
const focusOwner = page => page.evaluate(() => {
  const el = document.activeElement;
  const win = el.closest('.os-window');
  if (win) return `janela:${win.dataset.appId}`;
  if (el.matches('.desktop-icon')) return `icone:${el.dataset.appId}`;
  if (el.matches('.task-item')) return `barra:${el.textContent.trim()}`;
  return el.id || el.tagName;
});
const icon = id => `.desktop-icon[data-app-id="${id}"]`;
const task = id => `.task-item[data-task-id="${id}"]`;
const PINNED = ['projetos', 'sobre', 'competencias', 'contato', 'terminal'];
const control = (id, action) => `#win-${id} [data-action="${action}"]`;

scenario('desktop: a tela inicial mostra só o LEIA-ME', DESKTOP, '', async page => {
  assert.deepEqual(await openWindows(page), ['readme']);
  assert.equal(await front(page), 'readme');
});

for (const [hash, id] of [['projetos', 'projetos'], ['riseup', 'riseup'], ['sobre', 'sobre'], ['curriculo', 'curriculo'],
  ['terminal', 'terminal'], ['contato', 'contato'], ['competencias', 'competencias'], ['lixeira', 'lixeira'], ['lista', 'recrutador'], ['sistema', 'sistema'], ['inicio', 'readme']]) {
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
  assert.equal(await focusOwner(page), 'janela:projetos');
  assert.equal(await page.getAttribute(task('projetos'), 'aria-label'), 'Projetos, em uso');
  await page.click(task('projetos'));
  assert.equal(await page.getAttribute(task('projetos'), 'aria-label'), 'Projetos, minimizado');
});

scenario('desktop: maximizar, restaurar e arrastar', DESKTOP, '#contato', async page => {
  const win = page.locator('#win-contato');
  // Mede só depois da animação de entrada, que altera a escala.
  await settled(page);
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

scenario('barra: aplicativos profissionais e terminal ficam fixos; os demais só enquanto abertos', DESKTOP, '', async page => {
  const listed = () => page.$$eval('.task-item', els => els.map(el => el.dataset.taskId));
  assert.deepEqual(await listed(), [...PINNED, 'readme']);
  await page.click(control('readme', 'close'));
  assert.deepEqual(await listed(), PINNED);
  for (const id of PINNED) {
    await page.click(task(id));
    assert.equal(await front(page), id);
    assert.equal(await focusOwner(page), `janela:${id}`);
    await page.click(control(id, 'close'));
  }
  assert.deepEqual(await listed(), PINNED);
  assert.equal(await page.getAttribute(task('contato'), 'aria-label'), 'Contato');
});

for (const [name, options] of [['mouse', DESKTOP], ['tablet', { viewport: { width: 1024, height: 768 }, hasTouch: true }]]) {
  scenario(`${name}: cada borda redimensiona sem mover a borda oposta`, options, '#contato', async page => {
    const win = page.locator('#win-contato');
    await settled(page);
    for (const direction of ['n', 's', 'e', 'w', 'ne', 'nw', 'se', 'sw']) {
      const a = await win.boundingBox();
      const h = await page.locator(`#win-contato .win-resize--${direction}`).boundingBox();
      const from = { x: h.x + h.width / 2, y: h.y + h.height / 2 };
      const outX = direction.includes('e') ? 30 : direction.includes('w') ? -30 : 0;
      const outY = direction.includes('s') ? 20 : direction.includes('n') ? -20 : 0;
      await page.mouse.move(from.x, from.y);
      await page.mouse.down();
      await page.mouse.move(from.x + outX, from.y + outY, { steps: 3 });
      await page.mouse.up();
      const b = await win.boundingBox();
      const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1, `${direction}: ${actual} != ${expected}`);
      near(b.width, a.width + Math.abs(outX));
      near(b.height, a.height + Math.abs(outY));
      near(b.x, a.x + Math.min(outX, 0));
      near(b.y, a.y + Math.min(outY, 0));
    }
  });
}

scenario('tablet: arrastar com o dedo move a janela', { viewport: { width: 1024, height: 768 }, hasTouch: true }, '#contato', async page => {
  await settled(page);
  const win = page.locator('#win-contato');
  const a = await win.boundingBox();
  const cdp = await page.context().newCDPSession(page);
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  await touch('touchStart', a.x + 200, a.y + 20);
  for (let i = 1; i <= 5; i += 1) await touch('touchMove', a.x + 200 + i * 10, a.y + 20 + i * 6);
  await touch('touchEnd');
  const b = await win.boundingBox();
  assert.deepEqual([Math.round(b.x - a.x), Math.round(b.y - a.y)], [50, 30]);
});

scenario('teclado: setas movem, Shift e setas redimensionam', DESKTOP, '#contato', async page => {
  await settled(page);
  const win = page.locator('#win-contato');
  const a = await win.boundingBox();
  await page.focus('#win-contato .win-grip');
  await page.keyboard.press('ArrowRight');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('Shift+ArrowRight');
  await page.keyboard.press('Shift+ArrowUp');
  const b = await win.boundingBox();
  assert.deepEqual([b.x - a.x, b.y - a.y, b.width - a.width, b.height - a.height], [24, 24, 24, -24]);
});

scenario('desktop: a janela respeita o tamanho mínimo e nunca sai do alcance', DESKTOP, '#contato', async page => {
  await settled(page);
  await page.focus('#win-contato .win-grip');
  for (let i = 0; i < 30; i += 1) {
    await page.keyboard.press('Shift+ArrowLeft');
    await page.keyboard.press('Shift+ArrowUp');
  }
  let box = await page.locator('#win-contato').boundingBox();
  assert.deepEqual([box.width, box.height], [320, 220]);
  for (let i = 0; i < 80; i += 1) {
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowDown');
  }
  box = await page.locator('#win-contato').boundingBox();
  const bar = await page.locator('.taskbar').boundingBox();
  assert.ok(box.x <= 1366 - 140 && box.y + 40 <= bar.y);
});

for (const hash of ['inicio', 'projetos', 'projetos/weather', 'riseup', 'sobre', 'competencias', 'curriculo', 'terminal', 'contato', 'lixeira', 'sistema']) {
  scenario(`desktop: #${hash} não corta conteúdo na largura mínima`, DESKTOP, `#${hash}`, async page => {
    await page.focus('.os-window.is-focused .win-grip');
    for (let i = 0; i < 25; i += 1) await page.keyboard.press('Shift+ArrowLeft');
    const cut = await page.$eval('.os-window.is-focused', win => {
      const { left, right } = win.getBoundingClientRect();
      return [...win.querySelectorAll('.window-body, .window-body *')]
        .filter(el => el.checkVisibility() && !el.closest('[aria-hidden], .terminal-chips'))
        .filter(el => el.getBoundingClientRect().right > right + 1 || el.getBoundingClientRect().left < left - 1)
        .map(el => el.className || el.tagName);
    });
    assert.deepEqual(cut, []);
  });
}

scenario('desktop: diminuir a tela ajusta a janela e ampliar devolve o tamanho', DESKTOP, '#riseup', async page => {
  await settled(page);
  const win = page.locator('#win-riseup');
  const original = await win.boundingBox();
  const resizeTo = async viewport => {
    await page.setViewportSize(viewport);
    await page.waitForFunction(width => innerWidth === width, viewport.width);
    await page.evaluate(() => new Promise(done => { requestAnimationFrame(() => requestAnimationFrame(done)); }));
    await settled(page); // trocar de modo repete a animação de entrada
  };
  await resizeTo({ width: 800, height: 520 });
  const small = await win.boundingBox();
  assert.ok(small.width <= 784 && small.height <= 520, JSON.stringify(small));
  await resizeTo({ width: 390, height: 844 });
  assert.equal((await win.boundingBox()).width, 390);
  await resizeTo(DESKTOP.viewport);
  assert.deepEqual(await win.boundingBox(), original);
});

scenario('desktop: janela maximizada não é arrastada e tira do teclado o que cobre', DESKTOP, '#lista', async page => {
  await settled(page);
  assert.equal(await page.$eval('.desktop-icons', el => el.inert), true);
  assert.equal(await page.locator('#win-recrutador .win-grip').isDisabled(), true);
  const a = await page.locator('#win-recrutador').boundingBox();
  await page.mouse.move(400, 25);
  await page.mouse.down();
  await page.mouse.move(500, 200, { steps: 3 });
  await page.mouse.up();
  assert.deepEqual(await page.locator('#win-recrutador').boundingBox(), a);
  await page.click(control('recrutador', 'max'));
  assert.equal(await page.$eval('.desktop-icons', el => el.inert), false);
});

scenario('desktop: Reiniciar fecha tudo e volta à tela inicial', DESKTOP, '#contato', async page => {
  await page.click('#startBtn');
  await page.click('#rebootBtn');
  await page.waitForFunction(() => document.getElementById('rebootOverlay').hidden && !document.querySelector('#win-contato'));
  assert.deepEqual(await openWindows(page), ['readme']);
  assert.equal(await front(page), 'readme');
});

scenario('desktop: Tab dentro de janela coberta a traz para a frente', DESKTOP, '#contato', async page => {
  await page.focus(control('readme', 'max'));
  assert.equal(await front(page), 'readme');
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
  await page.focus('.taskbar-search');
  await page.keyboard.press('Control+k');
  for (let i = 0; i < 30; i += 1) {
    await page.keyboard.press('Tab');
    assert.ok(await page.evaluate(() => document.activeElement === document.body || Boolean(document.activeElement.closest('.cmd-dialog'))));
  }
  await page.keyboard.press('Escape');
  assert.ok(await page.evaluate(() => document.activeElement.matches('.taskbar-search')));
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

for (const [label, options] of [['celular', PHONE], ['celular deitado', PHONE_LANDSCAPE]]) {
  scenario(`${label}: um aplicativo por vez, em tela cheia, e Voltar sai dele`, options, '', async page => {
    assert.deepEqual(await openWindows(page), []);
    await page.tap('.dock-btn[data-quick-open="projetos"]');
    await page.waitForTimeout(300);
    const box = await page.locator('#win-projetos').boundingBox();
    assert.deepEqual([box.x, box.y, box.width, box.height], [0, 0, options.viewport.width, options.viewport.height]);
    assert.equal(await page.$eval('.mobile-dock', el => el.inert), true);
    await page.tap('#win-projetos button[data-project="riseup"]');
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

for (const hash of ['', '#inicio', '#projetos', '#projetos/weather', '#projetos/retrosound', '#riseup', '#sobre', '#competencias', '#curriculo', '#terminal', '#contato', '#lixeira', '#lista', '#sistema']) {
  scenario(`celular ${hash || 'início'}: toque de 44 px, texto de 12 px e sem rolagem lateral`, { ...PHONE, viewport: { width: 360, height: 740 } }, hash, async page => {
    const found = await page.evaluate(() => {
      const visible = el => el.checkVisibility() && !el.closest('[inert]') && !el.matches('.skip-link, :disabled');
      const controls = [...document.querySelectorAll('a, button, input, select')].filter(visible)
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

/* A fonte de reserva muda com o sistema; letras mais largas não podem cortar o conteúdo. */
scenario('celular: letras mais largas não criam rolagem lateral', { ...PHONE, bypassCSP: true, viewport: { width: 360, height: 740 } }, '', async page => {
  const problems = [];
  for (const hash of ['', '#inicio', '#projetos', '#projetos/weather', '#projetos/retrosound', '#riseup', '#sobre', '#competencias', '#curriculo', '#terminal', '#contato', '#lixeira', '#lista', '#sistema']) {
    await page.goto('about:blank');
    await page.goto(pageUrl(hash));
    await page.addStyleTag({ content: '* { letter-spacing: 0.08em !important; }' });
    problems.push(...await page.evaluate(name => [...document.querySelectorAll('.window-body, .desktop, html')]
      .filter(el => el.scrollWidth > el.clientWidth).map(el => `${name} ${el.className}`), hash));
  }
  assert.deepEqual(problems, []);
});

for (const url of ['#riseup', 'riseup.html']) {
  scenario(`estudo de caso (${url}) não mostra texto interno`, DESKTOP, url, async page => {
    const text = await page.innerText('.case-content');
    assert.match(text, /Google Gemini/);
    assert.doesNotMatch(text, /slot|envie|assets\//i);
  });
}

for (const [url, expected] of [['', ['RiseUp', 'Weather App', 'RetroSound', 'currículo', 'LinkedIn']], ['riseup.html', ['RiseUp', 'Minha atuação']]]) {
  scenario(`sem JavaScript: ${url || 'index.html'} continua legível`, { ...DESKTOP, javaScriptEnabled: false }, url, async page => {
    const box = await page.locator('#staticProfile').boundingBox();
    assert.ok(box.y < 100 && box.height > 200);
    // O texto precisa estar pintado, não coberto pelo papel de parede.
    assert.ok(await page.locator('#staticProfile h1').evaluate(el => {
      const { x, y } = el.getBoundingClientRect();
      return document.elementsFromPoint(x + 5, y + 5)[0] === el
        && [...document.querySelectorAll('.wallpaper')].every(cover => !cover.checkVisibility());
    }));
    const text = await page.locator('#staticProfile').innerText();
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

scenario('terminal: Tab completa comandos e temas', DESKTOP, '#terminal', async page => {
  const input = page.locator('.terminal-input');
  const afterTab = async text => {
    await input.fill(text);
    await page.keyboard.press('Tab');
    return input.inputValue();
  };
  assert.equal(await afterTab('proj'), 'projetos');
  assert.equal(await afterTab('RISE'), 'riseup');
  assert.equal(await afterTab('cur'), 'curriculo');
  assert.equal(await afterTab('sudo'), 'sudo contratar');
  assert.equal(await afterTab('te'), 'tema ');
  assert.equal(await afterTab('tema cl'), 'tema claro');
  await page.keyboard.press('Enter');
  assert.equal(await page.getAttribute('html', 'data-theme'), 'claro');
});

scenario('terminal: com mais de uma opção, Tab lista e depois libera o foco', DESKTOP, '#terminal', async page => {
  await page.keyboard.type('tema c');
  await page.keyboard.press('Tab');
  assert.equal(await page.inputValue('.terminal-input'), 'tema c');
  assert.equal(await page.locator('.term-line').last().innerText(), 'tema claro   tema crt');
  await page.keyboard.press('Tab');
  assert.equal(await page.evaluate(() => document.activeElement.matches('.terminal-input')), false);
});

scenario('terminal: Tab não prende o foco sem texto, sem sugestão ou com comando completo', DESKTOP, '#terminal', async page => {
  for (const text of ['', 'xyz', 'projetos', 'tema claro']) {
    await page.fill('.terminal-input', text);
    await page.focus('.terminal-input');
    await page.keyboard.press('Tab');
    assert.equal(await page.evaluate(() => document.activeElement.matches('.terminal-input')), false, text);
  }
  await page.fill('.terminal-input', 'proj');
  await page.keyboard.press('Shift+Tab');
  assert.equal(await page.inputValue('.terminal-input'), 'proj');
});

scenario('terminal: todo comando da ajuda é reconhecido', DESKTOP, '#terminal', async page => {
  const run = async text => {
    await page.fill('.terminal-input', text);
    await page.press('.terminal-input', 'Enter');
  };
  await run('help');
  const listed = (await page.locator('.term-line').allTextContents())
    .filter(line => line.startsWith('  ')).map(line => line.split('—')[0].replace('[nome]', 'crt').replace('[projeto]', 'weather').replace('[texto]', 'python').trim());
  assert.ok(listed.length >= 14, String(listed.length));
  for (const name of listed.filter(item => item !== 'clear')) await run(name);
  assert.doesNotMatch(await page.innerText('.terminal-output'), /não encontrado/);
  await run('clear');
  assert.equal(await page.locator('.term-line').count(), 0);
  await run('inexistente');
  assert.match(await page.innerText('.terminal-output'), /não encontrado/);
});

scenario('terminal: setas percorrem o histórico nos dois sentidos', DESKTOP, '#terminal', async page => {
  for (const text of ['whoami', 'ls']) {
    await page.keyboard.type(text);
    await page.keyboard.press('Enter');
  }
  const press = async key => {
    await page.keyboard.press(key);
    return page.inputValue('.terminal-input');
  };
  assert.deepEqual([await press('ArrowUp'), await press('ArrowUp'), await press('ArrowUp')], ['ls', 'whoami', 'whoami']);
  assert.deepEqual([await press('ArrowDown'), await press('ArrowDown')], ['ls', '']);
});

scenario('lixeira: cada item traz tentativa, resultado e aprendizado', DESKTOP, '#lixeira', async page => {
  const items = page.locator('.trash-item');
  assert.equal(await items.count(), 5);
  for (const item of await items.all()) {
    assert.deepEqual(await item.locator('dt').allTextContents(), ['Tentativa', 'O que aconteceu', 'Aprendizado']);
    for (const text of await item.locator('dd').allTextContents()) assert.ok(text.length > 20);
  }
});

test('lixeira: os commits citados existem no histórico', t => {
  if (!fs.existsSync(path.join(ROOT, '.git'))) return t.skip('cópia sem histórico do Git');
  const source = fs.readFileSync(path.join(ROOT, 'js/data/experiments.js'), 'utf8');
  for (const [, commit] of source.matchAll(/commit: '(\w+)'/g)) execFileSync('git', ['cat-file', '-e', `${commit}^{commit}`], { cwd: ROOT });
});

test('publicação: todo arquivo da raiz está no site ou fora dele de propósito', () => {
  const folder = path.join(ROOT, '.github/workflows');
  const workflow = fs.readdirSync(folder).map(name => fs.readFileSync(path.join(folder, name), 'utf8')).join('\n');
  const published = workflow.match(/cp -r (.+) _site\//)[1].split(' ');
  const internal = ['README.md', 'docs', 'eslint.config.mjs', 'node_modules', 'package-lock.json', 'package.json', 'scripts', 'tests', 'tsconfig.json'];
  const root = fs.readdirSync(ROOT).filter(name => !name.startsWith('.') && !internal.includes(name));
  assert.deepEqual(root.sort(), published.sort());
});

scenario('o 2º lugar aparece ligado ao Access, nunca ao RiseUp', DESKTOP, '#inicio', async page => {
  assert.match(await page.locator('.fact').first().innerText(), /access[\s\S]*2º lugar/i);
  await page.goto(new URL('riseup.html', page.url()).href);
  assert.doesNotMatch(await page.innerText('body'), /2º lugar|finalistas/i);
});

runScenarios('DaviOS');
