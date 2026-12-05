import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const load=f=>import(new URL(f,'file://'+root));
const read=f=>JSON.parse(fs.readFileSync(path.join(root,f)));
const {modules306}=await load('neuro306-data.js');
const {isWhiteMatterPage,whiteMatterComparisons,whiteMatterReports,whiteMatterAnatomy,whiteMatterScheme,whiteMatterIcon,buildWhiteMatterCases,makeWhiteMatterComparison,mountWhiteMatterPatternMenu,whiteMatterCaseURL}=await load('white-matter-console.js');
const {withRegionalMasks}=await load('brain-anatomy-data.js');
const {setFieldOrientation}=await load('field-interaction.js');
const {anatomyFor,tumorConsoleEnabled}=await load('tumor-console.js');
const pages=['demyelination','small-vessel'];
let cases=0,panels=0,panelRefs=0;
const diagrams=new Map();
for(const page of pages){
 assert.ok(isWhiteMatterPage(page));assert.ok(!tumorConsoleEnabled(page),'tumor-family predicate remains scoped');
 const source=modules306[page].cases, built=buildWhiteMatterCases(page,source);
 assert.deepEqual(built.map(c=>c.id),source.map(c=>c.id));
 assert.ok(built.every((c,i)=>c.panels===source[i].panels&&c.source===source[i].source));
 for(const c of built){
  cases++;panels+=c.panels.length;
  assert.ok(whiteMatterReports[c.id]?.every(s=>s.length>20),c.id);
  for(const p of c.panels)assert.ok(fs.existsSync(path.join(root,p.file)),p.file);
  const s=whiteMatterScheme(c.id);if(s)diagrams.set(c.id,s.src);
 }
 for(const c of modules306[page].conditions){
  assert.ok(whiteMatterIcon(c.id).startsWith('data:image/svg+xml,'));
 }
 for(const g of whiteMatterComparisons[page]){
  assert.ok(g.items.length>=2&&g.items.length<=3);
  assert.ok(g.note.length>40);
  for(const spec of g.items){
   const c=modules306[spec.page].cases.find(x=>x.id===spec.id);
   assert.ok(c?.panels[spec.index],spec.id);
   const url=new URL(whiteMatterCaseURL(spec.page,c,spec.index),'https://local.test/');
   assert.equal(url.searchParams.get('case306'),c.id);
   assert.equal(+url.searchParams.get('panel306'),spec.index+1);
   assert.equal(url.hash,'#neuro306');panelRefs++;
  }
 }
}
assert.equal(cases,35);assert.equal(Object.keys(whiteMatterReports).length,cases);
assert.equal(buildWhiteMatterCases('demyelination',modules306.demyelination.cases).filter(c=>c.conditions?.includes('myelitis')).length,6);
assert.deepEqual(buildWhiteMatterCases('small-vessel',modules306['small-vessel'].cases).filter(c=>c.conditions?.includes('caa')).map(c=>c.id),['cmb2']);
assert.ok(!modules306['small-vessel'].cases.some(c=>c.condition==='css'),'must not represent a scheme as a clinical MRI');
for(const id of ['css','caa'])diagrams.set(id,whiteMatterScheme(id).src);
const manifest=read('brain-data.json');manifest.series.forEach(setFieldOrientation);
const anatomy=await withRegionalMasks(read('brain-labels.json'),manifest.series,read);
for(const [id,target]of Object.entries(whiteMatterAnatomy)){
 const [label,series,index,point]=target,s=manifest.series.find(s=>s.id===series&&s.module==='brain3dmri');
 assert.ok(anatomy.slices[s.frames[index].annotation].points.some(p=>p.structure===point),label+' '+id);
 assert.deepEqual(anatomyFor(pages.find(p=>modules306[p].cases.some(c=>c.id===id)),{id}),target);
}
assert.ok(!anatomyFor('demyelination',{id:'mog-cord-sag',title:'мозжечок'}),'no fabricated anatomy jump');
class E {
 constructor(tag){this.tagName=tag;this.children=[];this.attrs={};this.listeners={};this.classList={add(){}};this.value='';}
 append(...children){for(const c of children){this.children.push(c);if(typeof c==='object')c.parentElement=this}}
 prepend(...children){this.children.unshift(...children);children.forEach(c=>c.parentElement=this)}
 replaceChildren(...children){this.children=[];this.append(...children)}
 get childElementCount(){return this.children.length}
 setAttribute(k,v){this.attrs[k]=v}
 addEventListener(k,v){this.listeners[k]=v}
 dispatchEvent(ev){this.listeners[ev.type]?.(ev)}
}
globalThis.document={createElement:t=>new E(t)};
let selected;
const controls=new E('div'),label=new E('label'),pattern=new E('select');
controls.append(label);label.append(pattern);pattern.value='ms';
pattern.addEventListener('change',()=>selected=pattern.value);
const refresh=mountWhiteMatterPatternMenu(controls,pattern,modules306.demyelination.conditions,id=>true);
refresh();assert.ok(label.hidden);
const menu=controls.children[0],choices=menu.children[1].children;
assert.equal(choices.length,9);assert.equal(choices[0].attrs['aria-pressed'],'true');
choices[2].onclick();refresh();assert.equal(selected,'mogad');assert.equal(choices[2].attrs['aria-pressed'],'true');assert.equal(menu.open,false);
for(const page of pages){
 const built=buildWhiteMatterCases(page,modules306[page].cases);let opened;
 const compare=makeWhiteMatterComparison(page,modules306,built,p=>{const figure=new E('figure');figure.panel=p;return figure},(entry,index)=>opened={entry,index});
 const [summary,selector,note,grid]=compare.children;compare.open=true;compare.listeners.toggle();
 assert.ok(grid.children.length>=2);assert.ok(note.textContent);
 for(let i=0;i<whiteMatterComparisons[page].length;i++){
  selector.value=String(i);selector.onchange();
  const specs=whiteMatterComparisons[page][i].items;
  assert.equal(grid.children.length,specs.length);
  for(const [j,node]of grid.children.entries()){
   const spec=specs[j];assert.ok(node.children[1].panel.file);
   const action=node.children.at(-1);
   if(spec.page===page){action.onclick();assert.equal(opened.entry.id,spec.id);assert.equal(opened.index,spec.index);}
   else assert.ok(action.href.includes('case306='+spec.id));
  }
 }
}
globalThis.location={search:'?wmCompare=1',hash:'#white-matter-comparisons'};
const linked=makeWhiteMatterComparison('small-vessel',modules306,modules306['small-vessel'].cases,p=>{const f=new E('figure');f.panel=p;return f},()=>{});
assert.equal(linked.open,true);assert.equal(linked.children[1].value,'1');linked.selectCase('dwmh2');assert.equal(linked.children[1].value,'1');
assert.equal(linked.children[3].children[0].children[1].panel.file,'neuro288/pvh1.png');
const routes=JSON.parse(fs.readFileSync(new URL('../release-inputs/search-routes.json',import.meta.url),'utf8')).additions;
const newRoutes=routes.filter(r=>r.url.startsWith('demyelination.html?condition306=')||r.url.startsWith('small-vessel.html?condition306='));
assert.equal(newRoutes.length,24);
const {searchEntries}=await load('search252-data.js');
for(const r of newRoutes){
 assert.equal(searchEntries.filter(e=>e.url===r.url).length,1);
 const url=new URL(r.url,'https://local.test/'),p=url.pathname.slice(1,-5),kind=url.searchParams.get('condition306'),id=url.searchParams.get('case306');
 const m=modules306[p],entry=buildWhiteMatterCases(p,m.cases).find(c=>c.id===id);assert.ok(entry);
 assert.ok(entry.condition===kind||entry.conditions?.includes(kind));
 if(url.searchParams.has('wmCompare'))assert.ok(whiteMatterComparisons[p][Number(url.searchParams.get('wmCompare'))]);
}
const js=fs.readFileSync(path.join(root,'brain-case-viewer.js'),'utf8'),viewer=fs.readFileSync(path.join(root,'neuro-viewer.js'),'utf8');
assert.ok(viewer.includes('tumorConsoleEnabled(page)||whiteMatter'));
assert.ok(js.includes('buildWhiteMatterCases(page,config.cases)')&&viewer.includes('makeWhiteMatterComparison(page,config.whiteMatterLibrary'));
assert.ok(viewer.includes('appendWhiteMatterScheme(metadata,page,null,pattern.value)'));
assert.ok(fs.readFileSync(path.join(root,'brain.js'),'utf8').includes("'demyelination','small-vessel'"));
assert.ok(fs.readFileSync(path.join(root,'multiple-sclerosis.js'),'utf8').includes('openMSTabFromHash'));
if(process.env.ATLAS_STAGE4_DIAGRAMS)fs.writeFileSync(process.env.ATLAS_STAGE4_DIAGRAMS,JSON.stringify([...diagrams]));
console.log('Stage 4:',cases,'preserved case records,',panels,'published panels;',panelRefs,'comparison panel references;',Object.keys(whiteMatterAnatomy).length,'exact anatomy links;',diagrams.size,'individual schematic routes. UI selectors and frame navigation tested.');
