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
try {
 await open('foot-mri.html');
 await page.waitForSelector('.footLevels');
 console.log(await page.evaluate(async()=>{
  const {levels,normalURL,normalKey}=await import('./ankle-guide.js');
  const {ankleTopics}=await import('./ankle-console-data.js');
  const {annotationSlice}=await import('./anatomy-regions-layer.js');
  const {footPoint}=await import('./ankle-view.js');
  const [data,labels,extra]=await Promise.all(['data','labels','anatomy151'].map(k=>fetch('foot-mri-'+k+'.json').then(r=>r.json())));
  Object.assign(labels,{seriesSlices:extra.seriesSlices});
  let points=0,regions=0,masks=0;
  for(const s of data.series)for(const f of s.frames){
   const slice=annotationSlice(labels,s,f);
   for(const p of slice.points){
    if(p.structure===277&&p.x<0)continue;
    if(!(p.x>=0&&p.x<f.width&&p.y>=0&&p.y<f.height&&p.name))throw Error('point '+p.id);
    points++;
   }
   for(const r of slice.regions){
    if(!r.vertices.every(([x,y])=>x>=0&&x<f.width&&y>=0&&y<f.height))throw Error('region '+r.structure);
    regions++;
   }
   for(const mask of labels.slices[f.annotation].masks){
    const im=new Image();im.src=mask.src;await im.decode();
    if(im.naturalWidth!==f.width||im.naturalHeight!==f.height)throw Error('mask');
    masks++;
   }
  }
  for(const [key,[frame,id]] of Object.entries(levels)){
   const s=data.series.find(s=>s.id===new URL(normalURL(key),location.href).searchParams.get('series'));
   const f=s.frames.find(f=>f.sourceFrame===frame);
   if(!footPoint(annotationSlice(labels,s,f),id))throw Error('Missing '+key);
  }
  for(const [page,groups] of Object.entries(ankleTopics))for(const [,rows] of groups)for(const [id] of rows){
   if(!levels[normalKey(page,id)])throw Error(id);
  }
  return {points,regions,masks,levels:Object.keys(levels).length};
 }));
 await page.setViewportSize({width:393,height:820});
 await page.locator('.anatomyMenuButton').click();
 await page.locator('.filterButtons .none').click();
 await page.locator('.compactGroup').filter({hasText:/^Суставы/}).locator('input').check();
 await page.locator('.closeMenu').click();
 const data=JSON.parse(await readFile(resolve(assets,'foot-mri-data.json')));
 const extra=JSON.parse(await readFile(resolve(assets,'foot-mri-anatomy151.json')));
 for(const series of data.series){
  await page.locator('.panelHead select').selectOption(series.id);
  for(const [i,f] of series.frames.entries()){
   await page.locator('.slice').evaluate((el,index)=>{el.value=index;el.dispatchEvent(new Event('input'))},i);
   await page.waitForFunction(src=>document.querySelector('.screenLabels').dataset.frame===src,f.src);
   assert.equal(await page.locator('.anatomyRegion').count(),extra.seriesSlices[series.id][f.annotation].regions.filter(r=>r.lineMarker).length);
   assert.equal(await page.locator('.failed').isVisible(),false);
  }
 }
 console.log('284 frames rendered');
 for(const [width,height] of [[320,700],[393,820],[850,420]]){
  await page.setViewportSize({width,height});
  await page.evaluate(()=>sessionStorage.clear());
  await open('region.html?area=foot');
  const nav=page.locator('details').filter({hasText:'Диагностический навигатор'}).first();
  await nav.locator('summary').first().click();
  const filter=nav.getByRole('searchbox');
  await filter.fill('нетсовпадений');assert.match(await nav.innerText(),/Совпадений нет/);
  await filter.fill('расщепление неизвестно');assert.match(await nav.innerText(),/часть слов/);
  await filter.fill('расщепление');await nav.locator('a[href*="case274=g16"]').click();
  await page.waitForSelector('#shot-0');
  console.log(width,'image top', (await page.locator('#shot-0').boundingBox()).y);
  await page.locator('#clinicalKeys').getByText('Заключение').click();
  await page.waitForTimeout(100);
  assert.ok((await page.locator('#ankleConclusion').boundingBox()).y<height);
  await page.locator('.a274-pager button').last().click();
  await page.locator('#shot-1 a').first().click();
  await page.waitForSelector('.footLevels');
  assert.equal(await page.locator('.slice').inputValue(),'22');
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  for(const mode of ['points','pointsPlain','off','labels'])await page.locator('[data-mode="'+mode+'"]').click();
  await page.getByText('Весь кадр',{exact:true}).first().click();
  await page.locator('#foot-viewer-back').click();
  await page.waitForTimeout(250);
  assert.equal(await page.locator('#ankle-case').inputValue(),'g16');
  assert.ok(Math.abs((await page.locator('#shot-1').boundingBox()).y-54)<12);
  await open('region.html?area=foot');
  assert.equal(await filter.inputValue(),'расщепление');
  await page.getByPlaceholder('Диагноз или признак…').fill('ATFL');
  await page.locator('.areaMatches a[href*="lateral-complete"]').click();
  await page.waitForSelector('#case274-lateral-complete');
  await page.locator('#clinicalKeys').getByText('Шаблон').click();
  const form=page.locator('dialog.f18[open]');
  assert.match(await form.locator('textarea').first().inputValue(),/Связка и прикрепление/);
  await page.evaluate(()=>Object.defineProperty(navigator,'clipboard',{configurable:true,value:{writeText:async text=>window.copied=text}}));
  await form.locator('.fCopy button').first().click();
  await page.waitForFunction(()=>document.querySelector('dialog.f18[open] [role=status]').textContent.includes('Скопировано'));
  assert.equal(await page.evaluate(()=>window.copied),await form.locator('textarea').first().inputValue());
  await form.locator('.fTop button').click();
  assert.equal(await page.locator('#ankle-case').inputValue(),'lateral-complete');
 }
 assert.deepEqual(errors,[]);
} finally {await browser.close()}
