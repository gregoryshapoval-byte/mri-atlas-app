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
async function selectTopic(id){
 if(!await page.locator('#topic').isVisible())await page.locator('.wPick > summary').click();
 await page.selectOption('#topic',id);
}
 for(const width of [320,390]){
 await page.setViewportSize({width,height:820});
 await go('wrist-nerve-atlas.html#guyon-zone2');
 await page.locator('#reference polygon').first().waitFor();
 const topics=await page.locator('#topic option').evaluateAll(ns=>ns.map(n=>n.value));
 assert.equal(topics.length,16);
 for(const id of topics){
  await selectTopic(id);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id);
  if(await page.isVisible('#cases'))assert.match(await page.innerText('#caseName'),/Клинический/);
 }
 for(const [id,frames] of [['radial-superficial',[4,9]],['guyon-zone2',[11,12,16]]]){
  await selectTopic(id);
  for(const n of frames){
   await page.click('[data-n="'+n+'"]');
   for(const seq of ['pd','t1']){
    const src=await page.locator('#reference image').getAttribute('href');
    assert.ok(src.endsWith(seq+'-ax-'+String(n).padStart(3,'0')+'.jpg'));
    await page.evaluate(async src=>{const i=new Image();i.src=src;await i.decode()},src);
    assert.ok(await page.locator('#reference').evaluate(s=>{
     const v=s.viewBox.baseVal,b=s.getBBox;
     return [...s.querySelectorAll('polygon,circle')].every(e=>{const r=b.call(e);return r.x>=v.x&&r.y>=v.y&&r.x+r.width<=v.x+v.width&&r.y+r.height<=v.y+v.height});
    }));
    if(process.env.REVIEW_DIR&&width===390)await page.locator('#reference').screenshot({path:process.env.REVIEW_DIR+'/'+seq+n+'.png'});
    await page.click('#sequence');
   }
  }
 }
 for(const op of ['expand','expand'])await page.click('#'+op);
 const bar=page.locator('[aria-label="Разметка снимка"]').first();
 for(const mode of ['Без меток','Только точки','Подписи']){
  await bar.getByText(mode,{exact:true}).click();
  assert.equal(await page.locator('#reference polygon').first().isVisible(),mode!=='Без меток');
 }
 await page.click('#atlas');
 const field=page.locator('.anatomyRegion[data-structure="9299"]');
 await page.locator('button[data-mode=points]').first().click();
 await field.first().waitFor();
 await page.locator('button[data-mode=pointsPlain]').first().click();
 assert.equal(await field.count(),0);
 await go('wrist-nerve-atlas.html#radial-superficial');
 await page.click('#sequence');
 await page.click('#atlas');
 await page.locator('button[data-mode=points]').first().click();
 await page.locator('.anatomyRegion[data-structure="9302"]').first().waitFor();
 assert.ok(await page.evaluate(()=>[...document.querySelectorAll('select')].some(s=>s.value==='667-contraste_')));
 console.log('PASS',width);
 }
 assert.deepEqual(errors,[]);
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
