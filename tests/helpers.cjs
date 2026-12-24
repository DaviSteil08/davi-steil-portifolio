/* Servidor local, navegador e cenários usados pelos testes do DaviOS. */
const { test, describe, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const ROOT = path.resolve(__dirname, '..');
const TYPES = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.pdf': 'application/pdf', '.woff2': 'font/woff2', '.webp': 'image/webp' };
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

/* Abre a página e falha se houver erro de script, arquivo ausente, pedido a
   outro site ou violação da política de segurança (CSP). */
const scenarios = [];
function scenario(name, options, url, run) {
  scenarios.push([name, async () => {
    const context = await browser.newContext(options);
    const problems = [];
    await context.route(u => !u.href.startsWith(base), route => {
      problems.push(`pedido externo: ${route.request().url()}`);
      return route.abort();
    });
    const page = await context.newPage();
    page.on('pageerror', error => problems.push(error.message));
    page.on('console', message => { if (/Content Security Policy/.test(message.text())) problems.push(message.text()); });
    page.on('response', response => { if (response.status() >= 400) problems.push(response.url()); });
    try {
      await page.goto(base + url);
      await run(page);
      assert.deepEqual(problems, []);
    } finally {
      await context.close();
    }
  }]);
}

/* Cada cenário tem seu próprio contexto de navegador, então podem rodar juntos. */
function runScenarios(title) {
  describe(title, { concurrency: 3 }, () => {
    for (const [name, run] of scenarios) test(name, run);
  });
}

/* Espera as animações acabarem. Uma animação cancelada também acabou. */
const settled = page => page.evaluate(() => Promise.allSettled(document.getAnimations()
  .filter(animation => animation.effect.getTiming().iterations !== Infinity)
  .map(animation => animation.finished)));

const pageUrl = url => base + url;

module.exports = { ROOT, DESKTOP, PHONE, PHONE_LANDSCAPE, scenario, runScenarios, settled, pageUrl };
