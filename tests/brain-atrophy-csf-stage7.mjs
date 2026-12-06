import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../',import.meta.url));
const runtime=process.env.ATLAS_STAGE7_RUNTIME||path.join(base,'build/runtime-assets');
const fixture=process.env.ATLAS_STAGE7_FIXTURE;
const root=fixture?path.join(base,'runtime-overrides/380'):runtime;
const load=f=>import('data:text/javascript,'+encodeURIComponent(fs.readFileSync(path.join(root,f),'utf8')));
const library=fixture?JSON.parse(fs.readFileSync(fixture,'utf8')):(await load('neuro306-data.js')).modules306;
const s=await load('atrophy-csf-console.js'),wm=await load('white-matter-console.js');
const chiari=s.buildChiariCases(JSON.parse(fs.readFileSync(path.join(runtime,'chiari-real/cases.json'),'utf8')));
const cases={},conditions={};
for(const p of s.stage7Pages){
 cases[p]=p==='chiari'?chiari:s.stage7Cases(p,library[p].cases,library,chiari);
 conditions[p]=p==='chiari'?['chiari','chiari15','measure','mimics'].map(id=>({id,title:id})):s.stage7Conditions(p,library[p].conditions,cases[p]);
 assert.equal(new Set(cases[p].map(c=>c.id)).size,cases[p].length);
 if(p!=='chiari')for(const c of library[p].cases)assert.equal(cases[p].find(x=>x.id===c.id),c);
 for(const c of cases[p]){
  assert.ok(conditions[p].some(k=>k.id===c.condition),c.id);
  assert.ok(c.source,c.id);
  for(const panel of c.panels)assert.ok(fs.statSync(path.join(runtime,panel.file)).size>0,panel.file);
 }
 for(const [key,id] of Object.entries(s.stage7Featured[p])){
  const c=cases[p].find(c=>c.id===id);assert.ok(c&&(c.condition===key||c.conditions?.includes(key)),id);
 }
}
class E{
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.listeners={};this.value='';this.style={};}
 append(...children){for(const c of children){this.children.push(c);if(typeof c==='object')c.parentElement=this;}}
 prepend(...children){this.children.unshift(...children);children.forEach(c=>c.parentElement=this);}
 replaceChildren(...children){this.children=[];this.append(...children);}
 get childElementCount(){return this.children.length;}
 setAttribute(k,v){this.attrs[k]=v;}
 addEventListener(k,v){this.listeners[k]=v;}
 dispatchEvent(ev){this.listeners[ev.type]?.(ev);}
}
globalThis.document={createElement:t=>new E(t)};
let groups=0,links=0,opened;
for(const p of s.stage7Pages){
 const controls=new E('div'),label=new E('label'),pattern=new E('select');controls.append(label);label.append(pattern);pattern.value=conditions[p][0].id;
 let selected;pattern.addEventListener('change',()=>selected=pattern.value);
 const refresh=wm.mountWhiteMatterPatternMenu(controls,pattern,conditions[p],id=>cases[p].some(c=>c.condition===id||c.conditions?.includes(id)),id=>s.stage7Icon(id,p));
 refresh();assert.ok(label.hidden);const choices=controls.children[0].children[1].children;
 for(const [i,c] of conditions[p].entries()){choices[i].onclick();refresh();assert.equal(selected,c.id);assert.equal(choices[i].attrs['aria-pressed'],'true');const parent=new E('div');assert.ok(s.appendStage7Scheme(parent,p,null,c.id));}
 const opts={groups:s.stage7Comparisons[p],id:'stage7-comparisons',parameter:'stage7Compare',label:'Сравнение'};
 const cmp=wm.makeWhiteMatterComparison(p,library,cases[p],panel=>{const e=new E('figure');e.panel=panel;return e;},(entry,index)=>opened={entry,index},opts);
 const [,selector,note,grid]=cmp.children;cmp.open=true;cmp.listeners.toggle();
 for(const [i,g]of opts.groups.entries()){
  groups++;selector.value=String(i);selector.onchange();assert.equal(grid.children.length,g.items.length);assert.ok(note.textContent);
  for(const [j,ref]of g.items.entries()){links++;const c=cases[ref.page].find(x=>x.id===ref.id);assert.ok(c?.panels[ref.index],ref.id);assert.equal(grid.children[j].children[1].panel,c.panels[ref.index]);const a=grid.children[j].children.at(-1);if(ref.page===p){a.onclick();assert.equal(opened.entry.id,ref.id);assert.equal(opened.index,ref.index);}else{const u=new URL(a.href,'https://local.test');assert.equal(u.searchParams.get('case306'),ref.id);assert.equal(Number(u.searchParams.get('panel306')),ref.index+1);}}
 }
}
const routeFile=path.join(base,'release-inputs/search-routes.json'),routes=JSON.parse(fs.readFileSync(routeFile,'utf8'));
if(process.env.ATLAS_STAGE7_GENERATE_ROUTES){
 const add=(url,title,kind,text)=>({url,title,kind,area:'Головной мозг',text,aliases:[title+' МРТ']});
 for(const p of s.stage7Pages){
  for(const condition of conditions[p]){
   const c=cases[p].find(c=>c.id===s.stage7Featured[p]?.[condition.id])||cases[p].find(c=>c.condition===condition.id);
   const q=new URLSearchParams({condition306:condition.id});if(c){q.set('case306',c.id);q.set('panel306','1');}
   let title=p==='chiari'?({chiari:'Киари I',chiari15:'Киари 1,5',measure:'Измерение по линии Мак-Рея',mimics:'Приобретённое опущение миндалин'})[condition.id]:condition.title;
   const url=p+'.html?'+q+'#'+(p==='chiari'?'cases':'neuro306');if(![...routes.existing,...routes.additions].some(x=>x.url===url))routes.additions.push(add(url,title,'Клинический паттерн',c?'Снимки, схема, критерии.':'Критерии и схема; собственных снимков нет.'));
  }
  for(const [i,g] of s.stage7Comparisons[p].entries()){
   const ref=g.items.find(r=>r.page===p);const q=new URLSearchParams({stage7Compare:String(i)});if(ref){const c=cases[p].find(c=>c.id===ref.id);q.set('condition306',c.condition);q.set('case306',c.id);q.set('panel306',String(ref.index+1));}
   routes.additions.push(add(p+'.html?'+q+'#stage7-comparisons',g.title,'Клиническое сравнение',g.note));
  }
 }
 fs.writeFileSync(routeFile,JSON.stringify(routes,null,2)+'\n');
}
const stage=routes.additions.filter(r=>s.stage7Pages.some(p=>r.url.startsWith(p+'.html?')));
for(const r of stage){assert.equal([...routes.existing,...routes.additions].filter(x=>x.url===r.url).length,1);const u=new URL(r.url,'https://local.test'),p=u.pathname.slice(1,-5),q=u.searchParams;if(q.has('case306')){const c=cases[p].find(c=>c.id===q.get('case306'));assert.ok(c);assert.ok(c.panels[Number(q.get('panel306'))-1]);}if(q.has('stage7Compare'))assert.ok(s.stage7Comparisons[p][Number(q.get('stage7Compare'))]);}
console.log(JSON.stringify({pages:s.stage7Pages.map(p=>({p,conditions:conditions[p].length,entries:cases[p].length,panels:cases[p].reduce((n,c)=>n+c.panels.length,0),reports:cases[p].filter(c=>s.stage7Report(p,c)).length})),groups,links,routes:stage.length,actualImageFiles:true}));
