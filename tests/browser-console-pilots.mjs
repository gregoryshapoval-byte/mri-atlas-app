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
const wristFrame = page.locator('#wrist-case-photos .wrist-photo-button').first();
const liverFrame = page.locator('#realCase .g283frame').first();
const wristCase = page.locator('#wrist-case');
const pattern = page.locator('#navigator252Pattern');
const clue = page.locator('#navigator252Clue');
const actions = page.locator('.liver-navigator-actions');
const firstFrameY = element => element.evaluate(frame => Math.round(frame.getBoundingClientRect().top + scrollY));
const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1);
const measurements = [];

try {
 for (const [width,height] of [[320,740],[393,852],[852,393]]) {
  await page.setViewportSize({width,height});
  await open('wrist-clinical.html');
  await wristFrame.waitFor();
  assert.equal(await wristCase.inputValue(),'normal');
  await page.getByLabel('Раздел',{exact:true}).selectOption('tendons');
  await wristCase.selectOption('ecu');
  assert.match(page.url(),/#ecu$/);
  await wristFrame.locator('img').evaluate(image=>image.decode());
  const wristY = await firstFrameY(wristFrame);
  assert(wristY < 650, `wrist first frame at ${wristY}, width ${width}`);
  const jumps = page.getByRole('navigation',{name:'Разделы примера'});
  await jumps.getByRole('button',{name:'Схема'}).click();
  assert(await page.locator('#patternFigure').evaluate(element=>element===document.activeElement));
  await jumps.getByRole('button',{name:'Описание'}).click();
  assert(await page.locator('#wrist-case-report').evaluate(element=>element===document.activeElement));
  await jumps.getByRole('button',{name:'Снимки'}).click();
  assert(await page.locator('#wrist-case-photos').evaluate(element=>element===document.activeElement));
  assert(await noOverflow());

  await open('wrist-clinical.html#fovea');
  assert.equal(await wristCase.inputValue(),'fovea');
  assert.equal(await wristFrame.locator('img').getAttribute('src'),'wrist316/fovea.webp');
  if (width === 393) {
   await jumps.getByRole('link',{name:'Сравнить с корональным МР-срезом нормы →'}).click();
   await page.getByText('Кадр 12 / 20',{exact:true}).waitFor();
   await page.getByRole('link',{name:'Вернуться к клиническому примеру'}).click();
   await page.waitForURL('**/wrist-clinical.html#fovea');
   assert.equal(await wristCase.inputValue(),'fovea');
  }

  await open('liver.html');
  await page.locator('#liver-sections a[href="liver-lesions.html#diagnosticNavigator252"]').click();
  await pattern.waitFor();
  assert.equal(await clue.isDisabled(),true);
  assert.equal(await actions.locator('a').count(),0);
  assert(await noOverflow());
  await page.getByRole('link',{name:'МР-примеры',exact:true}).click();
  await liverFrame.waitFor();
  const liverY = await firstFrameY(liverFrame);
  assert(liverY < 825,`liver first frame at ${liverY}, width ${width}`);
  const [galleryTop, galleryScrollY] = await liverFrame.evaluate(frame=>[frame.getBoundingClientRect().top,scrollY]);
  assert(galleryTop < height && galleryScrollY > 0);
  measurements.push({width,wristY,liverY});
  await page.locator('#caseSelect').selectOption('hcc');
  assert.equal(await page.locator('#realCase').getAttribute('data-case'),'hcc');
  await liverFrame.locator('img').evaluate(im=>im.decode());
  await page.getByRole('navigation',{name:'Рабочие разделы'}).getByRole('link',{name:'Описание',exact:true}).click();
  await page.locator('#reportCards').waitFor();
  await page.locator('.liver-console-links a[href="#diagnosticNavigator252"]').click();
  await pattern.selectOption('arterial');
  assert.equal(await actions.locator('a[href="liver.html#li-rads"]').count(),0);
  await clue.selectOption('0');
  await actions.getByRole('link',{name:'Критерии LI-RADS и применимость →'}).click();
  await page.locator('#li-rads').waitFor();
  await page.goBack();
  assert.equal(await pattern.inputValue(),'arterial');
  assert.equal(await clue.inputValue(),'0');
  await clue.selectOption('1');
  assert.equal(await actions.locator('a[href="liver.html#li-rads"]').count(),0);
  await actions.getByRole('link',{name:'ФНГ ↔ аденома →'}).click();
  const comparison = page.locator('#fnh-adenoma[open]');
  await comparison.waitFor();
  assert(await comparison.locator('img').count() >= 2);
  await page.goBack();
  assert.equal(await clue.inputValue(),'1');
  await pattern.selectOption('target');
  await clue.selectOption('0');
  assert(await page.locator('.navigatorUrgent').isVisible());
  assert.equal(await actions.locator('a').first().getAttribute('href'),'liver.html#abscess-metastasis');
  await actions.getByRole('button',{name:'Признаки и схема →'}).click();
  assert.equal(await page.locator('[data-feature="abscess"]').getAttribute('aria-pressed'),'true');
  await page.locator('#featureFigure svg').waitFor();
  assert(await noOverflow());

  if (width === 393) {
   for (const [lead,index,href] of [
    ['fluid','0','liver.html#cyst-metastasis'],['fluid','1','liver.html#cyst-metastasis'],
    ['target','1','liver.html#hcc-icc'],['t1','0','liver.html#fat-tumor'],
    ['t1','1','#g283compare-blood-cyst'],
   ]) {
    await pattern.selectOption(lead);
    await clue.selectOption(index);
    assert.deepEqual(await actions.locator('a').evaluateAll(all=>all.map(a=>a.getAttribute('href'))),[href]);
   }
   await actions.getByRole('link',{name:'T1-яркое содержимое ↔ усиление →'}).click();
   await page.locator('#liver-quick-comparisons[open] #g283compare-blood-cyst').waitFor();
   await open('liver-lesions.html?case252=hcc&tab252=cases');
   await page.locator('#realCase[data-case="hcc"]').waitFor();
   await open('liver-lesions.html?focus252=complex&tab252=features');
   await page.locator('#features:visible [data-feature="complex"][aria-pressed=true]').waitFor();
   await open('sacroiliitis.html');
   await pattern.selectOption('unilateral');
   await clue.selectOption('0');
   await page.getByRole('button',{name:'Открыть подробный разбор →'}).click();
   await page.locator('#mimics:visible [data-feature="infection"][aria-pressed=true]').waitFor();
  }
 }
 assert.deepEqual(errors,[]);
 console.log(JSON.stringify(measurements));
} finally {
 await browser.close();
}
