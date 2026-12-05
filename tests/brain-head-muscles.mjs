import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';

const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const {withHeadMuscles,headMuscles,headMuscleFilterIds,muscleGroups,sourceMuscleIds}=await import(new URL('head-muscles.js','file://'+root));
const {withCranialNerves}=await import(new URL('cranial-nerves.js','file://'+root));
const manifest=JSON.parse(await readFile(resolve(root,'brain-data.json')));
const original=JSON.parse(await readFile(resolve(root,'brain-labels.json')));
const face=JSON.parse(await readFile(resolve(root,'face-neck-mri-labels.json')));
const source=new Set(Object.values(face.slices).flatMap(s=>s.points).map(p=>p.structure));
assert.equal(headMuscles.length,55);assert.equal(muscleGroups.length,6);
assert.equal(Object.keys(sourceMuscleIds).length,44);
for(const ids of Object.values(sourceMuscleIds))for(const id of ids)assert.ok(source.has(id));
const nerves=withCranialNerves(original,manifest.series);
const data=withHeadMuscles(nerves,manifest.series);
assert.deepEqual(data.cranialNerveFields,nerves.cranialNerveFields);
for(const s of manifest.series.slice(3))for(const f of s.frames)assert.equal(data.slices[f.annotation],nerves.slices[f.annotation]);
const covered=new Set(),report={};
for(const series of manifest.series.slice(0,3)){
 let frames=0,points=0,fields=0;const ids=new Set();
 for(const frame of series.frames){
  const p=data.slices[frame.annotation].points.filter(p=>p.headMuscle),r=data.headMuscleFields[frame.annotation]??[];
  if(p.length)frames++;
  points+=p.length;fields+=r.length;
  for(const mark of p){
   assert.ok(mark.x>=0&&mark.x<frame.width&&mark.y>=0&&mark.y<frame.height);
   assert.ok(mark.approximate&&mark.name.startsWith('≈ '));
   assert.ok(headMuscleFilterIds.includes(mark.filter));ids.add(mark.filter);covered.add(mark.filter);
   if(series.id==='sag'){
    assert.ok(!mark.name.endsWith('справа'));
    assert.notEqual(mark.filter,5015);
   }
   if(series.id==='ax')assert.ok(![5016,5020].includes(mark.filter));
  }
  // Separate muscle color fields must not paint the same native image pixel.
  const occupied=new Map();
  for(const field of r){
   assert.ok(p.some(mark=>mark.structure===field.structure));
   assert.ok(field.rx>0&&field.ry>0);
   const a=field.angle*Math.PI/180,c=Math.cos(a),s=Math.sin(a),n=Math.ceil(Math.max(field.rx,field.ry));
   for(let y=Math.floor(field.y)-n;y<=Math.ceil(field.y)+n;y++){
    for(let x=Math.floor(field.x)-n;x<=Math.ceil(field.x)+n;x++){
     const dx=x-field.x,dy=y-field.y;
     if(((dx*c+dy*s)/field.rx)**2+((-dx*s+dy*c)/field.ry)**2>1)continue;
     const key=y*frame.width+x;
     assert.ok(!occupied.has(key),series.id+' '+frame.src+' '+field.structure+' intersects '+occupied.get(key));
     occupied.set(key,field.structure);
    }
   }
   assert.ok(![5037,5039,5047].includes(field.filter),'uncertain structure must remain a point');
   if(series.id==='cor')assert.notEqual(field.filter,5033);
   assert.ok(field.x-Math.max(field.rx,field.ry)>=0&&field.y-Math.max(field.rx,field.ry)>=0);
   assert.ok(field.x+Math.max(field.rx,field.ry)<frame.width&&field.y+Math.max(field.rx,field.ry)<frame.height);
  }
 }
 for(const id of [5010,5011,5012,5013])assert.ok(ids.has(id),series.id+' '+id);
 report[series.id]={frames,points,fields,structures:ids.size};
}
assert.equal(covered.size,55);
console.log('Head muscle coverage',report);

if(!process.env.PLAYWRIGHT_IMPORT)process.exit(0);
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const page=await browser.newPage({viewport:{width:393,height:852},hasTouch:true});page.setDefaultTimeout(12000);
const web='https://appassets.androidplatform.net/assets/';
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'};
const errors=[];page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async route=>{
 const url=new URL(route.request().url());if(!url.href.startsWith(web))return route.abort();
 const path=resolve(root,decodeURIComponent(url.pathname.slice('/assets/'.length)));
 if(!path.startsWith(resolve(root)+sep))return route.abort();
 const body=await readFile(path).catch(()=>null);if(!body)errors.push(path);
 await route.fulfill({status:body?200:404,body:body??'',contentType:types[extname(path)]??'application/octet-stream'});
});
try{
 await page.goto(web+'brain.html');
 const menu=page.locator('dialog.anatomyDrawer');
 const openMuscles=async()=>{
  await page.getByRole('button',{name:'☰ Анатомия'}).click();
  await menu.getByRole('button',{name:'Мышцы',exact:true}).click();
 };
 await openMuscles();
 for(const g of muscleGroups)assert.ok(await menu.getByRole('switch',{name:g.name,exact:true}).isVisible());
 await menu.getByRole('button',{name:'Все мышцы головы и основания'}).click();
 const fields=page.locator('.screenLabels .headMuscleField');
 await fields.first().waitFor();
 assert.ok(await fields.first().getAttribute('fill')==='#CF9BFF');
 const go=async (series,index)=>{
  await page.locator('.panelHead select').selectOption(series);
  await page.locator('.paging input').fill(String(index));
  const src=manifest.series.find(s=>s.id===series).frames[index].src;
  await page.waitForFunction(src=>document.querySelector('.screenLabels')?.dataset.frame===src,src);
 };
 for(const [plane,index] of [['ax',110],['cor',52],['sag',45]]){
  await go(plane,index);
  assert.ok(await fields.count()>0);

 }
 await go('cor',52);
 await page.screenshot({path:'../head-muscle-preview.png'});
 await openMuscles();
 await menu.getByRole('button',{name:'Только точки мышц'}).click();
 assert.equal(await fields.count(),0);
 assert.ok(await page.locator('.screenLabels g[data-structure]').count()>0);
 await openMuscles();
 await menu.locator('.filterList').getByRole('button',{name:'Жевательные мышцы'}).click();
 await menu.getByRole('switch',{name:'Височная мышца',exact:true}).uncheck();
 await menu.getByRole('switch',{name:'Височная мышца',exact:true}).check();
 await menu.getByRole('button',{name:'Закрыть меню'}).click();
 assert.equal(await fields.count(),0);
 await page.getByRole('button',{name:'☰ Анатомия'}).click();
 await menu.getByRole('button',{name:'Черепные нервы',exact:true}).click();
 await menu.getByRole('button',{name:'Все нервы, ветви V, хиазма'}).click();
 await page.locator('.cranialNerveField').first().waitFor();
 assert.equal(await fields.count(),0);
 assert.deepEqual(errors,[]);
 console.log('PASS separate muscle groups, all planes, points/fields and independent nerves');
}finally{await browser.close()}
