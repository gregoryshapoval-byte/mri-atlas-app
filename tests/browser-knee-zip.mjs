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
const open = path => page.goto(web + path);
const zip = page.locator('#zipKnee');
for (const width of [320, 393, 852]) {
  await page.setViewportSize({width, height: 800});
  await open('region.html?area=knee');
  await page.locator('.kQuick+details').evaluate(node=>node.open=true);
  await page.getByRole('link', {name:'ZIP-повреждение латерального мениска'}).click();
  await page.locator('#zipKnee[open]').waitFor();
  assert.equal(await zip.locator('dl dt').count(), 5);
  for (const img of await zip.locator('figure img').all()) {
    const parent = img.locator('xpath=ancestor::details[1]');
    if (!await parent.evaluate(node => node.open)) await parent.locator(':scope > summary').click();
    await img.scrollIntoViewIfNeeded();
    await img.evaluate(image => image.decode());
  }
  assert.equal(await zip.locator('.zip-close-pair img').nth(0).getAttribute('src'), 'knee-zip/normal-yoo14.webp');
  assert.equal(await zip.locator('.zip-close-pair img').nth(1).getAttribute('src'), 'knee-zip/zip-sag-a.webp');
  const slider = zip.getByRole('slider', {name:'Кадр сагиттальной PD нормы'});
  await zip.locator('#zipNormalFrame').getByText('64 · 54–67').waitFor();
  await zip.locator('.zip-normal-frame img').evaluate(image => image.decode());
  assert.equal(await zip.getByRole('checkbox', {name:'Подписи и точки'}).isChecked(), true);
  await zip.locator('.zip-normal-key li:not(.knee-slice-inactive)').getByText(/связка Врисберга/).waitFor();
  const previous = zip.getByRole('button', {name:'Предыдущий срез нормы'});
  await previous.click();
  assert.equal(await slider.inputValue(), '63');
  await previous.click();
  await zip.locator('.zip-normal-key li:not(.knee-slice-inactive)').getByText(/связка Хамфри/).waitFor();
  await slider.fill('56');
  assert.ok(await zip.locator('.zip-dot-approximate').first().isVisible());
  const toggle = zip.getByRole('checkbox', {name:'Подписи и точки'});
  await toggle.uncheck();
  assert.equal(await zip.locator('.zip-normal-points').isVisible(), false);
  await toggle.check();
  await slider.fill('64');
  const stage = zip.locator('.zip-normal-frame');
  await stage.scrollIntoViewIfNeeded();
  const rect = await stage.boundingBox();
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await page.mouse.down();
  await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2 - 20, {steps: 4});
  await page.mouse.up();
  assert.equal(await slider.inputValue(), '62');
  await slider.fill('64');
  await zip.getByRole('button', {name:'Увеличить ZIP-повреждение'}).click();
  await page.locator('#zoom266[open] img').evaluate(image => image.decode());
  await page.locator('#close266').click();
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),true);
}
await zip.getByRole('link',{name:'Открыть этот срез в атласе с меткой'}).click();
await page.locator('.screenLabels g[data-structure="1707"] circle').first().waitFor();
await page.getByRole('link',{name:'Вернуться к сравнению ZIP'}).click();
await page.locator('#zipKnee[open]').waitFor();

await open('knee-mri.html?meniscal=pd');
const guide = page.locator('#meniscal-pd-links');
await guide.waitFor();
const routes = await guide.locator('a').evaluateAll(nodes => nodes.map(node => node.getAttribute('href')));
assert.equal(routes.length, 27);
for (const route of routes) {
  await open(route);
  const params = new URL(route, web).searchParams;
  const structure = params.get('structure');
  const marker = page.locator('.screenLabels g[data-structure="' + structure + '"] circle[stroke-dasharray]');
  await marker.waitFor();
  assert.equal(await page.locator('.panelHead select').first().inputValue(),params.get('series'));
  assert.equal(await marker.getAttribute('stroke-dasharray'),structure.startsWith('394') ? '3 2' : 'none');
}

await open('knee.html?meniscus266=zip-lateral#case266-zip-lateral');
await page.locator('#case266-zip-lateral:visible').waitFor();
assert.deepEqual(await page.locator('#case266-zip-lateral figure img').evaluateAll(imgs=>imgs.map(im=>im.getAttribute('src'))),['knee-zip/zip-sag-a.webp','knee-zip/zip-sag-b.webp','knee-zip/zip-ax-c.webp']);
await page.getByRole('link',{name:'Норма и варианты ZIP →'}).click();
await page.locator('#zipKnee[open]').waitFor();
await open('index.html');
for (const [query, href] of [['зип повреждение', 'knee.html#zipKnee'], ['связки менисков', 'knee-mri.html?meniscal=pd']]) {
  await page.locator('#areaSearch').fill(query);
  await page.locator('.searchCard252 a').first().waitFor();
  assert.equal(await page.locator('.searchCard252 a').first().getAttribute('href'), href);
}
assert.deepEqual(errors, []);
await browser.close();
console.log('PASS ZIP cases, 27 PD landmarks in three planes and comparison return');
