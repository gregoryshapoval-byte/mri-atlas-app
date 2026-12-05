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
 args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader'],
});
const page = await browser.newPage({viewport: {width: 393, height: 800}});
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

const block = page.locator('#knee-reference-pd');
const assertImages = async scope => {
  for (const image of await scope.locator('img[src]').all()) {
    await image.evaluate(node => node.decode());
  }
};
const pageRoutes = {
  knee: 'knee.html#knee-reference-pd',
  'cruciate-ligaments': 'cruciate-ligaments.html',
  'collateral-ligaments': 'collateral-ligaments.html',
  ligaments: 'ligaments.html',
  'acl-postop': 'acl-postop.html',
  'patella-atlas': 'patella-atlas.html',
  cartilage: 'cartilage.html',
  'knee-sif': 'knee-sif.html',
  'knee-bursae': 'knee-bursae.html',
  'bone-marrow': 'bone-marrow.html?from=knee',
  'bone-lesions': 'bone-lesions.html?from=knee',
  'knee-nerves': 'knee-nerves.html',
  'knee-arthritis': 'knee-arthritis.html',
  'knee-3d': 'knee-3d.html?set=vascular#knee-reference-pd',
};
const dataSource = await readFile(resolve(assets, 'knee-reference-pd-data.js'));
const {comparisons, modelReference, planes} = await import('data:text/javascript;base64,' + dataSource.toString('base64'));
for (const [moduleName, path] of Object.entries(pageRoutes)) {
  await open(path);
  const items = comparisons[moduleName] ?? [modelReference];
  const slider = block.getByRole('slider', {name:'Срез нормы'});
  await slider.waitFor().catch(async error => {
    console.error(moduleName, errors, await block.textContent());
    throw error;
  });
  for (const item of items) {
    if (items.length > 1) await block.getByRole('combobox').selectOption(item.id);
    assert.equal(await slider.inputValue(), String(item.normal.start), moduleName + '/' + item.id);
    const toggle = block.getByRole('checkbox', {name:'Точки'});
    assert.ok(await toggle.isChecked());
    assert.ok(await block.locator('.knee-reference-dots span').first().isVisible(), item.id);
    await assertImages(block);
    const route = new URL(await block.getByRole('link', {name:'Срез в полном атласе'}).getAttribute('href'), web);
    assert.equal(route.searchParams.get('series'), planes[item.normal.plane][1]);
    assert.equal(route.searchParams.get('frame'), String(item.normal.start));
    await block.getByRole('button', {name:'Следующий срез нормы'}).click();
    assert.equal(await slider.inputValue(), String(item.normal.start + 1));
    await toggle.uncheck();
    assert.equal(await block.locator('.knee-reference-key').isVisible(), false);
    await toggle.check();
  }
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), moduleName);
}

await open('knee.html#rampClassification335');
const ramp = page.locator('#knee-ramp-reference');
await ramp.getByRole('slider').waitFor();
assert.equal(await ramp.locator('.knee-reference-dots .knee-reference-dot-approximate').count(), 2);
assert.ok(await ramp.locator('.knee-reference-key').getByText(/менискокапсулярная связка/).isVisible());
assert.ok(await ramp.locator('.knee-reference-key').getByText(/менискотибиальная связка/).isVisible());
assert.equal(await ramp.locator('.knee-reference-key').getByText(/мыщелок/).count(), 0);
const stage = ramp.locator('.knee-slice-stage');
await stage.scrollIntoViewIfNeeded();
const rect = await stage.boundingBox();
const startY = await stage.evaluate(node => node.getBoundingClientRect().top);
await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2);
await page.mouse.down();
await page.mouse.move(rect.x + rect.width / 2, rect.y + rect.height / 2 - 20, {steps: 4});
await page.mouse.up();
assert.equal(await ramp.getByRole('slider').inputValue(), '72');
assert.equal(await ramp.locator('.knee-reference-dot-approximate').count(), 2);
assert.equal(await stage.evaluate(node => node.getBoundingClientRect().top), startY);
await page.mouse.wheel(0, 30);
assert.equal(await ramp.getByRole('slider').inputValue(), '73');
await stage.focus();
await page.keyboard.press('ArrowDown');
assert.equal(await ramp.getByRole('slider').inputValue(), '74');
await stage.dblclick();
assert.match(await stage.locator('.knee-slice-canvas').getAttribute('style'), /scale\(1.65\)/);
await stage.dblclick();
const cdp = await page.context().newCDPSession(page);
const touchX = Math.round(rect.x + rect.width / 2), touchY = Math.round(rect.y + rect.height / 2);
await cdp.send('Input.dispatchTouchEvent', {type:'touchStart', touchPoints:[{x:touchX,y:touchY}]});
await cdp.send('Input.dispatchTouchEvent', {type:'touchMove', touchPoints:[{x:touchX,y:touchY-20}]});
await cdp.send('Input.dispatchTouchEvent', {type:'touchEnd', touchPoints:[]});
assert.equal(await ramp.getByRole('slider').inputValue(), '72');
await cdp.detach();

await ramp.getByRole('link',{name:'Срез в полном атласе'}).click();
await page.getByRole('link',{name:'Вернуться к МР-сравнению'}).click();
await ramp.getByRole('slider').waitFor();

await open('cruciate-ligaments.html');
await block.getByRole('combobox').selectOption('pcl-tear');
await block.getByRole('button', {name:/Увеличить/}).click();
await page.locator('.knee-reference-dialog[open] img').evaluate(image => image.decode());
await page.locator('.knee-reference-dialog[open]').getByRole('button', {name:'Закрыть'}).click();
await block.getByRole('button', {name:'Следующий срез нормы'}).click();
await block.getByRole('link',{name:'Срез в полном атласе'}).click();
await page.getByRole('link',{name:'Вернуться к МР-сравнению'}).click();
assert.equal(await block.getByRole('combobox').inputValue(), 'pcl-tear');
assert.equal(await block.getByRole('slider').inputValue(), '68');

for (const path of ['bone-marrow.html', 'bone-lesions.html?from=foot']) {
  await open(path);
  assert.ok(await block.isHidden());
}

for (const width of [320, 852]) {
  await page.setViewportSize({width, height:800});
  await open('cartilage.html');
  await block.getByRole('slider').waitFor();
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
}
assert.deepEqual(errors, []);
await browser.close();
console.log('Knee comparison submenus, offline images, labels, frame controls and return verified.');
