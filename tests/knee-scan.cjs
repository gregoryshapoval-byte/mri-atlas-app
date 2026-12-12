const {chromium}=require('playwright'),assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']});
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
  await go('region.html?area=knee');
  await page.fill('#moduleSearch','Voyager');
  await page.locator('#cards a[href="knee-navigator.html#scan"]').click();
  await page.waitForSelector('#scan[open] #task');
  if(process.env.REVIEW_DIR)await page.screenshot({path:process.env.REVIEW_DIR+'/protocol'+width+'.png'});
  assert.equal(await page.locator('#task option').count(),7);
  for(let i=0;i<7;i++){
   await page.selectOption('#task',{index:i});
   const target=await page.getAttribute('#related','href');
   assert.ok((await readFile(resolve(assets,target.split('#')[0]))).length>0);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
  }
  assert.match(await page.innerText('#pixel'),/0,5 × 0,625 мм · 0,3125 мм².*3,5 мм/);
  await page.fill('#phaseFov','12.8');
  assert.match(await page.innerText('#pixel'),/0,25 мм²/);
  await page.fill('#gapMm','0');
  assert.match(await page.innerText('#pixel'),/Шаг срезов 3 мм/);
  await page.fill('#freqN','0');assert.match(await page.innerText('#pixel'),/Проверьте/);
  await page.fill('#freqN','96');assert.match(await page.innerText('#quality'),/площадь/);
  assert.ok(await page.isDisabled('#sendTech'));
  await page.check('#acquired input[value="3"]');
  await page.click('#sendTech');
  const tech=await page.inputValue('#tech');
  assert.match(tech,/T1 без подавления/);assert.doesNotMatch(tech,/PD|T2/);
  await page.selectOption('#side','Левый');await page.fill('#conclusion','Проверка');
  await page.click('#build');assert.ok(await page.isDisabled('#copy'));
  await page.check('#acquired input[value="4"]');
  page.once('dialog',d=>d.dismiss());await page.click('#sendTech');
  assert.equal(await page.inputValue('#tech'),tech);
  page.once('dialog',d=>d.accept());await page.click('#sendTech');
  assert.ok((await page.inputValue('#tech')).startsWith(tech+'\n'));
  assert.match(await page.inputValue('#tech'),/T2/);
  assert.ok(await page.isHidden('#draft'));
  page.once('dialog',d=>d.accept());await page.click('#reset');
  await page.waitForFunction(()=>document.querySelector('#sendTech').disabled);
  assert.equal(await page.inputValue('#tech'),'');
  assert.equal(await page.inputValue('#gapMm'),'0,5');
  for(const a of await page.locator('#acquired a').all()){
   const p=new URL(await a.getAttribute('href'),web).searchParams;
   const data=JSON.parse(await readFile(resolve(assets,'knee-mri-data.json'),'utf8'));
   assert.ok(data.series.find(s=>s.id===p.get('series')).frames.some(f=>f.sourceFrame===Number(p.get('frame'))));
  }
  console.log('PASS',width);
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
