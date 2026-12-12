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
 await go('bone-marrow.html?from=knee');
 await page.waitForSelector('.kpExamples #kpNorm');
 assert.equal(await page.locator('#photos272 .k272-image + button').count(),3);
 for(let i=0;i<3;i++){
  await page.locator('.kpExamples select').selectOption({index:i});
  await page.locator('.kpExamples img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
  assert.equal(await page.locator('.kpExamples details b').count(),2);
  assert(await page.locator('.kpExamples').evaluate(r=>r.scrollWidth<=r.clientWidth+1));
  if(width===320)await page.locator('.kpExamples').screenshot({path:'/tmp/marrow'+i+'.png'});
 }
 await go('bone-marrow.html?from=hip');
 assert.equal(await page.locator('.kpExamples').count(),0);
 await go('knee-sif.html?guide=avn');
 await page.waitForSelector('#lgCase');
 assert.equal(await page.inputValue('#ligGuide select'),'avn');
 await page.getByText('Зона и коллапс',{exact:true}).click();
 assert.equal(await page.inputValue('#ligGuide select'),'sif-on');
 await page.locator('#ligGuide [data-panel="4"]').click();
 assert.equal(await page.locator('#ligGuide [aria-pressed=true]').innerText(),'5');
 console.log('PASS',width,'marrow and SIF navigation');
 for(const [name,count,total,id] of [['cartilage',15,27,326],['knee-sif',20,58,325]]){
 await go(name+'.html');
 const root=page.locator('#ligGuide');
 await root.locator('#lgNorm').waitFor();
 const select=root.locator(':scope > label select');
 assert.equal(await select.locator('option').count(),count);
 assert.equal(await page.locator('#gallery'+id+' .imageButton + button').count(),total);
 let panels=0;
 for(let i=0;i<count;i++){
  await select.selectOption({index:i});
  const n=await root.locator('[data-panel]').count();
  for(let j=0;j<(n||1);j++){
   if(j)await root.locator('[data-panel]').nth(j).evaluate(b=>b.click());
   await root.locator('img').evaluateAll(imgs=>Promise.all(imgs.map(img=>img.decode())));
   assert(await root.evaluate(r=>r.scrollWidth<=r.clientWidth+1&&!!r.querySelector('svg')&&!!document.querySelector(r.querySelector('#lgOriginal').hash)&&r.textContent.includes('Пример заключения')&&!r.textContent.includes('undefined')));
   await root.locator('#lgCaseFit').evaluate(b=>b.click());
   assert.equal(await root.locator('#lgCaseFit').innerText(),'Приблизить');
   panels++;
  }
  await root.locator('#lgPlus').evaluate(b=>b.click());
 }
 assert.equal(panels,total);
 await select.selectOption({index:0});
 if(width===320)await root.screenshot({path:'/tmp/'+name+'9.png'});
 await root.locator('#lgOriginal').click();
 assert(await page.evaluate(()=>document.querySelector(location.hash).getBoundingClientRect().width>0));
 console.log('PASS',width,name,panels);
 }}
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
