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
 for(const width of [320,390]){
 await page.setViewportSize({width,height:800});
 for(const [id,n] of [['rampClassification335',6],['zipKnee',4]]){
 await go('knee.html#'+id);
 const root=page.locator('#'+id),pair=root.locator('.ka-pair');
 await pair.waitFor();
 const norm=pair.locator('img').first(),tear=pair.locator('img').last(),url=await norm.getAttribute('src');
 for(let i=0;i<n;i++){
 await root.locator('.ka-example').selectOption(String(i));
 await pair.evaluate(async e=>{await Promise.all([...e.querySelectorAll('img')].map(im=>im.decode()))});
 const mode=root.locator('.ka-mode button');
 await mode.last().click();
 assert.equal(await root.locator('.ka-defect path').count(),2);
 await mode.first().click();
 assert.equal(await root.locator('.ka-defect path').count(),0);
 if(await root.locator('.ka-axial').isVisible()){
 await root.locator('.ka-axial').click();
 await page.locator('#zoomImage266').evaluate(im=>im.decode());
 await page.click('#close266');
 }
 assert.equal(await norm.getAttribute('src'),url);
 const a=await pair.locator('.image266').first().boundingBox(),b=await pair.locator('.image266').last().boundingBox();
 assert.ok(a.y+a.height<=b.y);
 assert.ok((await pair.boundingBox()).height<750);
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 if(process.env.SHOTS&&width===320)await pair.screenshot({path:'/tmp/'+id+i+'.png'});
 await pair.locator('.ka-head button').last().click();
 assert.equal(await tear.evaluate(x=>x.style.transform),'none');
 await pair.locator('.ka-head button').last().click();
 }
 await pair.locator('.image266').last().click();assert.equal(await page.locator('#zoomImage266').getAttribute('src').then(x=>x.split('/').pop()),(await tear.getAttribute('src')).split('/').pop());
 await page.click('#close266');
 if(id==='zipKnee')continue;
 const picker=root.locator('.ka-atlas select');
 for(let j=0;j<6;j++){
 await picker.selectOption(String(j));
 const rows=root.locator('.ka-rows button');
 assert.equal(await rows.count(),await root.locator('[data-pin]').count());
 if(process.env.SHOTS&&width===320)await root.locator('.ka-atlas').screenshot({path:'/tmp/art'+j+'.png'});
 for(const btn of await rows.all()){
 await btn.click();
 assert.ok(await root.locator('.ka-note').isVisible());
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 }
 }
 await picker.selectOption('0');
 await root.locator('.ka-rows button').first().click();
 await root.locator('.ka-links a').first().click();
 await page.locator('.screenLabels g[data-structure="39415"] circle').first().waitFor();
 await page.locator('.viewerBack').click();
 await root.locator('.ka-note').waitFor();
 assert.equal(await root.locator('.ka-example').inputValue(),'5');
 }
 }
 assert.deepEqual(errors,[]);console.log('PASS 10 paired views, six plates, landmarks, zoom and return at 320/390');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
