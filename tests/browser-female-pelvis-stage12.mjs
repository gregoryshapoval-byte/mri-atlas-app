import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=path.resolve('build/runtime-assets');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{const f=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});
const {series}=JSON.parse(fs.readFileSync(path.join(root,'female-pelvis-mri-data.json')));
try{
for(const width of [320,393,852]){
 const page=await browser.newPage({viewport:{width,height:852}});const errors=[];page.on('pageerror',e=>errors.push(e.message));page.setDefaultTimeout(10000);
 const open=async u=>{await page.goto(base+'/'+u,{waitUntil:'load'})};
 await open('region.html?area=female-pelvis');
 const links=page.locator('a.brainRow');await links.first().waitFor();
 assert.equal(await links.count(),28);
 const urls=await links.evaluateAll(a=>a.map(x=>x.getAttribute('href')));
 assert(urls.every(u=>u.includes('pelvisOrigin=female')));
 assert.equal(await page.locator('#cards > details').count(),8);
 assert.equal(await page.locator('#cards > a').count(),4);
 await page.locator('#cards > details > summary').nth(0).click();await page.locator('#cards > details > summary').nth(1).click();
 await page.waitForFunction(()=>document.querySelectorAll('#cards > details[open]').length===2);
 await page.locator('#moduleSearch').fill('эндометриоз');assert.equal(await links.count(),1);
 await page.reload();assert.equal(await page.locator('#moduleSearch').inputValue(),'эндометриоз');
 await page.locator('#moduleSearch').fill('');await page.waitForFunction(()=>document.querySelectorAll('#cards > details[open]').length===2);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
 await open('peritoneum-spaces.html?pelvisOrigin=female');await page.locator('#current .levelcard').waitFor();assert.equal(await page.locator('#sex').inputValue(),'female');
 await page.locator('header a[href="region.html?area=female-pelvis"]').waitFor();
 await open('female-pelvis-mri.html');await page.locator('.panel canvas.anatomyScene').waitFor({state:'attached'});
 await page.locator('#pelvisProfileOpen').click();await page.locator('#pelvisProfiles[open]').waitFor();
 assert.equal(await page.locator('#pelvisProfiles [data-profile]').count(),14);
 await page.locator('#pelvisProfiles [data-profile=uterus]').click();await page.locator('#pelvisProfiles [data-profile=nerves]').click();assert.equal(await page.locator('#pelvisProfiles [data-profile][aria-pressed=true]').count(),2);
 await page.locator('.pelvisStructureOpen').click();await page.locator('#pelvisStructureDialog[open]').waitFor();
 await page.locator('#pelvisStructureDialog input').fill('эндометрий');
 const row=page.locator('.pelvisStructureResults article').first();await row.locator('button').filter({hasText:'T2 SAG'}).click();
 assert.equal(await page.locator('.panel .panelHead select').inputValue(),'630-contraste_');
 await page.locator('.zoomBar button').filter({hasText:'Весь кадр'}).click();
 await page.locator('.labelModes [data-mode=points]').click();assert.equal(await page.locator('.labelModes [data-mode=points]').getAttribute('aria-pressed'),'true');
 await page.locator('.labelModes [data-mode=pointsPlain]').click();assert.equal(await page.locator('.labelModes [data-mode=pointsPlain]').getAttribute('aria-pressed'),'true');
 await page.locator('#pelvisProfileOpen').click();await page.locator('.pelvisProfileClear').click();assert.equal(await page.locator('#pelvisProfiles [data-profile][aria-pressed=true]').count(),0);
 await page.locator('#pelvisProfiles form button').click();
 let count=0;
 for(const s of series){await page.locator('.panel .panelHead select').selectOption(s.id);
 for(let i=0;i<s.frames.length;i++){
  await page.locator('.panel .slice').evaluate((el,v)=>{el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}))},i);
  await page.waitForFunction(src=>document.querySelector('.panel .screenLabels')?.dataset.frame===src,s.frames[i].src);
  await page.locator('.panel .stage').evaluate(async(stage,src)=>{const image=new Image();image.src=src;await image.decode();if(!stage.clientWidth||!stage.clientHeight)throw Error('empty stage')},s.frames[i].src);
  count++;
 }
 }
 assert.equal(count,116);
 // Compare two planes, then restore single view.
 await page.locator('#compare').check();assert.equal(await page.locator('.panel').count(),2);
 await page.locator('.panel .panelHead select').nth(1).selectOption('630-contraste_t1');
 await page.locator('#compare').uncheck();assert.equal(await page.locator('.panel').count(),1);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
 assert.deepEqual(errors,[]);
 console.log('PASS width',width,'116 frames, menu and profile flows');await page.close();
}
}finally{await browser.close();server.close()}
