import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import {createRequire} from 'node:module';
import {pathToFileURL} from 'node:url';
const {chromium}=createRequire(import.meta.url)('playwright');
const root=path.resolve('build/runtime-assets');
const {bladderCases,urethraCases}=await import(pathToFileURL(path.join(root,'urinary-stage9-data.js')));
const {cases}=await import(pathToFileURL(path.join(root,'male-pelvis-navigator-data.js')));
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{const file=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',mime[path.extname(file)]||'application/octet-stream');res.end(fs.readFileSync(file))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+server.address().port;
let browser, count=0, navCount=0;
try{
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});
 const page=await browser.newPage();
 async function verify(selector,expected){
  const host=page.locator(selector);
  const img=host.locator('img');
  await img.evaluate(async i=>{i.loading='eager';await i.decode()});
  const result=await host.evaluate(b=>{
   const img=b.querySelector('img'),node=img.parentElement===b?img:img.parentElement;
   const r=node.getBoundingClientRect(),p=b.getBoundingClientRect(),style=getComputedStyle(node);
   const fit=img===node?style.objectFit:'virtual panel';
   return {file:img.getAttribute('src'),fit,inside:r.width>0&&r.height>0&&r.left>=p.left-1&&r.top>=p.top-1&&r.right<=p.right+1&&r.bottom<=p.bottom+1};
  });
  assert.ok(result.inside,JSON.stringify(result));
  assert.ok(['contain','virtual panel'].includes(result.fit),JSON.stringify(result));
  if(expected)assert.equal(result.file,expected);
 }
 for(const width of [320,393,852]){
  await page.setViewportSize({width,height:820});
  for(const [file,list] of [['virads.html',bladderCases],['male-urethra.html',urethraCases]]){
   await page.goto(base+'/'+file);
   for(const c of list){
    await page.locator('#categoryPicker select').selectOption(c.id);
    const geom=()=>page.locator('.u9stage').evaluate(e=>({height:e.getBoundingClientRect().height,y:e.getBoundingClientRect().top+scrollY}));
    const before=await geom();
    for(const [i,p] of c.panels.entries()){
     if(i)await page.locator('.u9bar button').last().click();
     await verify('.u9stage',p.file); count++;
     const after=await geom();
     assert.equal(after.height,before.height,'stable viewport');
     assert.equal(after.y,before.y,'stable viewport position');
    }
   }
  }
  // Inspect all real navigator thumbnail panels, including virtual tiles.
  await page.goto(base+'/male-pelvis-navigator.html');
  await page.locator('#reset').click();
  if(await page.locator('#clearCompare').isEnabled())await page.locator('#clearCompare').click();
  const thumbs=page.locator('.thumb:has(img)');
  for(let i=0;i<await thumbs.count();i++){await verify('.thumb:has(img) >> nth='+i);navCount++}
  // Select the reported ADC and two vertical/virtual examples through real persisted state.
  const adc=cases.find(c=>c.frames.some(f=>f.file==='virads339/cat1-adc.jpg'));
  const vertical=cases.find(c=>c.frames.some(f=>f.file==='urinary-stage9/stricture-b.jpg'));
  const virtual=cases.find(c=>c.frames.some(f=>f.crop));
  const selections=[adc,vertical,virtual].filter(Boolean);
  await page.addInitScript(rows=>sessionStorage.setItem('male-pelvis-navigator11',JSON.stringify({selected:rows.map(r=>r.id),frames:Object.fromEntries(rows.map(r=>[r.id,r.index]))})),selections.map(c=>({id:c.id,index:c===adc?c.frames.findIndex(f=>f.file==='virads339/cat1-adc.jpg'):c===vertical?c.frames.findIndex(f=>f.file==='urinary-stage9/stricture-b.jpg'):c.frames.findIndex(f=>f.crop)})));
  await page.reload();
  await page.locator('.comparison-card .stage').first().waitFor({state:'visible'});
  for(let i=0;i<selections.length;i++){await verify('.comparison-card .stage >> nth='+i);navCount++}
  await page.locator('#clearCompare').click();
 }
 console.log('PASS full-frame geometry: '+count+' urinary positions and '+navCount+' navigator thumbnails/comparisons at 320/393/852 CSS px');
}finally{await browser?.close();server.close()}
