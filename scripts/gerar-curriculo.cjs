/* Gera curriculo/Curriculo_Davi_Steil.pdf a partir do HTML: npm run curriculo.
   Rode sempre que o HTML mudar; um teste avisa quando o PDF ficou para trás. */
const { createHash } = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const HTML = path.resolve(__dirname, '../curriculo/Curriculo_Davi_Steil.html');
const PDF = HTML.replace(/\.html$/, '.pdf');

/* Impressão digital do HTML, gravada como comentário no fim do PDF. */
function sourceMark() {
  const html = fs.readFileSync(HTML, 'utf8').replaceAll('\r\n', '\n');
  return `%fonte-sha256:${createHash('sha256').update(html).digest('hex')}\n`;
}

async function main() {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    // A impressão usa só fontes do sistema, então a rede não é necessária.
    await page.route(/^https?:/, route => route.abort());
    await page.goto(pathToFileURL(HTML).href);
    const pdf = await page.pdf({ preferCSSPageSize: true, tagged: true });
    fs.writeFileSync(PDF, Buffer.concat([pdf, Buffer.from(sourceMark())]));
  } finally {
    await browser.close();
  }
}

if (require.main === module) main();

module.exports = { PDF, sourceMark };
