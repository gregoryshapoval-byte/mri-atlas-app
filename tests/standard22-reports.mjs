import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {pageExamples,arcoExample,forms} from '../runtime-overrides/380/report-forms18.js';
import {examples} from '../runtime-overrides/380/casebook421.js';
import {lessons426} from '../runtime-overrides/380/lessons426.js';
import {reportGroups} from '../runtime-overrides/380/console-work.js';
import {examplePages} from '../runtime-overrides/380/examples-entry421.js';
import {hipPages} from '../build/runtime-assets/hip275-data.js';
const pages = readdirSync(new URL('../build/runtime-assets/', import.meta.url)).filter(p=>p.endsWith('.html')).map(p=>p.slice(0,-5));
const lessons=pages.flatMap(lessons426);
assert.equal(lessons.length,105);
const rows=[...forms,...examples,...lessons], all=new Set(rows.map(r=>r.id));
const used=new Set();
let count=0,placements=0;
for(const page of pages){
 const list=pageExamples(page);
 if(!list.length)continue;
 count++;placements+=list.length;
 assert(list.length>=2,page);
 assert.equal(new Set(list.map(r=>r.id)).size,list.length,page);
 assert.equal(new Set(list.map(r=>r.title)).size,list.length,page);
 for(const r of list){
  assert(r.description.trim().length>40&&r.conclusion.trim().length>8,r.id);
  assert(!/\[|\]|_{2,}|…|\.\.\.|выберите|укажите|заполните|undefined/i.test(r.description+r.conclusion),r.id);
  if(r.id.startsWith('topic426-'))assert.equal(r.sourceKind,'teaching');
  used.add(r.id);
 }
}
assert.deepEqual(used,all);
assert.equal(count,examplePages.size+2);
for(const [group,ids] of Object.entries(reportGroups)){
 assert(ids.length>=2,group);
 assert.equal(new Set(ids).size,ids.length);
 assert(ids.every(id=>all.has(id)),group);
}
const stages=['v22-135','v22-136','v22-137','collapse','v22-138','arco-no-depth'];
for(const [i,{id}] of hipPages.osteonecrosis.photos.slice(0,6).entries()){
 const q=new URLSearchParams({case275:id});
 for(const key of [arcoExample('',q),arcoExample('#case275-'+id,new URLSearchParams())]){
  assert.equal(key,stages[i]);
  assert(pageExamples('osteonecrosis').some(r=>r.id===key));
 }
}
for(const page of ['knee','hip','foot','shoulder','elbow'])assert(!pageExamples(page+'-arthritis').some(r=>r.id==='arth'));
assert.equal(pageExamples('spine-guide').find(x=>x.id==='v22-65').title,'Эпидуральный абсцесс');
console.log({count,placements,unique:used.size,groups:Object.keys(reportGroups).length});
