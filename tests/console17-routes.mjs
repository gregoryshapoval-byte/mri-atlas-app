import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../runtime-overrides/380/'+n+'.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/export /g,'');
class Element {
 constructor(tag){this.tag=tag;this.children=[]}
 get childElementCount(){return this.children.length}
 append(el){this.children.push(el)}
 prepend(el){this.children.unshift(el)}
 setAttribute(key,v){this[key]=v}
 querySelector(){return this.children.find(x=>x['aria-current'])}
}
const document={head:new Element(),createElement:t=>new Element(t),getElementById:()=>({})};
const memory=new Map(),storage={getItem:k=>memory.get(k),setItem:(k,v)=>memory.set(k,v),removeItem:k=>memory.delete(k)};
const code=read('regions').split('const consoleRoutes=')[1].split('function render(){')[0];
const {regions,consoleLinks,consoleRoutes}=Function('document','sessionStorage',
 ['anatomy-regions','male-pelvis-navigation','female-pelvis-navigation'].map(read).join('\n')+
 '\nconst consoleRoutes='+code+'\nreturn {regions,consoleLinks,consoleRoutes}')(document,storage);
function draw(area,q=''){
 const host=new Element();
 consoleLinks(host,regions.find(r=>r.id===area),q);
 return (host.children[0]?.children||[]).flatMap(d=>d.children.slice(1));
}
const labels=new Set(regions.flatMap(r=>draw(r.id)).map(a=>a.textContent));
for(const [,rows] of consoleRoutes)for(const [label] of rows)assert.ok(labels.has(label),label);
for(const [area,term,target] of [['female-pelvis','ршм','stageGuide=1'],['female-pelvis','FIGO 2023','#ec-stages'],
 ['male-pelvis','пи радс','#assessment'],['male-pelvis','mrf','pelvisOrigin=male'],
 ['female-pelvis','mrf','pelvisOrigin=female'],['breast','bi-rads','#birads'],['wrist','пальмер','#palmer']]){
 const first=draw(area,term)[0];assert.ok(first.href.includes(target),term);
 first.onclick();assert.equal(draw(area).find(a=>a['aria-current']).href,first.href);
}
assert.equal(draw('knee','несуществующая').length,0);
assert.equal(draw('female-pelvis','PI-RADS').length,0);
console.log(labels.size,'routes in',regions.filter(r=>draw(r.id).length).length,'regions');
