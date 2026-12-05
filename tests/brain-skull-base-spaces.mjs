import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve,extname,sep} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const {withSkullBaseSpaces,skullSpaceGroups,skullSpaceIds,skullLateral,skullDetailVisible}=await import(new URL('skull-base-spaces.js','file://'+root));
const {setFieldOrientation}=await import(new URL('field-interaction.js','file://'+root));
const manifest=JSON.parse(await readFile(resolve(root,'brain-data.json')));
const original=JSON.parse(await readFile(resolve(root,'brain-labels.json')));
const regional=JSON.parse(await readFile(resolve(root,'brain-regional-masks.json')));
const slices={...original.slices};
for(const [id,s] of Object.entries(regional.slices)){let prev=slices[id]??{points:[],masks:[]};slices[id]={...prev,points:[...prev.points,...s.points],masks:[...prev.masks,...s.masks]}}
manifest.series.forEach(setFieldOrientation);
const data=withSkullBaseSpaces({...original,slices,filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri,...regional.filters]}},manifest.series);
const all=new Set();for(const g of skullSpaceGroups){assert.ok(data.filters.brain3dmri.some(f=>f.id===g.id));for(const id of g.parts){assert.ok(!all.has(id));all.add(id);assert.equal(data.filters.brain3dmri.find(f=>f.id===id).parent,g.id)}}
assert.equal(all.size,31);assert.equal(skullSpaceIds.size,35);
const coverage={};for(const s of manifest.series.filter(s=>['ax','cor','sag'].includes(s.id))){
 const seen=new Set(),parts=new Set();let count=0;
 for(const f of s.frames){
  const landmarks=data.slices[f.annotation]?.points??[];
  for(const p of landmarks.filter(p=>all.has(p.filter))){parts.add(p.filter);assert.ok(p.x>=0&&p.x<f.width&&p.y>=0&&p.y<f.height)}
  for(const r of data.skullSpaceFields[f.annotation]??[]){count++;seen.add(r.filter);
   assert.ok(r.polygon.length>=3);assert.ok(r.polygon.every(([x,y])=>x>=0&&x<f.width&&y>=0&&y<f.height));if(s.id!=='sag')assert.ok(r.polygon.every(([x,y])=>skullLateral(f,x,y)<=.00001));
  }
  for(const g of skullSpaceGroups){const active=new Set([g.id,...g.parts]);const id=g.parts[0];assert.equal(skullDetailVisible(id,new Set([id]),f,0,300),true);if(s.id==='ax'&&f.skullOverviewGroups.includes(g.id))assert.equal(skullDetailVisible(id,active,f,0,300),false);}
 }
 assert.ok([5300,5301,5302].every(id=>seen.has(id)));coverage[s.id]={fields:count,details:parts.size};
}
for(const id of all)assert.ok(Object.values(data.slices).some(s=>s.points.some(p=>p.filter===id)),'missing '+id);
console.log('Skull base coverage',coverage);
if(!process.env.PLAYWRIGHT_IMPORT)process.exit(0);
const {chromium}=await import(process.env.PLAYWRIGHT_IMPORT);
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});
const page=await browser.newPage({viewport:{width:393,height:852},hasTouch:true});page.setDefaultTimeout(15000);
const web='https://appassets.androidplatform.net/assets/',errors=[];
const types={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp'};
page.on('pageerror',e=>errors.push(e.message));
await page.route('**/*',async route=>{const url=new URL(route.request().url());if(!url.href.startsWith(web))return route.abort();const path=resolve(root,decodeURIComponent(url.pathname.slice('/assets/'.length)));if(!path.startsWith(resolve(root)+sep))return route.abort();const body=await readFile(path).catch(()=>null);if(!body)errors.push(path);await route.fulfill({status:body?200:404,body:body??'',contentType:types[extname(path)]??'application/octet-stream'});});
try{
 await page.goto(web+'brain.html');
 const menu=page.locator('dialog.anatomyDrawer');
 const open=async()=>{await page.getByRole('button',{name:'☰ Анатомия'}).click();await menu.getByRole('button',{name:'Пространства основания черепа',exact:true}).click()};
 await open();for(const g of skullSpaceGroups)assert.ok(await menu.getByRole('switch',{name:g.name,exact:true}).isVisible());
 await menu.getByRole('button',{name:'Все пространства подробно'}).click();
 const fields=page.locator('.screenLabels .skullSpaceField');await fields.first().waitFor();
 const go=async(series,index)=>{await page.locator('.panelHead select').selectOption(series);await page.locator('.paging input').fill(String(index));const src=manifest.series.find(s=>s.id===series).frames[index].src;await page.waitForFunction(src=>document.querySelector('.screenLabels')?.dataset.frame===src,src)};
 for(const [plane,index] of [['ax',90],['cor',55],['sag',14]]){await go(plane,index);assert.ok(await fields.count()>0);}
 await go('ax',100);await open();await menu.getByRole('button',{name:'Средняя черепная ямка',exact:true}).click();
 await menu.getByRole('button',{name:'Овальное отверстие · V3',exact:true}).click();
 await page.waitForFunction(()=>!document.querySelector('dialog.anatomyDrawer').open);
 assert.equal(await fields.count(),0);
 assert.deepEqual(errors,[]);
 console.log('Browser: separate category, all three planes, isolated detail OK');
}finally{await browser.close()}
