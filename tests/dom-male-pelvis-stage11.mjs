import assert from 'node:assert/strict';
import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),u=n=>pathToFileURL(path.join(root,n)).href;
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attributes={};this.style={};this.className='';this.events={};this.value='';this.checked=false;}
 append(...xs){this.children.push(...xs)}replaceChildren(...xs){this.children=xs}setAttribute(k,v){this.attributes[k]=String(v)}getAttribute(k){return this.attributes[k]}
 addEventListener(k,f){this.events[k]=f}showModal(){this.open=true}close(){this.open=false;this.events.close?.()}focus(){}
 desc(){return this.children.filter(x=>x instanceof Element).flatMap(x=>[x,...x.desc()])}
 querySelectorAll(s){return this.desc().filter(x=>s.startsWith('.')?x.className.split(' ').includes(s.slice(1)):x.tag===s);}
 querySelector(s){return this.querySelectorAll(s)[0]||null;}
}
const ids=Object.fromEntries('query picturesOnly filters compareCount clearCompare compare resultCount results zoom zoomImage zoomCaption closeZoom selectedCount reset'.split(' ').map(id=>[id,new Element('div')]));
const memory=new Map();
globalThis.document={createElement:t=>new Element(t),getElementById:id=>ids[id]||null};
globalThis.sessionStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
globalThis.window={scrollY:0,scrollTo(x,y){this.scrollY=y},addEventListener(){}};
const imp=s=>import(u('male-pelvis-navigator.js')+s);
await imp('?initial');
const byText=(e,s)=>e.desc().find(n=>n.textContent===s);
const buttonByFilter=id=>ids.filters.desc().find(n=>n.dataset.filter===id);
const click=id=>buttonByFilter(id).onclick();
const cards=()=>ids.results.querySelectorAll('.card');
assert.ok(cards().length>=80);
click('primary');click('pz');click('restriction');click('enhance');
assert.match(ids.selectedCount.textContent,/4/);
const matches=cards();assert.ok(matches.length>=5);
const first=matches[0];assert.ok(first.querySelector('img')?.src);first.querySelector('.thumb').onclick();assert.ok(ids.zoom.open);ids.closeZoom.onclick();assert.ok(!ids.zoom.open);
for(const c of matches.slice(0,3))byText(c,'+ Сравнить').onclick();
assert.equal(ids.compareCount.textContent,'3 / 3');
assert.ok(cards().filter(c=>byText(c,'+ Сравнить')).every(c=>byText(c,'+ Сравнить').disabled));
const firstBox=ids.compare.querySelector('.comparison-card');const pager=firstBox.querySelector('.pager');
assert.equal(pager.children[1].textContent.split(' / ')[0],'1');pager.children[2].onclick();
assert.equal(ids.compare.querySelector('.pager').children[1].textContent.split(' / ')[0],'2');
assert.ok(ids.compare.desc().some(n=>n.href?.includes('returnNavigator11=1')));
const saved=JSON.parse(memory.get('male-pelvis-navigator11'));assert.equal(saved.selected.length,3);assert.equal(saved.selection.flat().length,4);
ids.filters.replaceChildren();await imp('?return');assert.equal(ids.compareCount.textContent,'3 / 3');assert.equal(ids.compare.querySelector('.pager').children[1].textContent.split(' / ')[0],'2');
assert.match(ids.selectedCount.textContent,/4/);
ids.reset.onclick();assert.match(ids.selectedCount.textContent,/0/);assert.equal(ids.compareCount.textContent,'3 / 3');
ids.clearCompare.onclick();assert.equal(ids.compareCount.textContent,'0 / 3');
ids.query.value='эпидермоид';ids.query.oninput();assert.ok(cards().length>=1);assert.ok(cards().every(c=>c.desc().some(n=>n.textContent?.toLowerCase().includes('эпидермоид'))));
console.log('PASS DOM: filters, result ranks, zoom, compare three, frame navigation, normal links, restored state, search and reset');
