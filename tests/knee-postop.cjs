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
 await page.setViewportSize({width,height:820});
 await go('acl-postop.html?topic=repair');
 const root=page.locator('#clinicalPair'), select=root.locator('select');
 await root.locator('#kpNorm').waitFor();
 assert.equal(await select.locator('option').count(),11);
 assert.match(await root.locator('h2').innerText(),/репарация/);
 let count=0;
 for(let index=0;index<11;index++){
 await select.selectOption({index});
 for(let k=0;k<Math.max(1,await root.locator('[data-kp]').count());k++){
 if(k)await root.locator('[data-kp="'+k+'"]').click();
 await root.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(i=>i.decode())));
 count+=await root.locator('#kpCase').count();
 await root.locator('#kpNormFit').click();
 assert.equal(await root.locator('#kpNormFit').innerText(),'Приблизить');
 assert.equal(await root.locator('details p').count(),2);
 assert.ok(await root.evaluate(e=>e.scrollWidth<=e.clientWidth+1));
 }
 }
 assert.equal(count,22);
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
