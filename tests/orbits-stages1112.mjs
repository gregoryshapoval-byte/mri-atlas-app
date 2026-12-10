import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),imp=f=>import(pathToFileURL(path.join(root,f)).href);
const {topics,credits}=await imp('orbit-apex-data.js'),{branches}=await imp('orbit-navigator.js'),{orbitProfiles}=await imp('orbits-anatomy-profiles.js'),{searchEntries}=await imp('search252-data.js');
assert.equal(topics.length,10);assert.equal(topics.reduce((n,t)=>n+t.frames.length,0),23);assert.equal(topics.filter(t=>!t.frames.length).length,3);
for(const t of topics){assert(t.signs&&t.diff&&t.limit&&t.report&&t.conclusion&&t.scheme);assert(searchEntries.some(e=>e.url==='orbit-apex.html?topic='+t.id));for(const f of t.frames){assert(fs.existsSync(path.join(root,f.src)));assert(credits[f.credit]?.url&&credits[f.credit].licenseUrl);assert(orbitProfiles.find(p=>p.id===f.orbit)?.planes[f.plane]);const [x,y,w,h]=f.focus,[a,b,c,d]=f.panel;assert(x>=a-1e-6&&y>=b-1e-6&&w>0&&h>0&&x+w<=a+c+1e-5&&y+h<=b+d+1e-5);}}
assert.equal(branches.length,7);assert.equal(branches.reduce((n,b)=>n+b[2].length,0),20);
for(const [key,,rows] of branches)for(const [id,,,links] of rows){assert(searchEntries.some(e=>e.url==='orbit-navigator.html?compartment='+key+'&pattern='+id));for(const [,url]of links){const [file,query]=url.split('?');assert(fs.existsSync(path.join(root,file)),url);const topic=new URLSearchParams(query).get('topic');if(topic){let data=file.replace('.html','-data.js');assert((await imp(data)).topics.some(t=>t.id===topic),url);}}}
assert(searchEntries.some(e=>e.url==='orbit-protocol.html'));
console.log('PASS stages 11–12: 10 topics, 23 MR positions, 3 transparent missing examples, 20 navigator branches, protocol and validated topic/search links.');
class E{constructor(){this.children=[];this.listeners={};this.attributes={};this.value='';this.hidden=false;this.style={};}append(...children){this.children.push(...children);if(!this.value&&children[0]?.value)this.value=children[0].value;}add(child){this.append(child);}replaceChildren(...c){this.children=[];this.value='';this.append(...c);}addEventListener(t,f){this.listeners[t]=f;}setAttribute(k,v){this.attributes[k]=v;}get lastChild(){return this.children.at(-1);}}
const map=new Map(),$=id=>map.get(id)||map.set(id,new E()).get(id);
globalThis.document={getElementById:$,createElement:()=>new E(),createTextNode:text=>({text})};globalThis.Option=class{constructor(text,value){this.text=text;this.value=value}};globalThis.location={pathname:'/assets/orbit-apex.html',search:'?topic=compression&frame=2'};globalThis.history={replaceState:(_a,_b,url)=>{globalThis.lastUrl=url}};
await import(pathToFileURL(path.join(root,'orbit-anterior.js')).href+'?apex-dom');
assert.equal($('count').textContent,'2 / 5');assert.equal($('frameTitle').textContent.startsWith('Нормальный сравнительный кадр'),true);
for(const t of topics){$('topic').value=t.id;$('topic').listeners.change();assert.equal($('missing').hidden,!!t.frames.length);for(let i=0;i<t.frames.length;i++){assert.equal($('image').attributes.href,t.frames[i].src);assert($('normalLink').href.includes('returnAnterior=apex'));assert($('normalLink').href.includes('anteriorFrame='+(i+1)));$('full').onclick();assert.equal($('full').attributes['aria-pressed'],'true');$('full').onclick();$('original').onclick();assert.equal($('original').attributes['aria-pressed'],'true');$('original').onclick();if(i<t.frames.length-1)$('next').onclick();}}
map.clear();globalThis.location.search='?compartment=apex&pattern=pain';
await import(pathToFileURL(path.join(root,'orbit-navigator.js')).href+'?navigator-dom');
assert.equal($('compartment').value,'apex');assert.equal($('pattern').value,'pain');
for(const [key,,rows]of branches){$('compartment').value=key;$('compartment').listeners.change();for(const [id,,,links]of rows){$('pattern').value=id;$('pattern').listeners.change();assert.equal($('result').children.length,2+links.length);assert(lastUrl.includes('pattern='+id));}}
delete globalThis.document;
console.log('PASS mocked DOM: every apex frame, focus/full/original, exact normal link and every navigator selection.');
