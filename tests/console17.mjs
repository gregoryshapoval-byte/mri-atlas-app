import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=n=>readFileSync(new URL('../runtime-overrides/380/'+n,import.meta.url),'utf8');
class Element {
remove(){}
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
const data={};
const location={href:'https://local/region.html'};
const split=Function(strip('quick-access.js')+'\nreturn findingTopics')();
for(const [area,expression] of Object.entries({
 brain:'brainHome(null)',orbit:'findings()',wrist:'findings',shoulder:'groups',ankle:'findings',
 knee:'groups.map(organize)',breast:'findings()',female:'femaleFindings()',male:'maleFindings()'
})){
 const name=['male','female'].includes(area)?'pelvis':area;
 const source=strip(name+(name==='ankle'?'-menu':'-quick')+'.js');
 const [groups,routes]=Function('location','mountQuickAccess',source+'\nreturn ['+expression+',typeof findingRoutes==="undefined"?null:findingRoutes]')(location,(_,c)=>c.groups);
 for(const g of groups)if(!g.topics)g.topics=split(g,routes[g.key]);
 data[area]=groups;
}
let single=0,visible=0;
let history={state:{},replaceState(s){this.state=s}};
const mount=Function('document','localStorage','sessionStorage','history','location',strip('quick-access.js')+'\nreturn mountQuickAccess')(document,storage,storage,history,{hash:''});
let total=0,bad=0,topics=0,ret=0,issues=[];
for(let [area,groups] of Object.entries(data)){
 const menu=new Element('main');
 mount(menu,{area,groups});
 assert.equal(menu.byClass('qGrid')[0].children.length,12);
 const all=menu.byClass('qAll')[0];
 assert.equal(all.hidden,false);all.onclick();
 const choices=document.body.children.at(-1).byClass('qChoices')[0].children;
 assert.equal(choices.length,13);
 choices[12].onclick();
 assert.ok(document.body.children.at(-1).byClass('qTopics').length);
 for(let g of groups){
 const host=new Element('main'),run=()=>mount(host,{area,groups:[g]});
 run();
 host.byClass('qGrid')[0].children[0].onclick({});
 let dlg=document.body.children.at(-1);
 for(let [i,t] of g.topics.entries()){
  topics++;
  let tile=dlg.byClass('qTopics')[0].children[i];
  if(tile.className==='qFast'){
   single++;if(groups.indexOf(g)<12)visible++;
   const direct=tile.children[0];assert.equal(direct.href,t.rows[0]);
   direct.onclick({});run();dlg=document.body.children.at(-1);
   tile=dlg.byClass('qTopics')[0].children[i];
   assert.equal(tile.children[0].href,direct.href);
   tile.children[1].onclick();
  }else tile.onclick();
  const links=dlg.find(x=>x.href),urls=[...(t.rows||[]),...(t.links||[]).map(l=>l.url)];
  total+=urls.length;
  if(JSON.stringify(links.map(l=>l.href).sort())!==JSON.stringify(urls.sort())){bad++;issues.push([area,g.title,t.title])}
  for(let l of links){
   l.onclick({});
   run();dlg=document.body.children.at(-1);
   if(dlg.byClass('qHead')[0].children[1].textContent!==t.title){issues.push([area,t.title,dlg.byClass('qHead')[0].children[1].textContent,l.href])}else ret++;
  }
  dlg.byClass('qHead')[0].children[0].onclick();
 }
 }
}
assert.deepEqual(issues,[]);
assert.equal(total,ret);
assert.equal(visible,169);
assert.equal(topics,507);
console.log({total,topics,ret,single,visible});
const refs=Function(strip('atlas-references.js')+'\nreturn {referenceIds,documents,authority,bodies,showReference}')();
const ids=refs.referenceIds;
assert.deepEqual(ids('PI‑RADS v2.1'),['pi']);
assert.deepEqual(ids('PI-RR 4'),['rr']);
assert.deepEqual(ids('BI-RADS 2013'),[]);
assert.deepEqual(ids('Киста','cervical-cancer.html?ccdiff=tunnel',true),[]);
assert.deepEqual(ids('FIGO','cervical-cancer.html',true),['cc','eg']);
assert.deepEqual(ids('FIGO 2023','endometrial-cancer.html',true),['ec','eces']);
assert.deepEqual(ids('FIGO','fibroids.html',true),['my','esmy']);
assert.deepEqual(ids('КТ LI-RADS TRA'),['lrtr']);
assert.deepEqual(ids('Bone-RADS'),['bone']);
assert.deepEqual(ids('Hepple III'),['hep']);
assert.deepEqual(ids('McDonald 2017'),['ms17']);
assert.deepEqual(ids('ASAS 2019'),['asas19']);
assert.deepEqual(ids('Очаг в почке'),[]);
assert.deepEqual(ids('Отёк костного мозга'),[]);
assert.deepEqual(ids('Воспаление или опухоль'),[]);
assert.deepEqual(ids('PI-RADS v2.0'),[]);
const render=Function('document',strip('atlas-references.js').replace("if(typeof document!=='undefined')","if(false)")+'\nreturn showReference')(document);
for(const [id,[name,year,kind,by,summary,title,url]] of Object.entries(refs.documents)){
 assert.ok(refs.authority[kind]&&name&&by&&summary&&title);
 assert.match(year,/^(19|20)\d\d$/);assert.match(url,/^https:\/\/(pubmed.ncbi.nlm.nih.gov|www.acr.org|www.nice.org.uk|uroweb.org|doi.org|essr.org)\//);
 render([id],h);
 const dlg=document.body.children.at(-1);
 assert.equal(dlg.open,true);assert.equal(dlg.find(x=>x.href===url).length,1);
 assert.ok(dlg.find(x=>x.textContent===title).length);dlg.close();
}
console.log('Reference dialogs',Object.keys(refs.documents).length);
