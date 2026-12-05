import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=async n=>JSON.parse(await readFile(resolve(root,n)));
const {withWhiteMatterMenu,whiteMatterIds,whiteMatterRoots,associationPalette,associationIds}=await import(new URL('white-matter-menu.js','file://'+root));
const {visibleRasterMasks}=await import(new URL('brain-mask-palette.js','file://'+root));
const [original,regional,refinements,manifest]=await Promise.all(['brain-labels.json','brain-regional-masks.json','brain-anatomy-refinements.json','brain-data.json'].map(read));
const slices={...original.slices};
for(const patch of [regional.slices,refinements.slices])for(const [id,s]of Object.entries(patch)){
 const old=slices[id]??{points:[],masks:[]};slices[id]={...old,points:[...old.points,...(s.points??[])],masks:[...old.masks,...(s.masks??[])]};
}
const veryOriginal=Object.values(slices).flatMap(s=>s.points).filter(p=>p.filter===1012);
const searchSeries=manifest.series.filter(s=>s.module==='brain3dmri');
const data=withWhiteMatterMenu({...original,slices,searchSeries,filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri,...regional.filters,...refinements.filters,{id:4455,name:'Глубокое белое вещество'}]},maskParts:regional.maskParts});
const fs=data.filters.brain3dmri;
assert.equal(whiteMatterRoots.length,6);
assert.equal(whiteMatterIds.size,50);
for(const id of whiteMatterIds)assert.equal(fs.filter(f=>f.id===id).length,1,'unique filter '+id);
assert.equal(associationPalette.length,7);
assert.equal(associationIds.length,12);
const points=searchSeries.flatMap(s=>s.frames.flatMap(f=>data.slices[f.annotation]?.points??[]));
const seen=new Set(points.map(p=>p.filter));
assert.ok(associationIds.every(id=>seen.has(id)));
for(const id of [5410,5411,5412,5413,5414,5415,5420,5421,5422,5423,5424,5425,5430,5431,5432,5433])assert.ok(seen.has(id),'missing '+id);
const nativeIds=new Set(searchSeries.flatMap(s=>s.frames.flatMap(f=>slices[f.annotation]?.points??[])).map(p=>p.id));
const migrated=points.filter(p=>associationIds.includes(p.filter));
assert.equal(migrated.length,veryOriginal.filter(p=>nativeIds.has(p.id)).length);
assert.ok(migrated.every(p=>p.filter===p.structure&&p.approximate));
const mask=Object.values(slices).flatMap(s=>s.masks).find(m=>m.filter===1012);
for(const {filter}of associationPalette){
 const result=visibleRasterMasks([mask],new Set([filter]),data.maskParts);assert.deepEqual(result[0].selected,[filter]);
}
for(const id of associationIds.filter(id=>!associationPalette.some(p=>p.filter===id)))assert.equal(visibleRasterMasks([mask],new Set([id]),data.maskParts).length,0);
assert.deepEqual(visibleRasterMasks([mask],new Set([1012]),data.maskParts),[mask]);
assert.equal(data.filters.brain3dmri.find(f=>f.id===4470).parent,5401);
assert.equal(data.filters.brain3dmri.find(f=>f.id===4460).parent,5400);
for(const s of searchSeries)for(const f of s.frames)assert.deepEqual(data.slices[f.annotation]?.masks,slices[f.annotation]?.masks);
console.log('White matter: 6 roots, 50 filters, 12 association labels (7 separable color classes); native masks preserved.');
