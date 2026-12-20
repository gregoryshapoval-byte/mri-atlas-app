import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {matchFindings,findingDestination} from '../runtime-overrides/380/finding-search.js';
import {pageExamples,showPageExample,showPair,hipIllustration22,hipReport22} from '../runtime-overrides/380/report-forms18.js';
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
for(const row of [...scenarios,...additional])try{check(row)}catch(e){errors.push([row[1],e.message.slice(0,128)])}
assert.deepEqual(errors,[]);
// Exercise the asynchronous entry point, including changing the displayed pair.
document.querySelector=()=>null;
for(const [,,url,id] of additional){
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
console.log('MRIAtlas 2.2.1',scenarios.length+additional.length,'routes',pages.size,'pages. Result ranks:',[1,2,3].map(r=>ranks.filter(x=>x===r).length));
