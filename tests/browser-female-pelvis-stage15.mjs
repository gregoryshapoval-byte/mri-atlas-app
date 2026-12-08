import assert from 'node:assert/strict';
import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright'),root=path.resolve('build/runtime-assets');
const types={'.js':'text/javascript','.css':'text/css','.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webp':'image/webp','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{try{const f=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
let browser;try{
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});
 for(const width of [320,393,852]){
 const page=await browser.newPage({viewport:{width,height:852}});const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 await page.goto(base+'/region.html?area=female-pelvis');await page.locator('a.brainRow').first().waitFor({state:'attached'});
 const routes=await page.locator('a.brainRow').evaluateAll(a=>a.map(x=>x.getAttribute('href')));assert.equal(routes.length,29);
 const overflows=[];
 for(const route of routes){
  await page.goto(base+'/'+route,{waitUntil:'load'});await page.waitForTimeout(90);
  if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))overflows.push(route);
 }
 console.log('routes',width, routes.length,'overflow',JSON.stringify(overflows), 'errors',JSON.stringify(errors));
 assert.deepEqual(overflows,[]);
 assert.deepEqual(errors,[]);
 await page.goto(base+'/female-pelvis-navigator.html');
 await page.locator('.card').first().waitFor();await page.locator('#picturesOnly').uncheck();
 const result=await page.evaluate(async()=>{
  const {cases}=await import('./female-pelvis-navigator-data.js'),{renderImage}=await import('./female-pelvis-navigator.js');
  const host=document.createElement('div');host.style.cssText='position:relative;width:100%;max-width:650px;padding:8px';document.querySelector('main').prepend(host);
  let count=0;const failures=[];
  for(const c of cases)for(const [index,f] of c.frames.entries()){
   for(const mode of ['thumbnail','compare','focus','full']){
    const stage=document.createElement('div');stage.className=mode==='thumbnail'?'thumb':mode==='compare'?'stage':'';
    if(mode==='thumbnail')stage.style.width=innerWidth<370?'85px':'112px';
    if(mode==='focus'||mode==='full')stage.id='zoomImage';
    if(stage.id)document.querySelector('dialog #zoomImage').id='originalZoomImage';
    host.replaceChildren(stage);renderImage(f,stage,mode==='focus'||mode==='full',mode==='full');
    const im=stage.querySelector('img');im.loading='eager';await im.decode();
    const crop=im.parentElement,r=crop.getBoundingClientRect(),s=stage.getBoundingClientRect(),ir=im.getBoundingClientRect(),[w,h,x,y,cw,ch]=mode==='full'?f.fullCrop:f.crop;
    const near=(a,b,t=.025)=>Math.abs(a-b)<=Math.max(1,Math.abs(b)*t);
    if(im.naturalWidth!==w||im.naturalHeight!==h||r.width<=0||r.height<=0||r.top<s.top-1||r.left<s.left-1||r.bottom>s.bottom+1||r.right>s.right+1||!near(r.width/r.height,cw/ch,.02)||!near(ir.width/ir.height,w/h,.02)||!near((r.left-ir.left)/ir.width,x/w,.01)||!near((r.top-ir.top)/ir.height,y/h,.01))failures.push({id:c.id,index,mode,rect:[r.width,r.height],stage:[s.width,s.height],image:[ir.width,ir.height],expected:[cw,ch]});
    if(stage.id)document.querySelector('#originalZoomImage').id='zoomImage';
    count++;
   }
  }
  host.remove();return {count,failures};
 });
 console.log('frame modes',width,result.count,'failures',JSON.stringify(result.failures.slice(0,8)),'total',result.failures.length);
 assert.equal(result.failures.length,0);assert.equal(result.count,624*4);assert.deepEqual(errors,[]);await page.close();
 }
}finally{await browser?.close();server.close()}
