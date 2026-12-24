/* Currículo: PDF atualizado, em uma página, e versão web legível. */
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { PDF, sourceMark } = require('../scripts/gerar-curriculo.cjs');
const { DESKTOP, PHONE, scenario, runScenarios } = require('./helpers.cjs');

const PAGE = 'curriculo/Curriculo_Davi_Steil.html';

test('currículo: o PDF corresponde ao HTML atual e tem uma página', () => {
  const pdf = fs.readFileSync(PDF, 'latin1');
  assert.ok(pdf.startsWith('%PDF-'));
  assert.ok(pdf.endsWith(sourceMark()), 'PDF desatualizado: rode npm run curriculo');
  assert.equal(pdf.match(/\/Type\s*\/Page\b/g).length, 1);
});

scenario('currículo: a impressão cabe em uma página, com folga', DESKTOP, PAGE, async page => {
  await page.emulateMedia({ media: 'print' });
  await page.setViewportSize({ width: 794, height: 1123 });
  const free = await page.evaluate(() => {
    const sheet = document.querySelector('.page');
    sheet.style.minHeight = '0';
    return 297 * 96 / 25.4 - sheet.getBoundingClientRect().height;
  });
  assert.ok(free >= 15, `sobram ${free}px`);
});

scenario('currículo: no celular, texto legível, toque confortável e sem rolagem lateral', PHONE, PAGE, async page => {
  const result = await page.evaluate(() => {
    const texts = [...document.querySelectorAll('body *')].filter(element =>
      element.checkVisibility() && [...element.childNodes].some(node => node.nodeType === 3 && node.data.trim()));
    return {
      small: texts.filter(element => parseFloat(getComputedStyle(element).fontSize) < 12).map(element => element.textContent),
      short: [...document.querySelectorAll('.toolbar a, .toolbar button')].filter(control => control.getBoundingClientRect().height < 44).length,
      overflow: document.documentElement.scrollWidth - innerWidth
    };
  });
  assert.deepEqual(result, { small: [], short: 0, overflow: 0 });
});

scenario('currículo: o aplicativo oferece o PDF e a versão web', DESKTOP, '#curriculo', async page => {
  const links = page.locator('#win-curriculo a[href*="curriculo/"]');
  assert.deepEqual(await links.evaluateAll(items => items.map(item => item.getAttribute('href').split('.').pop())), ['pdf', 'html']);
  for (const link of await links.all()) {
    const response = await page.request.get(await link.evaluate(item => item.href));
    assert.equal(response.status(), 200);
  }
});

runScenarios('Currículo');
