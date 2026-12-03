import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const playwright = await import(process.env.PLAYWRIGHT_IMPORT ?? 'playwright');
const {chromium} = playwright.default ?? playwright;
const assets = fileURLToPath(new URL('../build/runtime-assets/', import.meta.url));
const origin = 'https://appassets.androidplatform.net';
const web = origin + '/assets/';
const types = {
 '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
 '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
 '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml',
};
const browser = await chromium.launch({
 executablePath: process.env.CHROMIUM_PATH,
 args: ['--disable-gpu', '--disable-software-rasterizer', '--use-gl=disabled'],
});
const page = await browser.newPage();
const errors = [];
page.on('pageerror', error => errors.push(error.message));
await page.route('**/*', async route => {
 const url = new URL(route.request().url());
 if (!url.href.startsWith(web)) return route.abort();
 const file = resolve(assets, decodeURIComponent(url.pathname.slice('/assets/'.length)));
 if (!file.startsWith(resolve(assets) + sep)) return route.abort();
 let body;
 try {
  body = await readFile(file);
 } catch (error) {
  errors.push(url.pathname + ': ' + error.message);
  return route.fulfill({status: 404});
 }
 await route.fulfill({body, contentType: types[extname(file)] ?? 'application/octet-stream'});
});
const cases = {
  real: 6, postop: 6, implants: 4, staging: 5, response: 4, mimics: 4, birads: 4,
};
async function open(path) {
 await page.goto(web + path);
 assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),true,path);
}
try {
 for (const width of [320, 390, 768, 1280]) {
  await page.setViewportSize({width,height:800});
  await open('region.html?area=breast');
  const menu = await page.locator('a[href^="breast-"]').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href')));
  assert.equal(new Set(menu).size,9);
  assert.equal(menu[0],'breast-real.html');
  for (const name of ['mri','bpe',...Object.keys(cases)]) {
   const path = 'breast-' + name + '.html';
   await open(path);
   if (!cases[name]) continue;
   const articles = page.locator('article > .breast-report, article .case-answer > .breast-report');
   assert.equal(await articles.count(), cases[name], path);
   for (const card of await articles.all()) {
    assert(await card.evaluate(report => {
     const card = report.closest('article');
     const image = card.querySelector('img');
     const scheme = card.querySelector('.case-scheme,.breast-case-scheme,.birads-scheme,.staging-scheme,.mimic-scheme,.response-scheme');
     const after = Node.DOCUMENT_POSITION_FOLLOWING;
     return image && scheme && (image.compareDocumentPosition(scheme)&after) && (scheme.compareDocumentPosition(report)&after);
    }), path + ' images → scheme → report');
   }
   await page.locator('main img').evaluateAll(async images => {
    for (const image of images) {
     image.loading = 'eager';
     await image.decode();
    }
   });
  }
  await open('index.html');
  await page.locator('#areaSearch').fill('перидуктальное воспаление');
  const result = page.locator('.searchCard252 a[href="breast-real.html#linear-comparison"]').first();
  await result.click();
  assert.equal(await page.evaluate(() => location.hash), '#linear-comparison');
  await open('breast-real.html#linear-comparison');
  assert.equal(await page.locator('#linear-comparison img').count(),2);
  await page.locator('#linear-comparison figcaption a').nth(1).click();
  assert.equal(await page.evaluate(()=>location.hash),'#linear-inflammation');
  await open('breast-birads.html#follow-up');
  assert(!await page.locator('#follow-up .breast-report').isVisible());
  await page.locator('#follow-up [data-choice="3"]').click();
  assert(await page.locator('#follow-up .breast-report').isVisible());
  await open('breast-mri.html#birads');
  assert(await page.locator('#birads').isVisible());
  assert.equal(await page.locator('[data-category]').count(),10);
  assert.match(await page.locator('#categoryExamples').innerText(),/Нужно прежнее исследование/);
  await page.locator('[data-category="4A"]').click();
  assert.match(await page.locator('#categoryTitle').innerText(),/4A/);
  await page.locator('#tab-lexicon').click();
  assert(await page.locator('#kineticResult').isVisible());
  await page.locator('#tab-scan').click();
  assert.match(await page.locator('#scan').innerText(),/GE Signa Voyager 1,5 Т/);
  await open('breast-implants.html#implant-seroma');
  assert(await page.locator('#implant-seroma .breast-report').isVisible());
  assert(await page.locator('#implant-curve-result').innerText());
 }
 assert.deepEqual(errors,[]);
 console.log('Breast module menu, 9 pages, 33 case reports, image decoding, quiz and deep links passed at 320/390/768/1280 px');
} finally { await browser.close(); }
