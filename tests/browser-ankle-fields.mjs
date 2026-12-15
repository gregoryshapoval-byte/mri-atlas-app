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
 await page.setViewportSize({width:393,height:820});
 await open('foot-mri.html?series=541-contraste_dp&frame=26&structure=7469');
 await page.waitForSelector('.footLevels');
 const count=await page.evaluate(async()=>{
  const {jointPhotos}=await import('./ankle-joint.js');
  const {installFields}=await import('./ankle-fields.js');
  const {annotationSlice}=await import('./anatomy-regions-layer.js');
  const [data,labels,extra]=await Promise.all(['data','labels','anatomy151'].map(k=>fetch('foot-mri-'+k+'.json').then(r=>r.json())));
  labels.seriesSlices=extra.seriesSlices;
  installFields(labels);
  let count=0;
  for(const entry of jointPhotos)for(const p of entry.panels){
   if(!p.vertices||p.k===7450)continue;
   for(const s of data.series.filter(t=>t.sourceSeries===541)){
    const f=s.frames.find(f=>f.sourceFrame===p.n);
    const slice=annotationSlice(labels,s,f);
    const r=slice.regions.find(r=>r.structure===p.k);
    if(!r?.approximate||JSON.stringify(r.vertices)!==JSON.stringify(p.vertices))throw Error(entry.id+' '+p.n);
    if(!r.vertices.every(([x,y])=>x>=0&&y>=0&&x<f.width&&y<f.height))throw Error('Bounds');
    count++;
   }
  }
  return count;
 });
 assert.equal(count,44);
 const region=page.locator('.anatomyRegion[data-structure="7469"]');
 for(const [mode,enabled] of [['points',true],['pointsPlain',false],['off',false],['labels',true]]){
  await page.locator('button[data-mode="'+mode+'"]').first().click();
  await region.waitFor({state:enabled?'attached':'detached'});
  console.log(mode,enabled);
 }
 assert.deepEqual(errors,[]);
 console.log(count,'foot fields, matching clinical and atlas geometry on T1 and PD');
}finally{await browser.close()}
