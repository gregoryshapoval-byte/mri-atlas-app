import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');const root=path.resolve('build/runtime-assets'),origin='https://appassets.androidplatform.net';
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage','--disable-setuid-sandbox']});
try{for(const width of [320,393,852]){
 const ctx=await browser.newContext({viewport:{width,height:844}}),page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await ctx.route('**/*',async route=>{const u=new URL(route.request().url());if(u.origin!==origin)return route.abort();const f=path.resolve(root,'.'+decodeURIComponent(u.pathname).replace(/^\/assets/,''));if(!f.startsWith(root+path.sep)||!fs.existsSync(f))return route.fulfill({status:404,body:''});await route.fulfill({status:200,contentType:mime[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});});
 const go=u=>page.goto(origin+'/assets/'+u);const fits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 for(const group of ['apex']){
 const {topics}=await import('../build/runtime-assets/orbit-'+group+'-data.js'),base='orbit-'+group+'.html';
 await go(base+'?topic='+topics[0].id+'&frame=2');await page.waitForSelector('#viewer image[href]');assert((await page.locator('#count').textContent()).startsWith('2 / '));assert(await fits());
 const fixed=(await page.locator('#viewer').boundingBox()).height;for(const t of topics){await page.locator('#topic').selectOption(t.id);assert(await fits());assert((await page.locator('#scheme').innerHTML()).includes('<ellipse'));
  if(!t.frames.length){assert(await page.locator('#missing').isVisible());assert(!(await page.locator('#media').isVisible()));continue}
  for(let i=0;i<t.frames.length;i++){assert.equal(await page.locator('#image').getAttribute('href'),t.frames[i].src);assert.equal(await page.evaluate(src=>new Promise(resolve=>{const test=new Image();test.onload=()=>resolve(true);test.onerror=()=>resolve(false);test.src=src}),t.frames[i].src),true);assert.equal((await page.locator('#viewer').boundingBox()).height,fixed);
   await page.locator('#full').click();assert(await fits());await page.locator('#full').click();await page.locator('#original').click();assert(await fits());await page.locator('#original').click();if(i<t.frames.length-1)await page.locator('#next').click();
  }
 }
 const cases=[['compression',2],['thrombosis',3],['fungal-apex',2]];
 for(const [topic,frame]of cases){await go(base+'?topic='+topic+'&frame='+frame);await page.waitForSelector('#normalLink[href]');await go(await page.locator('#normalLink').getAttribute('href'));const ret=page.locator('a[href="'+base+'?topic='+topic+'&frame='+frame+'"]');await ret.waitFor();const plane=page.locator('nav[aria-label="Орбиты · контрольные плоскости"] a').filter({hasText:'Корональная'});if(await plane.count()){await plane.click();await ret.waitFor();}await ret.click();await page.waitForSelector('#viewer image[href]');assert((await page.locator('#count').textContent()).startsWith(frame+' / '));}
 }
 await go('orbit-navigator.html');await page.waitForSelector('#pattern option',{state:'attached'});const {branches}=await import('../build/runtime-assets/orbit-navigator.js');for(const [key,,rows]of branches){await page.locator('#compartment').selectOption(key);for(const [id,,,links]of rows){await page.locator('#pattern').selectOption(id);assert.equal(await page.locator('#result a').count(),links.length);assert(await fits());}}await go('orbit-protocol.html');assert(await fits());assert((await page.locator('main h1').textContent()).includes('Voyager'));
 assert.deepEqual(errors,[]);await ctx.close();console.log('PASS browser stages 11–12 '+width+' px: all 23 positions, 20 branches, protocol, controls, explicit missing frames and exact return.');
}}finally{await browser.close()}
