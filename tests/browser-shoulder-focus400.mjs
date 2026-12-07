import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');
const root=path.resolve(process.argv[2]||'build/runtime-assets'),origin='https://appassets.androidplatform.net';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage']});
try{
 for(const width of [320,390]){
 const context=await browser.newContext({viewport:{width,height:844}}),page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await context.route('**/*',async route=>{const u=new URL(route.request().url());if(u.origin!==origin)return route.abort();const f=path.resolve(root,'.'+decodeURIComponent(u.pathname).replace(/^\/assets/,''));if(!f.startsWith(root+path.sep)||!fs.existsSync(f))return route.fulfill({status:404,body:''});await route.fulfill({status:200,contentType:mime[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});});
 for(const [url,sel] of [['biceps-tendon.html?case=normal&frame=3','.imagebox img'],['cuff.html?cuffCase=normal-ssp','#cs3-picture img'],['shoulder-labrum.html?labrum267=normal-native','.ls4-frame img'],['shoulder-instability.html?bone=hill','.inst5-pic img'],['shoulder-stage7.html?case=ac-normal','.imagebox img'],['shoulder-stage8.html?case=cartilage','.imagebox img'],['shoulder-stage9.html?case=sugaya-ii','.imagebox img']]){
  await page.goto(origin+'/assets/'+url);
  const img=page.locator(sel).first();await img.waitFor();
  await page.waitForFunction(sel=>document.querySelector(sel)?.style.transform.includes('scale('),sel);
  const before=await img.evaluate(i=>({transform:i.style.transform,w:i.parentElement.clientWidth,h:i.parentElement.clientHeight}));
  const control=img.locator('xpath=../following-sibling::button[1]');
  assert.equal(await control.innerText(),'Весь кадр');await control.click();assert.equal(await img.evaluate(i=>i.style.transform),'');
  await control.click();assert.equal(await img.evaluate(i=>i.style.transform),before.transform);
  assert.deepEqual(await img.evaluate(i=>[i.parentElement.clientWidth,i.parentElement.clientHeight]),[before.w,before.h]);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(url.startsWith('biceps')){assert(before.transform.includes('scale(2.45)'));await page.getByRole('button',{name:'→',exact:true}).click();await page.waitForFunction(()=>document.querySelector('.imagebox img')?.style.transform.includes('scale(1.75)'));await page.locator('.imagebox > button').first().click();assert(await page.locator('#zoom').evaluate(d=>d.open));assert.equal(await page.locator('#zoom img').evaluate(i=>i.style.transform),'');await page.locator('#closeZoom').click();}
 }assert.deepEqual(errors,[]);await context.close();
 }console.log('PASS 7 galleries x 2 mobile widths, focal/full, fixed viewport, frame navigation and original modal');
}finally{await browser.close()}
