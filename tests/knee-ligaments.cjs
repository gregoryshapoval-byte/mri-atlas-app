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
 for(const [name,count,total] of [['cruciate',9,14],['collateral',15,25]]){
 await go(name+'-ligaments.html');
 const root=page.locator('#ligGuide');
 await root.locator('#lgNorm').waitFor();
 assert.equal(await root.locator('option').count(),count);
 let panels=0;
 for(let i=0;i<count;i++){
  await root.locator('select').selectOption({index:i});
  const n=await root.locator('[data-panel]').count();
  for(let j=0;j<(n||1);j++){
   if(j)await root.locator('[data-panel]').nth(j).click();
   await root.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
   assert(await root.evaluate(r=>r.scrollWidth<=r.clientWidth+1&&!!r.querySelector('svg')&&!!document.querySelector(r.querySelector('#lgOriginal').hash)));
   await root.locator('#lgCaseFit').click();
   assert.equal(await root.locator('#lgCaseFit').innerText(),'Приблизить');
   panels++;
  }
  await root.locator('#lgPlus').click();
  if(!i)await root.screenshot({path:'/tmp/'+name+width+'.png'});
 }
 assert.equal(panels,total);
 console.log('PASS',width,name,panels);
 }}
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
