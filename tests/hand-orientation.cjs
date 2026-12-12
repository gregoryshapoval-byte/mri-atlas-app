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
 await page.setViewportSize({width:390,height:844});
 const {series}=JSON.parse(await readFile(resolve(assets,'hand-mri-data.json'),'utf8'));
 await go('hand-mri.html');
 const select=page.locator('.panelHead select').first();
 await page.locator('.screenLabels circle').first().waitFor();
 assert.equal(await select.inputValue(),'167-contraste_dp');
 assert.equal(await page.locator('.slice').first().inputValue(),'11');
 async function check(s,i,panel=0){
  const src=s.frames[i].src;
  await page.waitForFunction(([panel,src])=>document.querySelectorAll('.screenLabels')[panel]?.dataset.frame===src,[panel,src],{timeout:4500});
  const result=await page.locator('.anatomyScene').nth(panel).evaluate(img=>{
   if(!img.offsetWidth) throw Error('Hidden canvas');
   const matrix=new DOMMatrix(getComputedStyle(img).transform);
   return [img.parentNode.querySelector('.screenLabels').dataset.frame,Math.sign(matrix.a),Math.sign(matrix.d)];
  });
  assert.deepEqual(result,[src,1,s.sourceSeries===165?1:-1]);
 }
 const initial=series.find(s=>s.id==='167-contraste_dp');
 await check(initial,11);
 if(process.env.REVIEW_DIR)await page.screenshot({path:process.env.REVIEW_DIR+'/hand12.png'});
 await page.locator('.fit').first().click();
 await check(initial,11);
 let count=0;
 for(const s of series){
  await select.selectOption(s.id);
  for(let i=0;i<s.frames.length;i++){
   await page.locator('.slice').first().evaluate((el,n)=>{el.value=n;el.dispatchEvent(new Event('input'))},i);
   await check(s,i);count++;
  }
 }
 assert.equal(count,280);
 await page.locator('#compare').evaluate(el=>el.click());
 await page.locator('.panelHead select').nth(1).selectOption('166-contraste_');
 await check(initial,21);
 const sag=series.find(s=>s.id==='166-contraste_');
 await check(sag,Number(await page.locator('.slice').nth(1).inputValue()),1);
 assert.deepEqual(errors,[]);
 console.log('PASS',count,'frames, initial view, reset, two panels');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
