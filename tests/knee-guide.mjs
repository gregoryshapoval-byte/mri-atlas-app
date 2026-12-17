import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../runtime-overrides/380/'+n,import.meta.url),'utf8');
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.style={setProperty(){}};this.dataset={};this.classList={add(){},remove(){}}}
 setAttribute(){} addEventListener(){} scrollIntoView(){}
 append(...ns){this.children.push(...ns)}
 prepend(n){this.children.unshift(n)}
 replaceChildren(...ns){this.children=ns}
 after(n){this.append(n)}
 querySelector(){return null}
 showModal(){this.open=true}
 close(){this.open=false}
 find(test){return this.children.flatMap(n=>[...(test(n)?[n]:[]),...(n.find?.(test)||[])])}
 byClass(c){return this.find(n=>n.className===c)}
}
const h=new Element('h1'),document={querySelector:()=>h,createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),body:new Element('body'),head:new Element('head'),getElementById:()=>null};
const saved=new Map(),storage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)};
const code=(read('quick-access.js')+'\n'+read('knee-quick.js')).replace(/^import .*$/gm,'').replace(/export /g,'');
const api=Function('document','localStorage','sessionStorage','history','location',code+'\nreturn {kneeHome,kneeHits,installKneeSchool,cases,groups:groups.map(organize)}')(document,storage,storage,{}, {hash:''});
const urls=new Set();
for(const g of api.groups){
 const paths=g.topics.flatMap(t=>t.rows);
 assert.deepEqual(new Set(paths),new Set([...g.items,...g.normal].map(r=>r.url)));
 paths.forEach(x=>urls.add(x));
 assert.match(g.action.url,/^knee-navigator.html\?zone=/);
}
assert.equal(urls.size,87);
assert.equal(api.groups.length,13);
assert.equal(api.kneeHits('УЦ колена')[0].url,'knee-navigator.html?school=1');
const host=new Element('main');
api.kneeHome(host);
assert.equal(host.byClass('kTop')[0].children.length,2);
const tiles=host.byClass('qGrid')[0].children;
assert.equal(tiles.length,12);
for(const tile of tiles){
 tile.onclick({});
 const dlg=document.body.children[0],count=dlg.byClass('qTopics')[0].children.length;
 for(let j=0;j<count;j++){
  const tileEntry=dlg.byClass('qTopics')[0].children[j];
  (tileEntry.className==='qFast'?tileEntry.children[1]:tileEntry).onclick();
  assert.ok(dlg.find(x=>x.href?.includes('knee-')).length);
  dlg.byClass('qHead')[0].children[0].onclick();
 }
 dlg.close();
}
const ids=Object.keys(api.cases);
assert.equal(ids.length,72);
api.installKneeSchool(ids.map(id=>({id,sign:'Признак',trap:'Ловушка'})));
const choose=()=>h.find(x=>x.dataset?.id);
const click=label=>h.find(n=>n.textContent?.includes(label)&&n.tag==='button')[0].onclick();
h.byClass('ksGrid')[0].children[0].onclick();
const first=api.groups[0].items[0].url.split('#case=').at(-1);
choose().find(b=>b.dataset.id!==first).onclick();
click('Все темы');click('Повторить ошибки');
assert.equal(choose().length,3);
choose().find(b=>b.dataset.id===first).onclick();
click('К темам');
assert.equal(h.find(n=>n.textContent?.includes('Повторить ошибки')).length,0);
const done=new Set([first]);
for(let i=0;i<api.groups.length;i++){
 h.byClass('ksGrid')[0].children[i].onclick();
 while(true){
  const options=choose();assert.equal(options.length,3);
  const src=h.find(n=>n.tag==='img')[0].src;
  const right=options.find(n=>api.cases[n.dataset.id].file===src);
  assert.ok(right);assert.equal(options.filter(n=>api.cases[n.dataset.id].file===src).length,1);right.onclick();assert.equal(right.dataset.mark,'right');done.add(right.dataset.id);
  if(!h.find(n=>n.textContent?.includes('Следующий срез')).length)break;
  click('Следующий срез');
 }
 click('К темам');
}
assert.equal(done.size,72);
console.log('Knee guide OK',urls.size,done.size);
