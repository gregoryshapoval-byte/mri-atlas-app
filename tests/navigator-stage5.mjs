import assert from 'node:assert/strict';
import {inferMetadata,normalizeComparisonFrame,pairChoices,synchronizationState,synchronizedStep,createComparisonViewer} from '../build/runtime-assets/navigator-compare.js';
import {compareCases} from '../build/runtime-assets/brain-nav-compare-data.js';
import {entries} from '../build/runtime-assets/wrist-navigator-index.js';
const mk=(label,method='МРТ')=>normalizeComparisonFrame({file:'example.jpg',label,method});
assert.equal(mk('AX T2').key,'mr|t2|ax');
assert.equal(mk('Корональная T2 с подавлением жира').key,'mr|t2fs|cor');
assert.equal(mk('AX T1 после контраста').key,'mr|t1post|ax');
assert.equal(mk('AX T1').key,'');assert.equal(mk('AX FLAIR').key,'');
assert.equal(mk('AX DWI / ADC').key,'');assert.equal(mk('AX COR T2').key,'');
assert.equal(mk('AX T2','Смешанная композиция').key,'');assert.equal(mk('AX T2','КТ').key,'');
assert.equal(mk('AX T2','МР-артрография').key,'mra|t2|ax');
assert.equal(inferMetadata({seq:'t2',plane:'unknown',native:true}).key,'');
assert.equal(inferMetadata({seq:'pdt2',plane:'ax',native:true}).key,'');
assert.equal(inferMetadata({seq:'t2',plane:'ax',native:true}).key,'mr|t2|ax');
const key='mr|t2|ax',cases=[{id:'a',title:'A',frames:[mk('AX T2'),mk('COR T2'),mk('AX T2')]},{id:'b',title:'B',frames:[mk('AX T2'),mk('AX T2'),mk('AX T2')]}];
assert.deepEqual(synchronizedStep(cases,key,[0,0],1),[2,1]);
assert.deepEqual(synchronizedStep(cases,key,[2,1],1),[2,1]);
assert.deepEqual(synchronizedStep(cases,key,[2,1],-1),[0,0]);
assert.deepEqual(synchronizedStep(cases,'',[0,0],1),[0,0]);
assert.equal(synchronizationState([...cases,{id:'c',frames:[mk('COR T2')]}],key,[0,0,0]).available,false);
assert.equal(synchronizationState([...cases,{id:'c',frames:[mk('AX T2','МР-артрография')]}],key,[0,0,0]).available,false);
assert.equal(pairChoices(cases).find(c=>c.key===key).count,2);
const brain=Object.entries(compareCases).map(([id,c])=>({id,frames:c.panels.map(p=>normalizeComparisonFrame({...p,native:true,method:'МРТ'}))}));
const brainPanels=brain.flatMap(c=>c.frames);assert.ok(brainPanels.length>0&&brainPanels.some(f=>f.key));
const wrist=entries.flatMap(e=>e.frames.map(f=>normalizeComparisonFrame({method:f.method,label:f.caption,kind:f.kind,file:f.src})));
assert.ok(wrist.some(f=>f.key));assert.ok(wrist.every(f=>!f.key||f.kind!=='other'));
console.log('Indexed brain:',brain.length,'cases,',brainPanels.length,'panels,',brainPanels.filter(f=>f.key).length,'unambiguous pair keys; wrist:',wrist.length,'panels,',wrist.filter(f=>f.key).length,'keys');
// Mock DOM contract, no claim of pixel-level rendering.
class E{
 constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.dataset={};this.textContent='';this.className='';this.style={setProperty:(k,v)=>{this.style[k]=v}};this.classList={add:x=>{this.className+=' '+x}};this.value='';}
 append(...xs){for(const x of xs){x.parent=this;this.children.push(x)}}add(x){this.append(x)}replaceChildren(...xs){this.children=[];this.append(...xs)}
 setAttribute(k,v){this.attrs[k]=String(v)}all(){return this.children.flatMap(x=>[x,...x.all()])}
}
globalThis.document={head:new E('head'),querySelector:()=>null,createElement:t=>new E(t),createElementNS:(_n,t)=>new E(t)};
globalThis.Option=class extends E{constructor(text,value){super('option');this.textContent=text;this.value=value}};
const host=new E('div'),changes=[];
const raw=[{id:'a',title:'A',frames:[{file:'a.jpg',method:'МРТ',label:'AX T2',crop:[100,100,20,20,60,60],fullCrop:[100,100,0,0,100,100],source:'Source A',route:'a.html?frame=0'},{file:'b.jpg',method:'МРТ',label:'AX T2',route:'a.html?frame=1'}]},{id:'b',title:'B',frames:[{file:'c.jpg',method:'МРТ',label:'AX T2'},{file:'d.jpg',method:'МРТ',label:'AX T2'}]}];
const viewer=createComparisonViewer(host,{onFrame:(c,index)=>changes.push([c.id,index])});viewer.update(raw);
const nodes=()=>host.all(),find=t=>nodes().find(n=>n.textContent===t);
assert.equal(nodes().filter(n=>n.className==='ncv-column').length,2);
assert.equal(nodes().find(n=>n.tag==='svg').attrs.viewBox,'20 20 60 60');
const plus=nodes().find(n=>n.attrs['aria-label']==='Увеличить пример 1');plus.onclick();
const images=nodes().filter(n=>n.className==='ncv-image');assert.ok(images[0].style.transform.endsWith('scale(1.5)'));assert.ok(images[1].style.transform.endsWith('scale(1)'));
find('Вся панель').onclick();assert.equal(nodes().find(n=>n.tag==='svg').attrs.viewBox,'0 0 100 100');
assert.ok(nodes().some(n=>n.href==='a.jpg'));assert.ok(nodes().some(n=>n.href==='a.html?frame=0'));assert.ok(find('Source A'));
viewer.setKey(key);find('Синхронное листание: выключено').onclick();find('Все ›').onclick();
assert.deepEqual(changes.slice(-2),[['a',1],['b',1]]);assert.ok(find('Все ›').disabled);
viewer.update([...raw,{id:'c',title:'C',frames:[{file:'c-cor.jpg',method:'МРТ',label:'COR T2'}]}]);assert.ok(find('Синхронное листание: выключено').disabled);assert.ok(find('Нет отдельной панели выбранной серии / плоскости.'));assert.ok(!nodes().some(n=>n.src==='c-cor.jpg'));
console.log('Stage 5 matching, synchronized boundary, full panel, independent zoom and no substitution passed');
