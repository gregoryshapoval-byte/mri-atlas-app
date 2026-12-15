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
 '.json': 'application/json', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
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
const topic = page.locator('#ankle-topic');
const picker = page.locator('#ankle-case');
const card = page.locator('.a274-case');
const shots = card.locator('#photos274 .a274-frame');

async function checkFrame(frame) {
 await frame.scrollIntoViewIfNeeded();
 await frame.locator('img:not([hidden])').waitFor();
 await frame.evaluate(viewport => {
  const img = viewport.querySelector('img');
  return img.decode();
 });
 await frame.evaluate(viewport => {
  const img = viewport.querySelector('img');
  const box = viewport.getBoundingClientRect();
  const drawn = img.getBoundingClientRect();
  if (!viewport.classList.contains('a274-ready') || !img.naturalWidth ||
      getComputedStyle(img).visibility !== 'visible' || !box.width || !box.height ||
      drawn.left > box.left + 1 || drawn.top > box.top + 1 ||
      drawn.right < box.right - 1 || drawn.bottom < box.bottom - 1) {
   throw new Error('Empty image or crop at ' + img.src + ' ' + viewport.dataset.box);
  }
  const [x, y, width, height] = viewport.dataset.box?.split(',').map(Number) ?? [0, 0, img.naturalWidth, img.naturalHeight];
  const sx = box.width / width;
  const sy = box.height / height;
  const expected = [box.left - x * sx, box.top - y * sy, img.naturalWidth * sx, img.naturalHeight * sy];
  const actual = [drawn.left, drawn.top, drawn.width, drawn.height];
  if (viewport.dataset.box && actual.some((value, i) => Math.abs(value - expected[i]) > 1)) {
   throw new Error('Wrong source position at ' + img.src + ' ' + viewport.dataset.box);
  }
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const pixels = canvas.getContext('2d');
  if (viewport.dataset.box) pixels.drawImage(img, x, y, width, height, 0, 0, 64, 64);
  else pixels.drawImage(img, 0, 0, 64, 64);
  const rgba = pixels.getImageData(0, 0, 64, 64).data;
  const lit = rgba.filter((value, i) => i % 4 === 0 && value > 40).length;
  if (lit < 64 * 64 * .08) throw new Error('Near-black source frame at ' + img.src);

 });
}

let cases = 0;
let imageFrames = 0;
for (const module of ['ankle-ligaments', 'ankle-tendons', 'talar-olt', 'ankle-impingement', 'heel-pain']) {
 await page.setViewportSize({width: module === 'ankle-ligaments' ? 320 : 393, height: 800});
 await open(module + '.html');
 const groupCount = await topic.locator('option').count();
 assert.ok(groupCount >= 3 || module === 'talar-olt');
 for (let group = 0; group < groupCount; group++) {
  if(await picker.isHidden())await page.locator('.choice15').click();
  await topic.selectOption(String(group));
  const options = await picker.locator('option').evaluateAll(nodes => nodes.map(node => node.value));
  for (const id of options) {
   if(await picker.isHidden())await page.locator('.choice15').click();
   await picker.selectOption(id);
    await page.locator('.choice15[aria-expanded=false]').waitFor();
   assert.equal(await card.count(), 1);
   assert.equal(await card.getAttribute('id'), 'case274-' + id);
   assert.ok(await card.locator('#notes274').innerText());
   const star=page.locator('header [data-current-case]');
   assert.equal(await star.getAttribute('data-favorite-id'),module+'.html?case274='+id);
   assert.ok(await star.isVisible());
   assert.equal(new URL(page.url()).searchParams.get('case274'), id);
   const count = await shots.count();
   if (!count) assert.match(await card.innerText(), /Учебный пример со схемой/);
   for (const [i,frame] of (await shots.all()).entries()) {
    if(i)await page.locator('.a274-pager button').last().click();
    assert.equal(await card.locator('#photos274 > figure:visible').count(),1);
    await checkFrame(frame);
   }
   const scheme = card.locator('#scheme274 .a274-frame').first();
   if (await scheme.count()) {
    await checkFrame(scheme);
    if (count) assert.ok((await scheme.boundingBox()).y > (await shots.last().boundingBox()).y);
   }
   cases++;
   imageFrames += count;
  }
 }
}

await page.setViewportSize({width: 850, height: 420});
await open('ankle-impingement.html#case274-lavery3');
assert.equal(await picker.inputValue(), 'lavery3');
assert.match(await shots.first().locator('img').getAttribute('src'), /ankle-console\/posterior/);
await checkFrame(shots.first());
await shots.first().locator('..').click();
await checkFrame(page.locator('.a274-zoom .a274-frame'));
await page.getByRole('button', {name: 'Закрыть', exact: true}).filter({visible: true}).click();
assert.equal(await page.locator('.a274-zoom').evaluate(node => node.open), false);

await open('ankle-ligaments.html?case274=deltoid-deep-partial');
assert.equal(await topic.inputValue(), '2');
assert.equal(await picker.inputValue(), 'deltoid-deep-partial');
assert.doesNotMatch(await card.innerText(), /\b(?:ATFL|CFL|PTFL|AITFL|PITFL|spring)\b/i);
await open('ankle-ligaments.html#reference274');
assert.equal(await page.locator('#reference274').evaluate(node => node.open), true);
await page.route('**/ankle-console/ligaments-7.jpg', route => route.abort());
await open('ankle-ligaments.html?case274=lateral-complete');
await shots.first().getByRole('status').waitFor();
assert.match(await shots.first().getByRole('status').innerText(), /Снимок не загрузился/);
await page.unroute('**/ankle-console/ligaments-7.jpg');

await open('region.html?area=foot');
assert.equal(await page.locator('.brainMenu > a[href="ankle-ligaments.html"]').count(), 1);
assert.equal(await page.locator('.brainMenu > a[href="heel-pain.html"]').count(), 1);
await open('foot-mri.html');
await page.locator('.anatomyMenuButton').click();
await page.locator('.search').fill('таранно-малоберцовая');
assert.match(await page.locator('.searchResults').innerText(), /Передняя таранно-малоберцовая связка/i);

assert.deepEqual(errors, []);
await browser.close();
console.log(cases + ' ankle cases and ' + imageFrames + ' image frames verified');
