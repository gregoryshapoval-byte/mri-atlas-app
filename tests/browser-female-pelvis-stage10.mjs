import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve('build/runtime-assets');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const f=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});
const {catalog}=await import(path.join(root,'vaginal-stage10.js'));
try{for(const width of [320,393,852]){
 const page=await browser.newPage({viewport:{width,height:852}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(7000);
 const open=url=>page.goto(base+'/'+url,{waitUntil:'load'});
 const home='female-pelvis-clinical.html?pelvisOrigin=female#cysts';
 const pick=id=>page.locator('#vIndex [data-cyst="'+id+'"]');
 const menu=async()=>{await page.locator('#vBack').click();await page.locator('#vIndex').waitFor()};
 const read=async()=>{
  await page.locator('#formLink18').click();
  const dlg=page.locator('dialog.f18[open]');
  const fields=await dlg.locator('[data-section] p').allTextContents();
  assert.equal(fields.length,2);
  assert(fields.every(t=>t.length>8&&!/…|__|Не оценено|в дифряде/i.test(t)));
  assert.equal(await dlg.locator('textarea,input,select').count(),0);
  await dlg.getByRole('button',{name:'Закрыть',exact:true}).click();
  return fields.join(' ');
 };
 await open(home);
 await page.locator('#vIndex').waitFor();
 assert.equal(await page.locator('#vIndex [data-cyst]').count(),catalog.length);
 assert.equal(await page.locator('#cysts .ec8-stage,textarea,select,input:not([type=search])').count(),0);
 for(const id of ['gartner','skene','bartholin','mullerian','inclusion','diverticulum','nabothian','obstruction']){
  assert(await pick(id).isVisible(),id);
  assert((await pick(id).boundingBox()).y<852,id);
 }
 const q=page.locator('#vag10-query');
 for(const [term,id] of [['гарнера','gartner'],['скена','skene'],['абсцесс','abscess-bartholin'],['меатус','skene'],['эндометриоз','vaginal-endo']]){
  await q.fill(term);assert(await pick(id).isVisible(),term);
 }
 await q.fill('zzzz');assert.match(await page.locator('#vag10-count').innerText(),/Ничего/);
 await page.locator('#vag10-reset').click();
 let count=0;
 const verify=async(viewer,n)=>{const stage=viewer.locator('.ec8-stage'),before=await stage.boundingBox();assert(before.height>=220);for(let i=0;i<n;i++){await viewer.locator('.ec8-choices button').nth(i).click();const img=stage.locator('img');await img.evaluate(im=>im.decode());const b=await stage.boundingBox();assert(Math.abs(b.height-before.height)<1);assert.equal(await viewer.getAttribute('data-frame'),String(i));const rect=await stage.locator('.ec8-image-box').boundingBox();assert(rect.width<=b.width+1&&rect.height<=b.height+1);await viewer.getByRole('button',{name:'Весь кадр',exact:true}).click();await img.evaluate(im=>im.decode());const full=await stage.locator('.ec8-image-box').boundingBox();assert(full.width<=b.width+1&&full.height<=b.height+1);await viewer.getByRole('button',{name:'Прицельно',exact:true}).click();count++;}assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));};
 for(const c of catalog){
  const choice=pick(c.id);
  if(!await choice.isVisible())await choice.locator('xpath=ancestor::details').locator('summary').click();
  await choice.click();
  const panel=page.locator('[data-fc="vag-'+c.id+'"]');
  await panel.waitFor();
  assert.equal(await page.locator('#cyst-name').innerText(),c.title+(c.id==='mullerian'?' · УЗИ':''));
  assert.equal(await page.locator('textarea,select').count(),0);
  if(c.panels.length){
   const viewer=page.locator('#cyst-image .ec8-viewer').first();
   await verify(viewer,c.panels.length);
   await viewer.getByRole('button',{name:'На весь экран',exact:true}).waitFor();
  }else assert.match(await page.locator('#cyst-image').innerText(),/МР-снимка нет/);
  if(c.id!=='normal'){
   const text=await read();
   if(c.id==='mullerian')assert.match(text,/УЗИ/);
   if(c.id==='bartholin')assert.match(text,/Сопутствующий дивертикул/);
  }else assert(!await page.locator('#formLink18').isVisible());
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),c.id);
  await menu();
 }
 await pick('skene').click();
 await page.locator('#vDiff').click();
 assert.match(await page.locator('#vCompare').innerText(),/Дивертикул/);
 await page.locator('#vCompare').getByRole('button',{name:/Открыть · Дивертикул/}).click();
 assert.match(await read(),/простой дивертикул/);
 await page.locator('#cyst-image .ec8-choices button').nth(1).click();
 assert.match(await read(),/седловидного/);
 await page.locator('#cyst-image .ec8-choices button').nth(2).click();
 assert.match(await read(),/сложного многокамерного/);
 await page.reload();await page.locator('#cyst-image [data-frame="2"]').waitFor();
 await page.goBack();await page.locator('[data-fc="vag-skene"]').waitFor();
 await page.goBack();await page.locator('#vIndex').waitFor();
 await open('female-pelvis-clinical.html?vagcase=diverticulum&frame=2#cysts');
 for(const plane of ['AX','SAG','COR']){assert.equal(await page.locator('#cyst-image .ec8-viewer').first().getAttribute('data-frame'),'2');await page.locator('#cyst-image').getByRole('link',{name:'Норма · '+plane,exact:true}).click();await page.waitForFunction(()=>document.querySelector('.viewerTop .viewerBack')?.href.includes('frame=2'));await page.locator('.viewerTop .viewerBack').click();await page.waitForFunction(()=>document.querySelector('[data-fc="vag-diverticulum"]')&&document.querySelector('#cyst-image .ec8-viewer')?.dataset.frame==='2');}
 await page.locator('#cyst-image .ec8-viewer').first().getByRole('button',{name:'Оригинал',exact:true}).click();assert(await page.locator('#vag10-original').evaluate(d=>d.open));await page.locator('#vag10-original-image').evaluate(img=>img.decode());await page.locator('#vag10-close').click();
 await open('female-pelvis-clinical.html#vag10-map');await page.locator('#vIndex').waitFor();
 assert.equal(await page.locator('#vag10-fields,textarea,select').count(),0);
 await open('female-pelvis-clinical.html#skene');await page.locator('[data-fc="vag-skene"]').waitFor();
 assert.deepEqual(errors,[]);console.log('PASS',width,count,'focused frames');await page.close();
 }}finally{await browser.close();server.close();}
