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
 const root=page.locator('#clinicalPair'),dir=process.env.REVIEW_DIR;
 await go('knee-nerves.html?nerve=8');
 await root.locator('#kpNorm svg').waitFor();
 assert.equal(await root.locator('select').evaluate(s=>s.selectedIndex),8);
 for(const id of [0,2,8]){
  await root.locator('select').selectOption({index:id});
  for(const n of [26,32,36,39,42,43,46,49]){
   await root.getByRole('button',{name:'Уровни',exact:true}).click();
   await root.locator('button').filter({hasText:new RegExp('^'+n+' ·')}).click();
   for(const seq of ['pd','t1']){
    const b=root.locator('#kpNorm');
    await b.locator('img').evaluate(i=>i.decode());
    assert.match(await root.locator('#kpPrev + a').getAttribute('href'),new RegExp((seq==='pd'?'_dp':'_')+'&frame='+n+'&'));
    assert.ok(await b.evaluate(el=>{
     const r=el.getBoundingClientRect();
     return [...el.querySelectorAll('svg circle')].every(c=>{const p=c.getBoundingClientRect();return p.left>=r.left&&p.right<=r.right&&p.top>=r.top&&p.bottom<=r.bottom});
    }),id+' / '+n);
    if(dir)await b.screenshot({path:dir+'/'+id+'-'+n+seq+'.png'});
    await root.getByRole('button',{name:seq==='pd'?'К T1':'К PD-SPIR',exact:true}).click();
   }
  }
  await root.getByText('Без меток',{exact:true}).click();
  assert.ok(await root.locator('#kpNorm svg').isHidden());
  await root.locator('#kpNormFit').click();
  await root.getByText('С метками',{exact:true}).click();
 }
 for(const i of [0,1]){
  await root.locator('select').selectOption({index:i});
  for(let j=0;j<(i?5:1);j++){
   if(j)await root.locator('[data-kp]').nth(j).click();
   await root.locator('img').evaluateAll(a=>Promise.all(a.map(im=>im.decode())));
   if(dir)await root.locator('#kpCase').screenshot({path:dir+'/case'+i+j+'.png'});
  }
 }
 for(const seq of ['_dp','_']){
  await go('knee-mri.html?series=652-contraste'+seq+'&frame=46&structure=7450');
  await page.locator('[data-mode=points]').first().click();
  const {series}=JSON.parse(await readFile(resolve(assets,'knee-mri-data.json'),'utf8'));
  const frames=series.find(s=>s.id==='652-contraste'+seq).frames;
  for(const n of [26,32,36,39,42,43,46,49]){
   await page.locator('.slice').first().evaluate((el,n)=>{el.value=n-1;el.dispatchEvent(new Event('input'))},n);
   await page.waitForFunction(src=>document.querySelector('.screenLabels')?.dataset.frame===src,frames[n-1].src);
   for(const k of [7450,7461,7424])await page.locator('.anatomyRegion[data-structure="'+k+'"]').first().waitFor();
  }
  await page.locator('[data-mode=pointsPlain]').first().click();
  assert.equal(await page.locator('.anatomyRegion[data-structure="7450"]').count(),0);
 }
 assert.deepEqual(errors,[]);
 console.log('PASS 3 nerves x 8 levels x 2 sequences, 6 clinical panels and atlas modes');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
