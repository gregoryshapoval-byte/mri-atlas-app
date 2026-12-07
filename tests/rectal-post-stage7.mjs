import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),url=n=>pathToFileURL(path.join(root,n)).href;
const {newCases,attribution}=await import(url('rectal-post-data.js'));
const {cases:old,sources}=await import(url('rectal-cases-data.js'));
const {addedCases,splitCases,normalPostLink}=await import(url('rectal-post-stage7-data.js'));
const {scenarios,comparisons}=await import(url('rectal-post-scenarios.js'));
const {reviewedLayout,pairsFor,defaultFrame,mountReviewed}=await import(url('rectal-post-panels338.js'));
const {responsePlan,restagingMRF,restagingNode,restagingEMVI,makeRestagingReport}=await import(url('rectal-post-stage7-rules.js'));
const {searchEntries}=await import(url('search252-data.js'));
const original=[...newCases.map(c=>({...c,file:'rectal-post-images/'+c.file,sourceInfo:attribution.find(a=>a.file===c.file)})),...old.filter(c=>c.tab==='response').map(c=>({...c,file:'rectal-cases/'+c.file,sourceInfo:{...sources[c.source],figure:c.figure}}))];
const all=[...original,...splitCases(original),...addedCases],byId=new Map(all.map(c=>[c.id,c]));
assert.equal(original.length,24);assert.equal(all.length,32);assert.equal(byId.size,32);
const hash=f=>createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
const credits=JSON.parse(fs.readFileSync(path.join(root,'rectal-stage7/ATTRIBUTION.json')));
assert.equal(credits.length,3);assert.equal(credits.reduce((s,x)=>s+x.layout.panels.length,0),34);
for(const c of credits){assert.equal(c.license,'CC BY 4.0');assert.equal(hash(c.file),c.layout.sha256)}
const anatomy=JSON.parse(fs.readFileSync(path.join(root,'male-pelvis-mri-data.json')));
let panels=0,pairs=0;
for(const c of all){
 const l=reviewedLayout(c);assert.ok(l.panels.length);assert.ok(fs.existsSync(path.join(root,c.file)),c.file);
 for(const p of l.panels){const [x,y,w,h]=p.box;assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=l.width&&y+h<=l.height,c.id)}
 assert.ok(defaultFrame(c)<l.panels.length,c.id);
 for(const [a,b] of pairsFor(c)){assert.ok(a!==b&&l.panels[a]&&l.panels[b],c.id);pairs++}panels+=l.panels.length;
 for(const plane of ['ax','sag','cor']){const q=new URL(normalPostLink(c,0,plane,'postoperative'),'https://atlas.test');const s=anatomy.series.find(x=>x.id===q.searchParams.get('series'));assert.ok(s.frames.some(f=>f.sourceFrame===+q.searchParams.get('frame')));assert.equal(q.searchParams.get('returnPostRectal'),c.id);assert.equal(q.searchParams.get('returnPostScenario'),'postoperative');assert.equal(q.searchParams.get('returnFrame'),'0')}
}
assert.match(reviewedLayout(byId.get('comp-04')).panels[0].label,/T2 SAG/);
assert.match(reviewedLayout(byId.get('comp-04')).panels[1].label,/T1 SAG после контраста/);
assert.match(reviewedLayout(byId.get('comp-05')).panels[1].label,/T2 AX/);
assert.equal(reviewedLayout(byId.get('ww-deposits')).panels.filter(p=>/гистолог|препарат|эндоскопия/i.test(p.label)).length,5);
for(const [s,scenario] of Object.entries(scenarios))for(const id of scenario.ids){assert.ok(byId.has(id));assert.ok(searchEntries.some(e=>e.url==='rectal-post-treatment.html?scenario='+s+'&postCase='+id+'#cases'),s+'/'+id)}
assert.equal(new Set(Object.values(scenarios).flatMap(x=>x.ids)).size,32);
for(const g of Object.values(comparisons))for(const [id,,indices] of g.items){assert.ok(byId.has(id));for(const i of indices)assert.ok(reviewedLayout(byId.get(id)).panels[i])}
for(const context of ['neo','postop','other'])for(const quality of ['adequate','limited',''])for(const response of ['near','minor','major','']){
 const p=responsePlan({context,quality,response});assert.equal(p.valid,context==='neo'&&quality==='adequate'&&!!response);assert.equal(p.allowT,p.valid&&['minor','major'].includes(response));
}
for(const context of ['neo','postop','other'])for(const source of ['tumour','emvi','irregular','smooth','stranding','bulky',''])for(const margin of ['','0','1','1.01','-1','x']){
 const expected=context==='neo'&&['tumour','emvi','irregular'].includes(source)&&['0','1','1.01'].includes(margin)?Number(margin)<=1?'ycMRF+':'ycMRF−':null;
 assert.equal(restagingMRF({context,source,margin}).status,expected);
}
for(const context of ['neo','postop','other'])for(const score of ['','0','1','2','3','4','5'])assert.equal(restagingEMVI(context,score),context==='neo'&&/^[0-4]$/.test(score)?+score>=3?'ycEMVI+':'ycEMVI−':null);
for(const station of ['mesorectal','obturator','internal','other'])for(const current of ['4.9','5','7','9']){
 const r=restagingNode({context:'neo',station,baseline:'8',current,visibility:'visible'});
 assert.equal(r.delta,+current-8);if(station==='mesorectal')assert.ok(r.text.includes(+current<5?'<5':'≥5'));else assert.ok(!r.text.includes('≥5 мм'));
}
assert.match(restagingNode({context:'neo',station:'obturator',visibility:'absent'}).text,/не утверждайте/);
const base={context:'neo',quality:'adequate',response:'near',ct:'ycT4b',source:'tumour',margin:'1',emvi:'3',station:'mesorectal',visibility:'visible',baseline:'8',current:'2.6'};
const draft=makeRestagingReport(base);assert.ok(!draft.includes('ycT4b'));assert.ok(draft.includes('ycMRF+')&&draft.includes('ycEMVI+'));assert.ok(makeRestagingReport({...base,response:'major'}).includes('ycT4b'));assert.equal(makeRestagingReport({...base,context:'postop'}),null);assert.equal(makeRestagingReport({...base,quality:'limited'}),null);
const html=fs.readFileSync(path.join(root,'rectal-post-treatment.html'),'utf8');for(const id of ['post7-context','post7-ct','post7-margin','post7-visibility','post7-draft','postScenarioSelect','caseSelect','zoom'])assert.ok(html.includes('id="'+id+'"'),id);
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.style={};this.attrs={};this.listeners={};this.value='';this.className='';this.ownerDocument=globalThis.document}
 append(...n){this.children.push(...n)}replaceChildren(...n){this.children=n}after(...n){this.afterNodes=n}replaceWith(n){this.replacement=n}cloneNode(){const n=new El(this.tag);n.textContent=this.textContent;return n}
 setAttribute(k,v){this.attrs[k]=v}addEventListener(k,v){(this.listeners[k]??=[]).push(v)}get childElementCount(){return this.children.length}
 querySelectorAll(t){return this.children.flatMap(x=>typeof x==='object'?[...(x.tag===t||t.startsWith('.')&&x.className.split(' ').includes(t.slice(1))?[x]:[]),...x.querySelectorAll(t)]:[])}
 querySelector(t){return this.querySelectorAll(t)[0]||null}showModal(){this.open=true}focus(){}scrollIntoView(){}
}
const els=new Map(),get=id=>{if(!els.has(id))els.set(id,new El());return els.get(id)};
globalThis.document={createElement:t=>new El(t),createElementNS:(_,t)=>new El(t),getElementById:get,querySelector:()=>null,head:new El(),activeElement:new El()};
for(const c of all){
 const old=new El('figure');old.append(new El('figcaption'));let frame,pair;
 const r=mountReviewed(c,old,{onChange:(f,p)=>{frame=f;pair=p}});
 assert.ok(r.gallery.querySelector('img').src===c.file);assert.ok(r.scheme,c.id);
 const next=r.gallery.querySelectorAll('button').find(b=>b.attrs['aria-label']==='Следующая панель');
 if(reviewedLayout(c).panels.length>1){next.onclick();assert.equal(frame,(defaultFrame(c)+1)%reviewedLayout(c).panels.length)}
 if(pairsFor(c).length){const label=pairsFor(c)[0][2],b=r.gallery.querySelectorAll('button').find(b=>b.textContent===label);b.onclick();assert.equal(pair,0);assert.equal(r.gallery.querySelectorAll('img').length,2)}
}
console.log('PASS stage 7: '+all.length+' cards, '+panels+' panel positions, '+pairs+' verified pair selections, 34 new panels, old routes, source hashes, 183 response/MRF/EMVI combinations + 18 node checks, nodal dynamics, guarded report, normal and viewer');
