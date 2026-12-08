import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const base=process.argv[2]||'build/runtime-assets';
const imp=f=>import(pathToFileURL(path.resolve(base,f)));
const {groups,patterns,allSigns,match}=await imp('shoulder-navigator-data.js');
const {regions}=await imp('anatomy-regions.js');
const config=JSON.parse(fs.readFileSync('release-inputs/current.json'));
const search=JSON.parse(fs.readFileSync('release-inputs/search-routes.json'));
const read=f=>fs.readFileSync(path.join(base,f),'utf8');
const exists=f=>assert(fs.existsSync(path.join(base,f)),f);
const shoulder=regions.find(r=>r.id==='shoulder');
assert.equal(shoulder.items[0].url,'shoulder-navigator.html');
for(const item of shoulder.items){exists(item.url.split(/[?#]/)[0]);exists(item.thumb)}
assert.equal(allSigns.size,33);assert.equal(patterns.length,34);
assert.equal(new Set(patterns.map(x=>x.id)).size,patterns.length);
assert.deepEqual(match([]),[]);assert.deepEqual(match(['invalid']),[]);
for(const id of allSigns){assert(match([id]).length,id);assert(search.additions.some(x=>x.url==='shoulder-navigator.html?sign='+id))}
for(const f of ['shoulder-navigator.html','shoulder-navigator.js','shoulder-navigator-data.js','shoulder-navigator.css','menu-thumbs/shoulder-navigator.svg']){exists(f);assert(config.additions.includes(f)&&config.overrides.includes(f))}
assert.equal(match(['anterior','hill','glenoid'])[0].id,'anterior-stability');
assert.equal(match(['infra','cyst','posterior'])[0].id,'distal');
assert.equal(match(['postop','full','retract','signal'])[0].id,'postop-cuff');
assert.equal(match(['collection','effusion','synovium'])[0].id,'septic');
assert(!match(['marrow']).some(x=>x.id==='septic'));
assert.equal(match(['ac','collection','effusion','synovium','marrow'])[0].id,'ac-septic');
assert(match(['ac','synovium']).some(x=>x.id==='ac-inflammatory'));
assert(!match(['synovium','collection']).some(x=>x.id==='ac-septic'));
assert(!match(['full']).some(x=>x.id.startsWith('postop-')));
const all=match([...allSigns]);assert.equal(all.length,patterns.length);
const files=new Set(),routes=new Set();
const catalogs={cuff:'cuff-stage3-data.js',biceps:'biceps-stage6-data.js',labrum:'labrum267-data.js',joint:'shoulder-stage7-data.js',other:'shoulder-stage8-data.js',postop:'shoulder-stage9-data.js',bone:'shoulder-instability-stage5.js'};
const cases={};for(const [k,f] of Object.entries(catalogs))cases[k]=(await imp(f)).cases;
for(const p of patterns){
 assert(p.signs.every(s=>allSigns.has(s)));assert(p.check&&p.refs.length);
 for(const r of p.refs){const u=new URL(r.url,'https://local.invalid/');exists(u.pathname.slice(1));routes.add(r.url);
 const c=cases[r.key].find(c=>c.id===r.id);assert(c,r.id);
 assert(r.method&&r.title);
 if(r.src){assert(c.frames.some(f=>f.src===r.src||(f.file?.startsWith('../')?f.file.slice(3):'labrum267/'+f.file)===r.src),r.src);exists(r.src);files.add(r.src);assert(r.caption);}
 if(!c.frames.length)assert(!r.src&&r.method.includes('норма'));
 if(r.key==='labrum'){const frame=c.frames[Number(u.searchParams.get('frame'))||0];assert.equal(u.searchParams.get('mode'),frame.mode);assert.equal(frame.mode==='mra',r.method==='МР-артрография')}
 if(r.key==='postop'&&r.src)assert.equal(c.frames[0].method==='МР-артрография',r.method==='МР-артрография');
 }
}
// Registry of every case frame across the completed shoulder stages for image audit.
const allImages=new Set(files);
for(const [k,list] of Object.entries(cases))for(const c of list){
 for(const f of c.frames||[]){const src=f.src||(k==='labrum'?(f.file.startsWith('../')?f.file.slice(3):'labrum267/'+f.file):null);if(src){exists(src);allImages.add(src)}}
 for(const n of c.normals||[])if(n.src){exists(n.src);allImages.add(n.src)}
}
const anatomy=JSON.parse(read('shoulder-mri-data.json'));for(const series of anatomy.series)for(const f of series.frames){exists(f.src);allImages.add(f.src)}
if(process.env.SHOULDER_AUDIT_LIST)fs.writeFileSync(process.env.SHOULDER_AUDIT_LIST,JSON.stringify([...allImages]));
// Test the actual UI logic with a minimal DOM.
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.events={};this.checked=false;this.textContent='';}
 append(...nodes){this.children.push(...nodes)} replaceChildren(...nodes){this.children=nodes}
 addEventListener(k,fn){this.events[k]=fn}
}
const ui=Object.fromEntries(['features','selectedCount','reset','results','allMethods'].map(id=>[id,new Element(id)]));
globalThis.document={getElementById:id=>ui[id],createElement:t=>new Element(t)};globalThis.location={search:'?sign=infra'};
const memory=new Map();globalThis.sessionStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
await imp('shoulder-navigator.js');
assert.equal(ui.selectedCount.textContent,'Выбрано: 1');
const buttons=ui.features.children.flatMap(g=>g.children[1].children.map(l=>l.children[0]));
const index=groups.flatMap(g=>g[1]).findIndex(x=>x[0]==='cyst');buttons[index].checked=true;buttons[index].events.change();
assert.equal(ui.selectedCount.textContent,'Выбрано: 2');
assert(ui.results.children[1].children[0].textContent.includes('спиногленоидальная'));
ui.allMethods.checked=true;ui.allMethods.events.change();assert(JSON.parse([...memory.values()][0]).allMethods);
ui.reset.events.click();assert.equal(ui.selectedCount.textContent,'Выбрано: 0');assert(buttons.every(b=>!b.checked));
assert(read('shoulder-navigator.css').includes('object-fit:contain'));
console.log('PASS: '+allSigns.size+' signs; '+patterns.length+' patterns; '+routes.size+' direct routes; '+files.size+' preview files; '+allImages.size+' unique images from all shoulder stages; '+shoulder.items.length+' menu routes; interactions and ranking.');
