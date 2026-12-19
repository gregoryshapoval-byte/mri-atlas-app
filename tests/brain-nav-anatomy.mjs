import {externalBrainCases} from '../runtime-overrides/380/brain-nav-external-data.js';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {catalog} from '../runtime-overrides/380/brain-nav-anatomy-data.js';
import {chooseEntries,readSelection,anatomyURL,tumorPresets} from '../runtime-overrides/380/brain-nav-anatomy.js';
const read=p=>readFileSync(p,'utf8');
const manifest=JSON.parse(read('release-inputs/current.json'));
for(const f of ['brain-nav-anatomy.html','brain-nav-anatomy.js','brain-nav-anatomy-data.js'])assert.ok(manifest.additions.includes(f));
const searchRoutes=JSON.parse(read('release-inputs/search-routes.json'));
const registered=new Set([...searchRoutes.existing,...searchRoutes.additions].map(x=>x.url));
const source=read('runtime-overrides/380/neuro306-data.js');
const modules=JSON.parse(source.slice(source.indexOf('{'),source.indexOf('\n};')+2));
for(const [page,entries] of Object.entries(externalBrainCases)){assert.ok(modules[page]);modules[page].cases.push(...entries);}
const stage8=read('runtime-overrides/380/brain-stage8-console.js');
const derived={
 'neurofibromatosis/vestibular-bilateral':['neurofibromatosis/vestibular-bilateral.jpg','Аксиальная T1 после контраста · A–C'],
 'neurofibromatosis/optic-glioma':['neurofibromatosis/optic-glioma.jpg','Аксиальная T2 · глиома и отдельные очаги'],
 'nvc310/v-contact-fiesta':['nvc310/v-contact-fig1.png','FIESTA · аксиальная и корональная реконструкции'],
 'nvc310/stage8-viii':['temporal-bone/viii-conflict-ciss.webp','A · 3D CISS']
};
const nav=read('runtime-overrides/380/nav327.js');
const presets=Function('return '+nav.match(/const starts=(\{[^\n]+\});/)[1])();
for(const [id,query] of Object.entries(tumorPresets)){
 assert.ok(catalog.regions.some(r=>r.id===id));
 for(const [key,value] of new URLSearchParams(query)){
  assert.ok(Object.values(presets).some(p=>p[key.slice(2)]===value),query);
 }
}
const anatomy=JSON.parse(read('build/runtime-assets/brain-data.json'));
const targets=read('runtime-overrides/380/tumor-console.js');
const wm=read('runtime-overrides/380/white-matter-console.js');
assert.equal(catalog.regions.length,20);assert.equal(new Set(catalog.regions.map(r=>r.id)).size,20);
let total=0,previews=0;
for(const r of catalog.regions){
 assert.ok(r.blocks.length&&r.label);
 assert.equal(new Set(r.blocks.map(b=>b.pattern)).size,r.blocks.length);
 const u=new URL(anatomyURL(r,new Set([r.blocks[0].pattern])),'https://example.invalid/');
 assert.equal(u.searchParams.get('navRegion'),r.id);
 assert.equal(u.searchParams.get('navPatterns'),r.blocks[0].pattern);
 const f=anatomy.series.find(s=>s.id===r.normal.series)?.frames[(r.normal.frame||1)-1];
 assert.equal(f?.src,r.normal.image);
 if(r.normal.point){assert.ok([targets,wm].some(s=>s.includes(",'"+r.normal.series+"',"+(r.normal.frame-1)+","+r.normal.point+"]")),r.id);}
 const all=chooseEntries(r,new Set());assert.equal(all.length,new Set(all.map(e=>e.url)).size);
 for(const b of r.blocks){assert.ok(catalog.patterns[b.pattern]);const hits=chooseEntries(r,new Set([b.pattern]));assert.deepEqual(new Set(hits.map(e=>e.url)),new Set(b.entries.map(e=>e.url)));
  for(const e of b.entries){total++;
   const uri=new URL(e.url,'https://example.invalid/');
   assert.equal(uri.origin,'https://example.invalid');
   const page=uri.pathname.slice(1,-5).replace('brain-oncology-reference327','brain-oncology247');
   const id=uri.searchParams.get('case306');
   const entry=modules[page]?.cases.find(c=>c.id===id);
   assert.ok(registered.has(e.url)||entry,e.url);
   if(e.preview){previews++;if(e.derivedPreview){const d=derived[page+'/'+id];assert.deepEqual([e.preview,e.previewLabel],d);assert.ok(stage8.includes(id)&&stage8.includes(e.previewLabel));assert.ok(stage8.includes(e.preview)||page==='neurofibromatosis'&&stage8.includes("'neurofibromatosis/'+id+'.jpg'"));}else{const p=entry?.panels[(Number(uri.searchParams.get('panel306'))||1)-1];assert.equal(p?.file,e.preview);}}
   assert.ok(['case','compare','reference'].includes(e.type));
  }
 }
 const combined=chooseEntries(r,new Set(r.blocks.slice(0,2).map(b=>b.pattern)));
 assert.equal(combined.length,new Set(combined.map(e=>e.url)).size);
}
let state=readSelection(new URLSearchParams('region=pons&patterns=flair,enhance,invalid'));
assert.equal(state.region.id,'pons');assert.deepEqual([...state.active],['flair','enhance']);
assert.equal(readSelection(new URLSearchParams('region=invalid&patterns=flair')).active.size,0);
assert.ok(read('runtime-overrides/380/brain-oncology247.html').includes('href="brain-nav-anatomy.html">По анатомической локализации'));
assert.ok(read('runtime-overrides/380/brain.js').includes("'brain-nav-anatomy.html?'+q.toString()"));
console.log('PASS: 20 regions, '+total+' indexed or source-case links, '+previews+' exact source-panel previews, anatomy anchors, filtering, deduplication, URL state, manifest.');
