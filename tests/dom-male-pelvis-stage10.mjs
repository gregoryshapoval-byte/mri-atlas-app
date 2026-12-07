import assert from 'node:assert/strict';
import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href;
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attributes={};this.style={setProperty(k,v){this[k]=v}};this.textContent='';this.className='';this.events={};this.ownerDocument=globalThis.document;this.classList={add:(s)=>{this.className+=' '+s},remove:()=>{}};}
 append(...xs){for(const x of xs){if(x instanceof Element){x.remove();x.parent=this;}this.children.push(x);}}
 appendChild(x){this.append(x);return x;}
 before(x){x.remove();const i=this.parent.children.indexOf(this);x.parent=this.parent;this.parent.children.splice(i,0,x);}
 remove(){if(this.parent){const a=this.parent.children,i=a.indexOf(this);if(i>=0)a.splice(i,1);this.parent=null;}}
 replaceChildren(...xs){for(const x of [...this.children])if(x instanceof Element)x.remove();this.children=[];this.append(...xs);}
 setAttribute(k,v){this.attributes[k]=String(v)}getAttribute(k){return this.attributes[k]??this[k]}hasAttribute(k){return this.getAttribute(k)!==undefined}
 addEventListener(k,f){this.events[k]=f}showModal(){this.open=true}close(){this.open=false;this.events.close?.()}focus(){}scrollIntoView(){}
 get lastElementChild(){return this.children.at(-1)}
 desc(){return this.children.filter(x=>x instanceof Element).flatMap(x=>[x,...x.desc()])}
 querySelectorAll(s){return this.desc().filter(x=>s.startsWith('.')?x.className.split(' ').includes(s.slice(1)):s.startsWith('#')?x.id===s.slice(1):s===x.tag);}
 querySelector(s){return this.querySelectorAll(s)[0]||null;}
}
const ids={};
globalThis.document={createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),getElementById:id=>ids[id]||null,querySelector:s=>s.startsWith('#')?ids[s.slice(1)]||null:null,querySelectorAll:()=>[],head:new Element('head'),body:new Element('body'),createTextNode:t=>t};
globalThis.location=new URL('https://atlas.invalid/presacral-masses.html?presacralCase=tailgut&frame=1#presacralCases');
globalThis.history={replaceState:(_,__,url)=>{globalThis.location=new URL(url)}};
globalThis.window={addEventListener(){}};
globalThis.Option=class extends Element{constructor(text,value){super('option');this.textContent=text;this.value=value;}};
const picker=ids.presacralCaseSelect=new Element('select');picker.add=o=>{picker.append(o);picker.value??=o.value};
const host=ids.presacralCase=new Element('section'),section=ids.presacralCases=new Element('section'),topic=ids.stage10PresacralTopics=new Element('section');
const dialog=ids.caseZoom=new Element('dialog');const close=new Element('button');close.className='close';const scroll=new Element('div');scroll.className='caseZoomScroll';dialog.append(close,scroll);ids.caseZoomTitle=new Element('h2');ids.caseZoomScale=new Element('input');
await import(u('presacral-gallery.js'));
for(const [id,length] of [['tailgut',2],['epidermoid',6],['meningocele',4],['comp-04',4],['comp-05',2],['rec-07',6],['red-marrow',2]]){
 picker.value=id;picker.onchange();const stage=host.querySelector('.p10-stage'),bar=host.querySelector('.p10-controls'),caption=host.querySelector('.p10-caption');
 assert.ok(stage&&bar&&caption);const [prev,counter,next]=bar.children;assert.equal(counter.textContent,'1 / '+length);assert.ok(prev.disabled);
 for(let i=0;i<length;i++){
  assert.equal(counter.textContent,(i+1)+' / '+length);assert.ok(caption.textContent);assert.ok(stage.querySelector('img')?.src);
  const normal=host.querySelector('.p10-links');assert.equal(new URL(normal.children[0].href,'https://atlas.invalid').searchParams.get('return10Frame'),String(i));
  assert.equal(location.searchParams.get('presacralCase'),id);
  if(i+1<length)next.onclick();
 }
 assert.ok(next.disabled);prev.onclick();assert.equal(counter.textContent,(length-1)+' / '+length);
 stage.querySelector('button').onclick();assert.ok(dialog.open);dialog.close();
 assert.ok(host.querySelector('.p10-report'));
}
const selector=topic.querySelector('select');for(const o of selector.children){selector.value=o.value;selector.onchange();assert.ok(topic.querySelector('.p10-report'));assert.ok(topic.querySelector('.p10-note'));}
for(const [id,count] of [['chordoma',5],['fracture',2]]){
 selector.value=id;selector.onchange();const stage=topic.querySelector('.p10-stage'),bar=topic.querySelector('.p10-controls');assert.ok(stage&&bar);
 const [prev,counter,next]=bar.children;assert.equal(counter.textContent,'1 / '+count);
 for(let i=0;i<count;i++){assert.equal(counter.textContent,(i+1)+' / '+count);assert.ok(stage.querySelector('img')?.src);const normal=topic.querySelectorAll('.p10-links').find(n=>n.children[0]?.href?.includes('return10Case=topic-'));assert.equal(new URL(normal.children[0].href,'https://atlas.invalid').searchParams.get('return10Frame'),String(i));if(i+1<count)next.onclick()}
 assert.equal(location.searchParams.get('frame'),String(count-1));stage.querySelector('button').onclick();assert.ok(topic.querySelector('dialog').open);topic.querySelector('dialog').close();
}
const {boundedFrame,slideFigures}=await import(u('pelvis-stage10.js'));
assert.equal(boundedFrame('bad',6),0);assert.equal(boundedFrame(500,6),5);assert.equal(boundedFrame(-10,6),0);
const card=new Element('article');
for(let i=0;i<4;i++){const f=new Element('figure'),b=new Element('button'),im=new Element('img'),cap=new Element('figcaption');im.src='example-'+i+'.jpg';cap.textContent='Подпись '+i;b.append(im);f.append(b,cap);card.append(f);}
const changed=[],v=slideFigures(card,card.querySelectorAll('figure'),2,n=>changed.push(n));assert.equal(v.frame,2);assert.equal(card.querySelector('.p10-stage').querySelector('img').src,'example-2.jpg');
v.show(3);assert.equal(changed.at(-1),3);v.show(0);assert.equal(card.querySelector('.p10-caption').textContent,'Подпись 0');
console.log('PASS DOM: presacral 7 cases / 26 positions, image zoom, topic selection, clamped resume, normal return and shared frame viewer');
