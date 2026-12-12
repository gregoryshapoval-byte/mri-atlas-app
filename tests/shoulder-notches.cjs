const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu','--disable-software-rasterizer']});
 try{
 const page=await browser.newPage(),errors=[];
 const {resolve,extname,sep}=require('node:path'),{readFile}=require('node:fs/promises');
 const assets=resolve(__dirname,'../build/runtime-assets');
 const origin = 'https://appassets.androidplatform.net';
const web = origin + '/assets/';
const types = {
 '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
 '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
 '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml',
};
page.setDefaultTimeout(7500);

page.on('pageerror', error => errors.push(error.message));
await page.route('**/*', async route => {
 const url = new URL(route.request().url());
 if (!url.href.startsWith(web)) return route.abort();
 const file = resolve(assets, decodeURIComponent(url.pathname.slice('/assets/'.length)));
 if (!file.startsWith(resolve(assets) + sep)) return route.abort();
 let body;
 try {
  body = await readFile(file);
 } catch (error) {
  errors.push(url.pathname + ': ' + error.message);
  return route.fulfill({status: 404});
 }
 await route.fulfill({body, contentType: types[extname(file)] ?? 'application/octet-stream'});
});
const go = path => page.goto(web + path);
 const seen=new Set();
 for(const width of [320,390]){
 await page.setViewportSize({width,height:840});
 for(const [id,count] of [['proximal',3],['distal',4],['axillary',1],['mrn',1],['plexus',2]]){
 await go('shoulder-stage8.html?case='+id);
 const win=page.locator('.nerveWindow');
 await win.locator('polygon').waitFor();
 for(let i=0;i<count;i++){
 if(i)await page.locator('#viewer .controls button').last().click();
 await win.locator('polygon').waitFor();
 assert.equal(await page.locator('#viewer img').count(),1);
 await page.locator('#viewer img').evaluate(e=>e.decode());
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 }
 if(width===320){
 for(const b of await win.locator('.nerveTabs:first-of-type button').all()){
 const n=await b.getAttribute('data-op');
 if(seen.has(n))continue;
 seen.add(n);await b.click();
 for(let i=0;i<2;i++){
 await win.locator('[data-op=pd]').click();
 assert.ok(await win.locator("polygon").evaluate(p=>{const b=p.getBBox(),v=p.ownerSVGElement.viewBox.baseVal;return b.x>=v.x&&b.y>=v.y&&b.x+b.width<=v.x+v.width&&b.y+b.height<=v.y+v.height}),"mask outside view "+n);
 const file=await win.locator('image').getAttribute('href');
 await page.evaluate(async src=>{const img=new Image();img.src=src;await img.decode()},file);
 if(process.env.REVIEW_DIR)await win.locator('svg').screenshot({path:process.env.REVIEW_DIR+'/'+n+'-'+i+'.png'});
 }
 }
 }
 for(const op of ['mask','mask','pd','full','full'])await win.locator('[data-op="'+op+'"]').click();
 if(process.env.REVIEW_DIR&&width===390&&id==='distal'){
 await win.evaluate(n=>n.scrollIntoView());
 await page.screenshot({path:'/tmp/sg.jpg'});
 await page.locator('#diagram').screenshot({path:'/tmp/sd.jpg'});
 }
 }
 await go('shoulder-mri.html?series=656-contraste_dp&frame=21');
 await page.locator('button[data-mode=points]').first().click();
 const mask=page.locator('.anatomyRegion[data-structure="146503"]');
 await mask.first().waitFor();
 if(process.env.REVIEW_DIR&&width===390)await page.screenshot({path:'/tmp/sa.jpg'});
 assert.equal(await mask.locator('path').first().getAttribute('fill'),'#FF975D');
 await page.locator('button[data-mode=pointsPlain]').first().click();
 assert.equal(await mask.count(),0);
 await page.locator('button[data-mode=points]').first().click();
 await mask.first().waitFor();
 await go('shoulder-mri.html?series=656-contraste_dp&frame=15&structure=146502');
 await page.locator('.anatomyRegion[data-structure="146502"]').first().waitFor();
 await go("shoulder-nerves.html");
 await page.locator(".nerveWindow polygon").waitFor();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
 console.log('PASS',width);
 }
 assert.equal(seen.size,14);
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
