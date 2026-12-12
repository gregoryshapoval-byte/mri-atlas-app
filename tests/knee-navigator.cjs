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
 if(file.endsWith('knee-navigator.js'))body=body.toString()+"\nwindow.testMaterials=library;window.testPrepare=prepare";
 await route.fulfill({body, contentType: types[extname(file)] ?? 'application/octet-stream'});
});
const go = path => page.goto(web + path);
 for(const width of [320,390]){
 await page.setViewportSize({width,height:820});
 await go('knee-navigator.html');
 assert.deepEqual(errors,[]);
 assert.equal(await page.innerText('#status'),'Найдено 128');
 if(width===320){
 const audit=await page.evaluate(async()=>{
  const issues=[],frames=testMaterials.flatMap(c=>c.frames);
  for(const f of frames){
   const {crop}=await testPrepare(f,'');
   if(!crop||!f.zoom||f.zoom[2]<=1){issues.push(f.file);continue}
   const [w,h,x,y,a,b]=crop;
   if(!(x>=0&&y>=0&&x+a<=w+.1&&y+b<=h+.1))issues.push(f.file);
  }
  return [frames.length,issues];
 });
 assert.deepEqual(audit,[243,[]]);
 }
 const fit=()=>page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);
 assert.ok(await fit());
 await page.selectOption('#zone','cruciate');
 await page.click('#features summary');
 await page.getByLabel('Полный перерыв волокон').selectOption('present');
 assert.match(await page.locator('#results h3').first().innerText(),/разрыв/i);
 await page.getByLabel('Частичный дефект с сохранными волокнами').selectOption('absent');
 for(let i=0;i<3;i++)await page.locator('#results .actions button').nth(i).click();
 await page.waitForSelector('.ncv-column:nth-child(3)');
 assert.ok(await page.locator('#results .actions button').nth(3).isDisabled());
 assert.ok(await fit());
 await page.reload();await page.waitForSelector('.ncv-column:nth-child(3)');
 await page.locator('#viewer button').filter({hasText:'Убрать'}).first().click();
 await page.waitForSelector('.ncv-column:nth-child(3)',{state:'detached'});
 await page.selectOption('#zone','post');
 await page.fill('#query','циклоп');
 await page.locator('#results summary').first().click();
 await page.locator('#results details button').first().click();
 await page.click('#build');assert.ok(await page.isDisabled('#copy'));
 await page.selectOption('#side','Левый');
 assert.ok(await page.isHidden('#draft'));
 await page.click('#build');assert.match(await page.inputValue('#output'),/Левый коленный сустав[\s\S]+Заключение.*циклоп/);
 assert.ok(await page.isEnabled('#copy'));
 page.once('dialog',d=>d.accept());await page.click('#reset');
 assert.equal(await page.inputValue('#post'),'');
 assert.equal(await page.inputValue('#output'),'');
 assert.deepEqual(errors,[]);
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
