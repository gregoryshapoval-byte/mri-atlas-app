import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {createReadStream,statSync} from 'node:fs';
import path from 'node:path';
const runtime=path.resolve(process.env.ATLAS_RUNTIME||'build/runtime-assets');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.webp':'image/webp'};
const server=createServer((req,res)=>{try{const url=new URL(req.url,'http://localhost'),f=path.resolve(runtime,'.'+decodeURIComponent(url.pathname));if(!f.startsWith(runtime+path.sep)||!statSync(f).isFile())throw Error('missing');res.setHeader('Content-Type',types[path.extname(f)]||'application/octet-stream');createReadStream(f).pipe(res);}catch{res.writeHead(404);res.end();}});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const base='http://127.0.0.1:'+server.address().port+'/';
let browser;
try{
 const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT||'playwright');
 browser=await chromium.launch({headless:true,...(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{}),args:['--no-sandbox']});
 for(const width of [360,393,768]){
  const page=await browser.newPage({viewport:{width,height:852}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
  await page.goto(base+'brain-metastases.html?condition306=ventricle#neuro306');await page.locator('#case306 option').first().waitFor({state:'attached'});
  assert.deepEqual(await page.locator('#case306 option').evaluateAll(xs=>xs.map(x=>x.value)),['met-8-00','met-8-01','exp34-iv-met']);
  assert.equal(await page.locator('#case306').inputValue(),'exp34-iv-met');
  await page.goto(base+'brain-metastases.html?condition306=ventricle&case306=met-2-series&panel306=3#neuro306');await page.locator('.tumorFrameNav').waitFor();
  assert.equal(await page.locator('#condition306').inputValue(),'single');assert.equal(await page.locator('.tumorFrameNav span').textContent(),'Кадр 3 / 6');
  const frame=page.locator('.tumorShot .neuro-view-image');const h=(await frame.boundingBox()).height;
  await page.locator('.neuro-view-search summary').click();await page.locator('#query306').fill('Метастазы мозжечка');assert.equal(await page.locator('.tumorFrameNav span').textContent(),'Кадр 3 / 6');
  await page.locator('#query306').fill('несуществующийточныйзапрос');assert.equal(await page.locator('#case306').isDisabled(),true);await page.locator('#query306').fill('');assert.equal(await page.locator('.tumorFrameNav span').textContent(),'Кадр 3 / 6');
  await page.locator('.tumorFrameNav button').last().click();assert.equal(await page.locator('.tumorFrameNav span').textContent(),'Кадр 4 / 6');assert.ok(page.url().includes('panel306=4'));assert.equal((await frame.boundingBox()).height,h);await page.reload();await page.locator('.tumorFrameNav span').waitFor();assert.equal(await page.locator('.tumorFrameNav span').textContent(),'Кадр 4 / 6');
  await page.goto(base+'glioblastoma.html?case306=gbm-genu&panel306=2#neuro306');await page.locator('.whiteMatterPatternMenu').waitFor();assert.equal(await page.locator('.whiteMatterChoice').count(),4);assert.equal(await page.locator('#case306').inputValue(),'gbm-genu');
  await page.goto(base+'moyamoya306.html');await page.locator('.whiteMatterPatternMenu').waitFor();assert.equal(await page.locator('.whiteMatterChoice').count(),1);
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);assert.deepEqual(errors,[]);await page.close();
 }
 console.log('Stage 9 browser: menu, path, search, panel state, legacy link and narrow-screen smoke tests passed');
}finally{await browser?.close();server.close();}
