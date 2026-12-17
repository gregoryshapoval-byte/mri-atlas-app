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
const {regions,consoleLinks,consoleRoutes}=Function('document','sessionStorage','clinicalQueries',
 ['anatomy-regions','male-pelvis-navigation','female-pelvis-navigation'].map(read).join('\n')+
 '\nconst consoleRoutes='+code+'\nreturn {regions,consoleLinks,consoleRoutes}')(document,storage,Function(read('search252-core')+'\nreturn clinicalQueries')());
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
const html=name=>readFileSync(new URL('../runtime-overrides/380/'+name+'.html',import.meta.url),'utf8');
const ids=new Map();
document.getElementById=id=>ids.get(id);
document.querySelectorAll=()=>[];
let current,landed,review;
const title={after:n=>{current=n}};
const location={hash:''};
const clinical=Function('document','location','requestAnimationFrame','getComputedStyle','revealReview',
 read('clinical-console')+'\nreturn {taskLinks,taskTargets}')(document,location,fn=>fn(),()=>({position:'static'}),n=>{review=n});
let checked=0;
for(const [page,rows] of Object.entries(clinical.taskTargets)){
 const source=html(page);
 assert.ok(source.includes('app-tools251.js'));
 ids.clear();
 for(const [,id] of rows){
  assert.ok(source.includes('id="'+id+'"')||id==='ccGuide'&&read('cervical-stage9').includes("host.id='ccGuide'"),page+'#'+id);
  const own={id,style:{},tagName:'DETAILS',getAttribute:()=>null,scrollIntoView(){landed=id}};
  if(id==='primaryStaging'){
   const panel={hidden:true,getAttribute:()=> 'tab-report'};
   ids.set('tab-report',{click(){panel.hidden=false}});
   own.parentElement=panel;
  }
  ids.set(id,own);
 }
 location.hash='';
 clinical.taskLinks(page,title);
 assert.equal(current.children.length,rows.length);
 for(const [i,[label,id]] of rows.entries()){
  const b=current.children[i];assert.equal(b.textContent,label);
  b.onclick();
  if(page==='endometrial-cancer'){assert.equal(location.hash,id);location.hash='#'+id;b.onclick()}
  assert.equal(landed,id);assert.equal(review,ids.get(id));assert.ok(review.open);
  if(review.parentElement)assert.equal(review.parentElement.hidden,false);
  checked++;
 }
}
let anchors=0;
for(const [,rows] of consoleRoutes)for(const [,url] of rows){
 const [page,hash]=url.split('#');
 const name=page.split('.')[0];
 if(!hash||hash==='ccGuide'||!Object.keys(clinical.taskTargets).concat(['breast-staging','liver','wrist-clinical','rectal-post-treatment','fibroids']).includes(name.replace('.html','')))continue;
 assert.ok(html(name.replace('.html','')).includes('id="'+hash+'"'),url);anchors++;
}
console.log({checked,anchors});
