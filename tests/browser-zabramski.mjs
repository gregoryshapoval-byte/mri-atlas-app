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
const url='vascular-malformations.html?condition306=cavernoma';
await page.setViewportSize({width:360,height:800});
await open(url);
const select=page.locator('#case306'),shot=page.locator('.tumorShot'),active=page.locator('.zTypes [aria-pressed=true]');
const titles=await select.locator('option').allTextContents();
assert.equal(titles.length,9);
const files=new Set();
for(const title of titles){
 await select.selectOption({label:title});
 const type=await active.innerText();
 if(type!=='Без типа')assert.equal(await page.locator('.tumorCaseTools .z284-diagrams svg').count(),3);
 await page.locator('.brainBrief nav button').last().click();
 const dialog=page.locator('dialog.brainReading[open]');
 assert.doesNotMatch(await dialog.innerText(),/Отдельного заключения/);
 await dialog.locator('button').first().click();
 const n=await page.locator('.neuro-view-series button').count();
 for(let i=0;i<n;i++){
   if(i)await shot.locator('.tumorFrameNav button').last().click();
   const img=shot.locator('.neuro-view-image img');
   await img.evaluate(async el=>{
     await el.decode();
     const rect=el.getBoundingClientRect(),box=el.parentNode.getBoundingClientRect();
     if(rect.width<=box.width||rect.left>box.left+1||rect.top>box.top+1||rect.bottom<box.bottom-1||rect.right<box.right-1)throw Error(el.src);
   });
   files.add(await img.getAttribute('src'));
   await shot.locator('.zFull').click();
   assert.equal(await shot.locator('.neuro-view-crop').count(),0);
   await shot.locator('.zFull').click();
   assert.equal(await shot.locator('.neuro-view-crop').count(),1);
 }
}
assert.equal(files.size,24);
for(const width of [320,393,850]){
 await page.setViewportSize({width,height:width===850?393:800});
 for(const type of ['I','III','IV','II']){
   await page.locator('.zTypes').getByText(type,{exact:true}).click();
   assert.equal(await active.innerText(),type);
   assert.equal(await page.locator('#zabramski-type').inputValue(),type);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 }
}
await open(url+'&case306=ccm4-10');
assert.equal(await select.inputValue(),'series-ccm4');
assert.match(await shot.locator('img').first().getAttribute('src'),/ccm4-10/);
await open(url+'&zabramski=IV#zabramski-photos');
await page.locator('#zabramski-type').waitFor();
for(const type of ['I','II','III','IV']){
 await page.selectOption('#zabramski-type',type);
 assert.equal(await active.innerText(),type);
 assert.equal(await page.locator('#zabramski-photos article:visible').getAttribute('data-zabramski-type'),type);
}
async function choose(id){
 const title=await page.locator('#condition306 option[value="'+id+'"]').textContent();
 const menu=page.locator('.whiteMatterPatternMenu');
 await menu.locator('summary').click();
 await menu.locator('.whiteMatterChoice').filter({has:page.getByText(title.trim(),{exact:true})}).click();
}
await choose('dva');
assert.equal(await page.locator('.zTypes').count(),0);
await choose('cavernoma');
assert.equal(await active.innerText(),'IV');
assert.deepEqual(errors,[]);
await browser.close();
console.log('Zabramski I–IV, 9 cases, 24 crops, reports, legacy links and mobile widths verified');
