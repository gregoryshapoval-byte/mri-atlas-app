import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),url=name=>pathToFileURL(path.join(root,name)).href;
const {cases}=await import(url('prostate-real338-data.js'));
const {buildPrimaryCases,primaryGroups,piQualV2,volumeAndDensity,normalLink}=await import(url('prostate-primary-stage4.js'));
const {appendCaseScheme}=await import(url('case-schemes341.js'));
const items=buildPrimaryCases(cases);
assert.equal(items.length,25);
assert.equal(items.reduce((sum,c)=>sum+c.panels.length,0),66);
assert.equal(new Set(items.map(x=>x.id)).size,25);
assert.deepEqual(primaryGroups.map(g=>items.filter(c=>c.group===g[0]).length),[5,5,4,7,4]);
const src=items.filter(c=>c.group==='contrast');
assert.equal(src.reduce((sum,c)=>sum+c.panels.length,0),17);
const a=JSON.parse(fs.readFileSync(path.join(root,'prostate-stage4/ATTRIBUTION.json')));
for(const source of a){
 assert.equal(source.license,'CC BY 4.0');
 for(const f of [...source.panels,{file:source.original,sha256:source.original_sha256}]){
  assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,'prostate-stage4',f.file))).digest('hex'),f.sha256);
 }
}
const anatomy=JSON.parse(fs.readFileSync(path.join(root,'male-pelvis-mri-data.json')));
const ax=anatomy.series.find(s=>s.id==='312-contraste_');
for(const c of items){
 assert.ok(c.sign&&c.rule&&c.report&&c.source&&c.license);
 for(const p of c.panels){assert.ok(p.label);assert.ok(fs.existsSync(path.join(root,p.file)),p.file)}
 assert.ok(fs.existsSync(path.join(root,c.original)),c.original);
 assert.ok(ax.frames.some(f=>f.sourceFrame===c.normalFrame));
 assert.match(normalLink(c.normalFrame,c.id),/profile=prostate&returnCase=/);
}
const routes=JSON.parse(fs.readFileSync('release-inputs/search-routes.json'));
const {searchEntries}=await import(url('search252-data.js'));
for(const c of items)assert.ok(searchEntries.some(e=>e.url==='prostate-cancer.html?case338='+c.id+'#real338'),c.id);
const rules={};vm.runInNewContext(fs.readFileSync(path.join(root,'prostate-rules.js'),'utf8'),rules);
for(const zone of ['PZ','TZ'])for(const t2 of [1,2,3,4,5])for(const dwi of [1,2,3,4,5,'X'])for(const dce of ['+','-','X']){
 const score=dwi==='X'?(dce==='X'?null:t2===3&&dce==='+'?4:t2):zone==='PZ'?(dwi===3&&dce==='+'?4:dwi):t2===2&&dwi>=4?3:t2===3&&dwi===5?4:t2;
 assert.equal(rules.ProstateRules.assess({zone,t2,dwi,dce}).score,score);
 assert.equal(rules.ProstateRules.assess({zone,t2,dwi,dce,adequate:false}).score,null);
}
for(const t of [0,1,2,3,4])for(const w of [0,1,2,3,4])for(const d of ['+','-','X']){
 const expected=(t===4&&w===4)?(d==='-'?2:3):(t>=3&&w>=3)?2:(d==='+'&&Math.max(t,w)===4)?2:1;
 assert.equal(piQualV2(t,w,d),expected);
}
assert.equal(piQualV2(4,2,'+'),2);
assert.equal(piQualV2(4,2,'X'),1);
assert.equal(piQualV2(4,4,'-'),2);
assert.equal(piQualV2(4,4,'X'),3);
assert.equal(piQualV2(3,2,'+'),1);
assert.equal(piQualV2(5,4,'+'),null);
assert.equal(volumeAndDensity(40,50,50,10).volume,52);
assert.equal(volumeAndDensity(40,50,50,10).density,10/52);
assert.equal(volumeAndDensity(-1,50,50,10),null);
assert.equal(volumeAndDensity(40,50,50,NaN).density,null);
// Use the actual viewer script with a minimal DOM to exercise selection,
// paging, source scheme, exact calculator link and same-panel restoration.
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.style={};this.attrs={};this.listeners={};this.value='';this.classList={add(){}};this.ownerDocument=globalThis.document;}
 append(...n){this.children.push(...n)}
 insertAdjacentElement(pos,n){this.afterNode=n;}
 insertBefore(n,ref){const i=this.children.indexOf(ref);this.children.splice(i<0?0:i,0,n)}
 replaceChildren(...n){this.children=n}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){this.listeners[k]=v}
 querySelectorAll(tag){return this.children.flatMap(n=>typeof n==='object'?[...(n.tag===tag?[n]:[]),...n.querySelectorAll(tag)]:[])}
 querySelector(tag){return this.querySelectorAll(tag)[0]??null}
 get childElementCount(){return this.children.length}
 focus(){} scrollIntoView(){} showModal(){this.open=true} close(){this.open=false}
}
function mount(query=''){
 const els=new Map();
 const get=id=>{if(!els.has(id))els.set(id,new El());return els.get(id)};
 globalThis.document={createElement:t=>new El(t),createElementNS:(_,t)=>new El(t),getElementById:get,head:new El('head'),body:new El('body'),querySelector:()=>null};
 globalThis.location={search:query,hash:'#real338'};
 globalThis.requestAnimationFrame=fn=>fn();
 const q=get('primaryQuality');q.append(new El('select'),new El('select'),new El('select'),new El('output'));
 const v=get('primaryVolume');v.append(...Array.from({length:4},()=>new El('input')),new El('output'));
 return get;
}
let stored=new Map();globalThis.sessionStorage={getItem:k=>stored.get(k),setItem:(k,v)=>stored.set(k,v)};
let get=mount('?case338=dce-upgrade');
await import(url('prostate-primary-viewer.js')+'?test=1');
let section=get('prostateShortcuts').afterNode;
const selects=section.querySelectorAll('select'),sel=selects[0];assert.equal(sel.value,'dce-upgrade');
let stage=section.querySelectorAll('img')[0];assert.match(stage.src,/hamm-1.jpg$/);
let next=section.querySelectorAll('button').find(b=>b.attrs['aria-label']==='Следующая панель');next.onclick();assert.match(stage.src,/hamm-2.jpg$/);
for(const g of primaryGroups){
 const groupButton=section.querySelectorAll('button').find(b=>b.dataset.group===g[0]);groupButton.onclick();
 for(const c of items.filter(c=>c.group===g[0])){
  sel.value=c.id;sel.onchange();
  assert.equal(sel.value,c.id);assert.equal(stage.src,c.panels[0].file);
  assert.ok(section.querySelectorAll('figure').some(f=>f.className.includes('case-scheme')),c.id);
 }
}
get('calcExample').dataset.case='dce-upgrade';get('calcExample').onclick();assert.equal(sel.value,'dce-upgrade');
next.onclick();assert.match(stage.src,/hamm-2.jpg$/);
get=mount('?case338=dce-upgrade');
await import(url('prostate-primary-viewer.js')+'?test=2');
section=get('prostateShortcuts').afterNode;stage=section.querySelectorAll('img')[0];assert.match(stage.src,/hamm-2.jpg$/);
console.log('PASS 25 primary cases, 66 panels, 17 new MR panels, attribution hashes, all routes and schemes, 180 PI-RADS + 75 PI-QUAL combinations, volume/PSAD, UI selection/paging/return');
