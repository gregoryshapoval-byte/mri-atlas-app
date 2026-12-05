import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=name=>JSON.parse(fs.readFileSync(path.join(root,name)));
const local=n=>import(new URL(n,'file://'+root));
globalThis.location={search:''};globalThis.window={addEventListener(){}};
class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.style={};this.className='';this.attributes={};}
 set textContent(t){this.text=t;this.children=[];}get textContent(){return (this.text??'')+this.children.map(c=>c.textContent??c).join('');}
 get childElementCount(){return this.children.length;}
 append(...children){this.children.push(...children);}replaceChildren(...children){this.children=children;}setAttribute(k,v){this.attributes[k]=v;}
}
globalThis.document={body:{dataset:{}},createElement:t=>new Element(t),createElementNS:(ns,t)=>new Element(t),createTextNode:t=>({textContent:t})};
const {AnnotationLayer}=await local('brain-labels.js');
const {withRegionalMasks}=await local('brain-anatomy-data.js');
const {setFieldOrientation}=await local('field-interaction.js');
const manifest=read('brain-data.json');manifest.series.forEach(setFieldOrientation);
const data=await withRegionalMasks(read('brain-labels.json'),manifest.series,read);
const box=new Element(),query=new Element(),searchBox=new Element();
const series=data.searchSeries.find(s=>s.id==='cor');
const layer=Object.create(AnnotationLayer.prototype);
Object.assign(layer,{data,filterPath:[],hiddenStructures:new Set(),maskChoices:new Map(),enabled:new Map([['brain3dmri',new Set()]]),fieldComparison:true,
 controls:{querySelector(s){return s==='.filterList'?box:s==='.searchResults'?searchBox:query;},close(){this.closed=true;}},
 v:{series,index:50,select:{value:series.id,onchange(){layer.v.series=data.searchSeries.find(s=>s.id===this.value);layer.v.index=0;}},move(i){this.index=i;}},
 syncSwitches(){},render(){},search(){},slice(f){return data.slices[f.annotation];}});
const walk=e=>[e,...e.children.flatMap(c=>c.children?walk(c):[c])];
const find=(tag,name)=>walk(box).find(e=>e.tagName===tag&&e.attributes?.['aria-label']===name);
function switchState(name,checked){const input=find('input',name);assert.ok(input,name);input.checked=checked;input.onchange();}
layer.filtersUI();
assert.equal(walk(box).filter(e=>e.tagName==='input').length,17);
for(const input of walk(box).filter(e=>e.tagName==='input'))assert.equal(input.disabled,false,input.attributes['aria-label']);
switchState('Слои: Орбиты',true);const orbit=[...layer.active()];assert.ok(orbit.length>15);
switchState('Слои: Гипофиз и параселлярная область',true);const combined=[...layer.active()];assert.ok(orbit.every(id=>combined.includes(id)));assert.ok(combined.length>orbit.length);
assert.equal(layer.v.index,50,'root toggle must not move the slice');
switchState('Слои: Орбиты',false);assert.ok(combined.filter(id=>!orbit.includes(id)).every(id=>layer.active().has(id)));
assert.ok(orbit.every(id=>!layer.active().has(id)));
layer.active().clear();layer.filtersUI();
find('button','Орбиты').onclick();
switchState('Клетчатка и мышечный конус',true);const first=[...layer.active()];assert.ok(first.length>1);
switchState('Глазное яблоко',true);assert.ok(first.every(id=>layer.active().has(id)));
assert.ok(find('input','Клетчатка и мышечный конус').checked);
assert.ok(find('input','Глазное яблоко').checked);
switchState('Клетчатка и мышечный конус',false);assert.ok(find('input','Глазное яблоко').checked);
layer.filterPath=[];layer.filtersUI();
assert.ok(find('input','Слои: Орбиты').indeterminate);
switchState('Слои: Черепные нервы',true);assert.ok(layer.active().has(4901));assert.ok(layer.active().has(5800));
layer.hiddenStructures.add(12345678);layer.maskChoices.set(12345678,{filter:4901,structure:12345678,name:'test'});
layer.selectOrbits([5820],true);assert.ok(layer.active().has(4901));assert.ok(layer.maskChoices.has(12345678));assert.ok(layer.hiddenStructures.has(12345678));
console.log('PASS full-data 3D T1 category and nested multiselect, partial state, scoped removal, stable slice, preserved other choices.');
