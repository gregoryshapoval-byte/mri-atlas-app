import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'), imp=(f,s='')=>import(pathToFileURL(path.join(root,f)).href+s),read=f=>JSON.parse(fs.readFileSync(path.join(root,f),'utf8'));
const {regions}=await imp('anatomy-regions.js'),{orbitsGroups,orbitsIcons,orbitsSectionIcons}=await imp('orbits-region-menu.js');
const {groups}=await imp('navigation238.js');
const orbit=regions.find(r=>r.id==='orbits');assert.ok(orbit&&!orbit.hiddenFromHome);assert.equal(regions.filter(r=>r.id==='orbits').length,1);assert.ok(fs.existsSync(path.join(root,orbit.homeThumb)));
const urls=orbitsGroups.flatMap(g=>g.urls);
assert.equal(urls.length,35);assert.equal(new Set(urls).size,35);assert.deepEqual([...urls].sort(),orbit.items.map(x=>x.url).sort());
for(const r of ['brain','face-neck'])assert.ok(regions.find(x=>x.id===r).items.some(i=>i.url==='region.html?area=orbits'&&i.contentKind==='reference'));
for(const i of orbit.items){assert.ok(groups.some(g=>g.id===i.contentKind));assert.ok(fs.existsSync(path.join(root,i.url.split('?')[0])));assert.ok(orbitsIcons[orbitsSectionIcons.get(i.url)]);}
const {modules}=await imp('clinical254-data.js'),features=modules['orbits-optic'].features;
for(const feature of features)assert.ok(urls.includes('orbits-optic.html?focus254='+feature.id));
const {orbitProfiles}=await imp('orbits-anatomy-profiles.js'),{orbitalGroups,orbitalIds,orbitSelection,orbitalPlaneFrame,orbitMarkerVisible,orbitPointVisible}=await imp('orbits-menu.js');
const {withRegionalMasks}=await imp('brain-anatomy-data.js'),{setFieldOrientation}=await imp('field-interaction.js');
const manifest=read('brain-data.json');manifest.series.forEach(setFieldOrientation);
const data=await withRegionalMasks(read('brain-labels.json'),manifest.series,async f=>read(f));
const expected=([{id:'all',name:'Все структуры орбит'},...orbitalGroups.map(([id,name])=>({id,name})),...[...orbitalIds].filter(id=>!orbitalGroups.some(g=>g[0]===id)).map(id=>({id,name:data.filters.brain3dmri.find(f=>f.id===id).name}))]).map(p=>({...p,planes:Object.fromEntries(data.searchSeries.flatMap(s=>{const t=orbitalPlaneFrame(data,s,orbitSelection(String(p.id)));return t?[[s.id,{frame:t.index+1,src:s.frames[t.index].src}]]:[]}))}));
if(process.argv.includes('--write-profiles')){
 fs.writeFileSync('runtime-overrides/380/orbits-anatomy-profiles.js','// Generated from verified source landmarks, never mirrored or extrapolated.\nexport const orbitProfiles='+JSON.stringify(expected,null,2)+';\n');
}else assert.deepEqual(orbitProfiles,expected);
assert.equal(expected.length,44);
let links=0,duplicates=0,total=0;
for(const p of expected){assert.ok(Object.keys(p.planes).length);for(const [plane,info]of Object.entries(p.planes)){const s=data.searchSeries.find(s=>s.id===plane),f=s.frames[info.frame-1];assert.equal(info.src,f.src);assert.ok(data.slices[f.annotation].points.some(q=>orbitSelection(String(p.id)).includes(q.filter)));assert.ok(fs.existsSync(path.join(root,info.src)));links++;}}
for(const s of data.searchSeries)for(const f of s.frames){const points=data.slices[f.annotation]?.points??[];for(const p of points.filter(x=>x.orbital)){
 total++;if(orbitPointVisible(p,f,orbitalIds)&&!orbitMarkerVisible(p,f,orbitalIds,points)){duplicates++;assert.ok(orbitMarkerVisible(p,f,new Set([p.filter]),points));}
}}
assert.equal(total,882);assert.ok(duplicates>0);assert.equal(orbitSelection('999999'),null);assert.equal(orbitSelection('all').length,43);
class E{constructor(tag='div'){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.attributes={};this.classes=new Set();this.classList={add:x=>this.classes.add(x),contains:x=>this.classes.has(x)};this.value='';this.isConnected=true;}append(...x){this.children.push(...x)}replaceChildren(...x){this.children=x}addEventListener(n,f){this.listeners[n]=f}setAttribute(k,v){this.attributes[k]=v}get textContent(){return(this.text??'')+this.children.map(c=>c.textContent??'').join('')}set textContent(v){this.text=v;this.children=[]}}
const walk=e=>[e,...e.children.flatMap(walk)],memory=new Map();
const setup=area=>{const m=new Map(['#cards','#moduleSearch','#sectionCount','#noModules','#heading','#regionDescription','#regionImage','#crumb'].map(i=>[i,new E()]));globalThis.location={search:'?area='+area,hash:''};globalThis.sessionStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};globalThis.document={body:new E('body'),querySelector:s=>m.get(s),createElement:t=>new E(t)};return m;};
const e=setup('orbits');await imp('regions.js','?orbits-test');const host=e.get('#cards'),search=e.get('#moduleSearch');
assert.equal(host.children.length,12);assert.deepEqual(walk(host).filter(e=>e.tagName==='a').map(e=>e.href),urls);assert.ok(e.get('#regionImage').src.startsWith('data:image/svg+xml,'));
const sections=host.children.filter(x=>x.tagName==='details');assert.equal(sections.length,6);for(const x of sections.slice(0,2)){x.open=true;x.listeners.toggle();}
search.value='слезной железы';search.listeners.input();assert.ok(walk(host).some(e=>e.href?.endsWith('focus254=lacrimal')));
search.value='';search.listeners.input();assert.equal(host.children.filter(x=>x.tagName==='details'&&x.open).length,2);
const f=setup('face-neck');await imp('regions.js','?orbits-face');assert.ok(walk(f.get('#cards')).some(e=>e.href==='region.html?area=orbits'));assert.ok(walk(f.get('#cards')).some(e=>e.href==='orbits-optic.html'));
delete globalThis.document;
console.log('PASS orbit menu: 12 rows, 35 unique routes, 12 prior clinical topics, 44 anatomy profiles, '+links+' actual source-plane links, '+total+' source markers; '+duplicates+' redundant markers hidden only in group view');
