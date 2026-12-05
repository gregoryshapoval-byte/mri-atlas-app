import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const {withMeningesMenu,meningealDefinitions,meningesIds,nearestMeningealFrame}=await import(new URL('meninges-menu.js','file://'+root));
const read=async name=>JSON.parse(await readFile(resolve(root,name)));
const [original,manifest,regional]=await Promise.all(['brain-labels.json','brain-data.json','brain-regional-masks.json'].map(read));
const slices={...original.slices};
for(const [id,s]of Object.entries(regional.slices)){const old=slices[id]??{points:[],masks:[]};slices[id]={...old,points:[...old.points,...s.points],masks:[...old.masks,...s.masks]};}
const series=manifest.series.filter(s=>s.module==='brain3dmri');
const data=withMeningesMenu({...original,slices,searchSeries:series,filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri,...regional.filters]}});
assert.equal(meningesIds.size,12);
const coverage={};
for(const s of series){
 const counts={};
 for(const f of s.frames){
  const before=slices[f.annotation],after=data.slices[f.annotation];
  assert.deepEqual(after.masks,before.masks);
  for(const [i,p] of before.points.entries()){
   const q=after.points[i];assert.equal(q.id,p.id);assert.ok(q,'lost original marker '+p.id);
   assert.equal(q.x,p.x);assert.equal(q.y,p.y);assert.equal(q.structure,p.structure);
   if(p.filter!==1002)assert.deepEqual(q,p);
   else if(!meningealDefinitions.some(d=>d[1]===p.structure))assert.equal(q.filter,1001);
  }
  for(const p of after.points.filter(p=>meningesIds.has(p.filter))){assert.ok(p.approximate&&p.name.startsWith('≈'));assert.ok(p.x>=0&&p.x<f.width&&p.y>=0&&p.y<f.height);counts[p.filter]=(counts[p.filter]??0)+1;}
  for(const l of data.meningealLines[f.annotation]??[]){assert.ok([5503,5504].includes(l.filter));assert.ok(l.path.every(([x,y])=>x>=0&&x<f.width&&y>=0&&y<f.height));}
 }
 assert.equal(Object.keys(counts).length,12);coverage[s.id]=counts;
}
for(const [id,structure]of meningealDefinitions){
 assert.equal(data.filters.brain3dmri.filter(f=>f.id===id).length,1);
 assert.ok(data.structureNotes[structure].includes('≈'));
 for(const s of series){const target=nearestMeningealFrame(data,s,0,[id]);assert.ok(target);assert.equal(target.series,s);}
}
assert.equal(Object.keys(data.meningealLines).length,6);
assert.match(data.structureNotes[5630],/потенциальное/i);assert.match(data.structureNotes[5628],/потенциальный/i);
// Mock only the small SVG DOM interface; test enabled/masked state and non-filling.
const {drawMeningealLines}=await import(new URL('meninges-menu.js','file://'+root));
const fakeNode=()=>({dataset:{},classList:{add(){}},attributes:{},setAttribute(k,v){this.attributes[k]=v}});
globalThis.document={createElementNS(){return fakeNode()}};
const frame=series.find(s=>s.id==='cor').frames[135],drawn=[];
const layer={masks:true,data,active:()=>new Set([5504]),overlay:{append(n){drawn.push(n)}}};
drawMeningealLines(layer,frame,{zoom:1,rotation:0,flipX:1,flipY:1,x:0,y:0},393,600);
assert.equal(drawn.length,2);
assert.ok(drawn.every(n=>n.attributes.fill==='none'&&n.attributes['stroke-dasharray']));
layer.masks=false;drawn.length=0;drawMeningealLines(layer,frame,{},393,600);assert.equal(drawn.length,0);
delete globalThis.document;
console.log('Meningeal point coverage',coverage,'6 checked contour frames; original points and masks preserved.');
if(!process.env.PLAYWRIGHT_IMPORT)process.exit(0);
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:393,height:852},hasTouch:true});page.setDefaultTimeout(15000);
const web='https://appassets.androidplatform.net/assets/',errors=[];
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'};
page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async route=>{const url=new URL(route.request().url());if(!url.href.startsWith(web))return route.abort();const path=resolve(root,decodeURIComponent(url.pathname.slice('/assets/'.length)));if(!path.startsWith(resolve(root)+sep))return route.abort();const body=await readFile(path).catch(()=>null);if(!body)errors.push(path);await route.fulfill({status:body?200:404,body:body??'',contentType:types[extname(path)]??'application/octet-stream'});});
try{
 await page.goto(web+'brain.html');
 const menu=page.locator('dialog.anatomyDrawer');
 const open=async()=>{await page.getByRole('button',{name:'☰ Анатомия'}).click();await menu.getByRole('button',{name:'Оболочки мозга',exact:true}).click()};
 await open();
 for(const [, ,name]of meningealDefinitions)assert.ok(await menu.getByRole('switch',{name,exact:true}).isVisible());
 await menu.getByRole('button',{name:'Все оболочки подробно'}).click();
 const go=async(plane,index)=>{await page.locator('.panelHead select').selectOption(plane);await page.locator('.paging input').fill(String(index));const src=series.find(s=>s.id===plane).frames[index].src;await page.waitForFunction(src=>document.querySelector('.screenLabels')?.dataset.frame===src,src)};
 for(const [plane,index]of [['ax',38],['cor',135],['sag',0]]){
  await go(plane,index);await page.locator('.meningealLine').first().waitFor();
 }
 await open();await menu.getByRole('button',{name:'Только точки',exact:true}).click();
 assert.equal(await page.locator('.meningealLine').count(),0);
 await open();await menu.getByRole('button',{name:'Эпидуральное пространство',exact:true}).click();
 assert.equal(await page.locator('.meningealLine').count(),0);
 await page.getByRole('button',{name:'☰ Анатомия'}).click();
 await menu.getByRole('searchbox').fill('falx cerebri');
 await menu.locator('.brainSearchRow').first().getByRole('button').first().click();
 await page.waitForFunction(()=>!document.querySelector('dialog.anatomyDrawer').open);
 await open();await menu.getByRole('button',{name:'Перейти к цистернам'}).click();
 assert.ok(await menu.getByRole('button',{name:/‹ Цистерны/}).isVisible());
 assert.deepEqual(errors,[]);
 console.log('Browser: menu, visual lines in AX/COR/SAG, points-only, potential space, alias search, cistern link.');
}finally{await browser.close()}
