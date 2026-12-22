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
 if(/^breast-(?!mri)/.test(path))await page.locator('.bViewer').first().waitFor({state:'attached'});
 assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),true,path);
}
try {
 for (const width of [320, 390, 768, 1280]) {
  await page.setViewportSize({width,height:800});
  await open('region.html?area=breast');
  await page.locator('#cards a[href="breast-station.html#geLearn"]').first().waitFor({state:'attached'});
  const menu = await page.locator('#cards a[href="breast-station.html#geLearn"], #cards a.brainRow[href^="breast-"]').evaluateAll(anchors=>anchors.map(a=>a.getAttribute('href').split('#')[0]));
  assert.equal(new Set(menu).size,10);
  assert.deepEqual(menu.slice(0,2),['breast-station.html','breast-real.html']);
  for (const name of ['mri','bpe',...Object.keys(cases)]) {
   const path = 'breast-' + name + '.html';
   await open(path);
   if (!cases[name]) continue;
   const articles = page.locator('article > .breast-report, article .case-answer > .breast-report');
   assert.equal(await articles.count(), cases[name], path);
   const caseMenus = page.locator('article > .breast-card-jumps');
   assert.equal(await caseMenus.count(), cases[name], path);
   for (const menu of await caseMenus.all()) {
    assert(await menu.evaluate(nav => {
     const card = nav.closest('article');
     const expected = ['images', 'scheme', 'report'].map(part => card.id + '-' + part);
     const links = Array.from(nav.querySelectorAll('a'));
     return links.length === expected.length && links.every((link, index) => {
      const id = expected[index];
      return link.hash === '#' + id && card.contains(document.getElementById(id));
     });
    }), path + ' three links within each card');
   }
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
  await page.waitForURL(url=>url.hash==='#linear-comparison');
  assert.equal(await page.evaluate(() => location.hash), '#linear-comparison');
  const implantQueries = [
   ['разрыв импланта', ['implant-extracapsular', 'implant-intracapsular']],
   ['внутрикапсульный разрыв', ['implant-intracapsular']],
   ['внекапсульный разрыв', ['implant-extracapsular']],
  ];
  for (const [query, anchors] of implantQueries) {
   await open('index.html');
   await page.locator('#areaSearch').fill(query);
   const searchLinks = page.locator('.searchCard252:visible a');
   await searchLinks.first().waitFor();
   const urls = (await searchLinks.evaluateAll(links => links.map(link => link.getAttribute('href')))).slice(0, anchors.length);
   assert.deepEqual(urls.sort(), anchors.map(anchor => 'breast-implants.html#' + anchor).sort(), query);
   await searchLinks.first().click();
   await page.waitForURL(url=>url.pathname.endsWith("/breast-implants.html"));
   assert(anchors.includes(new URL(page.url()).hash.slice(1)), query);
  }

  await open('breast-real.html');
  assert.deepEqual(await page.locator('main > nav a').evaluateAll(links => links.map(link => link.hash)),
   ['#masses', '#nme', '#compare']);
  assert(await page.locator('#fibroadenoma img').first().evaluate(img => img.getBoundingClientRect().top < innerHeight));
  await page.locator('#fibroadenoma > nav a[href="#fibroadenoma-report"]').click();
  assert.equal(new URL(page.url()).hash, '#fibroadenoma-report');
  assert(await page.locator('#fibroadenoma-report').evaluate(report => Math.abs(report.getBoundingClientRect().top - report.closest('article').querySelector('nav').getBoundingClientRect().bottom) < 16));

  await open('breast-real.html#linear-comparison');
  assert.equal(await page.locator('#linear-comparison img').count(),2);
  await page.locator('#linear-comparison figcaption a').nth(1).click();
  assert.equal(await page.evaluate(()=>location.hash),'#linear-inflammation');
  await open('breast-birads.html#follow-up');
  assert(!await page.locator('#follow-up .breast-report').isVisible());
  await page.locator('#follow-up > nav a[href="#follow-up-report"]').click();
  assert(await page.locator('#follow-up .breast-report').isVisible());
  await open('breast-birads.html#biopsy');
  assert(!await page.locator('#biopsy-report').isVisible());
  await page.locator('#biopsy > nav a[href="#biopsy-report"]').click();
  assert.equal(new URL(page.url()).hash, '#biopsy-report');
  assert(await page.locator('#biopsy-report').isVisible());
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
  await page.locator('#implant-seroma > nav a[href="#implant-seroma-report"]').click();
  await page.locator('#implant-seroma .breast-report').waitFor({state:'visible'});
  assert(await page.locator('#implant-curve-result').innerText());
 }
 assert.deepEqual(errors,[]);
 console.log('Breast module menu, 9 pages, 33 case reports, image decoding, category links and deep links passed at 320/390/768/1280 px');
} finally { await browser.close(); }
