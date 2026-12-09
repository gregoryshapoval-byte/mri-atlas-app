import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');const root=path.resolve('build/runtime-assets'),origin='https://appassets.androidplatform.net';
const {topics}=await import('../build/runtime-assets/orbit-inflammation-data.js');
const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml'};
const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox','--disable-dev-shm-usage','--disable-setuid-sandbox']});
try{for(const width of [320,393,852]){
 const ctx=await browser.newContext({viewport:{width,height:844}}),page=await ctx.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 await ctx.route('**/*',async route=>{const u=new URL(route.request().url());if(u.origin!==origin)return route.abort();const f=path.resolve(root,'.'+decodeURIComponent(u.pathname).replace(/^\/assets/,''));if(!f.startsWith(root+path.sep)||!fs.existsSync(f))return route.fulfill({status:404,body:''});await route.fulfill({status:200,contentType:mime[path.extname(f)]||'application/octet-stream',body:fs.readFileSync(f)});});
 const go=u=>page.goto(origin+'/assets/'+u);const fits=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 await go('orbit-inflammation.html?topic=cellulitis&frame=2');await page.waitForSelector('#viewer image[href]');assert.equal(await page.locator('#count').textContent(),'2 / 3');assert(await fits());
 const fixed=(await page.locator('#viewer').boundingBox()).height;for(const t of topics){await page.locator('#topic').selectOption(t.id);assert(await fits());
  if(!t.frames.length){assert(await page.locator('#missing').isVisible());continue}
  for(let i=0;i<t.frames.length;i++){assert.equal(await page.locator('#image').getAttribute('href'),t.frames[i].src);assert.equal((await page.locator('#viewer').boundingBox()).height,fixed);await page.locator('#full').click();assert(await fits());await page.locator('#full').click();if(t.frames[i].credit!=='normal'){await page.locator('#original').click();assert(await fits());await page.locator('#original').click();}
   if(i<t.frames.length-1)await page.locator('#next').click();
  }
 }
 for(const [topic,frame]of [['cellulitis',2],['igg4',2],['myositis',3],['subperiosteal',2]]){await go('orbit-inflammation.html?topic='+topic+'&frame='+frame);await page.waitForSelector('#normalLink[href]');const href=await page.locator('#normalLink').getAttribute('href');await go(href);const ret=page.locator('a[href="orbit-inflammation.html?topic='+topic+'&frame='+frame+'"]');await ret.waitFor();await ret.click();await page.waitForSelector('#viewer image[href]');assert((await page.locator('#count').textContent()).startsWith(frame+' / '));}
 await go('orbits-optic.html?focus254=cellulitis');await page.locator('#clinical-feature-cellulitis a[href="orbit-inflammation.html?topic=cellulitis"]').waitFor({state:'attached'});
 await go('orbit-inflammation.html?topic=fungal');assert(await page.locator('#media').isVisible());
 assert.deepEqual(errors,[]);await ctx.close();console.log('PASS browser orbit inflammation '+width+' px: 32 views, focus/full/source toggles, no overflow, exact return.');
}}finally{await browser.close()}
