import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const {regions}=await import(new URL('anatomy-regions.js','file://'+root));
class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.attributes={};this.classList={add(){}};this.value='';this.isConnected=true;}
 append(...children){this.children.push(...children)} replaceChildren(...children){this.children=children}
 addEventListener(name,fn){this.listeners[name]=fn} setAttribute(key,value){this.attributes[key]=value}
 get textContent(){return (this.text??'')+this.children.map(c=>c.textContent??'').join('')}
 set textContent(value){this.text=value;this.children=[]}
}
const walk=el=>[el,...el.children.flatMap(walk)];
const svg=src=>{assert.ok(src.startsWith('data:image/svg+xml,'));const xml=decodeURIComponent(src.slice('data:image/svg+xml,'.length));assert.ok(xml.startsWith('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48">'));assert.ok(xml.includes('fill="#101d2b"'));assert.ok(xml.includes('stroke-width="2.4"'));assert.ok(xml.endsWith('</svg>'));return xml};
const setup=area=>{
 const elements=new Map(['#cards','#moduleSearch','#sectionCount','#noModules','#heading','#regionDescription','#regionImage','#crumb'].map(id=>[id,new Element()]));
 globalThis.location={search:'?area='+area};globalThis.sessionStorage={getItem(){return null},setItem(){}};
 globalThis.document={body:new Element('body'),querySelector(sel){return elements.get(sel)},createElement(tag){return new Element(tag)}};
 return elements;
};
const el=setup('brain');await import(new URL('regions.js?brain-test','file://'+root));
const host=el.get('#cards'),search=el.get('#moduleSearch'),header=el.get('#regionImage');
const group=host.children.find(e=>e.tagName==='details'&&e.children[0].textContent.startsWith('Опухоли'));
assert.ok(group,'tumor accordion');
const urls=['brain-tumors.html','brain-metastases-module.html','after-treatment.html','brain-mimics331.html','brain-tumor-cases.html','brain-clinical299.html#tumor-adult','brain-clinical299.html#tumor-other'];
const children=group.children[1].children;assert.deepEqual(children.map(e=>e.href),urls);
const iconByUrl=new Map(children.map(e=>[e.href,e.children[0].src]));
const allSvgs=[svg(header.src),...children.map(e=>svg(e.children[0].src)),svg(group.children[0].children[0].src)];
assert.equal(new Set(allSvgs).size,9,'each icon is individually designed and distinct from the parent/header');
for(const child of children){assert.ok(child.children[1].textContent.length>10);assert.ok(fs.existsSync(path.join(root,child.href.split('#')[0])));}
const childNames=children.map(e=>e.children[1].children[0].textContent);
// A search reducing the accordion to one result must use the correct child icon, not the parent.
for(const [index,title] of childNames.entries()){
 search.value=title;search.listeners.input();
 const result=walk(host).find(e=>e.tagName==='a'&&e.href===urls[index]);
 assert.ok(result, title);assert.equal(result.children[0].src,iconByUrl.get(urls[index]),title);
}
search.value='';search.listeners.input();
const vascular=host.children.find(e=>e.tagName==='details'&&e.children[0].textContent.startsWith('Сосудистые заболевания'));
const inflammatory=host.children.find(e=>e.tagName==='details'&&e.children[0].textContent.startsWith('Демиелинизация и инфекции'));
const restIcons=[...vascular.children[1].children,...inflammatory.children[1].children];
assert.equal(restIcons.length,15);
assert.equal(new Set(restIcons.map(c=>svg(c.children[0].src))).size,15,'vascular and inflammatory subdivisions have unique icons');
for(const card of restIcons)assert.ok(fs.existsSync(path.join(root,card.href.split('#')[0])));

const strokes=walk(host).find(e=>e.tagName==='a'&&e.href==='atrophy.html');
assert.ok(strokes);assert.equal(strokes.children[0].src,regions.find(r=>r.id==='brain').items.find(i=>i.url==='atrophy.html').thumb,'unrelated cards unchanged');
const other=setup('knee');await import(new URL('regions.js?knee-test','file://'+root));
assert.equal(other.get('#regionImage').src,regions.find(r=>r.id==='knee').image,'other anatomy header unchanged');
if(process.env.ATLAS_ICON_SAMPLES){fs.writeFileSync(process.env.ATLAS_ICON_SAMPLES,JSON.stringify(allSvgs));}
console.log('PASS tumor menu: seven existing routes, distinct line SVGs, search result icons, brain header and unrelated areas.');
