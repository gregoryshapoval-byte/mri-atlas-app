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
const api=Function('document','localStorage','sessionStorage','history','location',code+'\nreturn {pelvicHome,pelvicHits,groups:femaleFindings()}')(document,storage,storage,{},location);
const urls=new Set();
for(const g of api.groups){
 const paths=g.topics.flatMap(t=>t.rows||[]);
 assert.deepEqual(new Set(paths),new Set([...g.items,...g.normal].map(r=>r.url)));
 paths.forEach(x=>urls.add(x));
 assert.ok(g.action.url&&!g.action.url.includes('male-pelvis.html'));
}
assert.equal(urls.size,100);
assert.equal(api.groups.length,13);
assert.equal(api.groups.flatMap(g=>g.topics).length,69);
assert.ok(api.pelvicHits('УЦ','female-pelvis')[0].url.includes('school=1'));
assert.ok(api.pelvicHits('рак эндометрия','female-pelvis')[0].url.includes('#ec8-assessment'));
const host=new Element('main');
api.pelvicHome(host,true);
assert.equal(host.byClass('fpDirect')[0].children.length,2);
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
const male=new Element('main');
api.pelvicHome(male,false);
assert.equal(male.byClass('fpDirect').length,0);
assert.equal(male.byClass('qGrid')[0].children.length,12);
const fib=read('fibroids.html');
const classify=Function(fib.slice(fib.indexOf('function myomaType('),fib.indexOf('function myomaBrowse('))+'return myomaType')();
for(const [site,part,hybrid,expected] of [
 ['cavity','','',0],['submucous','less','',1],['submucous','more','',2],['contact','','',3],['inside','','',4],
 ['subserous','more','',5],['subserous','less','',6],['outer','','',7],['other','','',8],
 ['both','','25',9],['both','','35','3–5'],['unknown','','',null],['subserous','','',null],['both','','',null]
])assert.equal(classify(site,part,hybrid),expected);
const ec=read('endometrial-stage8.js');
const depth=Function(ec.slice(ec.indexOf('function depthCategory'),ec.indexOf('export function mountAssessment'))+'return depthCategory')();
assert.equal(depth('5','10').category,'≥50%');
assert.equal(depth('4.9','10').category,'<50%');
assert.equal(depth('11','10'),null);
const school=read('female-pelvis-navigator.js');
const demo={context:'primary',id:'demo',title:'Answer',description:'Description',trap:'Trap',frames:[{method:'МРТ',file:'one'},{method:'МРТ',file:'two'}],dest:i=>'test.html?frame='+i};
const helpers={document,location,localStorage:storage,history:{state:{},replaceState(){}},routeParams:new URLSearchParams(),cases:[demo],filters:[['context',[['primary','Oncology']]]],el:(tag,text,cls)=>Object.assign(new Element(tag),{textContent:text,className:cls}),btn:(text,fn,cls)=>Object.assign(new Element('button'),{textContent:text,onclick:fn,className:cls}),link:(text,href)=>Object.assign(new Element('a'),{textContent:text,href}),leadingFrame:()=>0,actualIndex:(_,i)=>i,provenance:()=>new Element('p'),renderImage:(f,p)=>p.append(new Element('img'))};
Function(...Object.keys(helpers),school.slice(school.indexOf('function mountFemaleSchool()'))+'\nmountFemaleSchool()')(...Object.values(helpers));
const click=label=>h.find(n=>n.textContent?.includes(label)&&n.tag==='button')[0].onclick();
click('Oncology');assert.ok(!h.find(n=>n.textContent==='Answer').length);
click('Следующий');click('Показать разбор');
assert.ok(h.find(n=>n.href?.includes('studyIndex=1')).length);
click('Повторить позже');click('Повторить сложные');click('Показать разбор');click('Узнал');
assert.ok(h.find(n=>n.textContent?.includes('освоено 1 из 1')).length);
console.log('Female pelvis guide OK');
