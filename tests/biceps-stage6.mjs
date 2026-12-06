import assert from 'node:assert/strict';
import fs from 'node:fs';
const root=new URL('../runtime-overrides/380/',import.meta.url);
const read=f=>fs.readFileSync(new URL(f,root),'utf8');
const json=f=>JSON.parse(read(f));
const {cases}=await import(new URL('biceps-stage6-data.js',root));
const guide=json('shoulder-mri-anatomy146.json').guideTargets;
const manifest=JSON.parse(fs.readFileSync(new URL('../release-inputs/current.json',import.meta.url)));
const search=JSON.parse(fs.readFileSync(new URL('../release-inputs/search-routes.json',import.meta.url)));
for(const f of ['biceps-elbow.html','biceps-stage6-data.js','biceps-stage6.js','biceps-stage6.css']){
 assert(manifest.overrides.includes(f)&&manifest.additions.includes(f));
}
assert.equal(cases.length,13);assert.equal(new Set(cases.map(c=>c.id)).size,13);
assert.deepEqual(cases.filter(c=>c.group==='normal'),[]);
assert.deepEqual(cases.filter(c=>c.group==='impingement').map(c=>c.id),['subacromial','subcoracoid','internal','acromion','os-acromiale']);
assert.deepEqual(cases[0].frames.slice(0,4).map(f=>f.frame),[14,15,16,17]);
for(const c of cases){
 assert(c.sign&&c.trap&&c.description&&c.conclusion&&c.scheme&&c.frames.length);
 assert(search.additions.some(x=>x.url==='biceps-tendon.html?case='+c.id));
 for(const f of c.frames){assert(f.src&&f.caption&&f.source);if(f.normal)assert(guide[String(f.normal.structure)].some(x=>x[0]===f.normal.series&&x[1]===f.normal.frame));}
}
assert(cases.find(c=>c.id==='subluxation').frames[0].caption.startsWith('Нативная МРТ')); assert(cases.find(c=>c.id==='subluxation').frames.at(-1).caption.includes('МР-артрография'));
assert(cases.find(c=>c.id==='dislocation').frames[0].caption.startsWith('Нативная МРТ')); assert(cases.find(c=>c.id==='dislocation').frames.at(-1).caption.includes('МР-артрография'));
assert(cases.find(c=>c.id==='complete').frames[1].caption.startsWith('УЗИ'));
assert(read('biceps-tendon.html').includes("location.replace('biceps-elbow.html'+location.search+location.hash)"));
const elbow=JSON.parse(read('biceps-elbow.html').split('const DATA=')[1].split(';\nfunction render')[0]);
assert.equal(elbow.length,5);assert(elbow.every(c=>c.group==='Локоть'));assert.equal(elbow.flatMap(c=>c.panels).length,11);
// Exercise the actual module's render and selection logic with a small DOM double.
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.attributes={};this.textContent=''}
 append(...elements){this.children.push(...elements)}
 replaceChildren(...elements){this.children=elements}
 setAttribute(k,v){this.attributes[k]=v}
 insertAdjacentHTML(pos,html){this.html=html}
 querySelector(){return new Element('img')}
}
const elements=Object.fromEntries(['groups','choices','viewer','diagram','report','closeZoom','zoom'].map(id=>[id,new Element(id)]));
globalThis.document={createElement:t=>new Element(t),getElementById:id=>elements[id]};
globalThis.location={hash:'',search:''};globalThis.sessionStorage={getItem:()=>null,setItem:()=>{}};
const {scheme,normalUrl}=await import(new URL('biceps-stage6.js',root));
for(const groupButton of [...elements.groups.children]){
 groupButton.onclick();
 for(const choice of [...elements.choices.children]){
  choice.onclick();
  const c=cases.find(x=>x.title===choice.textContent);
  assert.equal(elements.viewer.children[0].textContent,c.title);
  assert(elements.diagram.html.includes('<svg')&&elements.diagram.html.includes('</svg>'));
  assert.equal(elements.diagram.html,scheme(c.scheme));
  const viewer=elements.viewer.children;
  const nav=viewer.find(e=>e.className==='controls');
  if(c.frames.length>1){nav.children[2].onclick();assert.equal(elements.viewer.children.find(e=>e.className==='controls').children[1].textContent,'2 / '+c.frames.length)}
 }
}
assert(normalUrl(cases[0].frames[0].normal).includes('structure=1620'));
console.log('Stage 6: 13 cards, all groups, frame navigation, schemes, 5 elbow cases, search and manifest verified.');
