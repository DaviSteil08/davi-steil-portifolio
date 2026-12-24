/* Posição, tamanho e estado das janelas salvos entre visitas. */
const assert = require('node:assert/strict');
const { DESKTOP, PHONE, scenario, runScenarios, settled } = require('./helpers.cjs');

const box = async (page, id) => {
  await settled(page);
  return page.locator(`#win-${id}`).boundingBox();
};
const front = page => page.$eval('.os-window.is-focused', el => el.dataset.appId);
const saved = page => page.evaluate(() => localStorage.getItem('davios-layout'));
const nudge = async (page, id, ...keys) => {
  await page.focus(`#win-${id} .win-grip`);
  for (const key of keys) await page.keyboard.press(key);
};

scenario('layout: posição, tamanho, ordem e minimizadas voltam ao recarregar', DESKTOP, '', async page => {
  await page.click('.task-item[data-task-id="contato"]');
  await nudge(page, 'contato', 'ArrowRight', 'ArrowDown', 'Shift+ArrowRight');
  await page.click('#win-terminal [data-action="min"]');
  await page.focus('#win-readme .win-grip');
  const before = await box(page, 'contato');
  await page.reload(); // o endereço ainda é #contato
  assert.deepEqual(await box(page, 'contato'), before);
  assert.equal(await front(page), 'readme');
  assert.equal(await page.locator('#win-terminal').isVisible(), false);
});

scenario('layout: janela fechada reabre onde foi deixada', DESKTOP, '#contato', async page => {
  await nudge(page, 'contato', 'ArrowRight', 'ArrowRight', 'Shift+ArrowDown');
  const before = await box(page, 'contato');
  await page.click('#win-contato [data-action="close"]');
  await page.reload();
  assert.equal(await page.locator('#win-contato').count(), 0);
  await page.click('.task-item[data-task-id="contato"]');
  assert.deepEqual(await box(page, 'contato'), before);
});

scenario('layout: maximizada volta maximizada', DESKTOP, '#sobre', async page => {
  await page.click('#win-sobre [data-action="max"]');
  await page.reload();
  assert.equal(await page.locator('#win-sobre.is-maximized').count(), 1);
});

scenario('layout: se tudo foi fechado, a apresentação volta na próxima visita', DESKTOP, '', async page => {
  await page.click('#win-readme [data-action="close"]');
  await page.click('#win-terminal [data-action="close"]');
  await page.reload();
  assert.equal(await front(page), 'readme');
});

scenario('layout: link direto abre à frente do layout salvo', DESKTOP, '#sobre', async page => {
  const url = page.url();
  await page.goto('about:blank');
  await page.goto(url.replace('#sobre', '#projetos'));
  assert.equal(await front(page), 'projetos');
  assert.equal(await page.locator('#win-sobre').count(), 1);
});

scenario('layout: restaurar o padrão desfaz posição e tamanho', DESKTOP, '#sistema', async page => {
  const before = await box(page, 'sistema');
  await nudge(page, 'sistema', 'ArrowRight', 'Shift+ArrowDown');
  assert.notDeepEqual(await box(page, 'sistema'), before);
  await page.click('[data-reset-layout]');
  const after = await box(page, 'sistema');
  assert.deepEqual([after.width, after.height], [before.width, before.height]);
  await page.waitForFunction(() => JSON.stringify(JSON.parse(localStorage.getItem('davios-layout'))?.rects) === '{}');
});

for (const value of ['{', 'null', '{"rects":{"contato":{"left":"x"}},"open":[{"id":"inexistente"}]}', '{"rects":{},"open":[null]}']) {
  scenario(`layout: dado salvo inválido não quebra a página (${value.slice(0, 24)})`, DESKTOP, '', async page => {
    await page.waitForFunction(() => localStorage.getItem('davios-layout'));
    await page.context().addInitScript(text => { if (!sessionStorage.done) { sessionStorage.done = 1; localStorage.setItem('davios-layout', text); } }, value);
    await page.reload();
    assert.equal(await front(page), 'readme');
  });
}

scenario('layout: posição salva em tela maior continua alcançável em tela menor', DESKTOP, '#contato', async page => {
  await nudge(page, 'contato', ...Array(40).fill('ArrowRight'), ...Array(20).fill('ArrowDown'));
  await page.setViewportSize({ width: 800, height: 560 });
  await page.reload();
  const { x, y } = await box(page, 'contato');
  assert.ok(x <= 800 - 140 && y <= 560 - 46 - 40, `${x},${y}`);
});

scenario('layout: o celular não usa nem altera o layout do desktop', PHONE, '', async page => {
  const layout = JSON.stringify({ rects: {}, open: [{ id: 'sobre', minimized: false, maximized: false }] });
  await page.evaluate(text => localStorage.setItem('davios-layout', text), layout);
  await page.reload();
  assert.equal(await page.locator('.os-window').count(), 0);
  await page.tap('.dock-btn[data-quick-open="contato"]');
  await page.waitForTimeout(500);
  assert.equal(await saved(page), layout);
});

scenario('layout: com o armazenamento bloqueado o site funciona', DESKTOP, '', async page => {
  await page.context().addInitScript(() => {
    Object.defineProperty(window, 'localStorage', { get() { throw new DOMException('bloqueado', 'SecurityError'); } });
  });
  await page.reload();
  assert.equal(await front(page), 'readme');
  await page.click('.task-item[data-task-id="contato"]');
  await page.waitForTimeout(400);
  assert.equal(await front(page), 'contato');
});

runScenarios('Layout');
