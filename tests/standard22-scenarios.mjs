import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {matchFindings,findingDestination} from '../runtime-overrides/380/finding-search.js';
import {pageExamples,showPageExample,showPair,hipIllustration22,hipReport22} from '../runtime-overrides/380/report-forms18.js';
import {examplePages} from '../runtime-overrides/380/examples-entry421.js';
import {topics,frames} from '../runtime-overrides/380/focus21-data.js';
import {focusFrame,linkedReport} from '../runtime-overrides/380/console-work.js';

const scenarios=readFileSync(new URL('./standard22-scenarios.tsv',import.meta.url),'utf8').trim().split('\n').map(line=>line.split('\t'));
assert.equal(scenarios.length,100);
assert.equal(new Set(scenarios.map(r=>r[0])).size,19);
assert.equal(new Set(scenarios.map(r=>r[2])).size,100);
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={}}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 all(){return [this,...this.children.flatMap(n=>n instanceof Element?n.all():[])]}
 querySelector(s){return this.all().slice(1).find(n=>n.tag===s||s==='[data-illustration]'&&n.illustration)}
 setAttribute(name,value){this[name]=value}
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
for(const row of scenarios)try{check(row)}catch(e){errors.push([row[1],e.message.slice(0,128)])}
assert.deepEqual(errors,[]);
console.log('MRIAtlas 2.2',scenarios.length,'routes',pages.size,'pages. Result ranks:',[1,2,3].map(r=>ranks.filter(x=>x===r).length));
