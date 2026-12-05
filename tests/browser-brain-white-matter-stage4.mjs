import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
const pw=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');
const chromium=pw.chromium??pw.default.chromium;
const root=path.resolve('build/runtime-assets');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.json':'application/json'};
const server=http.createServer((req,res)=>{try{const f=path.join(root,decodeURIComponent(new URL(req.url,'http://local').pathname));res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f));}catch{res.statusCode=404;res.end();}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
let browser;const errors=[];
try{
 browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--no-sandbox']});
 for(const width of [320,393,768]){
  const page=await browser.newPage({viewport:{width,height:852}});
  page.on('pageerror',e=>errors.push(String(e)));
  await page.goto(base+'/demyelination.html?condition306=ms&case306=ms-pv&panel306=1#neuro306');
  await page.waitForSelector('.whiteMatterConsole .tumorShot img');
  await page.waitForFunction(()=>[...document.querySelectorAll('.tumorShot img')].every(img=>img.complete&&img.naturalWidth));
  const menu=page.locator('.whiteMatterPatternMenu');
  await menu.locator('summary').click();
  await menu.getByRole('button',{name:'MOGAD',exact:true}).click();
  assert.equal(await page.locator('#condition306').inputValue(),'mogad');
  assert.equal(await menu.evaluate(e=>e.open),false);
  await page.goto(base+'/demyelination.html?condition306=tdl&case306=completion-tdl&panel306=2#neuro306');
  await page.waitForSelector('.tumorFrameNav');
  assert.ok((await page.locator('.tumorFrameNav').textContent()).includes('2 / 3'));
  const before=await page.locator('.tumorShot .neuro-view-image').boundingBox();
  await page.getByRole('button',{name:'Следующий кадр',exact:true}).click();
  const after=await page.locator('.tumorShot .neuro-view-image').boundingBox();
  assert.ok(Math.abs(before.height-after.height)<2);
  assert.equal(new URL(page.url()).searchParams.get('panel306'),'3');
  await page.goto(base+'/small-vessel.html?condition306=fazekas&case306=pvh2&wmCompare=1#white-matter-comparisons');
  const compare=page.locator('#white-matter-comparisons');
  await compare.waitFor();assert.equal(await compare.evaluate(e=>e.open),true);
  assert.equal(await compare.locator('select').inputValue(),'1');assert.equal(await compare.locator('.whiteMatterPair>section').count(),3);
  await compare.getByRole('button',{name:'Открыть кадр',exact:true}).last().click();
  assert.equal(await page.locator('#case306').inputValue(),'pvh3');
  await page.goto(base+'/small-vessel.html?condition306=css#neuro306');
  await page.waitForSelector('.whiteMatterScheme img');
  assert.equal(await page.locator('.tumorShot img').count(),0);
  await page.goto(base+'/multiple-sclerosis.html#criteria');await page.waitForSelector('#criteria:not([hidden])');
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false);
  await page.close();
 }
 assert.deepEqual(errors,[]);
 console.log('PASS stage 4 live browser: responsive icon menus, fixed frame, restored panel, direct comparison, scheme-only and existing MS criteria.');
}finally{await browser?.close();server.close();}
