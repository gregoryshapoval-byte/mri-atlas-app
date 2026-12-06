import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const runtime=path.resolve(process.env.ATLAS_RUNTIME||'build/runtime-assets');
const load=n=>import(pathToFileURL(path.join(runtime,n)));
const {modules306:library}=await load('neuro306-data.js');
const {diffusionCases}=await load('nav327-diffusion.js');
const tumor=await load('tumor-console.js'),met=await load('tumor-case-groups.js'),wm=await load('white-matter-console.js'),vas=await load('vascular-console.js'),inf=await load('infection-console.js'),s7=await load('atrophy-csf-console.js'),s8=await load('brain-stage8-console.js'),fu=await load('followup-console.js');
const chiari=s7.buildChiariCases(JSON.parse(fs.readFileSync(path.join(runtime,'chiari-real/cases.json'),'utf8')));
const data=JSON.parse(fs.readFileSync(path.join(runtime,'brain-data.json'),'utf8')),labels=JSON.parse(fs.readFileSync(path.join(runtime,'brain-labels.json'),'utf8'));
const catalog={},conditions={},files=new Set(),panels=[],missing=[],wrong=[],duplicates=[],empty=[];let n=0,targets=0;
for(const [page,m] of Object.entries(library).filter(([p])=>!p.startsWith('shoulder-'))){
 let cs=m.cases,ks=m.conditions;
 if(page==='brain-metastases'){cs=met.classifyMetastasisCases(cs);cs=[...met.buildTumorCaseGroups(cs),...cs];}
 if(fu.isFollowupPage(page))cs=fu.buildFollowupCases(page,cs);
 if(wm.isWhiteMatterPage(page))cs=wm.buildWhiteMatterCases(page,cs);
 if(vas.isVascularPage(page))cs=vas.buildVascularCases(page,cs);
 if(inf.isInfectionPage(page)){cs=inf.buildInfectionCases(cs,library);ks=inf.infectionConditions(ks,cs);}
 if(s7.isStage7Page(page)){cs=s7.stage7Cases(page,cs,library,chiari);ks=s7.stage7Conditions(page,ks,cs);}
 if(s8.isStage8Page(page)){cs=s8.buildStage8Cases(page,cs,library);ks=s8.stage8Conditions(page,ks);}
 if(page==='glioblastoma'){let primary=diffusionCases.find(x=>x.example.id==='gbm-henriksen-fig10').example;cs=[{...primary,condition:'typical'},...cs];}
 if(page==='stroke')for(const id of ['ischemia-lu-fig1','subacute-infarct-cai-fig1']){const {example}=diffusionCases.find(x=>x.example.id===id);cs=[...cs,{...example,condition:'ischemia'}];}
 if(page==='brain-infections'){const {example}=diffusionCases.find(x=>x.example.id==='brain-infections--abscess-gd');cs=[...cs,{...example,id:'abscess-diffusion-pair',condition:'abscess'}];}
 catalog[page]=cs;conditions[page]=ks;
 for(const c of m.cases){const kept=cs.find(x=>x.id===c.id);assert.ok(kept,page+':'+c.id);assert.deepEqual(kept.panels,c.panels,page+':'+c.id);}
}
catalog.chiari=chiari;conditions.chiari=['chiari','chiari15','measure','mimics'].map(id=>({id,title:id}));catalog.neurofibromatosis=s8.nfCases;conditions.neurofibromatosis=s8.nfConditions;
for(const [page,cs] of Object.entries(catalog)){
 const ks=conditions[page];const ids=new Set();
 for(const c of cs){n++;if(ids.has(c.id))duplicates.push([page,c.id]);ids.add(c.id);if(!ks.some(k=>k.id===c.condition))wrong.push([page,c.id,c.condition]);
  assert.ok(c.panels.length,page+':'+c.id);for(const panel of c.panels){files.add(panel.file);panels.push({file:panel.file,box:panel.box});if(!fs.existsSync(path.join(runtime,panel.file)))missing.push([page,c.id,panel.file]);}
  const target=tumor.anatomyFor(page,c);if(target){const [name,plane,index,point]=target;const frame=data.series.find(s=>s.id===plane&&s.group==='multiplanar').frames[index];assert.ok(labels.slices[frame.annotation].points.some(p=>p.structure===point),`${name} ${page}:${c.id}`);targets++;}
 }
 for(const k of ks)if(!cs.some(c=>c.condition===k.id||c.conditions?.includes(k.id)))empty.push([page,k.id]);
}
assert.deepEqual(missing,[]);assert.deepEqual(duplicates,[]);assert.deepEqual(wrong,[]);
const intraventricular=catalog['brain-metastases'].filter(c=>c.condition==='ventricle'||c.conditions?.includes('ventricle')).map(c=>c.id);
assert.deepEqual(intraventricular,['met-8-00','met-8-01','exp34-iv-met']);
assert.equal(catalog['brain-metastases'].find(c=>c.id==='met-2-series').panels.length,6);
assert.equal(wm.whiteMatterCaseURL('chiari',{id:'chiari-sih',condition:'mimics'},2),'chiari.html?condition306=mimics&case306=chiari-sih&panel306=3#cases');
// Runtime registry must contain all changed assets (no historical generators).
const manifest=JSON.parse(fs.readFileSync('release-inputs/current.json','utf8'));
for(const f of ['neuro-viewer.js','brain-case-viewer.js','tumor-console.js','tumor-console.css','tumor-case-groups.js','white-matter-console.js','glioblastoma-viewer.js','regions.js','brain-tumors.html','brain-metastases-module.html','after-treatment.html'])assert.ok([...manifest.additions,...manifest.overrides].includes(f),f);
// Menu icons are decorative vectors; source clinical frames stay in the data.
let iconCount=0;
for(const [f,expected] of [['brain-tumors.html',20],['brain-metastases-module.html',2],['after-treatment.html',2]]){const html=fs.readFileSync(path.join(runtime,f),'utf8');const icons=[...html.matchAll(/class="clinicalMenuIcon"[^>]+src="data:image\/svg\+xml,([^"]+)"/g)];assert.equal(icons.length,expected);for(const i of icons)assert.ok(decodeURIComponent(i[1]).startsWith('<svg'));iconCount+=icons.length;}
const region=fs.readFileSync(path.join(runtime,'regions.js'),'utf8');assert.ok(region.includes('Stage 9: cover the remaining brain-menu leaves'));
if(process.env.ATLAS_STAGE9_PANELS)fs.writeFileSync(process.env.ATLAS_STAGE9_PANELS,JSON.stringify(panels));
console.log(JSON.stringify({modules:Object.keys(catalog).length,patterns:Object.values(conditions).reduce((a,b)=>a+b.length,0),cases:n,panels:panels.length,uniqueFiles:files.size,anatomyLinks:targets,patternsWithoutImages:empty.length,menuIcons:iconCount}));
