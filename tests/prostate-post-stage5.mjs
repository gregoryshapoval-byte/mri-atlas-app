import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),url=n=>pathToFileURL(path.join(root,n)).href;
const {postCases,groups,caseLink,assessmentExample}=await import(url('prostate-post-stage5.js'));
const {assess}=await import(url('pirr258-core.js'));
const {searchEntries}=await import(url('search252-data.js'));
assert.equal(postCases.length,16);
assert.equal(postCases.reduce((n,c)=>n+c.panels.length,0),69);
assert.equal(postCases.filter(c=>!c.panels.length).length,0);
assert.equal(postCases.reduce((n,c)=>n+c.pairs.length,0),17);
assert.equal(new Set(postCases.map(c=>c.id)).size,16);
assert.deepEqual(groups.map(([id])=>postCases.filter(c=>c.group===id).length),[7,3,5,1]);
for(const c of postCases){
 assert.ok(c.scheme&&c.report&&c.sign&&c.tip&&c.source);
 for(const p of c.panels)assert.ok(fs.existsSync(path.join(root,p.file))&&p.label,p.file);
 for(const p of c.originals)assert.ok(fs.existsSync(path.join(root,p)),p);
 for(const [a,b] of c.pairs)assert.ok(a!==b&&c.panels[a]&&c.panels[b]);
 assert.ok(searchEntries.some(x=>x.url===caseLink(c)),caseLink(c));
}
const credits=JSON.parse(fs.readFileSync(path.join(root,'prostate-stage5/ATTRIBUTION.json')));
const hash=f=>createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
assert.equal(credits.flatMap(x=>x.panels).length,22);
for(const c of credits){assert.equal(hash(c.original),c.original_sha256);assert.equal(c.license,'CC BY 4.0');for(const p of c.panels)assert.equal(hash(p.file),p.sha256)}
for(const therapy of ['RP','RT'])for(let dwi=1;dwi<=5;dwi++)for(let dce=1;dce<=5;dce++)for(const sameFocus of [false,true]){
 const score=therapy==='RP'?dce+Number((dce===2||dce===3)&&dwi>=4&&sameFocus):dwi===4&&dce===4&&sameFocus?5:Math.max(dwi,dce);
 assert.equal(assess({therapy,dwi,dce,sameFocus,adequate:true}).score,score);
 assert.equal(assess({therapy,dwi,dce,sameFocus,adequate:false}).score,null);
}
assert.equal(assessmentExample('RP',1,5,true),null);
assert.equal(assessmentExample('RT',4,4,false),null);
assert.equal(assessmentExample('RT',4,4,true),'pirr-4');
assert.equal(assess({therapy:'other',dwi:5,dce:5,adequate:true}).score,null);
const recurrence=fs.readFileSync(path.join(root,'prostate-recurrence.html'),'utf8'),adt=fs.readFileSync(path.join(root,'prostate-adt.html'),'utf8');
for(const id of ['real338','assessment','criteria','scanning','report','evidence','differentFocus'])assert.ok(recurrence.includes('id="'+id+'"'));
assert.ok(adt.includes('id="before-after"')&&adt.includes('prostate-post-viewer.js')&&!adt.includes('pirr258.js'));
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.listeners={};this.value='';this.checked=false;this.className=''}
 append(...n){this.children.push(...n)}
 replaceChildren(...n){this.children=n}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){(this.listeners[k]??=[]).push(v)}
 fire(k){for(const fn of this.listeners[k]||[])fn()}
 querySelectorAll(tag){return this.children.flatMap(x=>typeof x==='object'?[...(x.tag===tag?[x]:[]),...x.querySelectorAll(tag)]:[])}
 focus(){} scrollIntoView(){} showModal(){this.open=true} close(){this.open=false}
}
const storage=new Map();globalThis.sessionStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
function mount(name,query){
 const els=new Map();const get=id=>{if(!els.has(id))els.set(id,new El());return els.get(id)};
 globalThis.document={createElement:t=>new El(t),getElementById:id=>name==='prostate-adt.html'&&id==='post5Example'?null:get(id),body:new El('body'),activeElement:new El(),querySelectorAll:()=>[]};
 globalThis.location={pathname:'/'+name,search:query};
 return get;
}
let get=mount('prostate-recurrence.html','?case338=pirr-6');
get('therapy').value='RP';get('dwi').value='3';get('dce').value='4';get('adequate').checked=true;
await import(url('pirr258.js')+'?test=1');
await import(url('prostate-post-viewer.js')+'?test=1');
let section=get('real338'),select=section.querySelectorAll('select')[0],image=section.querySelectorAll('img')[0];
assert.equal(select.value,'pirr-6');assert.match(image.src,/pirr-6-6.jpg$/);
const next=section.querySelectorAll('button').find(b=>b.attrs['aria-label']==='Следующая панель');
next.onclick();assert.match(image.src,/pirr-6-1.jpg$/);
assert.equal(get('result').textContent,'PI-RR 4 · высокая вероятность');
get('differentFocus').checked=true;get('differentFocus').fire('change');assert.equal(get('result').textContent,'Категория не рассчитана');assert.ok(get('post5Example').disabled);
get('differentFocus').checked=false;get('differentFocus').fire('change');assert.equal(get('post5Example').dataset.case,'pirr-6');get('post5Example').onclick();
for(const [id] of groups.filter(([id])=>id!=='adt')){
 section.querySelectorAll('button').find(b=>b.dataset.group===id).onclick();
 for(const c of postCases.filter(c=>c.group===id)){select.value=c.id;select.onchange();assert.equal(select.value,c.id);if(c.panels.length)assert.ok(c.panels.some(p=>p.file===image.src));else assert.ok(image===section.querySelectorAll('img')[0]);}
}
section.querySelectorAll('button').find(b=>b.dataset.group==='rt').onclick();select.value='rt-change';select.onchange();
section.querySelectorAll('button').find(b=>b.textContent==='ADC · до / после').onclick();
assert.equal(section.querySelectorAll('figure').length,2);
get=mount('prostate-recurrence.html','?case338=rt-change');
await import(url('prostate-post-viewer.js')+'?test=2');
assert.equal(get('real338').querySelectorAll('figure').length,2);
get=mount('prostate-adt.html','?case338=adt-response');
await import(url('prostate-post-viewer.js')+'?test=3');
assert.equal(get('real338').querySelectorAll('select')[0].value,'adt-response');
assert.ok(get('real338').querySelectorAll('button').some(b=>b.textContent==='Ktrans · до / после'));
console.log('PASS 16 cards, 69 media positions, 22 licensed crops and hashes, 17 paired views, 200 score/quality combinations, explicit different-focus gate, exact links, UI selection and return');
