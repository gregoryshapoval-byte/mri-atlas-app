import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve, extname, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const playwright = await import(process.env.PLAYWRIGHT_IMPORT ?? 'playwright');
const {chromium} = playwright.default ?? playwright;
const assets = fileURLToPath(new URL('../build/runtime-assets/', import.meta.url));
const origin = 'https://appassets.androidplatform.net';
const web = origin + '/assets/';
const types = {
 '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
 '.json': 'application/json', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
 '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml',
};
const browser = await chromium.launch({
 executablePath: process.env.CHROMIUM_PATH,
 args: ['--disable-gpu', '--disable-software-rasterizer', '--use-gl=disabled'],
});
const page = await browser.newPage();
page.setDefaultTimeout(7500);
const errors = [];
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
const open = path => page.goto(web + path);
try{
 await open('ankle-ligaments.html?case274=partial');
 await page.waitForSelector('#clinicalBrief summary');
 await page.waitForFunction(()=>document.querySelector('#clinicalBrief summary').textContent.includes('Ниже часть'));
 const topic=page.locator('#ankle-topic'),picker=page.locator('#ankle-case');
 const seen=new Set();
 let comparisons=0;
 for(const [width,height] of [[320,700],[393,820],[850,420]]){
  await page.setViewportSize({width,height});
  for(let i=0;i<5;i++){
   if(await picker.isHidden())await page.locator('.choice15').click();
   await topic.selectOption(String(i));
   for(const id of await picker.locator('option').evaluateAll(nodes=>nodes.map(n=>n.value))){
    if(await picker.isHidden())await page.locator('.choice15').click();
    await picker.selectOption(id);
    await page.locator('.choice15[aria-expanded=false]').waitFor();
    const cue=await page.locator('#clinicalBrief summary').innerText();
    if(width===320)assert.ok(!seen.has(cue),id);
    seen.add(cue);
    assert.ok(await page.locator('#ligReview').innerText());
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id);
    if(width!==393)continue;
    await page.locator('.review13').click();
    for(const [index,figure] of (await page.locator('#photos274 > figure').all()).entries()){
     if(index)await page.locator('.a274-pager button').last().click();
     const button=figure.locator('.ligCompare');
     if(!await button.count())continue;
     await button.click();
     const pair=page.locator('.ligPair:visible img');
     await pair.evaluate(im=>im.decode());
     assert.equal(await pair.count(),1);
     await button.click();
     assert.equal(await pair.count(),0);
     comparisons++;
    }
    await page.locator('#clinicalKeys').getByText('Отличия').click();
    await page.waitForTimeout(70);
    assert.ok((await page.locator('#ligReview').boundingBox()).y<height,id);
   }
  }
 }
 assert.equal(seen.size,17);
 assert.ok(comparisons>=20);
 await open('ankle-ligaments.html?case274=syndesmosis-anterior');
 await page.locator('.a274-pager button').last().click({clickCount:2});
 await page.locator('.review13').click();
 await page.locator('#shot-2 a').first().click();
 await page.waitForSelector('.footLevels');
 assert.equal(new URL(page.url()).searchParams.get('structure'),'9830');
 await page.locator('#foot-viewer-back').click();
 await page.waitForSelector('#shot-2');
 assert.equal(await picker.inputValue(),'syndesmosis-anterior');
 assert.deepEqual(errors,[]);
 console.log({cases:seen.size,comparisons});
}finally{await browser.close()}
