/* Temas: escolha, persistência e contraste mínimo de 4,5:1 em todo texto. */
const assert = require('node:assert/strict');
const { DESKTOP, PHONE, scenario, runScenarios, settled } = require('./helpers.cjs');

const THEMES = ['obsidian', 'claro', 'crt', 'midnight', 'paper-dark'];
const HASHES = ['inicio', 'projetos', 'riseup', 'projetos/weather', 'projetos/retrosound', 'sobre', 'competencias', 'curriculo', 'terminal', 'contato', 'lixeira', 'sistema', 'lista'];
const currentTheme = page => page.getAttribute('html', 'data-theme');

/* Contraste do texto visível contra o pior fundo possível atrás dele,
   somando camadas translúcidas e considerando cada cor dos degradês. */
const lowContrast = page => page.evaluate(() => {
  const ctx = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const cache = new Map();
  const parse = color => {
    if (!cache.has(color)) {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      cache.set(color, [r, g, b, a / 255]);
    }
    return cache.get(color);
  };
  const over = ([r, g, b, a], base) => [r, g, b].map((v, i) => v * a + base[i] * (1 - a));
  const luminance = rgb => rgb.map(v => v / 255).map(v => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4))
    .reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
  const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  };
  const COLOR = /(?:rgba?|color)\([^()]*\)/g;
  function backgrounds(el) {
    const chain = [];
    for (let node = el; node; node = node.parentElement) chain.unshift(getComputedStyle(node));
    const body = chain[1];
    let bases = [[255, 255, 255]];
    // O papel de parede fica atrás de tudo: vale o azulejo menos favorável.
    const tiles = [...document.querySelectorAll('.tiles:not(.tiles--mark) path')].map(tile => parse(getComputedStyle(tile).fill));
    for (const style of chain) {
      const solid = parse(style.backgroundColor);
      bases = bases.map(base => over(solid, base));
      if (style === body) bases.push(...tiles.map(tile => tile.slice(0, 3)));
      const stops = style.backgroundImage.includes('gradient') ? style.backgroundImage.match(COLOR) ?? [] : [];
      if (stops.length) bases = bases.flatMap(base => stops.map(stop => over(parse(stop), base))).slice(0, 64);
    }
    return bases;
  }
  const failures = [];
  const check = (el, color, text) => {
    let opacity = 1;
    for (let node = el; node; node = node.parentElement) opacity *= Number(getComputedStyle(node).opacity);
    const [r, g, b, a] = parse(color);
    const worst = Math.min(...backgrounds(el).map(base => ratio(over([r, g, b, a * opacity], base), base)));
    if (worst < 4.5) failures.push(`${worst.toFixed(2)} ${el.className || el.tagName}: ${text.trim().slice(0, 30)}`);
  };
  for (const el of document.querySelectorAll('body *')) {
    if (!el.checkVisibility() || el.closest('[aria-hidden="true"], svg, :disabled')) continue;
    const text = [...el.childNodes].filter(node => node.nodeType === 3).map(node => node.data).join('');
    if (text.trim()) check(el, getComputedStyle(el).color, text);
    if (el.placeholder) check(el, getComputedStyle(el, '::placeholder').color, el.placeholder);
  }
  return [...new Set(failures)];
});

for (const theme of THEMES) {
  scenario(`contraste no tema ${theme}: aplicativos, menus e busca`, DESKTOP, '', async page => {
    await page.evaluate(id => localStorage.setItem('davios-theme', id), theme);
    await page.reload();
    assert.equal(await currentTheme(page), theme);
    const found = {};
    const inspect = async name => {
      await settled(page);
      const failures = await lowContrast(page);
      if (failures.length) found[name] = failures;
    };
    for (const hash of HASHES) {
      await page.evaluate(value => { location.hash = value; }, hash);
      await inspect(hash);
    }
    await page.click('.os-window.is-focused [data-action="min"]');
    await inspect('minimizada');
    await page.click('#startBtn');
    await inspect('menu iniciar');
    await page.click('#clockBtn');
    await inspect('painel do relógio');
    await page.keyboard.press('Control+k');
    await inspect('busca');
    assert.deepEqual(found, {});
  });

  scenario(`contraste no tema ${theme}: celular e página do RiseUp`, PHONE, '', async page => {
    await page.evaluate(id => localStorage.setItem('davios-theme', id), theme);
    await page.reload();
    assert.deepEqual(await lowContrast(page), []);
    await page.goto(new URL('riseup.html', page.url()).href);
    await settled(page);
    assert.deepEqual(await lowContrast(page), []);
  });
}

scenario('tema: a escolha vale nas duas páginas e após recarregar', DESKTOP, '', async page => {
  await page.click('#clockBtn');
  await page.click('#trayPopover [data-theme-btn="claro"]');
  assert.equal(await page.getAttribute('#trayPopover [data-theme-btn="claro"]', 'aria-pressed'), 'true');
  await page.reload();
  assert.equal(await currentTheme(page), 'claro');
  await page.goto(new URL('riseup.html', page.url()).href);
  assert.equal(await currentTheme(page), 'claro');
  assert.equal(await page.getAttribute('meta[name="theme-color"]', 'content'), '#e3ebf7');
});

for (const [colorScheme, theme] of [['light', 'claro'], ['dark', 'obsidian']]) {
  scenario(`tema: sem escolha salva, segue o sistema (${colorScheme})`, { ...DESKTOP, colorScheme }, '', async page => {
    assert.equal(await currentTheme(page), theme);
    assert.equal(await page.evaluate(() => localStorage.getItem('davios-theme')), null);
  });
}

scenario('tema: valor salvo inválido volta ao padrão', DESKTOP, '', async page => {
  await page.evaluate(() => localStorage.setItem('davios-theme', 'nao-existe'));
  await page.reload();
  assert.equal(await currentTheme(page), 'obsidian');
});

scenario('tema: no celular, dá para trocar a partir da tela inicial', PHONE, '', async page => {
  await page.tap('.desktop-icon[data-app-id="sistema"]');
  await page.tap('#win-sistema [data-theme-btn="claro"]');
  assert.equal(await currentTheme(page), 'claro');
  assert.equal(await page.locator('[data-reset-layout]').isVisible(), false);
});

scenario('tema: terminal e Temas e sistema trocam o tema em sincronia', DESKTOP, '#sistema', async page => {
  await page.click('#win-sistema [data-theme-btn="crt"]');
  assert.equal(await currentTheme(page), 'crt');
  await page.click('.desktop-icon[data-app-id="terminal"]');
  await page.keyboard.type('tema claro');
  await page.keyboard.press('Enter');
  assert.equal(await currentTheme(page), 'claro');
  assert.equal(await page.getAttribute('#win-sistema [data-theme-btn="claro"]', 'aria-pressed'), 'true');
});

runScenarios('Temas');
