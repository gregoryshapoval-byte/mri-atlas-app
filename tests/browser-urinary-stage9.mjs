import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require('playwright'),root=path.resolve('build/runtime-assets');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{const f=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});const page=await browser.newPage();const errors=[],failed=[];
page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.status()>=400&&!r.url().endsWith('favicon.ico'))failed.push(r.status()+' '+r.url())});
async function validImage(){await page.waitForFunction(()=>{const i=document.querySelector('.u9stage img');return i?.complete&&i.naturalWidth>0});const r=await page.locator('.u9stage').boundingBox();assert.ok(r.height>=230)}
try{
 for(const width of [320,393,852]){
  await page.setViewportSize({width,height:820});await page.goto(base+'/virads.html?category=3&pelvisOrigin=male');await validImage();
  assert.equal(await page.locator('.card[data-case-id]').getAttribute('data-case-id'),'vi3');
  const geom=()=>page.locator('.u9stage').evaluate(e=>({height:e.getBoundingClientRect().height,y:e.getBoundingClientRect().top+scrollY}));const before=await geom();await page.getByRole('button',{name:'Далее ›'}).click();await validImage();const after=await geom();assert.equal(Math.round(before.height),Math.round(after.height));assert.equal(Math.round(before.y),Math.round(after.y));
  await page.locator('.u9stage').click();assert.ok(await page.locator('#imageDialog').isVisible());await page.locator('#zoomIn').click();assert.equal(await page.locator('#zoomLevel').textContent(),'2×');await page.locator('#closeZoom').click();
  const normal=page.locator('.u9normal a').first();await normal.click();await page.waitForSelector('a[href*="returnUC"], a[href*="urinaryCase=vi3"]');await page.locator('a[href*="urinaryCase=vi3"]').click();await validImage();assert.equal(await page.locator('.u9bar output').textContent(),'2 / 3');
  await page.locator('#categoryPicker select').selectOption('clot');assert.ok(await page.getByText('Подтверждённого клинического МР-примера в подборке нет.').count()===0||await page.locator('.u9scheme').isVisible());assert.equal(await page.locator('.u9stage').count(),0);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'bladder overflow '+width);
  await page.goto(base+'/male-urethra.html#stricture');await validImage();assert.match(await page.locator('.u9method').textContent(),/МРТ/);await page.getByRole('button',{name:'A · РУГ',exact:true}).click();await validImage();assert.match(await page.locator('.u9method').textContent(),/Рентгеновская/);
  await page.locator('#categoryPicker select').selectOption('trauma');await validImage();assert.match(await page.locator('.u9method').textContent(),/КТ.*УЗИ.*МРТ/);
  await page.locator('#categoryPicker select').selectOption('anastomosis');await validImage();assert.ok(await page.getByText('Сравнение: послеоперационный рубец и стеноз (разные опубликованные примеры)').isVisible());
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'urethra overflow '+width);
 }
 await page.goto(base+'/bladder-urethra.html?pelvisOrigin=male');assert.ok(await page.locator('.u9menu a').count()===4);
 assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);console.log('PASS urinary screen · 3 widths, pager, zoom, normal return, mixed methods, legacy routes, no page errors or overflow');
}finally{await browser.close();server.close()}
