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
 await page.setViewportSize({width:393,height:820});
 await open('region.html?area=foot');
 const nav=page.locator('details').filter({hasText:'Вижу отёк костного мозга'}).first();
 await nav.locator('summary').first().click();
 await nav.locator('a[href*="case274=g1"]').click();
 await page.waitForSelector('#case274-g1');
 const ids=await page.evaluate(async()=>{
  const {ankleHits}=await import('./ankle-menu.js');
  const {bone}=await import('./ankle-bone.js');
  if(!ankleHits('Hepple IIB').some(h=>h.url.endsWith('=olt-iib'))||!ankleHits('костный инфаркт').some(h=>h.url.endsWith('=infarct')))throw Error('aliases');
  return Object.keys(bone);
 });
 assert.equal(ids.length,19);
 let total=0;
 for(const id of ids){
  await open('talar-olt.html?case274='+id);
  await page.waitForSelector('#case274-'+id);
  const shot=page.locator('#photos274 figure:visible').first();
  const frames=await page.locator('#photos274 > figure').count();
  assert.ok(frames);
  for(const [width,height] of [[320,700],[393,820],[852,393]]){
   await page.setViewportSize({width,height});
   for(let i=0;i<frames;i++){
    await shot.locator('img').first().evaluate(im=>im.decode());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' '+width);
    const toggle=shot.locator('.ankleFocus');
    await toggle.waitFor();
    if(width===393){
     total++;
     await toggle.click();
     assert.equal(await toggle.innerText(),'Прицельно');
     await toggle.click();
    }
    if(width===852){
     await shot.locator('atlas-ab .ref').first().click();
     const panes=page.locator('atlas-pair dialog[open] .pane:visible');
     await panes.first().waitFor();
     assert.equal(await panes.count(),2);
     for(const im of await panes.locator('img').all())await im.evaluate(e=>e.decode());
     await page.keyboard.press('Escape');
     assert.equal(await shot.getAttribute('id'),'shot-'+i);
    }
    if(frames>1)await page.locator('.a274-pager button').last().click();
   }
  }
  await page.locator('#scheme274 img').first().evaluate(im=>{im.loading='eager';return im.decode()});
  for(const button of await page.locator('#scheme274 atlas-switch button').all()){
   await button.click();
   await page.locator('#scheme274 img').first().evaluate(im=>{im.loading='eager';return im.decode()});
  }
  for(const label of ['Отличия','Описание','Заключение']){
   await page.locator('#clinicalKeys').getByText(label,{exact:true}).click();
   await page.locator({'Отличия':'#ligReview','Описание':'#notes274','Заключение':'#ankleConclusion'}[label]).waitFor();
  }
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async t=>window.copied=t}}));
  await page.getByText('Пустой шаблон',{exact:true}).click();
  assert.match(await page.evaluate(()=>window.copied),/___/);
  console.log(id,frames);
 }
 assert.deepEqual(errors,[]);
 console.log(ids.length,total,'ankle bone cases and frames');
}finally{await browser.close()}
