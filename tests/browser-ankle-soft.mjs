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
try{
 await open('ankle-tendons.html');
 const routes=await page.evaluate(async()=>{
  const {ankleTopics}=await import('./ankle-console-data.js');
  const {soft}=await import('./ankle-soft.js');
  return ['ankle-tendons','heel-pain'].flatMap(m=>ankleTopics[m].flatMap(([,rows])=>rows.filter(([k])=>soft[k]).map(([k])=>[m,k])));
 });
 assert.equal(routes.length,22);
 for(const [m,id] of routes){
  await open(m+'.html?case274='+id);
  await page.waitForSelector('#case274-'+id);
  await page.locator('#scheme274 img').first().evaluate(im=>im.loading='eager');
  await page.waitForFunction(()=>document.querySelector('#scheme274 img')?.naturalWidth>0);
  for(const button of await page.locator('#scheme274 atlas-switch button').all()){
   await button.click();
   await page.waitForFunction(()=>document.querySelector('#scheme274 img')?.naturalWidth>0);
  }
  for(const [width,height] of [[320,700],[393,820],[852,393]]){
   await page.setViewportSize({width,height});
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id);
   if(await page.locator('#photos274').count()){
    const bar=page.locator('#photos274 atlas-ab:visible').first();
    await bar.locator('.ref').waitFor();
    assert.ok(await bar.locator('.ref').evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1),id);
   }
  }
  if(await page.locator('#photos274').count()){
   const toggle=page.locator('.ankleFocus:visible');
   if(id!=='g9'){
    await toggle.click();
    assert.equal(await toggle.innerText(),'Прицельно');
    await toggle.click();
   }
   await page.locator('#photos274 atlas-ab:visible .ref').first().click();
   const panes=page.locator('atlas-pair dialog[open] .pane:visible');
   await panes.first().waitFor();
   assert.equal(await panes.count(),2);
   for(const im of await panes.locator('img').all())await im.evaluate(e=>e.decode());
   await page.keyboard.press('Escape');
  }
  for(const label of ['Отличия','Описание','Заключение']){
   await page.locator('#clinicalKeys').getByText(label,{exact:true}).click();
   await page.locator({'Отличия':'#ligReview','Описание':'#notes274','Заключение':'#ankleConclusion'}[label]).waitFor();
  }
  assert.equal(await page.locator('.a274-copy button').count(),3,id);
 }
 assert.deepEqual(errors,[]);
 console.log(routes.length,'soft tissue cases passed');
}finally{await browser.close()}
