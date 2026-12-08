import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../runtime-overrides/380/',import.meta.url);
const read=f=>fs.readFileSync(new URL(f,root),'utf8');
const {cases}=await import(new URL('shoulder-stage7-data.js',root));
const {scheme,rockwood,rockDiagram}=await import(new URL('shoulder-stage7-schemes.js',root));
const manifest=JSON.parse(fs.readFileSync(new URL('../release-inputs/current.json',import.meta.url)));
const search=JSON.parse(fs.readFileSync(new URL('../release-inputs/search-routes.json',import.meta.url)));
const guide=JSON.parse(read('shoulder-mri-anatomy146.json')).guideTargets;
const sourcePoints=new Set([1601,1604,1605]);
const paths=new Set();
for(const f of ['shoulder-stage7.html','shoulder-stage7.js','shoulder-stage7-data.js','shoulder-stage7-schemes.js'])assert(manifest.overrides.includes(f)&&manifest.additions.includes(f));
assert.equal(cases.length,21);assert.equal(new Set(cases.map(c=>c.id)).size,21);
assert.equal(cases.reduce((n,c)=>n+c.frames.length,0),76);
assert.deepEqual(rockwood.map(r=>r[0]),['I','II','III','IV','V','VI']);
assert.equal(new Set(rockwood.map((_,i)=>rockDiagram(i))).size,6);
assert(cases.find(c=>c.id==='hagl').frames.at(-1).caption.startsWith('Прямая МР-артрография'));
assert(cases.find(c=>c.id==='sas').frames.at(-1).caption.includes('после шва'));
for(const group of ['ac','capsule','bursae']){
 const href='shoulder-stage7.html?group='+group;
 assert(read('anatomy-regions.js').includes(href));
 assert(search.additions.some(x=>x.url===href));
}
for(const c of cases){
 assert((c.frames.length||c.id==='ac-inflammatory'&&c.reference)&&c.sign&&c.trap&&c.description&&c.conclusion&&scheme(c.scheme).endsWith('</svg>'));
 assert(search.additions.some(x=>x.url==='shoulder-stage7.html?case='+c.id));
 for(const f of c.frames){assert(f.src&&f.caption&&f.source);paths.add(f.src);if(f.normal)paths.add(f.normal.src)}
 for(const n of [...c.normals,...c.frames.flatMap(f=>f.normal?[f.normal]:[])]){
  paths.add(n.src);
  assert(n.series&&n.frame&&n.structure);
  assert(sourcePoints.has(n.structure)||guide[String(n.structure)]?.some(x=>x[0]===n.series&&x[1]===n.frame),JSON.stringify(n));
 }
}
assert.equal(paths.size,73);
// Optional verification against separately extracted base assets.
if(process.env.SHOULDER_FIXTURES){
 const base=process.env.SHOULDER_FIXTURES;
 const data=JSON.parse(fs.readFileSync(base+'/shoulder-mri-data.json','utf8'));
 const labels=JSON.parse(fs.readFileSync(base+'/shoulder-mri-labels.json','utf8'));
 const extra=JSON.parse(read('shoulder-mri-anatomy146.json'));
 for(const c of cases)for(const n of [...c.normals,...c.frames.flatMap(f=>f.normal?[f.normal]:[])]){
  const series=data.series.find(s=>s.id===n.series),frame=series?.frames.find(f=>f.sourceFrame===n.frame);
  assert.equal(frame?.src,n.src);
  const points=[...labels.slices[frame.annotation].points,...(extra.seriesSlices[n.series]?.[frame.annotation]?.points||[])];
  const regions=extra.seriesSlices[n.series]?.[frame.annotation]?.regions||[];
  assert([...points,...regions].some(p=>p.structure===n.structure),JSON.stringify(n));
 }
}
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.dataset={};this.textContent=''}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 setAttribute(k,v){this.attributes[k]=v}
 insertAdjacentHTML(_,html){this.html=html}
 querySelector(){return new Element('img')}
}
const E=Object.fromEntries(['groups','choices','viewer','diagram','report','closeZoom','zoom'].map(id=>[id,new Element(id)]));
globalThis.document={createElement:t=>new Element(t),getElementById:id=>E[id],head:new Element('head'),querySelectorAll:()=>[]};
globalThis.window={addEventListener:()=>{}};
globalThis.location={hash:'',search:'?group=bursae'};
globalThis.sessionStorage={getItem:()=>null,setItem:()=>{}};
const {normalUrl}=await import(new URL('shoulder-stage7.js',root));
assert.equal(E.viewer.children[0].textContent,cases.find(c=>c.group==='bursae').title);
const nav=()=>E.viewer.children.find(e=>e.className==='controls');
for(const g of [...E.groups.children]){
 g.onclick();
 for(const b of [...E.choices.children]){
  b.onclick();const c=cases.find(x=>x.title===b.textContent);
  assert.equal(E.viewer.children[0].textContent,c.title);
  assert.equal(E.diagram.html,scheme(c.scheme));
  if(!c.frames.length){assert(E.viewer.children.some(e=>e.textContent.includes('пока нет')));continue}
  for(let i=0;i<c.frames.length;i++){
   assert.equal(nav().children[1].textContent,(i+1)+' / '+c.frames.length);
   if(i<c.frames.length-1)nav().children[2].onclick();
  }
  assert(nav().children[2].disabled);
  if(c.scheme==='rockwood'){
   for(let i=0;i<6;i++){
    E.diagram.children.find(e=>e.className==='controls').children[i].onclick();
    assert.equal(E.diagram.html,rockDiagram(i));
   }
  }
 }
}
assert(normalUrl(cases.find(c=>c.id==='subscap').normals[0]).includes('structure=143103'));
console.log('Stage 7: 21 cards, 76 positions, 73 files, all groups and frame navigation, six Rockwood schemes, routes and normal links verified.');
