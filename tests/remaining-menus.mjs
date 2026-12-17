import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../runtime-overrides/380/'+n,import.meta.url),'utf8');
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.style={setProperty(){}};this.dataset={};this.classList={add(){},remove(){}}}
 setAttribute(){} addEventListener(){} scrollIntoView(){}
 append(...ns){this.children.push(...ns)}
 prepend(n){this.children.unshift(n)}
 replaceChildren(...ns){this.children=ns}
 after(n){this.append(n)}
 querySelector(){return null}
 showModal(){this.open=true}
 close(){this.open=false}
 find(test){return this.children.flatMap(n=>[...(test(n)?[n]:[]),...(n.find?.(test)||[])])}
 byClass(c){return this.find(n=>n.className===c)}
}
const h=new Element('h1'),document={querySelector:()=>h,createElement:t=>new Element(t),createElementNS:(_,t)=>new Element(t),body:new Element('body'),head:new Element('head'),getElementById:()=>null};
const saved=new Map(),storage={getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v),removeItem:k=>saved.delete(k)};
const strip=name=>read(name).replace(/^import .*$/gm,'').replace(/export /g,'');
const {mountQuickAccess,findingTopics}=Function('document','localStorage','sessionStorage','history','location',strip('quick-access.js')+'\nreturn {mountQuickAccess,findingTopics}')(document,storage,storage,{}, {hash:''});
let count=0,total=0;
for(const [area,file,expression] of [
 ['brain','brain-quick','brainHome(null)'],['orbits','orbit-quick','findings()'],
 ['shoulder','shoulder-quick','groups'],['wrist','wrist-quick','findings'],['foot','ankle-menu','findings']
]){
 const [groups,routes]=Function('mountQuickAccess',strip(file+'.js')+'\nreturn ['+expression+',findingRoutes]')((_,config)=>config.groups);
 assert.equal(groups.length,13);
 const urls=new Set();
 for(const group of groups){
  const topics=findingTopics(group,routes[group.key]);
  assert.ok(topics.length>=2);
  assert.ok(!topics.some(t=>t.title==='Другие примеры'),area+group.key);
  const expected=[...group.normal||[],...group.items].map(r=>r.url).sort();
  assert.deepEqual(topics.flatMap(t=>t.rows).sort(),expected);
  expected.forEach(url=>urls.add(url));
  const host=new Element('main');
  mountQuickAccess(host,{area,groups:[group],routes});
  host.byClass('qGrid')[0].children[0].onclick({});
  const dlg=document.body.children.at(-1);
  assert.equal(dlg.byClass('qTopics')[0].children.length,topics.length);
  for(const [i,t] of topics.entries()){
   const tileEntry=dlg.byClass('qTopics')[0].children[i];
  (tileEntry.className==='qFast'?tileEntry.children[1]:tileEntry).onclick();
   assert.deepEqual(dlg.find(x=>x.href).map(x=>x.href).sort(),[...t.rows].sort());
   dlg.byClass('qHead')[0].children[0].onclick();
   count++;
  }
  dlg.close();
 }
 total+=urls.size;console.log(area,urls.size);
}
const regions=Function(strip('anatomy-regions.js')+'\nreturn regions')();
const source=read('regions.js');
const [regionalFindings,routes]=Function('regions',source.slice(source.indexOf('const quickPaths='),source.indexOf('function render(){'))+'\nreturn [regionalFindings,regionalRoutes]')(regions);
assert.equal(Object.keys(routes).length,8);
let shortcuts=0;
for(const area of Object.keys(routes)){
 const r=regions.find(r=>r.id===area),groups=regionalFindings(r),host=new Element('main');
 if(area.endsWith('-limb'))assert.equal(groups[0].links.length,3);
 assert.deepEqual(new Set(groups.filter(g=>g.key!=='joints').flatMap(g=>g.links.map(a=>a.url.split('#elbow-')[0]))),new Set(r.items.map(a=>a.url)),area);
 mountQuickAccess(host,{area,groups});
 const tiles=host.byClass('qGrid')[0].children;
 assert.equal(tiles.length,groups.length);
 for(const [i,g] of groups.entries()){
  shortcuts++;
  if(g.links.length===1)assert.equal(tiles[i].href,g.links[0].url);
  else{
   tiles[i].onclick({});
   const dlg=document.body.children.at(-1);
   assert.deepEqual(dlg.byClass('qTool').map(a=>a.href),g.links.map(a=>a.url));
   dlg.close();
  }
 }
}
const bones=read('bones-work.js'),items=regions.find(r=>r.id==='bones').items;
const related=Function(bones.slice(bones.indexOf('const related={'),bones.indexOf(' if(related[mode])'))+'return related')();
assert.equal(Object.keys(related).length,6);
for(const [,id] of Object.values(related).flat())assert.ok(items.some(a=>a.url==='bone-'+id+'.html'),id);
console.log({count,total,shortcuts});
