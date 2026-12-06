import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../',import.meta.url));
const runtime=process.env.ATLAS_STAGE8_RUNTIME||path.join(base,'build/runtime-assets');
const fixture=process.env.ATLAS_STAGE8_FIXTURE;
const root=fixture?path.join(base,'runtime-overrides/380'):runtime;
const load=(f,d=root)=>import('data:text/javascript,'+encodeURIComponent(fs.readFileSync(path.join(d,f),'utf8')));
const library=fixture?JSON.parse(fs.readFileSync(fixture,'utf8')):(await load('neuro306-data.js')).modules306;
const s=await load('brain-stage8-console.js'),wm=await load('white-matter-console.js');
const all={},conditions={},unique=new Set();
for(const p of s.stage8Pages){
 all[p]=p==='neurofibromatosis'?s.nfCases:s.buildStage8Cases(p,library[p].cases,library);
 conditions[p]=p==='neurofibromatosis'?s.nfConditions:s.stage8Conditions(p,library[p].conditions);
 assert.equal(new Set(all[p].map(c=>c.id)).size,all[p].length);
 if(p!=='neurofibromatosis')for(const c of library[p].cases)assert.equal(all[p].find(x=>x.id===c.id),c);
 for(const c of all[p]){
  assert.ok(conditions[p].some(k=>k.id===c.condition),c.id);assert.ok(c.source,c.id);
  for(const panel of c.panels){assert.ok(fs.statSync(path.join(runtime,panel.file)).size>0,panel.file);unique.add(panel.file);}
 }
 for(const [key,id] of Object.entries(s.stage8Featured[p])){
  const c=all[p].find(c=>c.id===id);assert.ok(c&&(c.condition===key||c.conditions?.includes(key)),id);
 }
}
assert.equal(all.neurofibromatosis.length,7);
assert.equal(all.nvc310.filter(c=>c.id==='v-contact-fiesta').length,1);
assert.equal(all.nvc310.find(c=>c.id==='stage8-viii').panels.length,2);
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
let groups=0,refs=0,opened;
for(const p of s.stage8Pages){
 const figures=['epilepsy','brain-trauma','toxic-hypoxic'].includes(p)?(await load(p+'-figures.js',runtime)).figures:{};
 const controls=new E('div'),label=new E('label'),pattern=new E('select');controls.append(label);label.append(pattern);pattern.value=conditions[p][0].id;
 let selected;pattern.addEventListener('change',()=>selected=pattern.value);
 const refresh=wm.mountWhiteMatterPatternMenu(controls,pattern,conditions[p],id=>all[p].some(c=>c.condition===id||c.conditions?.includes(id)),id=>s.stage8Icon(id,p));
 refresh();assert.ok(label.hidden);const choices=controls.children[0].children[1].children;
 for(const [i,c] of conditions[p].entries()){choices[i].onclick();refresh();assert.equal(selected,c.id);assert.equal(choices[i].attrs['aria-pressed'],'true');assert.ok(s.stage8Icon(c.id,p).startsWith('data:image/svg+xml,'));const parent=new E('div');assert.ok(s.appendStage8Scheme(parent,p,null,c.id,figures));}
 const opts={groups:s.stage8Comparisons[p],id:'stage8-comparisons',parameter:'stage8Compare',label:'Сравнение'};
 const cmp=wm.makeWhiteMatterComparison(p,library,all[p],panel=>{const e=new E('figure');e.panel=panel;return e;},(entry,index)=>opened={entry,index},opts);
 const [,selector,note,grid]=cmp.children;cmp.open=true;cmp.listeners.toggle();
 for(const [i,g] of opts.groups.entries()){
  groups++;selector.value=String(i);selector.onchange();assert.equal(grid.children.length,g.items.length);assert.ok(note.textContent);
  for(const [j,r] of g.items.entries()){refs++;const c=all[r.page].find(x=>x.id===r.id);assert.ok(c?.panels[r.index],r.id);assert.equal(grid.children[j].children[1].panel,c.panels[r.index]);const a=grid.children[j].children.at(-1);a.onclick();assert.equal(opened.entry.id,r.id);assert.equal(opened.index,r.index);}
 }
}
const routeFile=path.join(base,'release-inputs/search-routes.json'),routes=JSON.parse(fs.readFileSync(routeFile,'utf8'));
if(process.env.ATLAS_STAGE8_GENERATE_ROUTES){
 const add=(url,title,kind,text)=>({url,title,kind,area:'Головной мозг',text,aliases:[title+' МРТ']});
 for(const p of s.stage8Pages){
  for(const condition of conditions[p]){
   const c=all[p].find(c=>c.id===s.stage8Featured[p]?.[condition.id])||all[p].find(c=>c.condition===condition.id);
   const q=new URLSearchParams({condition306:condition.id});if(c){q.set('case306',c.id);q.set('panel306','1');}
   const url=p+'.html?'+q+'#neuro306';if(![...routes.existing,...routes.additions].some(x=>x.url===url))routes.additions.push(add(url,condition.title,'Клинический паттерн',c?'Реальные изображения, схема и критерии.':'Критерии, схема и связанные разделы; отдельной иллюстрации нет.'));
  }
  for(const [i,g] of s.stage8Comparisons[p].entries()){
   const r=g.items[0],c=all[p].find(x=>x.id===r.id),q=new URLSearchParams({stage8Compare:String(i),condition306:c.condition,case306:c.id,panel306:String(r.index+1)});
   routes.additions.push(add(p+'.html?'+q+'#stage8-comparisons',g.title,'Клиническое сравнение',g.note));
  }
 }
 fs.writeFileSync(routeFile,JSON.stringify(routes,null,2)+'\n');
}
const stage=routes.additions.filter(r=>s.stage8Pages.some(p=>r.url.startsWith(p+'.html?')));
for(const r of stage){const u=new URL(r.url,'https://local.test');if(!u.searchParams.has('condition306'))continue;assert.equal([...routes.existing,...routes.additions].filter(x=>x.url===r.url).length,1);const p=u.pathname.slice(1,-5),q=u.searchParams;assert.ok(conditions[p].some(c=>c.id===q.get('condition306')));if(q.has('case306')){const c=all[p].find(c=>c.id===q.get('case306'));assert.ok(c);assert.ok(c.panels[Number(q.get('panel306'))-1]);}if(q.has('stage8Compare'))assert.ok(s.stage8Comparisons[p][Number(q.get('stage8Compare'))]);}
console.log(JSON.stringify({pages:s.stage8Pages.map(p=>({p,conditions:conditions[p].length,entries:all[p].length,panels:all[p].reduce((n,c)=>n+c.panels.length,0),reports:all[p].filter(c=>s.stage8Report(p,c)).length})),groups,refs,routes:stage.length,unique:unique.size,actualImageFiles:true}));
