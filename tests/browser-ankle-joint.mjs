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
try{
 await page.setViewportSize({width:393,height:820});
 await open('region.html?area=foot');
 const finder=page.locator('details').filter({hasText:'Диагностический навигатор'}).first();
 await finder.locator('summary').first().click();
 await finder.getByRole('button',{name:'Нервы',exact:true}).click();
 const input=finder.getByLabel('Уточнить признак');
 await input.fill('роговица');
 assert.match(await finder.innerText(),/Совпадений нет/);
 await input.fill('атрофия роговица');
 assert.match(await finder.innerText(),/Совпала часть слов/);
 await input.fill('атрофия мизинца');
 assert.equal(await finder.locator('a').count(),1);
 await finder.locator('a[href*="case274=baxter"]').click();
 await page.waitForSelector('#case274-baxter');
 await page.goBack();
 await input.waitFor();
 assert.equal(await input.inputValue(),'атрофия мизинца');
 assert.equal(await finder.locator('button[aria-pressed=true]').innerText(),'Нервы');
 await finder.locator('summary').first().click();
 const nav=page.locator('details').filter({hasText:'Нервы и денервация'}).first();
 await nav.locator('summary').first().click();
 await nav.locator('a[href*="case274=tibial"]').click();
 await page.waitForSelector('#case274-tibial');
 const ids=await page.evaluate(async()=>{
  const {joint}=await import('./ankle-joint.js');
  const {ankleHits}=await import('./ankle-menu.js');
  for(const [q,key] of [['Бакстер','baxter'],['PVNS','tgct'],['икроножный','sural']]){
   if(!ankleHits(q).some(h=>h.url.endsWith('='+key)))throw Error(q);
  }
  return Object.keys(joint);
 });
 assert.equal(ids.length,20);
 let total=0;
 for(const id of ids){
  await open('ankle-impingement.html?case274='+id);
  await page.waitForSelector('#case274-'+id);
  const shot=page.locator('#photos274 figure:visible').first();
  const frames=await page.locator('#photos274 > figure').count();
  assert.ok(frames);
  const jump=page.locator('.jointJump');
  if(await jump.count()){
   await shot.locator('.jointField').waitFor();
   await jump.click();
   assert.doesNotMatch(await shot.locator('.jointCaption').innerText(),/^Норма/);
   await jump.click();
  }
  for(const [width,height] of [[320,700],[393,820],[852,393]]){
   await page.setViewportSize({width,height});
   if(id==='tibial'){
    await page.evaluate(()=>window.scrollTo(0,0));
    const top=(await shot.locator('.a274-image').boundingBox()).y;
    console.log(width,'first image',top);
    assert.ok(top<height);
   }
   for(let i=0;i<frames;i++){
    await shot.locator('img').first().evaluate(im=>im.decode());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id+' '+width);
    const toggle=shot.locator('.ankleFocus');
    await toggle.waitFor();
    if(width===393){
     total++;
     if(await shot.locator('.jointToggle').count()){
      await shot.locator('.jointToggle').click();
      assert.equal(await shot.locator('.jointField').isVisible(),false);
      await shot.locator('.jointToggle').click();
      assert.equal(await shot.locator('.jointField').isVisible(),true);
     }
     await toggle.click();
     assert.equal(await toggle.innerText(),'Прицельно');
     await toggle.click();
    }
    if(width===852){
     await shot.locator('atlas-ab .ref').first().click();
     const panes=page.locator('atlas-pair dialog[open] .pane:visible');
     await panes.first().waitFor();
     assert.equal(await panes.count(),2);
     if(id==='tibial')assert.equal(await panes.locator('polygon').count(),2);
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
 await open('ankle-impingement.html?case274=medial');
 await page.locator('.a274-pager button').last().click();
 const vertices=await page.locator('#shot-1 polygon').first().getAttribute('points');
 await page.locator('.review13').first().click();
 await page.locator('#shot-1 a[href*="frame=26"]').first().click();
 const region=page.locator('.anatomyRegion[data-structure="7469"]');
 await region.waitFor({state:'attached'});
 assert.ok(vertices.length>20);
 await page.locator('#foot-viewer-back').click();
 await page.locator('#shot-1:visible').waitFor();
 assert.deepEqual(errors,[]);
 console.log(ids.length,total,'joint and nerve cases and frames');
}finally{await browser.close()}
