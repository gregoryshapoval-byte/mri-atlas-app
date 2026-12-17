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
const code=(read('quick-access.js')+'\n'+read('pelvis-quick.js')).replace(/^import .*$/gm,'').replace(/export /g,'');
const location={href:'https://local/region.html?area=female-pelvis'};
const api=Function('document','localStorage','sessionStorage','history','location',code+'\nreturn {pelvicHome,pelvicHits,groups:maleFindings()}')(document,storage,storage,{},location);
const urls=new Set();
for(const g of api.groups){
 const paths=g.topics.flatMap(t=>t.rows||[]);
 assert.deepEqual(new Set(paths),new Set([...g.items,...g.normal].map(r=>r.url)),g.key);
 paths.forEach(x=>urls.add(x));
 assert.ok(g.action.url&&!g.action.url.includes('female-pelvis.html'));
 assert.ok(g.topics[0].rows.every(u=>u.includes('structure=')));
}
assert.equal(urls.size,95);
assert.equal(api.groups.length,13);
const search=s=>api.pelvicHits(s,'male-pelvis')[0].url;
assert.match(search('рак прямой кишки'),/#staging/);
assert.match(search('PI-RADS'),/#assessment/);
assert.match(search('PI-RADS 3'),/case338=/);
assert.match(search('плотность ПСА'),/#primaryVolume/);
const host=new Element('main');
api.pelvicHome(host,false);
assert.equal(host.byClass('fpDirect').length,0);
const tiles=host.byClass('qGrid')[0].children;
assert.equal(tiles.length,12);
for(const tile of tiles){
 tile.onclick({});
 const dlg=document.body.children[0],count=dlg.byClass('qTopics')[0].children.length;
 for(let j=0;j<count;j++){
  const tileEntry=dlg.byClass('qTopics')[0].children[j];
  (tileEntry.className==='qFast'?tileEntry.children[1]:tileEntry).onclick();
  assert.ok(dlg.find(x=>x.href).length);
  dlg.byClass('qHead')[0].children[0].onclick();
 }
 dlg.close();
}
const script=read('prostate-cancer.js');
const zoneRoute=script.slice(script.lastIndexOf("if(location.hash==='#assessment')"));
for(const z of ['PZ','TZ']){
 const state={},panel={querySelector:()=>({after(){}}),scrollIntoView(){state.scrolled=true}};
 const url=new URL(api.groups.find(g=>g.key===z.toLowerCase()).action.url,location.href);
 Function('location','activate','el','score','calculate','document','requestAnimationFrame',zoneRoute)(
 url,()=>{},id=>id==='assessment'?panel:state,v=>state.scale=v,()=>{}, {...document,readyState:'complete'},fn=>fn());
 assert.ok(panel.open&&state.scrolled);
 assert.equal(state.value,z);assert.equal(state.scale,z);
}
console.log('Male pelvis OK',urls.size,api.groups.flatMap(g=>g.topics).length);

const nav=read('male-pelvis-navigator.js');
const route=nav.slice(nav.indexOf('const entryFinding='),nav.indexOf('const skipped='));
const metadata=read('male-pelvis-navigator-data.js');
const literal=metadata.slice(metadata.indexOf('export const filters=')+'export const filters='.length);
const filters=Function('return '+literal.slice(0,literal.indexOf('];')+1))();
for(const [finding,want] of [['restriction',['primary','prostate','restriction']],['fistula',['fistula','anal']],['urethra',['urethra']]]){
 const url=new URL('https://local/male-pelvis-navigator.html?finding='+finding);
 const actual=Function('location','filters','history','$','let selection,scroll,opened,absent=new Set();'+route+';return selection.flat()')(url,filters,{replaceState(){}},()=>({}));
 assert.deepEqual(actual,want);
}
