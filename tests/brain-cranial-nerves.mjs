import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';

const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const {withCranialNerves,nerveDefinitions,nerveFilterIds,segmentStructure}=await import(new URL('cranial-nerves.js','file://'+root));
const manifest=JSON.parse(await readFile(resolve(root,'brain-data.json')));
const original=JSON.parse(await readFile(resolve(root,'brain-labels.json')));
const newData=withCranialNerves(original,manifest.series);
assert.equal(nerveDefinitions.length,18);
assert.equal(new Set(nerveFilterIds).size,18);
const sourceIds=new Set(nerveDefinitions.map(d=>d[0]));
const report={};
for(const series of manifest.series.slice(0,3)){
 const coverage=new Set(),seenStructures=new Set();let originalCount=0,fields=0,visiblePaths=0,opposite=0;
 for(const frame of series.frames){
  const source=original.slices[frame.annotation].points.filter(p=>p.filter===999&&sourceIds.has(p.structure));
  const slice=newData.slices[frame.annotation];
  const regions=newData.cranialNerveFields[frame.annotation]??[];
  originalCount+=source.length;fields+=regions.length;
  if(regions.length)coverage.add(frame.annotation);
  for(const p of source)assert.ok(slice.points.some(q=>q.id===p.id&&q.x===p.x&&q.y===p.y));
  for(const r of regions){
   assert.ok(nerveFilterIds.includes(r.filter));
   assert.ok(r.segment>0, 'each mark has an identified segment');
   if(r.approximate)assert.ok(slice.points.some(p=>p.structure===r.structure&&p.name.startsWith('≈ ')));
   assert.ok(r.center[0]>=0&&r.center[0]<frame.width&&r.center[1]>=0&&r.center[1]<frame.height);
   assert.ok(r.approximate||[4902,4917].includes(r.filter));
   seenStructures.add(r.filter);
   for(const [x,y] of r.points??[])assert.ok(x>=0&&x<frame.width&&y>=0&&y<frame.height);
   if(r.points)visiblePaths++;
   if(r.structure===segmentStructure(r.filter,r.segment,'L'))opposite++;
   if(series.id==='sag')assert.ok(r.structure===segmentStructure(r.filter,r.segment,r.filter===4917?'M':'L'));
  }
 }
 assert.equal(seenStructures.size,18);
 report[series.id]={frames:coverage.size,originalCount,fields,visiblePaths,opposite};
}
console.log('Coverage',report);

if(!process.env.PLAYWRIGHT_IMPORT)process.exit(0);
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const page=await browser.newPage({viewport:{width:393,height:852},hasTouch:true});
page.setDefaultTimeout(12000);
const web='https://appassets.androidplatform.net/assets/';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'};
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async route=>{
 const url=new URL(route.request().url());
 if(!url.href.startsWith(web))return route.abort();
 const filename=resolve(root,decodeURIComponent(url.pathname.slice('/assets/'.length)));
 if(!filename.startsWith(resolve(root)+sep))return route.abort();
 const body=await readFile(filename).catch(()=>null);
 if(!body)errors.push(url.pathname);
 await route.fulfill({status:body?200:404,body:body??'',contentType:types[extname(filename)]??'application/octet-stream'});
});
try{
 await page.goto(web+'brain.html');
 const menu=page.locator('dialog.anatomyDrawer');
 const openNerves=async()=>{
  await page.getByRole('button',{name:'☰ Анатомия'}).click();
  await menu.getByRole('button',{name:'Черепные нервы',exact:true}).click();
 };
 await openNerves();
 assert.equal(await menu.getByRole('switch').count(),18);
 await menu.getByRole('button',{name:'Все нервы, ветви V, хиазма'}).click();
 const fields=page.locator('.screenLabels .cranialNerveField');
 await fields.first().waitFor();
 assert.ok(await fields.count()>1);
 assert.ok(await fields.first().getAttribute('stroke')==='#FFE34B');
 const go=async (series,index)=>{
  await page.locator('.panelHead select').selectOption(series);
  await page.locator('.paging input').fill(String(index));
  const src=manifest.series.find(s=>s.id===series).frames[index].src;
  await page.waitForFunction(src=>document.querySelector('.screenLabels')?.dataset.frame===src,src);
 };
 await go('ax',80);
 await page.screenshot({path:'../cranial-optic-preview.png'});
 assert.ok(await page.locator('polyline.cranialNerveField[data-structure="3490215"]').count());
 assert.ok(await page.locator('polyline.cranialNerveField[data-structure="3490216"]').count());
 await page.locator('.panel .labelModes [data-mode=points]').click();
 assert.ok(await fields.count(),'toolbar points hide text, not enabled nerve fields');
 assert.ok(await page.locator('.screenLabels g[data-structure="3490215"] circle').count()>2);
 await openNerves();
 await menu.getByRole('button',{name:'Жёлтые поля + подписи'}).click();
 await fields.first().waitFor();
 await go('cor',30);
 assert.ok(await page.locator('.cranialNerveField[data-structure="3490215"]').count());
 assert.ok(await page.locator('.cranialNerveField[data-structure="3490216"]').count());
 await go('cor',54);
 assert.ok(await page.locator('polyline.cranialNerveField[data-filter="4917"]').count());
 await page.screenshot({path:'../cranial-chiasm-preview.png'});
 await go('ax',77);
 assert.ok(await page.locator('polyline.cranialNerveField[data-filter="4917"]').count());
 await go('sag',3);
 assert.ok(await page.locator('polyline.cranialNerveField[data-filter="4917"]').count());
 await go('sag',24);
 assert.ok(await page.locator('.cranialNerveField[data-structure="3490216"]').count());
 assert.equal(await page.locator('.cranialNerveField[data-structure="3490215"]').count(),0);
 await openNerves();
 await menu.getByRole('switch',{name:'II · Зрительный нерв',exact:true}).uncheck();
 assert.equal(await page.locator('.cranialNerveField[data-structure="3490216"]').count(),0);
 await menu.getByRole('switch',{name:'II · Зрительный нерв',exact:true}).check();
 await menu.getByRole('button',{name:'Закрыть меню'}).click();
 assert.ok(await page.locator('.cranialNerveField[data-structure="3490216"]').count());
 await go('ax',0);
 assert.equal(await fields.count(),0);
 // A single-tap individual filter opens a relevant frame, even from the vertex.
 await openNerves();
 await menu.getByRole('switch',{name:'II · Зрительный нерв',exact:true}).uncheck();
 await menu.getByRole('switch',{name:'II · Зрительный нерв',exact:true}).check();
 await menu.getByRole('button',{name:'Закрыть меню'}).click();
 await page.locator('.cranialNerveField[data-filter="4902"]').first().waitFor();
 await openNerves();
 await menu.getByRole('button',{name:'Только точки хода'}).click();
 assert.equal(await fields.count(),0);
 assert.equal(await page.locator('.labelModes [data-mode="points"]').getAttribute('aria-pressed'),'true');
 await page.reload();
 await page.locator('.screenLabels g[data-structure]').first().waitFor();
 assert.equal(await fields.count(),0);
 assert.deepEqual(errors,[]);
 console.log('PASS cranial nerve group, all three planes, bilateral optic fields, points-only and individual switch');
}finally{await browser.close()}
