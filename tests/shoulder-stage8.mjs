import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../runtime-overrides/380/',import.meta.url);
const read=f=>fs.readFileSync(new URL(f,root),'utf8');
const {cases}=await import(new URL('shoulder-stage8-data.js',root));
const {scheme,cruess,cruessScheme}=await import(new URL('shoulder-stage8-schemes.js',root));
const manifest=JSON.parse(fs.readFileSync(new URL('../release-inputs/current.json',import.meta.url)));
const search=JSON.parse(fs.readFileSync(new URL('../release-inputs/search-routes.json',import.meta.url)));
const extra=JSON.parse(read('shoulder-mri-anatomy146.json'));
assert.equal(cases.length,18);assert.equal(new Set(cases.map(c=>c.id)).size,18);
assert.equal(cases.reduce((n,c)=>n+c.frames.length,0),60);
assert.deepEqual(cruess.map(c=>c[0]),['I','II','III','IV','V']);
assert.equal(new Set(cruess.map((_,i)=>cruessScheme(i))).size,5);
for(const f of ['shoulder-stage8.html','shoulder-stage8.js','shoulder-stage8-data.js','shoulder-stage8-schemes.js','menu-thumbs/shoulder-stage8.svg'])assert(manifest.overrides.includes(f)&&manifest.additions.includes(f));
for(const group of ['bone','nerve','arthritis']){
 const href='shoulder-stage8.html?group='+group;
 assert(read('anatomy-regions.js').includes(href));assert(search.additions.some(x=>x.url===href));
}
const paths=new Set();
for(const c of cases){
 assert(c.normals.length&&c.sign&&c.trap&&c.description&&c.conclusion&&c.reference);
 assert(scheme(c.scheme).endsWith('</svg>'));assert(!scheme(c.scheme).includes('undefined'));
 assert(search.additions.some(x=>x.url==='shoulder-stage8.html?case='+c.id));
 for(const f of c.frames){assert(f.src&&f.caption&&f.source&&f.url);paths.add(f.src);}
 for(const n of [...c.normals,...c.frames.flatMap(f=>f.normal?[f.normal]:[])]){
  paths.add(n.src);assert(extra.guideTargets[String(n.structure)]?.some(x=>x[0]===n.series&&x[1]===n.frame),JSON.stringify(n));
 }
}
if(process.env.SHOULDER_FIXTURES){
 const base=process.env.SHOULDER_FIXTURES;
 for(const file of paths)assert(fs.existsSync(base+'/'+file),file);
 const data=JSON.parse(fs.readFileSync(base+'/shoulder-mri-data.json','utf8'));
 const labels=JSON.parse(fs.readFileSync(base+'/shoulder-mri-labels.json','utf8'));
 for(const c of cases)for(const n of [...c.normals,...c.frames.flatMap(f=>f.normal?[f.normal]:[])]){
  const series=data.series.find(s=>s.id===n.series),frame=series?.frames.find(f=>f.sourceFrame===n.frame);
  assert.equal(frame?.src,n.src);
  const points=[...labels.slices[frame.annotation].points,...(extra.seriesSlices[n.series]?.[frame.annotation]?.points||[]),...(extra.seriesSlices[n.series]?.[frame.annotation]?.regions||[])];
  assert(points.some(p=>p.structure===n.structure),JSON.stringify(n));
 }
}
class Element{
 constructor(tag){this.tag=tag;this.dataset={};this.children=[];this.attributes={};this.textContent=''}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 setAttribute(k,v){this.attributes[k]=v}
 insertAdjacentHTML(_,html){this.html=html}
 querySelector(){return new Element('img')}
}
const E=Object.fromEntries(['groups','choices','viewer','diagram','report','closeZoom','zoom'].map(id=>[id,new Element(id)]));
globalThis.document={createElement:t=>new Element(t),getElementById:id=>E[id]};
globalThis.location={search:'?group=nerve'};globalThis.sessionStorage={getItem:()=>null,setItem:()=>{}};
const {normalUrl}=await import(new URL('shoulder-stage8.js',root));
assert.equal(E.viewer.children[0].textContent,cases.find(c=>c.group==='nerve').title);
const nav=()=>E.viewer.children.find(e=>e.className==='controls');
for(const g of [...E.groups.children]){
 g.onclick();
 for(const b of [...E.choices.children]){
  b.onclick();const c=cases.find(x=>x.title===b.textContent);
  assert.equal(E.viewer.children[0].textContent,c.title);
  const frames=c.frames.length?c.frames:c.normals;
  if(!c.frames.length)assert(E.viewer.children.some(e=>e.className==='notice'&&e.textContent.includes('не изображение патологии')));
  for(let i=0;i<frames.length;i++){
   assert.equal(nav().children[1].textContent,(i+1)+' / '+frames.length);
   if(c.group==='nerve'){assert.equal(E.viewer.children[2].className,'nerveWindow');assert.equal(nav().children.length,3)}
   else assert.equal(nav().children[3].disabled,!frames[i].normal);
   if(c.group!=='nerve'&&frames[i].normal){nav().children[3].onclick();assert(E.viewer.children.some(e=>e.className==='images compare'));nav().children[3].onclick();}
   if(i<frames.length-1)nav().children[2].onclick();
  }
  assert(nav().children[2].disabled);
  while(!nav().children[0].disabled)nav().children[0].onclick();
  if(c.id==='on')for(let i=0;i<5;i++){E.diagram.children.find(e=>e.className==='controls').children[i].onclick();assert.equal(E.diagram.html,cruessScheme(i));}
 }
}
assert(normalUrl(cases[0].normals[0]).includes('structure=146402'));
console.log('Stage 8: 18 cards, 60 clinical frames, '+paths.size+' unique image files, three groups, five Cruess schemes, links, comparisons and viewer logic passed.');
