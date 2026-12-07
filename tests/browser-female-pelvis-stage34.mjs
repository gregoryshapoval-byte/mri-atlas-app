import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import assert from 'node:assert/strict';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');const root=path.resolve('build/runtime-assets');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{const f=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});
const {stage4Cases}=await import(path.join(root,'ovary-stage4-data.js'));const {ovarianCases}=await import(path.join(root,'ovary280-data.js'));
try{for(const width of [320,393,852]){
 const page=await browser.newPage({viewport:{width,height:852}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(8000);
 const open=u=>page.goto(origin+'/'+u,{waitUntil:'load'});
 await open('female-pelvis-mri.html?nodes=all&series=629-contraste_&frame=9');
 await page.locator('.pelvicNodesOverlay path').first().waitFor();await page.locator('.pelvicNodes [data-profile=cervix]').click();
 assert.equal(await page.locator('.pelvicNodes [data-profile=cervix]').getAttribute('aria-pressed'),'true');
 await page.locator('.pelvicNodes select[aria-label="Тип разметки лимфоузлов"]').selectOption('landmark');
 assert(await page.locator('.pelvicNodesOverlay path[data-kind=reference]').count()>0);
 assert.equal(await page.locator('.pelvicNodesOverlay path:not([data-kind=reference])').count(),0);
 await page.locator('.pelvicNodes button[data-plane="630-contraste_"]').click();
 await page.waitForFunction(()=>document.querySelector('.panelHead select')?.value==='630-contraste_');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
 await open('orads-mri.html?ovcase=hydrosalpinx#real');
 await page.locator('#ovCaseSelect').waitFor();
 let count=0;
 for(const c of [...ovarianCases,...stage4Cases]){
   await page.locator('#ovCaseSelect').selectOption(c.id);
   const stage=page.locator('.ovStableStage');let height=await stage.evaluate(e=>e.clientHeight);
   for(let i=0;i<c.panels.length;i++){
    await page.locator('.ovPanelChoices button').nth(i).click();
    const photo=stage.locator('img');await photo.evaluate(async e=>{await e.decode();if(!e.naturalWidth)throw Error('decode')});
    assert.equal(await stage.evaluate(e=>e.clientHeight),height,c.id);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width,c.id);
    count++;
   }
   assert(await page.locator('#ov-'+c.id+' [data-case-scheme]').count());
 }
 assert.equal(count,70);
 await page.locator('#ovCaseSelect').selectOption('dysgerminoma');await page.locator('.ovPanelChoices button').nth(4).click();
 const href=await page.locator('#ov-dysgerminoma a').filter({hasText:'Норма · AX'}).first().getAttribute('href');await open(href);
 await page.locator('.viewerBack').filter({hasText:'К МР-примеру'}).waitFor();const back=await page.locator('.viewerBack').getAttribute('href');await open(back);assert.equal(await page.locator('.ovPager output').textContent(),'5 / 6');
 assert.deepEqual(errors,[]);console.log('PASS',width,count,'case panels, nodal controls and anatomy return');await page.close();
}}finally{await browser.close();server.close()}
