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
 await go('knee-tissues.html');
 const picker=page.locator('#insertions select');
 assert.equal(await picker.locator('option').count(),23);
 for(let i=0;i<23;i++){
  await picker.selectOption({index:i});
  assert.equal(await page.locator('#insertions a').getAttribute('href'),'knee-mri.html?tendon264='+await picker.inputValue());
 }
 await page.waitForSelector('#kpNorm');
 assert.equal(await page.locator("#kpNorm").count(),1);
 for(let i=0;i<6;i++){
  await page.locator('#examples select').selectOption({index:i});
  assert.equal(await page.locator("#examples details b").count(),2);assert(!(await page.locator("#examples details").textContent()).includes("undefined"));
  await page.locator('#examples img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  assert.equal(await page.locator('#kpCase').count(),i<4?1:0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  if(width===320)await page.locator('#examples').screenshot({path:'/tmp/motion'+i+'.png'});
  await page.click('#kpNext');await page.click('#kpPrev');
  await page.click('#kpNormFit');assert.equal(await page.innerText('#kpNormFit'),'Приблизить');
 }
 console.log('PASS',width,'tendons');
 await go('patella-atlas.html');
 await page.waitForSelector('#kpNorm');
 assert.equal(await page.locator("#kpNorm").count(),1);
 await page.locator('.kpPhoto img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
 assert.equal(await page.locator('.patella-grid .kpPhoto').count(),11);
 assert.equal(await page.locator("#pfExample details b").count(),2);
 assert.equal(await page.locator('#pfType option').count(),6);
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 for(const [id,values,expected] of [['#pfCD',['36,0','30'],'1,2'],['#pfDepth',['45','42','41'],'2,5']]){
  const fields=page.locator(id+' input');
  for(let i=0;i<values.length;i++)await fields.nth(i).fill(values[i]);
  assert((await page.innerText(id+' output')).includes(expected));
  await fields.first().fill('0');assert((await page.innerText(id+' output')).includes('положительные'));
 }
 await page.fill('#tendon-length','48');await page.fill('#patellar-length','40');await page.click('#insall-form button[type=submit]');
 assert((await page.innerText('#insall-result')).includes('1,2'));
 if(width===320){
  await page.locator('#pfExample').screenshot({path:'/tmp/pfx.png'});
  for(let i=0;i<11;i++)await page.locator('.patella-grid .kpPhoto').nth(i).screenshot({path:'/tmp/pf'+i+'.png'});
 }
 for(const button of await page.locator('.patella-grid .kpRow button').all()){
  await button.evaluate(b=>b.click());assert.equal(await button.innerText(),'Приблизить');
 }
 console.log('PASS',width,'patella');
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
