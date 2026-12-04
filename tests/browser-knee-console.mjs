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
const ramp = page.locator('#rampClassification335');
const choice = page.locator('#knee-meniscus-case');
const kneeCase = page.locator('#gallery266 article:visible');
for (const width of [320, 393, 852]) {
  await page.setViewportSize({width, height: 800});
  await open('region.html?area=knee');
  await page.getByRole('link', {name: /Рамп-повреждение на МРТ 1,5 Т/}).click();
  await page.locator('#rampClassification335[open]').waitFor();
  assert.equal(await ramp.locator('.knee-ramp-pair img').count(), 2);
  for (const img of await ramp.locator('.knee-ramp-pair img').all()) {
    await img.evaluate(image => image.decode());
    assert.ok((await img.boundingBox()).width > 90);
  }
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), true);
  await ramp.getByRole('button', {name:'Увеличить МР-срез нормы'}).click();
  assert.equal(await page.locator('#zoom266').evaluate(node => node.open), true);
  assert.match(await page.locator('#zoomImage266').getAttribute('src'), /normal-taneja-1c\.webp$/);
  await page.locator('#close266').click();
  await ramp.getByText('Аксиальный кадр того же повреждения', {exact: true}).click();
  await ramp.locator('img[src$="fig13-b.jpg"]').scrollIntoViewIfNeeded();
  await ramp.locator('img[src$="fig13-b.jpg"]').evaluate(image => image.decode());
  assert.equal(await kneeCase.count(), 1);
  assert.equal(await page.locator('#gallery266 article[id^=case266-ramp-type]').count(), 0);
  await choice.selectOption('ramp');
  assert.equal(await kneeCase.getAttribute('id'), 'case266-ramp');
  await open('knee.html?meniscus266=ramp-type3b');
  assert.equal(await kneeCase.getAttribute('id'), 'case266-ramp-type3b');
}

await open('index.html');
await page.locator('#areaSearch').fill('рамп повреждение');
await page.locator('.searchCard252 a').first().waitFor();
assert.equal(await page.locator('.searchCard252 a').first().getAttribute('href'), 'knee.html#rampClassification335');

await open('ankle-ligaments.html?case274=syndesmosis-anterior');
const footNormal = page.getByRole('link', {name:/Срез нормы · передняя и задняя нижние межберцовые/});
assert.match(await footNormal.getAttribute('href'), /series=541-contraste_dp&frame=8/);
await footNormal.click();
await page.getByText('Кадр 8 / 45', {exact: true}).waitFor();
await page.locator('.screenLabels g[data-structure="1689"] circle').first().waitFor();
await page.getByRole('link', {name:'Вернуться к клиническому примеру'}).click();
assert.equal(await page.locator('#ankle-case').inputValue(), 'syndesmosis-anterior');

await open('elbow-clinical.html?pattern240=triceps-full');
await page.getByRole('link', {name:/Открыть серию нормы на уровне прикрепления трицепса/}).click();
await page.getByText('Кадр 19 / 33', {exact: true}).waitFor();
await page.getByRole('button', {name:'Информация'}).click();
await page.getByRole('link', {name:'Открыть выбранный пример ↗'}).click();
assert.equal(await page.locator('#elbow-case').inputValue(), 'triceps-full');

await open('wrist-clinical.html#fovea');
await page.getByRole('link', {name:'Сравнить с корональным МР-срезом нормы →'}).click();
await page.getByText('Кадр 12 / 20', {exact: true}).waitFor();
await page.getByRole('button', {name:'Информация'}).click();
await page.getByRole('link', {name:'Открыть выбранный пример ↗'}).click();
assert.equal(await page.locator('#wrist-case').inputValue(), 'fovea');
assert.deepEqual(errors, []);
await browser.close();
console.log('PASS knee MRI comparison, retained deep links and clinical-to-anatomy returns');
