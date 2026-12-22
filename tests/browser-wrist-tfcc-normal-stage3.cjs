const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path=require('node:path');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.CHROMIUM||chromium.executablePath(),args:['--no-sandbox']});
try{
 for(const width of [320,393,852]){
 const page=await browser.newPage({viewport:{width,height:900}});
 const assets=path.resolve(process.env.ASSETS||path.resolve(__dirname,'../build/runtime-assets'));
 const web='https://appassets.androidplatform.net/assets/';
 await page.route('**/*',route=>{
  const u=new URL(route.request().url()),file=path.resolve(assets,decodeURIComponent(u.pathname.slice('/assets/'.length)));
  if(!u.href.startsWith(web)||!file.startsWith(assets+path.sep)||!fs.existsSync(file))return route.abort();
  return route.fulfill({path:file});
 });
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('requestfailed',req=>errors.push(req.url()+': '+req.failure()?.errorText));
 await page.goto(web+'wrist-tfcc-normal.html');
 page.setDefaultTimeout(7500);
 await page.locator('.wPick > summary').waitFor();
 async function selectTopic(id){
  if(!await page.locator('#topic').isVisible())await page.locator('.wPick > summary').click();
  await page.selectOption('#topic',id);
 }
 const options=await page.locator('#topic option').evaluateAll(x=>x.map(o=>o.value));
 assert.equal(options.length,10);
 for(const id of options){
  await selectTopic(id);
  const data=await page.evaluate(async()=>{
    const el=document.querySelector('#image'),src=el.getAttribute('href');const im=new Image();im.src=src;await im.decode();
    const v=document.querySelector('#mri');const view=v.viewBox.baseVal;return {src,w:im.naturalWidth,h:im.naturalHeight,box:[view.x,view.y,view.width,view.height],overflow:document.documentElement.scrollWidth>innerWidth,href:document.querySelector('#atlas').getAttribute('href'),height:v.getBoundingClientRect().height,selected:document.querySelectorAll('#schema .selected').length}
  });
  assert.equal(data.w,640);assert.equal(data.h,670);assert.ok(!data.overflow,id+' overflow');assert.ok(data.box[0]>=0&&data.box[1]>=0&&data.box[0]+data.box[2]<=640&&data.box[1]+data.box[3]<=670,id+' bounds');assert.ok(data.href.includes('tfccNormal='+id));assert.ok(data.selected>0,id+' scheme');
  await page.click('#full');assert.equal(await page.locator('#mri').getAttribute('viewBox'),'0 0 640 670');assert.equal(await page.locator('#mri').evaluate(v=>v.getBoundingClientRect().height),data.height);
  await page.click('#full');if(id!=='recess'){await page.click('#markers');assert.equal(await page.locator('#points').getAttribute('hidden'),null);await page.click('#markers');}
 }
 if(width===393 && process.env.SCREENSHOT){await selectTopic('disc');await page.screenshot({path:process.env.SCREENSHOT,fullPage:true});}
 assert.deepEqual(errors,[]);
 await page.goto(web+'wrist-tfcc-normal.html#fovea');assert.equal(await page.locator('#topic').inputValue(),'fovea');await page.close();console.log(width+'px: 10 topics OK');
 }
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
