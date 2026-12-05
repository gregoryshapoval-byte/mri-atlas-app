import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../',import.meta.url));
const fixture=process.env.ATLAS_STAGE6_FIXTURE;
const root=path.join(base,fixture?'runtime-overrides/380':'build/runtime-assets');
const load=f=>import('data:text/javascript,'+encodeURIComponent(fs.readFileSync(path.join(root,f),'utf8')));
const modules=fixture?JSON.parse(fs.readFileSync(fixture,'utf8')):(await load('neuro306-data.js')).modules306;
const I=await load('infection-console.js'),wm=await load('white-matter-console.js');
const original=modules['brain-infections'];
const cases=I.buildInfectionCases(original.cases,modules),conditions=I.infectionConditions(original.conditions,cases);
assert.equal(conditions.length,14);
for(const c of original.cases){const b=cases.find(x=>x.id===c.id);assert.equal(b,c);if(!fixture)for(const p of c.panels)assert.ok(fs.existsSync(path.join(root,p.file)),p.file);}
assert.equal(new Set(cases.map(c=>c.id)).size,cases.length);
for(const c of cases){assert.ok(conditions.find(x=>x.id===c.condition));if(!fixture)for(const p of c.panels)assert.ok(fs.existsSync(path.join(root,p.file)),p.file);}
let grouped=cases.filter(c=>c.id.startsWith('infection-'));
assert.equal(grouped.length,8);
for(const c of grouped){assert.ok(I.infectionReport(c));for(const p of c.panels)assert.ok(original.cases.some(o=>o.panels.includes(p)&&o.source===c.source));}
assert.ok(!cases.some(c=>c.condition==='autoimmune'));
for(const [condition,id] of Object.entries(I.infectionFeatured))assert.equal(cases.find(c=>c.id===id).condition,condition);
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
const controls=new E('div'),label=new E('label'),pattern=new E('select');controls.append(label);label.append(pattern);pattern.value=conditions[0].id;
let selected;pattern.addEventListener('change',()=>selected=pattern.value);
const refresh=wm.mountWhiteMatterPatternMenu(controls,pattern,conditions,id=>cases.some(c=>c.condition===id),I.infectionIcon);
refresh();assert.ok(label.hidden);const choices=controls.children[0].children[1].children;
assert.equal(choices.length,15);
for(const [i,c] of conditions.entries()){choices[i].onclick();refresh();assert.equal(selected,c.id);assert.equal(choices[i].attrs['aria-pressed'],'true');assert.ok(I.infectionIcon(c.id).startsWith('data:image/svg+xml,'));const parent=new E('div');assert.ok(I.appendInfectionScheme(parent,null,c.id));}
let opened;
const options={groups:I.infectionComparisons,id:'infection-comparisons',parameter:'infectionCompare',label:'Сравнение'};
const cmp=wm.makeWhiteMatterComparison('brain-infections',modules,cases,p=>{const e=new E('figure');e.panel=p;return e;},(entry,index)=>opened={entry,index},options);
const [,selector,note,grid]=cmp.children;cmp.open=true;cmp.listeners.toggle();
for(const [i,g] of I.infectionComparisons.entries()){
 selector.value=String(i);selector.onchange();assert.equal(grid.children.length,g.items.length);assert.ok(note.textContent);
 for(const [j,s] of g.items.entries()){const c=cases.find(x=>x.id===s.id);assert.ok(c?.panels[s.index]);assert.equal(grid.children[j].children[1].panel,c.panels[s.index]);grid.children[j].children.at(-1).onclick();assert.equal(opened.entry.id,s.id);assert.equal(opened.index,s.index);}
}
globalThis.location={search:'?infectionCompare=5',hash:'#infection-comparisons'};
const linked=wm.makeWhiteMatterComparison('brain-infections',modules,cases,p=>new E('figure'),()=>{},options);assert.ok(linked.open);assert.equal(linked.children[1].value,'5');linked.selectCase('abscess-gd');assert.equal(linked.children[1].value,'5');
const routesFile=path.join(base,'release-inputs/search-routes.json');
const routes=JSON.parse(fs.readFileSync(routesFile,'utf8'));
if(process.env.ATLAS_STAGE6_GENERATE_ROUTES){
 const addition=(url,title,kind,text)=>({url,title,kind,area:'Головной мозг',text,aliases:[title+' МРТ']});
 for(const condition of conditions){const c=cases.find(c=>c.id===I.infectionFeatured[condition.id])||cases.find(c=>c.condition===condition.id);const q=new URLSearchParams({condition306:condition.id});if(c){q.set('case306',c.id);q.set('panel306','1');}routes.additions.push(addition('brain-infections.html?'+q+'#neuro306',condition.title,'Клинический паттерн',c?'Реальные МР-панели, схема, описание.':'Учебная схема и критерии; снимков нет.'));}
 for(const [i,g] of I.infectionComparisons.entries()){const ref=g.items[0],c=cases.find(c=>c.id===ref.id);const q=new URLSearchParams({condition306:c.condition,case306:c.id,panel306:String(ref.index+1),infectionCompare:String(i)});routes.additions.push(addition('brain-infections.html?'+q+'#infection-comparisons',g.title,'Клиническое сравнение',g.note));}
 fs.writeFileSync(routesFile,JSON.stringify(routes,null,2)+'\n');
}
const stage=routes.additions.filter(r=>r.url.startsWith('brain-infections.html?'));
assert.equal(stage.length,30);
for(const r of stage){assert.equal([...routes.existing,...routes.additions].filter(x=>x.url===r.url).length,1);const u=new URL(r.url,'https://local.test'),q=u.searchParams;const condition=q.get('condition306');assert.ok(conditions.some(c=>c.id===condition));if(q.has('case306')){const c=cases.find(c=>c.id===q.get('case306'));assert.equal(c.condition,condition);assert.ok(c.panels[Number(q.get('panel306'))-1]);}if(q.has('infectionCompare'))assert.ok(I.infectionComparisons[Number(q.get('infectionCompare'))]);}
const manifest=JSON.parse(fs.readFileSync(path.join(base,'release-inputs/current.json'),'utf8'));assert.equal(manifest.additions.filter(x=>x==='infection-console.js').length,1);
console.log(JSON.stringify({original:original.cases.length,panels:original.cases.reduce((n,c)=>n+c.panels.length,0),conditions:conditions.length,groups:grouped.length,groupedPanels:grouped.reduce((n,c)=>n+c.panels.length,0),reusedPachy:cases.find(c=>c.id==='inflammation-pachy').panels.length,comparisons:I.infectionComparisons.length,references:I.infectionComparisons.reduce((n,c)=>n+c.items.length,0),reports:cases.filter(c=>I.infectionReport(c)).length,routes:stage.length,fixture:!!fixture}));
