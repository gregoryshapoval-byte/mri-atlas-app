import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {forms,displayExamples,showPair,hipIllustration22,hipReport22} from '../runtime-overrides/380/report-forms18.js';
import {examples} from '../runtime-overrides/380/casebook421.js';
import {kneeExamples,kneeFrameReport} from '../runtime-overrides/380/knee-examples421.js';
import {media} from '../runtime-overrides/380/console-media.js';
import {panels} from '../runtime-overrides/380/clinical-frames.js';
import {linkedReport} from '../runtime-overrides/380/console-work.js';
import {differentialFor} from '../runtime-overrides/380/differential22.js';

const read=path=>readFileSync(new URL('../'+path,import.meta.url),'utf8');
assert.equal(JSON.parse(read('release-inputs/current.json')).additions.filter(x=>x==='differential22.js').length,1);
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.open=false}
 get childElementCount(){return this.children.length}
 append(...nodes){this.children.push(...nodes)}
 prepend(...nodes){this.children.unshift(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 all(){return [this,...this.children.flatMap(n=>n instanceof Element?n.all():[])]}
 querySelector(s){return this.all().slice(1).find(n=>n.tag===s||s==='[data-illustration]'&&n.illustration)}
 setAttribute(name,value){this[name]=value}
 closest(){return null}
 focus(){}
}
globalThis.location=new URL("https://local/region.html");
globalThis.document={createElement:t=>new Element(t)};
globalThis.Option=class {};
const seen=new Set(),sources=new Set();
function check(id,title){
 const d=differentialFor(id,title);
 assert(d,id);
 assert(d.title.length>8&&d.sign.length>40&&d.pitfall.length>24,id);
 assert(!/undefined|___|\.\.\.|\[|\]|https?:/i.test([d.title,d.sign,d.pitfall].join(' ')),id);
 assert.equal(new URL(d.url).protocol,'https:');
 assert(d.article.length>2);
 seen.add(d);sources.add(d.url);
 return d;
}
function blocks(host){return host.all().filter(n=>n.dataset.differential)}
function verify(host,r){
 const key=r.comparisonId??r.id;
 const d=check(key,r.title);
 assert.equal(blocks(host).length,1,r.id);
 const [box]=blocks(host);
 assert.equal(box.dataset.differential,key);
 assert(!box.open);
 assert.equal(box.children[0].textContent,'Сравнить · '+d.title);
 assert.equal(box.querySelector('a').href,d.url);
 assert(box.all().some(n=>n.textContent===d.pitfall));
 assert(box.all().some(n=>n.textContent===d.sign));
 for(const k of ['description','conclusion']){
  const nodes=host.all().filter(n=>n.dataset.section===k);
  assert.equal(nodes.length,1);
  assert.equal(nodes[0].children[1].textContent,r[k]);
 }
 box.open=true;
}
const root=new Element('div');
const rows=[...forms,...examples];
displayExamples(root,rows);
const select=root.querySelector('select');
for(const [i,r] of rows.entries()){
 select.selectedIndex=i;
 select.onchange();
 verify(root,r);
}
assert.equal(rows.length,350);
const knee=new Set([...Object.keys(kneeExamples),...'cruciate-acl-normal cruciate-pcl-normal post-node post-repair post-flap motion-5 post-mosaic post-cyst meniscus-transverse-ligament meniscus-meniscofemoral nerves-5 nerves-6 nerves-8'.split(' ')]);
assert.equal(knee.size,132);
for(const id of knee)check(id);
const table=read('runtime-overrides/380/knee-examples421.js').split('const illustrated22={')[1].split('};')[0].trim();
const illustrated=JSON.parse('{'+table.replace(/,$/,'')+'}');
let kneeFrames=0;
for(const [id,[frames]] of Object.entries(illustrated)){
 assert(knee.has(id),id);
 for(const [file,box,label] of frames){
  const r=kneeFrameReport(id,{file,box,label});
  assert.equal(r.comparisonId,id);
  assert.equal(r.sourceKind,'frame');assert.equal(r.frameFile,file);
  assert.deepEqual(r.frameBox,box);assert.equal(r.frameLabel,label);
  showPair(root,r);verify(root,r);kneeFrames++;
 }
}
assert.equal(kneeFrames,244);
const hip=new Element('details'),target=new Element('div'),other=new Element('details');
target.illustration=true;hip.append(target,other);
for(const key of Object.keys(hipIllustration22)){
 other.open=true;
 hipReport22(hip,key,true,'title');
 assert(!other.open);
 assert.equal(blocks(hip).length,1);
 assert.equal(blocks(hip)[0].children[0].textContent,'Сравнить · '+check('hip22-'+key).title);
 hipReport22(hip,key,false,'title');
 assert.equal(blocks(hip).length,0);
}
let states=0,photos=0;
const titles=new Map();
for(const g of Object.values(media))for(const f of g.frames){
 photos++;
 for(let i=0;i<(panels(f.file).length||1);i++){
  const r=linkedReport(f,i);
  if(!r)continue;
  showPair(root,r);verify(root,r);states++;
  titles.set(r.title,check(r.id,r.title).title);
 }
}
assert.equal(photos,152);assert.equal(states,243);
assert.match(titles.get('II · Зрительный нерв'),/Неврит/);
assert.match(titles.get('Мышечный конус'),/шваннома/);
assert.match(titles.get('Передний межкостный нерв · квадратный пронатор'),/Передний межкостный/);
assert.match(titles.get('Задний межкостный нерв · денервация разгибателей'),/Задний межкостный/);
assert.match(titles.get('Мезоректальная фасция'),/фасции/);
assert.notEqual(check('rr'),check('@rt'));
assert.notEqual(check('rect'),check('rectfu'));
assert.notEqual(check('bpe'),check('nme'));
assert.notEqual(check('post-repair'),check('post-cyst'));
for(const id of ['','not-a-case','frame22:unknown::0','frame22:brain-images/cor-025.jpg::0','image-abs-0']){
 showPair(root,{id,title:'unknown',description:'D',conclusion:'C'});
 assert.equal(blocks(root).length,0);
}
assert.equal(seen.size,261);
console.log({examples:rows.length,knee:knee.size,kneeFrames,hip:Object.keys(hipIllustration22).length,photos,states,comparisons:seen.size,reading:sources.size});
