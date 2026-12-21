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
page.setDefaultTimeout(7500);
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
async function open(path) {
 await page.goto(web + path);
 assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),true,path);
}
async function query(value) {
 const input = page.locator('#areaSearch');
 await input.fill(value);
 return page.locator('.searchCard252:visible a').first();
}

try {
 for (const width of [320, 393, 852]) {
  await page.setViewportSize({width,height:width===852 ? 393 : 852});
  await open('index.html');
  const first = await query('высокий транссфинктерный свищ');
  await first.waitFor();
  await page.locator('#searchArea252').selectOption('Малый таз');
  await page.locator('#searchKind252').selectOption('case');
  const clinical = page.locator('a[href="perianal-cases.html?case252=vo-high#cases"]:visible').first();
  assert(await clinical.count());
  await first.scrollIntoViewIfNeeded();
  await first.evaluate(link => window.scrollBy({top:link.getBoundingClientRect().top - 70,behavior:'instant'}));
  const scroll = await page.evaluate(() => window.scrollY);
  await first.click();
  await page.locator('.trainingOverlay[data-variant="vo-high"]').first().waitFor();
  assert.equal(await page.locator('#trainingVariant').inputValue(), 'vo-high');
  await page.goBack();
  await first.waitFor();
  assert.equal(await page.locator('#areaSearch').inputValue(), 'высокий транссфинктерный свищ');
  assert.equal(await page.locator('#searchArea252').inputValue(), 'Малый таз');
  assert.equal(await page.locator('#searchKind252').inputValue(), 'case');
  await page.waitForFunction(scroll => Math.abs(window.scrollY - scroll) < 3, scroll);
  assert(!page.url().includes('высокий') && !new URL(page.url()).search);

  await open('index.html?searchArea=' + encodeURIComponent('Малый таз'));
  assert.equal(await page.locator('#searchArea252').inputValue(), 'Малый таз');
  const scoped = await query('рецидив после лучевой');
  assert(!/glioma|brain-metastases/.test(await scoped.getAttribute('href')));
  await page.locator('#searchArea252').selectOption('');
  assert.match(await scoped.getAttribute('href'), /glioma|brain-metastases/);
 }

 await open('index.html');
 await (await query('Zabramski II')).click();
 await page.locator('[data-zabramski-type="II"]:visible').waitFor({timeout:5000});
 assert.equal(await page.locator('#zabramski-type').inputValue(), 'II');
 assert(!await page.locator('[data-zabramski-type="I"]').isVisible());

 await open('index.html');
 await (await query('подвздошно-гребешковая сумка')).click();
 await page.locator('.screenLabels g[data-structure="2423"]').first().waitFor({timeout:5000});
 assert.equal(await page.locator('#viewers .panelHead select').first().inputValue(),'632-contraste_dpfs');

 await open('index.html');
 await (await query('Босняк 3')).click();
 await page.locator('#local:visible [data-figure="local"] img[src$="rn-iii.svg"]').waitFor({timeout:5000});
 assert(await page.locator('#local:visible').count());

 await open('index.html');
 await (await query('о радс 4')).click();
 await page.locator('#ov-guide:visible #ovGuideContent h3').waitFor({timeout:5000});
 assert.equal(await page.locator('#ovCategory').inputValue(),'4');

 await open('index.html');
 await (await query('лр 5')).click();
 assert.equal(new URL(page.url()).hash,'#lr-5');
 await page.locator('#lr-5').waitFor();
 assert.match(await page.locator('#lr-5').innerText(),/LR-5/);

 await open('index.html');
 await (await query('Гарг')).click();
 await page.locator('#stage8Classification:visible').waitFor();
 assert.match(await page.locator('#stage8Classification').innerText(),/Garg/);
 await open('index.html');
 await query('Гарг');
 await page.locator('.searchCard252 a[href="perianal-cases.html#smart-garg"]').click();
 await page.locator('#smart-garg').waitFor();

 await open('index.html');
 const stage = await query('FIGO IIB');
 await stage.waitFor();
 const staged = await page.locator('.searchCard252:visible a').evaluateAll(links => links.slice(0,2).map(link => link.getAttribute('href')));
 assert(staged.includes('cervical-cancer.html?ucase281=cc-6'));
 assert(staged.includes('endometrial-cancer.html#ec-stage-IIB'));
 await page.locator('a[href="endometrial-cancer.html#ec-stage-IIB"]:visible').click();
 await page.locator('#ec-stages:visible').waitFor();
 assert.equal(await page.locator('#ec-stage-select').inputValue(), 'IIB');

 await open('prostate-cancer.html');
 const scopedLink = page.locator('.atlasSearchLink252').first();
 assert.equal(new URL(await scopedLink.getAttribute('href')).searchParams.get('searchArea'),'Малый таз');
 await scopedLink.click();
 assert.equal(await page.locator('#searchArea252').inputValue(),'Малый таз');

 await open('index.html');
 await query('карцинома');
 const more = page.locator('#searchMore252');
 await more.click();
 const count = await page.locator('.searchCard252:visible').count();
 assert(count > 40);
 await page.locator('.searchCard252:visible a').nth(41).click();
 await page.goBack();
 assert.equal(await page.locator('#areaSearch').inputValue(), 'карцинома');
 await page.waitForFunction(count=>document.querySelectorAll('.searchCard252').length===count,count);
 assert.equal(await page.locator('.searchCard252:visible').count(),count);

 assert.deepEqual(errors,[]);
 console.log('PASS mobile search routes, focused results, scope and scroll restoration.');
} finally { await browser.close(); }
