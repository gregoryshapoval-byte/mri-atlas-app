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
 for(const [path,count,total,archive] of [['knee-bursae.html',9,14,12],['knee-arthritis.html',6,5,5],['knee-nerves.html',5,6,6],['bone-lesions.html?from=knee',7,17,5]]){
 await go(path);
 const root=page.locator('#clinicalPair');
 await root.locator('#kpNorm').waitFor();
 assert.equal(await root.locator('option').count(),count);
 assert.equal(await page.locator('#photos272 .k272-image + button').count(),archive);
 if(path.includes('bursae')){
 await page.waitForSelector('#failure');
 assert(await page.evaluate(()=>document.querySelector('#viewport').getBoundingClientRect().top<document.querySelector('#clinicalPair').getBoundingClientRect().top));
 }
 let panels=0;
 for(let i=0;i<count;i++){
  await root.locator('select').selectOption({index:i});
  const n=await root.locator('[data-kp]').count();
  for(let j=0;j<(n||1);j++){
   if(j)await root.locator('[data-kp]').nth(j).evaluate(b=>b.click());
   await root.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
   assert(await root.evaluate(r=>r.scrollWidth<=r.clientWidth+1&&r.textContent.includes('Заключение.')&&!r.textContent.includes('undefined')));
   if(await root.locator('#kpCase').count()){
    await root.locator('#kpCaseFit').evaluate(b=>b.click());
    assert.equal(await root.locator('#kpCaseFit').innerText(),'Приблизить');
    panels++;
   }
  }
  await root.locator('#kpNext').evaluate(b=>b.click());
 }
 assert.equal(panels,total);
 await root.locator('select').selectOption({index:0});
 if(width===320)await root.screenshot({path:'/tmp/'+path.split('.')[0]+'11.png'});
 console.log('PASS',width,path,panels);
 }}
 await go("bone-lesions.html?from=foot");assert.equal(await page.locator("#clinicalPair").count(),0);
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
