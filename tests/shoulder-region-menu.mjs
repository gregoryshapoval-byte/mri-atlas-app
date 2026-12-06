import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const root=path.resolve(process.argv[2]||'build/runtime-assets');
const imp=(name,suffix='')=>import(pathToFileURL(path.join(root,name)).href+suffix);
const {regions}=await imp('anatomy-regions.js');
const {shoulderGroups,shoulderIcons,shoulderSectionIcons}=await imp('shoulder-menu.js');
const shoulder=regions.find(r=>r.id==='shoulder');
const routes=shoulder.items.filter(i=>i.url!=='shoulder-visibility.html').map(i=>i.url);
const grouped=shoulderGroups.flatMap(g=>g.urls);
assert.equal(shoulderGroups.length,11);assert.equal(grouped.length,19);
assert.deepEqual([...grouped].sort(),[...routes].sort());
assert.equal(new Set(grouped).size,19);assert.deepEqual([...shoulderSectionIcons.keys()].sort(),[...routes].sort());
class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.listeners={};this.dataset={};this.attributes={};this.classes=new Set();this.classList={add:x=>this.classes.add(x),contains:x=>this.classes.has(x)};this.value='';this.isConnected=true;}
 append(...children){this.children.push(...children)}
 replaceChildren(...children){this.children=children}
 addEventListener(name,fn){this.listeners[name]=fn}
 setAttribute(key,value){this.attributes[key]=value}
 get textContent(){return (this.text??'')+this.children.map(c=>c.textContent??'').join('')}
 set textContent(value){this.text=value;this.children=[]}
}
const walk=e=>[e,...e.children.flatMap(walk)],memory=new Map();
const setup=area=>{
 const elements=new Map(['#cards','#moduleSearch','#sectionCount','#noModules','#heading','#regionDescription','#regionImage','#crumb'].map(id=>[id,new Element()]));
 globalThis.location={search:'?area='+area,hash:''};
 globalThis.sessionStorage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v)};
 globalThis.document={body:new Element('body'),querySelector:s=>elements.get(s),createElement:t=>new Element(t)};
 return elements;
};
const el=setup('shoulder');await imp('regions.js','?shoulder-menu');
const host=el.get('#cards'),search=el.get('#moduleSearch');
assert.equal(host.children.length,11);
assert.ok(document.body.classes.has('brainAreaMenu'));
assert.equal(host.children[0].href,'shoulder-navigator.html');assert.equal(host.children[1].href,'shoulder-mri.html');
const anchors=walk(host).filter(e=>e.tagName==='a');
assert.deepEqual(anchors.map(e=>e.href),grouped);
const pictures=[el.get('#regionImage'),...anchors.map(a=>a.children[0]),...host.children.filter(e=>e.tagName==='details').map(e=>e.children[0].children[0])];
assert.equal(new Set(pictures.map(p=>p.src)).size,24);
for(const p of pictures){assert.ok(p.src.startsWith('data:image/svg+xml,'));assert.ok(decodeURIComponent(p.src).includes('fill="#101d2b"'));}
const groups=host.children.filter(e=>e.tagName==='details');assert.equal(groups.length,4);
for(const g of groups.slice(0,2)){g.open=true;g.listeners.toggle();}
assert.equal(JSON.parse(memory.get('mriatlas-shoulder-menu-v1')).groups.length,2);
search.value='Кости и хрящ';search.listeners.input();
assert.deepEqual(walk(host).filter(e=>e.tagName==='a').map(e=>e.href),shoulderGroups[7].urls);
search.value='Hill–Sachs';search.listeners.input();assert.ok(walk(host).some(e=>e.href==='shoulder-hill-sachs.html'));
search.value='Что видно на МРТ плеча 1,5 Т';search.listeners.input();assert.equal(host.children.length,0);
search.value='';search.listeners.input();
const reopened=setup('shoulder');await imp('regions.js','?shoulder-return');
assert.equal(reopened.get('#cards').children.filter(e=>e.tagName==='details'&&e.open).length,2);
const brain=setup('brain');await imp('regions.js','?brain-regression');assert.equal(brain.get('#cards').children[0].href,'brain-oncology247.html');assert.equal(brain.get('#moduleSearch').value,'');
const alias=setup('brachial-plexus');await imp('regions.js','?shoulder-alias');assert.equal(alias.get('#cards').children.length,11);
delete globalThis.document;
const {sections}=await imp('shoulder-visibility-data.js');
const {shoulderVisibilityDetails}=await imp('shoulder-visibility-inline.js');
globalThis.document={createElement:t=>new Element(t)};
for(const [id,group] of Object.entries(sections)){
 const box=shoulderVisibilityDetails(id);
 assert.equal(box.id,'visibility-'+id);assert.equal(box.children.filter(x=>x.tagName==='article').length,group.rows.length);
 for(const row of group.rows){assert.ok(box.textContent.includes(row.name));assert.ok(box.textContent.includes(row.sign));if(row.limit)assert.ok(box.textContent.includes(row.limit));}
}
for(const [file,ids] of Object.entries({'cuff.html':'cuff','shoulder-labrum.html':'labrum','shoulder-instability.html':'labrum bone','shoulder-hill-sachs.html':'bone','biceps-tendon.html':'biceps','shoulder-stage9.html':'postop'})){
 const html=fs.readFileSync(path.join(root,file),'utf8');assert.ok(html.includes('data-shoulder-visibility="'+ids+'"'));assert.ok(html.includes('src="shoulder-visibility-inline.js"'));
}
assert.ok(fs.readFileSync(path.join(root,'shoulder-stage7.js'),'utf8').includes('report.append(shoulderVisibilityDetails(topic))'));
console.log('PASS: 11 groups, 19 unique routes, 24 icons, search, independent accordion state, return, alias, brain regression, all 7 inline evidence topics');
