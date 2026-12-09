import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),r=n=>fs.readFileSync(path.join(root,n),'utf8'),imp=(f,s='')=>import(pathToFileURL(path.join(root,f)).href+s);
const {topics,credits,comparison}=await imp('optic-pathway-data.js'),{searchEntries}=await imp('search252-data.js');
assert.equal(topics.length,11);assert.equal(new Set(topics.map(t=>t.id)).size,11);assert.equal(comparison.length,5);
let paths=new Set(),count=0,clin=0;
for(const t of topics){
 assert(t.signs&&t.diff&&t.limit&&t.report&&t.conclusion);
 assert(searchEntries.some(e=>e.url==='optic-pathway.html?topic='+t.id));
 for(const f of t.frames){count++;assert(fs.existsSync(path.join(root,f.src)));assert(credits[f.credit]);assert(f.caption);assert(f.size.every(v=>v>0));
  for(const box of [f.panel,f.focus]){const [x,y,w,h]=box;assert(x>=0&&y>=0&&w>0&&h>0&&x+w<=1.000001&&y+h<=1.000001,t.id);}
  const [x,y,w,h]=f.focus,[px,py,pw,ph]=f.panel;assert(x>=px-.00001&&y>=py-.00001&&x+w<=px+pw+.00001&&y+h<=py+ph+.00001,t.id);
  if(f.credit!=='normal'){clin++;paths.add(f.src);assert(credits[f.credit].licenseUrl&&credits[f.credit].url);assert(f.src.startsWith('optic-cases/'));}
  else assert(f.orbit||f.point);
 }
}
assert.equal(count,24);assert.equal(clin,15);assert.equal(paths.size,6);assert.equal(topics.filter(t=>t.frames.length===0).length,3);
const {withRegionalMasks}=await imp('brain-anatomy-data.js'),{setFieldOrientation}=await imp('field-interaction.js');
const load=n=>JSON.parse(r(n)),m=load('brain-data.json');m.series.forEach(setFieldOrientation);
const data=await withRegionalMasks(load('brain-labels.json'),m.series,async n=>load(n));
for(const t of topics)for(const f of t.frames.filter(f=>f.credit==='normal')){const s=data.searchSeries.find(s=>s.id===f.plane),frame=s.frames[f.frame-1];assert.equal(frame.src,f.src);assert(data.slices[frame.annotation]?.points.some(p=>f.point?p.structure===f.point:p.filter===f.orbit));}
class E{constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.listeners={};this.value='';this.hidden=false;}append(...v){this.children.push(...v)}replaceChildren(...v){this.children=v;}setAttribute(k,v){this.attributes[k]=v;}addEventListener(k,v){this.listeners[k]=v;}}
const ids=['topic','topicTitle','viewer','image','normalLink','media','missing','count','prev','next','frameTitle','caption','credit','full','original','scheme','schemeLegend','signs','diff','limit','report','conclusion','comparison','sources'];
const nodes=Object.fromEntries(ids.map(i=>[i,new E(i)]));globalThis.document={getElementById:i=>nodes[i],createElement:t=>new E(t),createTextNode:t=>t};globalThis.Option=class{constructor(t,v){this.text=t;this.value=v}};
globalThis.location={search:'?topic=mog-pattern&frame=2'};let url;globalThis.history={replaceState:(_a,_b,u)=>url=u};
await imp('optic-pathway.js','?test');
assert.equal(nodes.count.textContent,'2 / 4');assert.match(nodes.normalLink.href,/returnOptic=mog-pattern&opticFrame=2$/);
const box=nodes.viewer.attributes.viewBox;nodes.full.onclick();assert.notEqual(nodes.viewer.attributes.viewBox,box);nodes.original.onclick();assert.equal(nodes.viewer.attributes.viewBox,'0 0 2892 2164');nodes.next.onclick();assert.equal(nodes.count.textContent,'3 / 4');assert.match(url,/frame=3/);
for(const t of topics){nodes.topic.value=t.id;nodes.topic.listeners.change();assert.equal(nodes.media.hidden,!t.frames.length);assert.equal(nodes.missing.hidden,!!t.frames.length);assert(nodes.scheme.innerHTML.includes('<text'));assert.equal(nodes.signs.textContent,t.signs);
 if(t.frames.length){assert.equal(nodes.count.textContent,'1 / '+t.frames.length);for(let i=1;i<t.frames.length;i++){nodes.next.onclick();assert.equal(nodes.image.attributes.href,t.frames[i].src);assert.match(nodes.normalLink.href,new RegExp('opticFrame='+String(i+1)+'$'));}}}
assert.match(r('brain.js'),/optic-pathway\.html\?topic=tracts&frame=/);assert.match(r('brain.js'),/optic-pathway\.html\?topic='\+optic\+'&frame=/);
assert.match(r('clinical254.js'),/Прицельные МР-примеры и разбор/);
console.log('PASS 11 topics, 24 reviewed positions (15 clinical / 9 normal), 6 original clinical files, 11 search links, exact normal anchors, toggles, all frame transitions, schematic and report.');
