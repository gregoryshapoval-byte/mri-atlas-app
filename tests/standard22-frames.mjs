import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {media} from '../runtime-overrides/380/console-media.js';
import {panels} from '../runtime-overrides/380/clinical-frames.js';
import {mountWork,initialPanel,linkedReport,focusFrame,renderFocusReport} from '../runtime-overrides/380/console-work.js';
import {frames,topics} from '../runtime-overrides/380/focus21-data.js';
import {hipPages} from '../runtime-overrides/380/hip275-data.js';
import {hipIllustration22,hipReport22} from '../runtime-overrides/380/report-forms18.js';
import {kneeFrameReport} from '../runtime-overrides/380/knee-examples421.js';
const runtime=new URL('../build/runtime-assets/',import.meta.url);
const exists=file=>assert(existsSync(new URL(file,runtime)),file);
const check=r=>{
 assert(r?.description?.length>=20&&r.conclusion?.length>=9,JSON.stringify(r));
 assert(!/undefined|_{2,}|…|\[|\]|выберите|укажите/i.test(r.description+r.conclusion));
};
// Minimal DOM for exercising the real click callbacks. No layout or image decoding.
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={};this.attrs={}}
 append(...args){this.children.push(...args)}
 replaceChildren(...args){this.children=[...args]}
 setAttribute(k,v){this.attrs[k]=String(v)}
 removeAttribute(k){delete this.attrs[k]}
 addEventListener(){}
 querySelectorAll(){return []}
 querySelector(key){return this.all().find(n=>n.tag===key||key==='[data-illustration]'&&n.data)}
 all(){return [this,...this.children.flatMap(n=>n instanceof Element?n.all():[])]}
}
globalThis.document={createElement:t=>new Element(t),getElementById:()=>null,head:new Element('head')};
globalThis.ResizeObserver=class{observe(){}};
globalThis.location=new URL('https://example.org/region.html');
function verify(host,f,j){
 const row=linkedReport(f,j);
 check(row);
 const list=host.all();
 const pair=list.find(n=>n.className==='casePair421');
 assert.equal(pair.dataset.example,row.id);
 assert.equal(list.find(n=>n.tag==='img').src,f.file);
 for(const key of ['description','conclusion'])assert.equal(list.find(n=>n.dataset.section===key).children[1].textContent,row[key]);
 assert.equal(list.filter(n=>n.className==='casePair421').length,1);
}
let states=0,photos=0,focus=0,hip=0,gallery=0;
for(const [key,g] of Object.entries(media)){
 const [area,...rest]=key.split('/'),group={key:rest.join('/')};
 const h=new Element('host'),select=mountWork(h,area,group,'report');
 const [viewer,report]=h.children[0].children;
 for(const [i,f] of g.frames.entries()){
  photos++;exists(f.file);
  const initial=initialPanel(f),list=panels(f.file);
  report.children[0].children[i].onclick();verify(report,f,initial);
  select('photos');assert.equal(+viewer.dataset.frame,i);
  viewer.children[0].children[i].onclick();
  assert.equal(+viewer.dataset.part,initial);
  for(let j=0;j<(list.length||1);j++){
   const picker=viewer.children[2].children[0];
   if(picker)picker.choosePanel(j);
   else if(j!==initial){assert.equal(linkedReport(f,j),null);continue}
   assert.equal(+viewer.dataset.part,j);
   select('report');verify(report,f,j);
   select('photos');assert.equal(+viewer.dataset.part,j);
   states++;
  }
  assert.equal(linkedReport(f,-1),null);
  select('report');
 }
}
assert.deepEqual([photos,states],[152,243]);
for(const info of Object.values(topics)){
 const host=new Element('host'),key=info.area+'/'+info.key;
 for(const id of info.frames){
  const file=frames[id].file,f=focusFrame(key,file,id);
  assert(f,id);
  for(let j=0;j<(panels(file).length||1);j++){
   renderFocusReport(host,key,file,id,j);verify(host,f,j);focus++;
  }
 }
}
assert.equal(focusFrame('brain/ring21','unknown.jpg','node0'),undefined);
const frameList=Object.values(media).flatMap(g=>g.frames);
const find=file=>frameList.find(f=>f.file.endsWith(file));
assert.match(linkedReport(find('staging-13.png'),0).conclusion,/MRF\+/);
assert.doesNotMatch(linkedReport(find('staging-13.png'),1).conclusion,/MRF\+/);
assert.match(linkedReport(find('distal-avulsion.png'),2).conclusion,/полулунной/);
assert.match(linkedReport(find('hemangioma-t2.jpg'),1).description,/6 лет/);
for(const c of Object.values(hipPages).flatMap(p=>p.photos)){
 exists(c.file);hip++;
 const [description,conclusion]=hipIllustration22[c.id];check({description,conclusion});
}
assert.equal(hip,34);
assert.doesNotMatch(hipIllustration22.chen6[0],/\d+ мм/);
for(const [key] of Object.entries(hipIllustration22)){
 const host=new Element('details'),target=new Element('div');
 target.data=true;host.append(target);
 hipReport22(host,key,true,'title');
 assert.equal(target.children.at(-1).textContent,hipIllustration22[key][1]);
 hipReport22(host,key,false,'title');
 assert(!target.all().some(n=>n.textContent===hipIllustration22[key][1]));
}
for(const [zone,name] of Object.entries({cruciate:'cruciate323',collateral:'collateral324',cartilage:'chondral326',subchondral:'sif325'})){
 const {cases}=await import(new URL(name+'-data.js',runtime));
 for(const c of cases)for(const f of c.frames){
  exists(f.file);gallery++;
  const key=zone+'-'+c.id;
  check(kneeFrameReport(key,f));
  assert.equal(kneeFrameReport(key,{...f,file:'other.jpg'}),null);
 }
}
assert.equal(gallery,128);
console.log({photos,states,focus,hip,gallery});
