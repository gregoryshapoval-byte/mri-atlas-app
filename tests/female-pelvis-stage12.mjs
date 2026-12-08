import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),imp=n=>import(pathToFileURL(path.join(root,n)).href),json=n=>JSON.parse(fs.readFileSync(path.join(root,n)));
const {regions}=await imp('anatomy-regions.js');
const {femalePelvisGroups,femalePelvisSectionIcons,femalePelvisIcons,femalePelvisNodesUrl,withFemalePelvisOrigin}=await imp('female-pelvis-navigation.js');
const routes=regions.find(r=>r.id==='female-pelvis').items.map(i=>i.url);
const urls=femalePelvisGroups.flatMap(g=>g.urls);
assert.equal(routes.length,29);assert.equal(new Set(urls).size,29);assert.deepEqual([...urls].sort(),[...routes].sort());
for(const g of femalePelvisGroups)assert(femalePelvisIcons[g.icon]);
for(const u of urls){assert(femalePelvisIcons[femalePelvisSectionIcons.get(u)]);assert(fs.existsSync(path.join(root,u.split(/[?#]/)[0])));}
assert.equal(withFemalePelvisOrigin('peritoneum-spaces.html'),'peritoneum-spaces.html?pelvisOrigin=female&sex262=female');
assert.equal(withFemalePelvisOrigin('female-pelvis-clinical.html#cysts'),'female-pelvis-clinical.html?pelvisOrigin=female#cysts');
const {series}=json('female-pelvis-mri-data.json'),ann=json('female-pelvis-mri-labels.json'),extras=json('female-pelvis-mri-anatomy162.json');
for(const k of ['displayNames','shortNames','searchAliases','pointPresentation','seriesSlices'])ann[k]=extras[k];
ann.filters.pelvis.push(...extras.filters);
const {annotationSlice}=await imp('anatomy-regions-layer.js');
const {femalePelvisProfiles,indexFemalePelvisStructures,resolveFemalePelvisProfiles}=await imp('female-pelvis-profiles.js');
const index=indexFemalePelvisStructures(series,ann);
let frames=0,points=0,targets=0;
for(const s of series)for(const f of s.frames){
 frames++;assert.equal(crypto.createHash('sha256').update(fs.readFileSync(path.join(root,f.src))).digest('hex'),f.sha256);
 for(const p of annotationSlice(ann,s,f).points){assert(p.x>=0&&p.x<=f.width&&p.y>=0&&p.y<=f.height);points++;}
}
assert.equal(frames,116);
for(const item of index.values())for(const [id,entry] of item.planes){targets++;const s=series.find(s=>s.id===id);assert(annotationSlice(ann,s,s.frames.find(f=>f.sourceFrame===entry.target)).points.some(p=>p.structure===item.id));}
for(const profile of femalePelvisProfiles){const scope=resolveFemalePelvisProfiles(new Set([profile.id]),index);assert(scope.visible.size>0,profile.id);for(const id of profile.structures)assert(index.has(id),profile.id+': '+id);}
const nerves=resolveFemalePelvisProfiles(new Set(['nerves']),index);assert.deepEqual([...nerves.visible].sort(),[7428,7438,7449]);
const overview=resolveFemalePelvisProfiles(new Set(['overview']),index);assert.equal(overview.visible.size,index.size);
console.log({routes:routes.length,profiles:femalePelvisProfiles.length,frames,points,structures:index.size,targets});

class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.attributes={};this.classes=new Set();this.classList={add:x=>this.classes.add(x),contains:x=>this.classes.has(x)};this.value='';this.isConnected=true;}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 addEventListener(name,fn){this.listeners[name]=fn}
 setAttribute(key,value){this.attributes[key]=value}
 get textContent(){return (this.text??'')+this.children.map(c=>c.textContent??'').join('')}
 set textContent(value){this.text=value;this.children=[]}
}
const walk=e=>[e,...e.children.flatMap(walk)],memory=new Map();
const setup=area=>{
 const elements=new Map(['#cards','#moduleSearch','#sectionCount','#noModules','#heading','#regionDescription','#regionImage','#crumb'].map(id=>[id,new Element()]));
 globalThis.location={search:'?area='+area,hash:''};
 globalThis.sessionStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
 globalThis.document={body:new Element('body'),querySelector:s=>elements.get(s),createElement:t=>new Element(t)};
 return elements;
};

const el=setup('female-pelvis');await imp('regions.js');
const host=el.get('#cards'),search=el.get('#moduleSearch');
assert.equal(host.children.length,13);
assert(document.body.classes.has('brainAreaMenu'));
assert.deepEqual(walk(host).filter(e=>e.tagName==='a').map(a=>a.href),urls.map(withFemalePelvisOrigin));
assert.equal(host.children.filter(e=>e.tagName==='details').length,8);
for(const group of host.children.filter(e=>e.tagName==='details').slice(0,2)){group.open=true;group.listeners.toggle();}
assert.equal(JSON.parse(memory.get('mriatlas-female-pelvis-menu-v1')).groups.length,2);
search.value='эндометриоз';search.listeners.input();
assert.deepEqual(walk(host).filter(e=>e.tagName==='a').map(a=>a.href),[withFemalePelvisOrigin('endometriosis.html')]);
console.log('PASS female compact menu rendering, independent groups and local search');
