import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const base=fileURLToPath(new URL('../',import.meta.url));
const fixture=process.env.ATLAS_STAGE5_FIXTURE;
const root=fixture?path.join(base,'runtime-overrides/380'):path.join(base,'build/runtime-assets');
const load=f=>import('data:text/javascript,'+encodeURIComponent(fs.readFileSync(path.join(root,f),'utf8')));
const modules=fixture?JSON.parse(fs.readFileSync(fixture,'utf8')):(await load('neuro306-data.js')).modules306;
const v=await load('vascular-console.js');
const wm=await load('white-matter-console.js');
const {vascularPages,vascularComparisons,buildVascularCases,vascularReport,vascularIcon,vascularFeatured}=v;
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
let originals=0,panels=0,series=0,seriesPanels=0,groups=0,refs=0;
const opts=p=>({groups:vascularComparisons[p],id:'vascular-comparisons',parameter:'vascularCompare',label:'Выбор сосудистого сравнения'});
for(const p of vascularPages){
 const {cases,conditions}=modules[p],built=buildVascularCases(p,cases);
 originals+=cases.length;panels+=cases.reduce((n,c)=>n+c.panels.length,0);
 for(const c of cases){const b=built.find(x=>x.id===c.id);assert.ok(b);assert.equal(b.panels,c.panels);assert.equal(b.source,c.source);if(!fixture)for(const panel of c.panels)assert.ok(fs.existsSync(path.join(root,panel.file)),panel.file);}
 const added=built.filter(c=>!cases.some(x=>x.id===c.id));series+=added.length;
 for(const c of added){seriesPanels+=c.panels.length;assert.ok(c.panels.every(panel=>cases.some(o=>o.panels.includes(panel)&&o.source===c.source)));assert.ok(vascularReport(p,c));}
 for(const [condition,id]of Object.entries(vascularFeatured[p]??{})){const c=built.find(x=>x.id===id);assert.ok(c&&(c.condition===condition||c.conditions?.includes(condition)),id);}
 const controls=new E('div'),label=new E('label'),pattern=new E('select');controls.append(label);label.append(pattern);pattern.value=conditions[0].id;
 let selected;pattern.addEventListener('change',()=>selected=pattern.value);
 const refresh=wm.mountWhiteMatterPatternMenu(controls,pattern,conditions,id=>built.some(c=>c.condition===id||c.conditions?.includes(id)),vascularIcon);
 refresh();assert.ok(label.hidden);const menu=controls.children[0],choices=menu.children[1].children;assert.equal(choices.length,conditions.length+(conditions.length>1?1:0));
 for(let i=0;i<conditions.length;i++){choices[i].onclick();refresh();assert.equal(selected,conditions[i].id);assert.equal(choices[i].attrs['aria-pressed'],'true');assert.ok(vascularIcon(conditions[i].id).startsWith('data:image/svg+xml,'));const parent=new E('div');assert.ok(v.appendVascularScheme(parent,p,null,conditions[i].id));}
 let opened;
 const cmp=wm.makeWhiteMatterComparison(p,modules,built,panel=>{const e=new E('figure');e.panel=panel;return e;},(entry,index)=>opened={entry,index},opts(p));
 const [,selector,note,grid]=cmp.children;cmp.open=true;cmp.listeners.toggle();
 for(const [i,g]of vascularComparisons[p].entries()){
  groups++;selector.value=String(i);selector.onchange();assert.equal(grid.children.length,g.items.length);assert.ok(note.textContent);
  for(const [j,s]of g.items.entries()){refs++;const c=modules[s.page].cases.find(x=>x.id===s.id),panel=c?.panels[s.index];assert.ok(panel,s.id);const node=grid.children[j];assert.equal(node.children[1].panel,panel);const action=node.children.at(-1);if(s.page===p){action.onclick();assert.equal(opened.entry.id,s.id);assert.equal(opened.index,s.index);}else{const u=new URL(action.href,'https://local.test');assert.equal(u.searchParams.get('case306'),s.id);assert.equal(Number(u.searchParams.get('panel306')),s.index+1);}}
 }
}
assert.equal(originals,122);assert.equal(panels,162);assert.equal(series,7);assert.equal(seriesPanels,29);
globalThis.location={search:'?vascularCompare=2',hash:'#vascular-comparisons'};
const linked=wm.makeWhiteMatterComparison('stroke',modules,modules.stroke.cases,p=>{const e=new E('figure');e.panel=p;return e;},()=>{},opts('stroke'));
assert.equal(linked.open,true);assert.equal(linked.children[1].value,'2');linked.selectCase('ischemia-1');assert.equal(linked.children[1].value,'2');
const routes=JSON.parse(fs.readFileSync(path.join(base,'release-inputs/search-routes.json'),'utf8'));
const all=[...routes.existing,...routes.additions];
const stage=routes.additions.filter(r=>r.url.includes('vascularCompare=')||r.url.includes('case306=series-'));
for(const r of stage){assert.equal(all.filter(x=>x.url===r.url).length,1);const u=new URL(r.url,'https://local.test'),p=u.pathname.slice(1,-5);assert.ok(vascularPages.includes(p));const c=buildVascularCases(p,modules[p].cases).find(c=>c.id===u.searchParams.get('case306'));assert.ok(c);assert.equal(c.condition,u.searchParams.get('condition306'));assert.ok(c.panels[Number(u.searchParams.get('panel306'))-1]);if(u.searchParams.has('vascularCompare'))assert.ok(vascularComparisons[p][Number(u.searchParams.get('vascularCompare'))]);}
const manifest=JSON.parse(fs.readFileSync(path.join(base,'release-inputs/current.json'),'utf8'));assert.equal(manifest.additions.filter(x=>x==='vascular-console.js').length,1);
console.log('Stage 5: '+originals+' original entries / '+panels+' panels; '+series+' grouped cases / '+seriesPanels+' panels; '+groups+' comparisons / '+refs+' references; '+stage.length+' routes. '+(fixture?'Source metadata fixture only; APK image files not checked.':'Packaged image paths checked.'));
