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
 await page.setViewportSize({width,height:800});
 await go('region.html?area=knee');
 assert.equal(await page.locator('.kQuick a').count(),23);
 const links=page.locator('#cards .brainRow[href]');
 assert.equal(await links.count(),20);
 assert.equal(await links.first().getAttribute('href'),'knee-3d.html?set=vascular');
 assert.equal(await links.evaluateAll(a=>new Set(a.map(x=>x.querySelector('img').src)).size),20);
 if(!await page.locator('#cards details[open]').count()) await page.locator('#cards summary').first().click();
 await page.fill('#moduleSearch','хрящ');await page.reload();
 assert.equal(await page.inputValue('#moduleSearch'),'хрящ');
 await page.fill('#moduleSearch','');
 assert.ok(await page.locator('#cards details[open]').count());
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
 }
 await go('knee-3d.html?set=vascular');
 await page.waitForSelector('#viewers canvas');
 await go('knee-mri.html');
 await page.waitForSelector('#knee-landmark option',{state:'attached'});
 await page.click('#knee-jump');
 assert.equal(await page.locator('#knee-landmark option').count(),19);
 const targets=await page.evaluate(()=>{
 const sel=document.querySelector('#knee-landmark');
 return [...sel.options].flatMap(o=>{sel.value=o.value;sel.onchange();return [...document.querySelectorAll('#knee-planes a')].map(a=>a.href)});
 });
 const data=require('../build/runtime-assets/knee-mri-data.json'),labels=require('../build/runtime-assets/knee-mri-labels.json');
 for(const url of targets){
 const q=new URL(url).searchParams;
 const f=data.series.find(s=>s.id===q.get('series')).frames.find(f=>f.sourceFrame===Number(q.get('frame')));
 assert.ok(labels.slices[f.annotation].points.some(p=>p.structure===Number(q.get('structure'))));
 }
 console.log(targets.length,'landmarks');
 await page.goto(targets[0]);
 await page.waitForSelector('#viewers canvas');
 await go('knee.html?meniscus266=horizontal');
 const choice=page.locator('#knee-meniscus-case');
 await page.waitForSelector('.knee-demo iframe');
 await page.locator('.knee-demo iframe').scrollIntoViewIfNeeded();
 await page.frameLocator('.knee-demo iframe').locator('#canvas canvas').waitFor();
 for(const width of [320,390]){
 await page.setViewportSize({width,height:800});
 for(const id of ['horizontal','radial','longitudinal','bucket-handle','posterior-root-three-planes','horizontal-flap','vertical-flap','extrusion','meniscofemoral']){
 await choice.selectOption(id);
 const article=page.locator('#case266-'+id);
 assert.ok(await article.isVisible());
 const fit=article.locator('.knee-fit').first();
 await fit.click();assert.equal(await fit.innerText(),'Приблизить область');await fit.click();
 assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),id);
 }
 }
 await page.click('#case266-meniscofemoral .knee-report a');
 await page.waitForSelector('#knee-map[open]');
 assert.equal(await page.inputValue('#knee-landmark'),'1705');
 assert.deepEqual(errors,[]);
 console.log('OK');
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});

