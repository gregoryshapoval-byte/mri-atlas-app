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
 '.json': 'application/json', '.gif': 'image/gif', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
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
 await page.setViewportSize({width:393,height:820});
 await open('region.html?area=foot');
 await page.getByPlaceholder('Диагноз или признак…').fill('Хеппле 2Б');
 await page.locator('.areaMatches a[href*="olt-iib"]').click();
 const star=page.locator('header [data-current-case]');
 await star.click();
 assert.equal(await star.getAttribute('aria-pressed'),'true');
 await page.locator('#ankle-case').selectOption('r2cd');
 assert.equal(await star.getAttribute('aria-pressed'),'false');
 await page.locator('header a').first().click();
 await page.locator('.areaShortcuts button').filter({hasText:'Избранное'}).click();
 const fav=page.locator('.areaMatches a[href*="olt-iib"]');
 await fav.click();
 assert.equal(await page.locator('#ankle-case').inputValue(),'olt-iib');
 await star.click();
 await page.reload();
 assert.equal(await star.getAttribute('aria-pressed'),'false');
 const n=await page.evaluate(async()=>{
  const {ankleTopics}=await import('./ankle-console-data.js');
  const {ankleHits}=await import('./ankle-menu.js');
  const {catalog}=await import('./search252-catalog.js');
  const all=ankleHits('').map(h=>h.url);
  const missing=[];
  for(const [m,topics] of Object.entries(ankleTopics))for(const [,rows] of topics)for(const [id] of rows){
   const url=m+'.html?case274='+id;
   if(!all.includes(url)||!catalog.some(c=>c.id===url))missing.push(url);
  }
  return [all.length,new Set(all).size,missing];
 });
 console.log('navigator, unique, missing',n);
 assert.deepEqual(n,[78,78,[]]);
 await open('foot-mri.html?series=541-contraste_dp&frame=5');
 await page.waitForSelector('.screenLabels[data-frame]');
 const ms=await page.evaluate(async()=>{
  const frames=(await (await fetch('foot-mri-data.json')).json()).series.find(s=>s.id==='541-contraste_dp').frames;
  const range=document.querySelector('.slice'),marks=document.querySelector('.screenLabels');
  const tick=()=>new Promise(r=>requestAnimationFrame(r)),times=[];
  for(let i=5;i<35;i++){
   const t=performance.now();
   range.value=i;
   range.dispatchEvent(new Event('input'));
   const url=frames[i].src;
   while(marks.dataset.frame!==url){
    if(performance.now()-t>2500)throw Error('Stale overlay '+url);
    await tick();
   }
   await tick();
   times.push(Math.round(performance.now()-t));
  }
  return times.sort((a,b)=>a-b);
 });
 console.log('30 slices, input to paint opportunity in ms, median / p95',ms[15],ms[28]);
 assert.deepEqual(errors,[]);
}finally{await browser.close()}
