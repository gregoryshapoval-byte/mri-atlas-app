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
await page.setViewportSize({width:360,height:800});
await open('ankle-ligaments.html?case274=deltoid-superficial-partial');
const model=page.locator('.d3');
await page.locator('.a274-pager button').last().click();
await model.locator('.atlas a').nth(1).click();
await page.locator('.footLevels').waitFor();
assert.match(page.url(), /frame=119&structure=1746/);
await page.locator('#foot-viewer-back').click();
await page.locator('.a274-pager').getByText('2 / 2').waitFor();
assert.match(await model.locator('.detail').innerText(),/Большеберцово-пружинный/);
await model.locator('.cases button').last().click();
assert.equal(await model.locator('.bands button').count(),2);
await model.locator('.cases button').first().click();
const labels=JSON.parse(await readFile(resolve(assets,'foot-mri-labels.json')));
const data=JSON.parse(await readFile(resolve(assets,'foot-mri-data.json')));
for(let i=0;i<6;i++){
 await model.locator('.bands button').nth(i).click();
 const links=await model.locator('.atlas a').evaluateAll(nodes=>nodes.map(a=>a.href));
 assert.equal(links.length,3);
 for(const href of links){
   const q=new URL(href).searchParams;
   const series=data.series.find(s=>s.id===q.get('series'));
   const frame=series.frames.find(f=>f.sourceFrame===Number(q.get('frame')));
   assert.ok(labels.slices[frame.annotation].points.some(p=>p.structure===Number(q.get('structure'))));
 }
}
await model.locator('.atlas a').last().click();
await page.locator('.footLevels summary').first().click();
await page.locator('.footLevels a[href*="#deltoid3d"]').click();
await model.waitFor();
assert.equal(await model.locator('.bands button').count(),6);
assert.deepEqual(errors,[]);
await browser.close();
console.log('Deltoid: 18 atlas links, both injuries and return checked');
