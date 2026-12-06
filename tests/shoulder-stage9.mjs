import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../runtime-overrides/380/',import.meta.url),read=f=>fs.readFileSync(new URL(f,root),'utf8');
const {cases}=await import(new URL('shoulder-stage9-data.js',root));
const {scheme}=await import(new URL('shoulder-stage9-schemes.js',root));
const manifest=JSON.parse(fs.readFileSync(new URL('../release-inputs/current.json',import.meta.url)));
const search=JSON.parse(fs.readFileSync(new URL('../release-inputs/search-routes.json',import.meta.url)));
const extra=JSON.parse(read('shoulder-mri-anatomy146.json'));
const groups=['sugaya','cuff','labrum','biceps','latarjet','complications'];
assert.equal(cases.length,24);assert.equal(new Set(cases.map(c=>c.id)).size,cases.length);
assert.equal(cases.filter(c=>c.group==='sugaya').length,5);
assert(cases.filter(c=>c.group==='sugaya').every(c=>c.frames.some(f=>f.src==='shoulder-stage9/sugaya-all.jpg')));
assert.equal(new Set(cases.filter(c=>c.group==='sugaya').map(c=>scheme(c.id))).size,5);
assert(read('anatomy-regions.js').includes('"url": "shoulder-stage9.html"'));
assert(read('shoulder-postop.html').includes('href="shoulder-stage9.html"'));
for(const group of groups)assert(search.additions.some(x=>x.url==='shoulder-stage9.html?group='+group));
const paths=new Set(),newFiles=new Set();
for(const f of ['shoulder-stage9.html','shoulder-stage9.js','shoulder-stage9-data.js','shoulder-stage9-schemes.js'])assert(manifest.overrides.includes(f)&&manifest.additions.includes(f));
for(const c of cases){
 assert(c.normals.length&&c.sign&&c.trap&&c.description&&c.conclusion&&c.reference);
 assert(scheme(c.scheme).endsWith('</svg>'));assert(!scheme(c.scheme).includes('undefined'));
 assert(search.additions.some(x=>x.url==='shoulder-stage9.html?case='+c.id));
 for(const f of c.frames){
  assert(f.src&&f.caption&&f.source&&f.url&&f.method);paths.add(f.src);
  if(f.src.startsWith('shoulder-stage9/')){newFiles.add(f.src);assert(manifest.overrides.includes(f.src)&&manifest.additions.includes(f.src));}
  if(f.normal)assert(f.method==='МРТ','Incorrect normal method: '+c.id);
  if(c.group==='latarjet')assert.equal(f.method,'КТ');
  if(c.group==='labrum')assert.equal(f.method,'МР-артрография');
 }
 for(const n of [...c.normals,...c.frames.flatMap(f=>f.normal?[f.normal]:[])]){
  paths.add(n.src);assert(extra.guideTargets[String(n.structure)]?.some(x=>x[0]===n.series&&x[1]===n.frame),JSON.stringify(n));
 }
}
assert.deepEqual([...newFiles].sort(),fs.readdirSync(new URL('shoulder-stage9/',root)).map(x=>'shoulder-stage9/'+x).sort());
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
 constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.textContent='';this.style={};this.value='100';this.listeners={};}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 setAttribute(k,v){this.attributes[k]=v}
 insertAdjacentHTML(_,html){this.html=html}
 addEventListener(k,fn){this.listeners[k]=fn}
 showModal(){this.open=true} close(){this.open=false;this.listeners.close?.()} focus(){}
}
const E=Object.fromEntries(['groups','choices','viewer','diagram','report','closeZoom','zoom','zoomImage','zoomRange','zoomView','zoomValue'].map(id=>[id,new Element(id)]));
globalThis.document={createElement:t=>new Element(t),getElementById:id=>E[id]};
globalThis.location={search:'?group=labrum'};globalThis.sessionStorage={getItem:()=>null,setItem:()=>{}};
const {normalUrl,comparisonFor}=await import(new URL('shoulder-stage9.js',root));
assert.equal(E.viewer.children[0].textContent,cases.find(c=>c.group==='labrum').title);
const nav=()=>E.viewer.children.find(e=>e.className==='controls');
for(const g of [...E.groups.children]){
 g.onclick();
 for(const b of [...E.choices.children]){
  b.onclick();const c=cases.find(x=>x.title===b.textContent);
  assert.equal(E.viewer.children[0].textContent,c.title);
  assert.equal(E.diagram.html,scheme(c.id));
  const frames=c.frames.length?c.frames:c.normals;
  if(!c.frames.length)assert(E.viewer.children.some(e=>e.className==='notice'&&e.textContent.includes('не патологический кадр')));
  for(let i=0;i<frames.length;i++){
   assert.equal(nav().children[1].textContent,(i+1)+' / '+frames.length);
   const ref=comparisonFor(c,frames[i],i);assert.equal(nav().children[3].disabled,!ref);
   if(ref){nav().children[3].onclick();assert(E.viewer.children.some(e=>e.className==='images compare'));nav().children[3].onclick();}
   const fig=E.viewer.children.find(e=>e.className==='images').children[0];
   fig.children[0].onclick();assert(E.zoom.open);assert.equal(E.zoomImage.src,frames[i].src);E.zoomRange.value='250';E.zoomRange.oninput();assert.equal(E.zoomImage.style.width,'250%');E.closeZoom.onclick();assert(!E.zoom.open);
   if(i<frames.length-1)nav().children[2].onclick();
  }
  assert(nav().children[2].disabled);
 }
}
assert(normalUrl(cases[0].normals[0]).includes('structure=9316'));
console.log('Stage 9: '+cases.length+' cards, '+cases.reduce((n,c)=>n+c.frames.length,0)+' clinical positions, '+paths.size+' image files incl. normal, '+newFiles.size+' new, all routes/points/frames/comparisons/zoom passed.');
