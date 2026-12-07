import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');const root=path.resolve('build/runtime-assets');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{const f=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});
const {esurCases,legacyPanels}=await import(path.join(root,'endo-stage5-data.js'));const {cases}=await import(path.join(root,'endometriosis-cases-data.js'));
try{for(const width of [320,393,852]){
 const page=await browser.newPage({viewport:{width,height:852}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);const open=u=>page.goto(u.startsWith('http')?u:origin+'/'+u,{waitUntil:'load'});
 await open('endometriosis.html?tab=cases');await page.locator('#caseSelect').waitFor();
 let count=0;
 for(const c of [...cases.map(c=>({...c,panels:legacyPanels[c.id]})),...esurCases]){
  await page.locator('#caseSelect').selectOption(c.id);const stage=page.locator('.endoStage');const height=await stage.evaluate(e=>e.clientHeight);
  for(let i=0;i<c.panels.length;i++){
   await page.locator('#realCase .endoChoices button').nth(i).click();const photo=stage.locator('img');await photo.evaluate(async e=>{await e.decode();if(!e.naturalWidth)throw Error('decode')});
   await page.waitForFunction(()=>document.querySelector('.endoCrop')?.clientWidth>0);await page.locator('.endoPager button').filter({hasText:'Весь кадр'}).click();
   assert.equal(await stage.evaluate(e=>e.clientHeight),height,c.id);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,c.id);await page.locator('.endoPager button').filter({hasText:'Прицельно'}).click();count++;
  }
  assert(await page.locator('.endoScheme').count());
 }
 assert.equal(count,86);
 await page.locator('#caseSelect').selectOption('esur-vagina');await page.locator('#realCase .endoChoices button').nth(1).click();await page.locator('.endoNorm a').first().waitFor();const href=await page.locator('.endoNorm a').first().getAttribute('href');await open(href);const back=page.locator('.viewerBack').filter({hasText:'К МР-примеру'});await back.waitFor();await open(await back.getAttribute('href'));assert.equal(await page.locator('.endoPager output').textContent(),'2 / 2');
 await page.locator('#tab-location').click();await page.locator('.endoMap button').last().waitFor();assert.equal(await page.locator('.endoMap button').count(),12);
 await page.locator('.endoAssessment select').selectOption('Выявлено');await page.locator('.endoAssessment textarea').fill('Условный узел 15 мм');assert((await page.locator('.endoReportPreview').textContent()).includes('Условный узел 15 мм'));
 await page.locator('.endoMap button').first().click();assert.equal(await page.locator('.endoAssessment select').inputValue(),'Не оценено');await page.locator('.endoMap button').nth(4).click();assert.equal(await page.locator('.endoAssessment textarea').inputValue(),'Условный узел 15 мм');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
 await page.locator('.endoMapCard .endoChoices button').first().click();assert.equal(await page.locator('#caseSelect').inputValue(),'esur-arc');
 assert.deepEqual(errors,[]);console.log('PASS',width,count,'panels, full frame, anatomy round trip, map and report');await page.close();
}}finally{await browser.close();server.close()}
