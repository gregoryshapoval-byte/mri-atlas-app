import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import http from 'node:http';import {createRequire} from 'node:module';
const require=createRequire(import.meta.url),{chromium}=require('playwright'),root=path.resolve('build/runtime-assets');
const mime={'.js':'text/javascript','.css':'text/css','.html':'text/html','.jpg':'image/jpeg','.png':'image/png','.json':'application/json','.webp':'image/webp'};
const server=http.createServer((req,res)=>{try{const f=path.join(root,new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
let browser;try{
 browser=await chromium.launch({executablePath:process.env.CHROME_PATH||'/usr/bin/chromium',args:['--no-sandbox','--disable-gpu']});const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(String(e)));
 for(const width of [320,393,852]){
 await page.setViewportSize({width,height:820});await page.goto(base+'/male-pelvis-navigator.html');await page.waitForSelector('.card');await page.locator('#reset').click();await page.locator('#query').fill('PI-RADS');await page.locator('.card').first().waitFor();await page.locator('.card .thumb').first().click();assert.ok(await page.locator('#zoom').isVisible());await page.locator('#closeZoom').click();
 for(let i=0;i<3;i++)await page.locator('.card').nth(i).getByRole('button',{name:'+ Сравнить',exact:true}).click();
 assert.equal(await page.locator('#compareCount').textContent(),'3 / 3');const pager=page.locator('.comparison-card').filter({has:page.locator('.pager button:enabled')}).first();await pager.locator('.pager button:enabled').first().click();const counters=await page.locator('.comparison-card .pager span').allTextContents();
 await page.locator('.comparison-card a').filter({hasText:'Норма AX'}).first().click();await page.getByText('‹ К диагностическому навигатору',{exact:true}).click();await page.waitForFunction(()=>document.querySelector('#compareCount')?.textContent==='3 / 3');assert.equal(await page.locator('#compareCount').textContent(),'3 / 3');assert.deepEqual(await page.locator('.comparison-card .pager span').allTextContents(),counters);
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1),false,'overflow '+width);await page.locator('#clearCompare').click();
 }assert.deepEqual(errors,[]);console.log('PASS: browser 320/393/852, thumbnails, compare, return, no overflow');
}finally{await browser?.close();server.close()}
