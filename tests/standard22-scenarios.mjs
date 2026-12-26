import {runInNewContext} from 'node:vm';
import {diffusionCases} from '../build/runtime-assets/nav327-diffusion.js';
import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {matchFindings,findingDestination} from '../runtime-overrides/380/finding-search.js';
import {bindViewer221,pageExamples,showPageExample,showPair,hipIllustration22,hipReport22} from '../runtime-overrides/380/report-forms18.js';
import {examplePages,showPageExample as openExample} from '../runtime-overrides/380/examples-entry421.js';
import {topics,frames} from '../runtime-overrides/380/focus21-data.js';
import {focusFrame,linkedReport} from '../runtime-overrides/380/console-work.js';

import {kneeExamples} from '../runtime-overrides/380/knee-examples421.js';
const scenarios=readFileSync(new URL('./standard22-scenarios.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
assert.equal(scenarios.length,100);
assert.equal(new Set(scenarios.map(r=>r[0])).size,19);
assert.equal(new Set(scenarios.map(r=>r[2])).size,100);
const additional=readFileSync(new URL('./standard221-reports.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
assert.equal(additional.length,43);
assert.equal(new Set([...scenarios,...additional].map(r=>r[2])).size,143);
const viewers=readFileSync(new URL('./standard221-viewers.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
assert.equal(viewers.length,30);
const cases=[...scenarios,...additional,...viewers];
assert.equal(new Set(cases.map(([a,q,u])=>[a,q,u].join('|'))).size,173);
assert.equal(new Set(cases.map(r=>r[2])).size,171);
const read=name=>readFileSync(new URL('../build/runtime-assets/'+name,import.meta.url),'utf8');
function anatomy(loc,id){
 const hip=id==='normal:7428',name=hip?'hip-mri':'knee-mri';
 assert.equal(loc.pathname.split('/').pop(),hip?'hip-soft.html':'knee-mri.html');
 if(hip){
  assert.equal(loc.hash,'#plexus');
  assert.match(read('hip-soft.html'),/plexus:\[7428\]/);
  assert.match(read('hip-soft.html'),/bridge\(key\);normal\(/);
 }else{
  assert.equal(loc.searchParams.get('structure'),'7450');
  assert.equal(loc.searchParams.get('series'),'652-contraste_dp');
  assert.equal(loc.searchParams.get('frame'),'26');
 }
 const {series}=JSON.parse(read(name+'-data.json'));
 const {slices}=JSON.parse(read(name+'-labels.json'));
 const planes=hip?['632-contraste_dpfs','633-contraste_dpfs','634-contraste_dpfs']:[loc.searchParams.get('series')];
 for(const sid of planes){
  const frames=series.find(s=>s.id===sid).frames.filter(f=>hip||f.sourceFrame===26);
  const hits=frames.filter(f=>slices[f.annotation].points.some(p=>p.structure===(hip?7428:7450)));
  assert(hits.length,sid);
  for(const f of hits)assert(existsSync(new URL('../build/runtime-assets/'+f.src,import.meta.url)));
 }
}
function diffusion(){
 const source=read('nav327.js');
 const code=source.slice(source.indexOf('const diffusionReports221='),source.indexOf('function diffusionCard('));
 const {render,map}=runInNewContext(code+'\n;({render:diffusionPair221,map:diffusionReports221})',{
  make:(tag,text)=>Object.assign(new Element(tag),{textContent:text})
 });
 assert.equal(map.size,19);
 assert.deepEqual(new Set(map.keys()),new Set(diffusionCases.map(x=>x.example.id)));
 assert.match(source,/appendCasePanels\(box, example, \[\]\);\s+diffusionPair221\(box,example\)/);
 for(const answer of ['low','not-low','']){
  const rows=diffusionCases.filter(c=>!answer||c.adcAnswer===answer);
  assert(rows.length>2);
  for(const {example:e} of rows){
   const el=new Element('section');
   render(el,e);
   const detail=el.querySelector('details');
   assert.equal(detail.dataset.diffusionReport,e.id);
   assert.match(e.source,/^https:/);
   for(const p of e.panels)assert(existsSync(new URL('../build/runtime-assets/'+p.file,import.meta.url)),p.file);
   for(const key of ['description','conclusion']){
    const fields=detail.all().filter(n=>n.dataset.section===key);
    assert.equal(fields.length,1);assert(fields[0].textContent.length>20);
   }
  }
 }
 assert.match(map.get('mets-kiyose-fig5b')[1],/ограничения диффузии нет/);
 assert.match(map.get('mets-kiyose-fig5c')[1],/с ограничением диффузии/);
 assert.match(map.get('epidermoid-alosaimi-fig2')[0],/левом мостомозжечковом.*ИКД.*ликвора/);
 assert.match(map.get('stage5-hematoma')[0],/правой лобной доли и базальных ядер/);
 const blank=new Element('section');render(blank,{id:'unknown'});assert.equal(blank.children.length,0);
}
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={}}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 all(){return [this,...this.children.flatMap(n=>n instanceof Element?n.all():[])]}
 querySelector(s){return this.all().slice(1).find(n=>n.tag===s||s==='[data-illustration]'&&n.illustration)}
 setAttribute(name,value){this[name]=value}
 removeAttribute(name){delete this[name]}
 focus(){}
 get childElementCount(){return this.children.length}
 prepend(...nodes){this.children.unshift(...nodes)}
 closest(){return null}
 showModal(){this.open=true}
}
globalThis.document={createElement:t=>new Element(t),body:new Element('body')};
globalThis.Option=class {};
const pages=new Set(),ranks=[],errors=[];
function check([area,query,link,id]){
 for(const region of ['',area]){
  const {rows,signs}=matchFindings(query,region);
  const rank=rows.findIndex(row=>row.area===area&&findingDestination(row,signs)===link);
  assert(rank>=0&&rank<3,'missing or below third result');
  if(!region)ranks.push(rank+1);
  assert.equal(matchFindings('нет '+query,region).rows.length,0);
 }
 const loc=globalThis.location=new URL(link,'https://appassets.androidplatform.net/assets/');
 const page=loc.pathname.split('/').pop().split('.')[0];
 pages.add(page);
 assert(existsSync(new URL('../build/runtime-assets/'+page+'.html',import.meta.url)),page);
 if(id.startsWith('normal:'))return anatomy(loc,id);
 if(id==='diffusion327'){
  assert.equal(loc.searchParams.get('openDwi21'),'1');
  return diffusion();
 }
 let root=new Element('div'),key=id,description,conclusion;
 if(page==='focus21'){
  const topic=topics[loc.searchParams.get('topic')];
  const shot=loc.searchParams.get('shot')||topic.frames[0];
  assert(topic.frames.includes(shot));
  const file=frames[shot].file;
  assert(existsSync(new URL('../build/runtime-assets/'+file,import.meta.url)),file);
  const row=linkedReport(focusFrame(topic.area+'/'+topic.key,file,shot),0);
  assert.equal(row.id,id);
  ({description,conclusion}=row);
  showPair(root,row);
 }else if(page==='hip-soft'){
  assert.equal(loc.searchParams.get('case421'),id);
  assert.equal(loc.hash,'#'+id);
  const body=new Element('div');body.illustration=true;root.append(body);
  hipReport22(root,id,true,'');
  key='hip22-'+id;
  [description,conclusion]=hipIllustration22[id];
 }else{
  assert(examplePages.has(page));
  const row=pageExamples(page).find(x=>x.id===id);
  assert(row,'example missing');
  ({description,conclusion}=row);
  document.body.replaceChildren();
  showPageExample(page,new Element('button'));
  root=document.body.querySelector('dialog');
  assert(root.open);
 }
 if(page!=='hip-soft')assert.equal(root.all().find(n=>n.dataset.example)?.dataset.example,id);
 const compare=root.all().filter(n=>n.dataset.differential);
 assert.equal(compare.length,1);
 assert.equal(compare[0].dataset.differential,key);
 assert.match(compare[0].querySelector('a').href,/^https:\/\//);
 for(const [section,value] of Object.entries({description,conclusion})){
  const fields=root.all().filter(n=>n.dataset.section===section);
  assert.equal(fields.length,1);
  assert.equal((fields[0].querySelector('p')||fields[0]).textContent,value);
  assert(value.trim().length>10&&!/___|undefined/.test(value));
 }
}
for(const row of cases)try{check(row)}catch(e){errors.push([row[1],e.message.slice(0,128)])}
assert.deepEqual(errors,[]);
// Exercise the asynchronous entry point, including changing the displayed pair.
document.querySelector=()=>null;
for(const [,,url,id] of [...additional,...viewers]){
 if(/^(normal:|frame22:|diffusion327)/.test(id))continue;
 globalThis.location=new URL(url,'https://appassets.androidplatform.net/assets/');
 const page=location.pathname.split('/').pop().split('.')[0];
 document.body.replaceChildren();
 const button=new Element('button');
 button.isConnected=true;
 await openExample(page,button);
 const root=document.body.querySelector('dialog'),rows=pageExamples(page);
 assert(root?.open&&button['aria-busy']===undefined,url);
 const select=root.querySelector('select');
 assert.equal(select.value,id,url);
 const index=rows.findIndex(x=>x.id===id);
 for(const i of [(index+1)%rows.length,index]){
  select.selectedIndex=i;
  select.onchange();
  assert.equal(root.all().find(n=>n.dataset.example)?.dataset.example,rows[i].id,url);
  assert.equal(root.all().find(n=>n.dataset.differential)?.dataset.differential,rows[i].id,url);
  for(const field of ['description','conclusion']){
   const parts=root.all().filter(n=>n.dataset.section===field);
   assert.equal(parts.length,1);
   assert.equal(parts[0].querySelector('p').textContent,rows[i][field],url);
  }
 }
}
// Simulate changes made by the viewers and the bone search return link.
function selected(address){
 globalThis.location=new URL(address,'https://appassets.androidplatform.net/assets/');
 document.body.replaceChildren();
 showPageExample(location.pathname.split('/').pop().split('.')[0],new Element('button'));
 return document.body.all().find(n=>n.dataset.example)?.dataset.example;
}
for(const [url,key] of [
 ['bone-marrow.html?focus252=edema&tab252=features&from=bones','sif'],
 ['bone-marrow.html?from=knee&focus252=focal&tab252=features','v221-marrow'],
 ['optic-pathway.html?topic=perineuritis&frame=1','v221-perioptic'],
 ['endometriosis.html?tab=cases&endocase=nerve-roots&frame=2','v221-roots'],
 ['rectal-post-treatment.html?scenario=postoperative&postCase=rec-02&frame=3&pair=0#cases','v221-recurrence'],
 ['prostate-cancer.html?case338=bcg-gp&frame=3#real338','v221-bcg'],
 ['prostate-cancer.html?case338=focal-prostatitis&frame=1#real338','v221-prostatitis'],
 ['ankle-tendons.html?case274=g16','foot-per'],
 ['shoulder-stage7.html?case=oa&frame=1','v22-115']
])assert.equal(selected(url),key,url);
for(const [url,stale] of [
 ['rectal-post-treatment.html?scenario=postoperative&postCase=rec-03&frame=3#cases','v221-recurrence'],
 ['prostate-cancer.html?case338=pz-cancer&frame=0#real338','v221-bcg'],
 ['endometriosis.html?tab=cases&endocase=nerve-sciatic','v221-roots'],
 ['ankle-tendons.html?case274=g16','v221-ach']
])assert.notEqual(selected(url),stale,url);
for(const [page,id,k] of [['knee','v221-zip','meniscus-zip-lateral'],['knee-navigator','v221-bucket','meniscus-bucket-handle']]){
 const row=pageExamples(page).find(x=>x.id===id);
 assert.deepEqual([row.description,row.conclusion],kneeExamples[k]);
}
for(const [page,first,second] of [
 ['spine-guide','v221-fragment','v221-scar'],
 ['rectal-post-treatment','v221-recurrence','v221-rect'],
 ['wrist-cartilage-atlas','v221-snac','v221-slac'],
 ['adrenals','v221-bleed','v221-pheo']
]){
 const ids=pageExamples(page).map(x=>x.id);
 assert(ids.includes(first)&&ids.indexOf(second)===ids.indexOf(first)+1,page);
}
// Feed successive live cards to the common button without changing the address.
// Some viewers retain the entry URL while they replace the rendered patient.
const cards=[];
document.querySelectorAll=selector=>selector==='[data-viewer221]'?cards:[];
const card=new Element('article');
card.isConnected=true;
cards.push(card);
const section=key=>document.body.all().find(n=>n.dataset.section===key)?.querySelector('p')?.textContent;
const live=(id,description,conclusion,normal=false)=>{
 bindViewer221(card,id,{title:id,description,conclusion},normal);
};
const shoulder='shoulder-stage8.html?case=distal&frame=0';
live('distal','Признаки компрессии в спиногленоидальной вырезке.','Денервация подостной мышцы.');
assert.equal(selected(shoulder),'supra');
live('plexus','Изменения нескольких мышц при поражении сплетения.','Мультифокальная денервация.');
assert.equal(selected(shoulder),'v221-plexus');
assert.equal(section('conclusion'),'Мультифокальная денервация.');
live('normal',null,null,true);
assert.equal(selected(shoulder),undefined);
assert.equal(section('conclusion'),undefined);
live('unknown','Новая неполная запись','[заключение]');
assert.equal(selected(shoulder),undefined);
card.isConnected=false;
assert.equal(selected(shoulder),'supra');
card.isConnected=true;
for(const [url,key] of [
 ['prostate-cancer.html?guide419=primaryVolume&case338=bcg-gp&frame=2#primaryVolume','v221-psad'],
 ['prostate-cancer.html?tab252=report&case338=bcg-gp&frame=0&guide419=primaryStaging#primaryStaging','v221-epe'],
 ['prostate-recurrence.html?guide419=assessment&case338=pirr-3#assessment','rr'],
 ['rectal-cancer.html?guide419=nodeTool&case252=emvi&frame=0#nodeTool','v221-nodes']
])assert.equal(selected(url),key,url);
for(const [page,list] of [
 ['ankle-tendons.html?case274=g10',[['g10','foot-ach'],['achilles-partial','v221-ach'],['g16','foot-per']]],
 ['prostate-cancer.html?case338=bcg-gp#real338',[['bcg-gp','v221-bcg'],['focal-prostatitis','v221-prostatitis']]],
 ['prostate-recurrence.html?case338=pirr-3#real338',[['pirr-3','v221-rr'],['rp-anastomosis','viewer221-prostate-recurrence-rp-anastomosis']]],
 ['endometriosis.html?tab=cases&endocase=nerve-roots',[['nerve-roots','v221-roots'],['nerve-sciatic','sci']]],
 ['orads-mri.html?ovcase=endo&guide419=score#real',[['endo','ov'],['other','viewer221-orads-mri-other']]],
 ['rectal-post-treatment.html?postCase=rec-02#cases',[['rec-02','v221-recurrence'],['rec-03','viewer221-rectal-post-treatment-rec-03']]]
]){
 for(const [id,key] of [...list,list[0]])for(const frame of [0,1]){
  const description='Описание выбранного случая '+id+' на кадре '+frame;
  const conclusion='Заключение выбранного случая '+id;
  live(id,description,conclusion);
  assert.equal(selected(page),key);
  assert.equal(section('description'),description);
  assert.equal(section('conclusion'),conclusion);
 }
}
cards.length=0;
// Execute the actual topic, forward/back, field-of-view and return-link handlers.
const dom=new Map();
const get=id=>{
 if(!dom.has(id)){
  const el=new Element('div');
  el.parentElement=new Element('section');
  el.isConnected=true;
  dom.set(id,el);
 }
 return dom.get(id);
};
Element.prototype.addEventListener=function(name,cb){this['on'+name]=cb};
Element.prototype.before=function(){};
Element.prototype.attachShadow=function(){return new Element('shadow')};
document.getElementById=get;
document.addEventListener=()=>{};
document.createTextNode=t=>t;
globalThis.history={state:{origin:'search'},replaceState(state,title,href){this.state=state;globalThis.location=new URL(href,location)}};
globalThis.location=new URL('https://local/optic-pathway.html?topic=optic-neuritis&frame=2&guide419=diff&desk18=diff#diff');
globalThis.window={addEventListener(){}};
await import('../build/runtime-assets/optic-pathway.js');
cards.push(get('topicTitle'));
const choose=id=>{get('topic').value=id;get('topic').onchange()};
const verifyOptic=key=>{
 const href=location.href;
 assert.equal(selected(href),key);
 assert.equal(section('description'),get('report').textContent);
 assert.equal(section('conclusion'),get('conclusion').textContent);
 assert.equal(new URL(get('normalLink').href,location).searchParams.get('opticFrame'),location.searchParams.get('frame'));
};
assert.match(get('report').textContent,/правого/);
verifyOptic('v221-optic');
get('next').onclick();get('full').onclick();verifyOptic('v221-optic');
get('prev').onclick();verifyOptic('v221-optic');
assert.equal(location.hash,'#diff');
assert.equal(location.searchParams.get('guide419'),'diff');
assert.equal(history.state.origin,'search');
choose('perineuritis');verifyOptic('v221-perioptic');
assert.equal(location.hash,'');
assert(!location.searchParams.has('guide419'));
for(let i=1;i<=3;i++){
 if(i>1)get('next').onclick();
 verifyOptic('v221-perioptic');
 assert.match(section('conclusion'),/двустороннему оптическому периневриту/);
 assert.doesNotMatch(section('description'),/левого|левосторонн/);
}
for(const id of ['mog-pattern','aqp4-pattern','ms-pattern']){
 choose(id);get('next').onclick();
 verifyOptic('viewer221-optic-pathway-'+id);
}
choose('nerve');
assert.equal(selected(location.href),undefined);
assert.match(get('conclusion').textContent,/не формируется/);
choose('optic-neuritis');verifyOptic('v221-optic');
const clinical=await import('./standard221-clinical.mjs');
clinical.orbits({choose,get,selected,section});
clinical.ankle();
clinical.prostate({Element,cards,selected,section});
cards.length=0;
// Exercise the real TFCC filter and pager with storage unavailable.
globalThis.location=new URL('https://local/wrist-clinical.html#central');
document.createElementNS=(_,tag)=>new Element(tag);
Element.prototype.add=function(option){this.append(option)};
Element.prototype.getAttribute=function(name){return this[name]};
const {mountTfccGallery}=await import('../build/runtime-assets/wrist-tfcc-gallery.js');
const gallery=new Element('article');
gallery.classList={add(){}};
const photos=['recess','central','fovea'].map(name=>{
 const a=new Element('article'),img=new Element('img'),b=new Element('button');
 img.src=name+'.webp';img.width=500;img.height=400;img.closest=()=>b;
 b.append(img);a.append(b);return a;
});
mountTfccGallery(gallery,photos,['recess','central','fovea'],'central','');
const filter=gallery.querySelector('select'),[prev,,next]=gallery.children[1].children;
assert.equal(gallery.dataset.activePhoto221,'recess');
filter.value='all';filter.onchange();next.onclick();
assert.equal(gallery.dataset.activePhoto221,'central');next.onclick();
assert.equal(gallery.dataset.activePhoto221,'fovea');
prev.onclick();assert.equal(gallery.dataset.activePhoto221,'central');
filter.value='1.5';filter.onchange();
assert.equal(gallery.dataset.activePhoto221,'');
assert(photos.every(p=>p.hidden));
filter.value='native';filter.onchange();
assert.equal(gallery.dataset.activePhoto221,'recess');
// All ankle cases use the same frame selector as the native buttons.
const {ankleTopics,newCases}=await import('../build/runtime-assets/ankle-console-data.js');
const {anklePages}=await import('../build/runtime-assets/ankle274-data.js');
const ankleSource=read('ankle274.js');
const selectCode=ankleSource.slice(ankleSource.indexOf('      selectReport=index=>'),ankleSource.indexOf('      selectReport(0);'));
let ankleCases=0,transitions=0;
for(const [page,groups] of Object.entries(ankleTopics)){
 const photos=[...anklePages[page].photos,...newCases[page]||[]];
 for(const [id,,conclusion,indices,title,orig=id] of groups.flatMap(x=>x[1])){
  const photo=photos.find(p=>p.id===orig);
  const panels=indices?indices.map(i=>photo.panels[i]):photo?.panels;
  const native=['Описание',conclusion],neutral={},description={replaceChildren(...nodes){
   this.children=nodes;neutral.parentNode=nodes.includes(neutral)?this:null;
  }};
  const sample={title,conclusion},card=new Element('article');
  const select=runInNewContext('let currentReport,selectReport;'+selectCode+'\n i=>{selectReport(i);return currentReport}',{
    card,panels,neutral,native,sample,description,bindViewer221,page,id,title,photo
  });
  const sequence=(panels||[null]).map((_,i)=>i);
  if(!sequence.length)sequence.push(0);
  for(const i of [...sequence,...sequence.reverse()]){
   const current=select(i),normal=!!panels?.[i]?.normal||['g6','synd-normal','deltoid-normal','spring-normal'].includes(id);
   assert.equal(card.viewerReport221.normal,normal,id);
   assert.equal(current===sample,!normal,id);
   assert.equal(card.viewerReport221.sample,current);
   if(normal)assert.equal(description.children[0],neutral);
   else if(description.children)assert.deepEqual(description.children,native);
   transitions++;
  }
  ankleCases++;
 }
}
assert.equal(ankleCases,78);
console.log('Ankle cases',ankleCases,'frame selections',transitions);
// Use the real gallery initializer. New cases must be registered before release.
const {cases:stressCases}=await import('../build/runtime-assets/stress269-data.js');
const manifest=JSON.parse(readFileSync(new URL('../release-inputs/current.json',import.meta.url)));
assert.equal(manifest.overrides.filter(f=>f==='stress269.js').length,1);
const stressNodes=new Map();
for(const c of stressCases){
 const n=new Element('article');
 n.id='case269-'+c.id;n.dataset.group269=c.group;n.scrollIntoView=()=>{};
 n.insertBefore=details=>n.append(details);
 n.closest=selector=>selector==='.case269'?n:null;
 stressNodes.set('#'+n.id,n);
}
const stressGallery=new Element('section');
stressGallery.isConnected=true;
stressGallery.querySelectorAll=()=>[...stressNodes.values()];
cards.splice(0,cards.length,stressGallery);
const stressFilters=new Element('div');
document.querySelector=selector=>selector==='#gallery269'?stressGallery:selector==='#filters269'?stressFilters:stressNodes.get(selector)||get(selector);
document.addEventListener=()=>{};
globalThis.requestAnimationFrame=cb=>cb();
const stressURL='stress-fractures.html?stress269=neck';
globalThis.location=new URL(stressURL,'https://local/');
await import('../build/runtime-assets/stress269.js');
assert.equal(selected(stressURL),'v221-neck');
const setFilter=group=>stressFilters.onclick({target:{closest:()=>({dataset:{filter269:group}})}});
setFilter('foot');
assert(!location.searchParams.has('stress269'));
assert.equal(selected(stressURL),undefined);
setFilter('all');
for(const c of stressCases){
 const node=stressNodes.get('#case269-'+c.id);
 stressGallery.onclick({target:node});
 assert.equal(location.searchParams.get('stress269'),c.id);
 const expected=c.id==='neck'?'v221-neck':'viewer221-stress-fractures-'+c.id;
 assert.equal(selected(stressURL),expected);
 for(const key of ['description','conclusion']){
  const content=node.all().find(n=>n.dataset.section===key)?.textContent;
  assert(content&&content.length>15,c.id);
  assert.equal(section(key),content);
  if(c.id==='acetabulum')assert.match(content,/крыше правой вертлужной|крыши правой вертлужной/);
  if(c.id==='neck')assert.match(content,/шейк[еи] правой бедренной/);
  if(c.id==='metatarsal')assert.match(content,/проксимальной трети диафиза IV/);
  if(c.id==='aff')assert.match(content,/левой бедренной/);
 }
}
console.log('Stress fracture gallery',stressCases.length);
console.log('MRIAtlas 2.2.1',cases.length,'routes',pages.size,'pages. Result ranks:',[1,2,3].map(r=>ranks.filter(x=>x===r).length));
