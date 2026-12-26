import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {documents,referenceIds,referenceSet,guideReferences} from '../runtime-overrides/380/atlas-references.js';
import {regionalGuide} from '../runtime-overrides/380/regional-guide.js';
import {regionNavigation} from '../runtime-overrides/380/clinical-start.js';
import {workId} from '../runtime-overrides/380/clinical-case.js';
import {media} from '../runtime-overrides/380/console-media.js';
import {guideRows,guideLink} from '../runtime-overrides/380/guide-data419.js';
import {appendGuideLink} from '../runtime-overrides/380/guide-panel419.js';
import {forms} from '../runtime-overrides/380/report-forms18.js';
import {examples,exampleReferences} from '../runtime-overrides/380/casebook421.js';
import {piQualV2} from '../runtime-overrides/380/prostate-primary-stage4.js';
import '../runtime-overrides/380/prostate-rules.js';
import {assess as recurrence} from '../build/runtime-assets/pirr258-core.js';
import {viRadsPattern} from '../runtime-overrides/380/urinary-stage9-rules.js';
import {assessOvary} from '../runtime-overrides/380/ovary280-score.js';
import {nodeAssessment,emviStatus} from '../runtime-overrides/380/rectal-stage6-rules.js';
import {mrfAssessment,t3Substage} from '../runtime-overrides/380/rectal-cancer-data.js';
import {responsePlan,restagingNode,restagingMRF,restagingEMVI} from '../runtime-overrides/380/rectal-post-stage7-rules.js';
import {classifyFistula} from '../runtime-overrides/380/perianal-stage8-rules.js';
const read=n=>readFileSync(new URL('../runtime-overrides/380/'+n,import.meta.url),'utf8');

// Keep case identities independent of the visible caption and of the menu order.
const expectedCases=[],destinations=new Set(guideRows.map(row=>row[1]));
assert.equal(destinations.size,256);
assert.equal(Object.keys(regionNavigation).length,18);
for(const area of [...Object.keys(regionNavigation),'pelvis']){
 const {groups,pins}=regionalGuide(area);
 const ids=pins.map(pin=>pin.routeId);
 for(const id of Object.keys(regionNavigation[area]?.labels??{}))assert(ids.includes(id),id);
 for(const group of groups){
  assert.equal(typeof group.key,'string');
  expectedCases.push(workId(area,{...group,title:'Renamed'}));
 }
 for(const item of [...pins,...groups.flatMap(g=>g.links)]){
  assert(destinations.has(item.url),item.url);
  assert.equal(guideLink(['Renamed',item.routeId]).url,item.url);
 }
}
assert.equal(expectedCases.length,46);
assert.deepEqual(expectedCases.sort(),Object.keys(media).sort());

for(const [line,page,expected] of [
 ['ARCO IIIA','osteonecrosis',['arco']],['ARCO 1994','osteonecrosis',[]],
 ['PI-RADS 1','prostate-cancer',['pi']],['PI-RADS v1.0','prostate-cancer',[]],
 ['PI-QUAL v2','prostate-cancer',['qual']],['PI-QUAL v1','prostate-cancer',[]],['PI-QUAL 1','prostate-cancer',['qual']],
 ['PI-RR 3','prostate-recurrence',['rr','esurp']],
 ['FIGO 2009','endometrial-cancer',[]],['FIGO 2009','cervical-cancer',[]],
 ['ACR Bone-RADS','bone-ssr',['boneacr']],['Bone-RADS ACR','bone-ssr',['boneacr']],
 ['SSR Bone-RADS','bone-ssr',['bone']],['O-RADS US','orads-mri',[]],
 ['McDonald 2017','multiple-sclerosis',['ms17']],['MAGNIMS 2021','multiple-sclerosis',['magnims']],
 ['ESGAR 2018','rectal-cancer',['rect18']],['ESGAR 2026','rectal-post-treatment',['rest']],
 ['LI-RADS TRA 2018','liver',[]],['LI-RADS TRA 2024','liver',['lrtr']],
 ['LI-RADS CEUS','liver',[]],['Garg 2017','perianal-mri',['fist','garg']],
 ['Lee','spine-guide',[]],['Открыть ZIP','knee',['knee']]
])assert.deepEqual(referenceIds(line,page+'.html',true),expected,line);
for(const [primary,related] of [['cc','ccfix'],['ec','ecfix'],['ms','magnims24'],['garg25','garg'],['out','outMR'],['ramp','greif'],['gout','fuchs']]){
 assert.deepEqual(referenceSet([primary,related,primary]),[primary,related]);
}
const all=[...forms,...examples];
for(const id of Object.keys(exampleReferences))assert(examples.some(e=>e.id===id),id);
for(const row of all){
 for(const id of row.refs)assert(Object.hasOwn(documents,id),row.id+' '+id);
 for(const [key,re] of Object.entries({pi:/PI.RADS/,or:/O.RADS MRI/,bi:/BI.RADS/,arco:/ARCO/,hep:/Hepple/,bosc:/Bosniak/,sch:/Schizas/,my:/миома.*FIGO/i})){
  if(re.test(row.title+' '+row.conclusion))assert(row.refs.includes(key),row.id+' '+key);
 }
}
assert(!exampleReferences['v22-63'].includes('stress'));
assert(forms.every(f=>f.refs.length));
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.isConnected=true}
 append(...nodes){this.children.push(...nodes)}
 setAttribute(name,value){this.attrs[name]=value}
 addEventListener(name,fn){this[name+'Event']=fn}
 showModal(){this.open=true}
 close(){this.open=false;this.closeEvent()}
 remove(){this.isConnected=false}
 focus(){this.focused=true}
 all(){return [this,...this.children.flatMap(n=>n.all())]}
}
globalThis.document={body:new Element('body'),createElement:t=>new Element(t)};
let withReferences=0;
for(const [,url,title] of guideRows){
 const list=new Element('section');
 appendGuideLink(list,url,title,true);
 const links=list.all().filter(n=>n.tag==='a');
 assert.equal(links.length,1);assert.equal(links[0].href,url);
 const ids=guideReferences(title,url),button=list.all().find(n=>n.tag==='button');
 if(!ids.length){assert(!button);continue}
 withReferences++;
 assert(button.textContent.includes(documents[ids[0]][1]));
 button.onclick();
 const modal=document.body.children.at(-1);
 assert(modal.open);
 const anchors=modal.all().filter(el=>el.tag==='a').map(el=>el.href);
 for(const id of referenceSet(ids))assert(anchors.includes(documents[id][6]),title);
 if(ids.includes('lrtr'))assert.equal(anchors.filter(a=>a.includes('TRA-v2024-Core.pdf')).length,2);
 modal.close();assert(button.focused);
}
assert(withReferences>=100);
for(const [pattern,key] of [['HRS','kyoto'],['Garg','garg25'],['ARCO','arco'],['Lee','lee'],['PI-QUAL','qual'],['Insall','ins'],['Koos','koos'],['MRF','rect'],['Goutallier','gout'],['St James ·','james'],['O-RADS','or']]){
 const rows=guideRows.filter(([,url,title])=>title.includes(pattern));
 assert(rows.length);
 for(const [,url,title] of rows)assert(guideReferences(title,url).includes(key),title);
}
console.log({documents:Object.keys(documents).length,guide:guideRows.length,withReferences,examplesWithReferences:all.filter(f=>f.refs.length).length});

// Run the actual change handlers with a single-select DOM model.
class Select {
 options=[];
 replaceChildren(...options){this.options=options}
 get selectedIndex(){return this.options.findIndex(x=>x.value===this.value)}
 choose(value){assert(this.options.some(x=>x.value===value));this.value=value;this.onchange()}
}
const liver=read('liver.html'),controls={};
for(const id of ['therapy420','enh420','trout420','afBox420','af420','upgradeBox420','upgrade420','afLabel420']){
 assert(liver.includes('id="'+id+'"'));controls[id]=new Select();
}
const {therapy420:method,enh420:enh,af420:af,upgrade420:up,trout420:out}=controls;
out.textContent='prompt';method.value='';
Function('document','location','Option',read('hep420.js'))({getElementById:id=>controls[id]},new URL('https://local/liver.html'),class {constructor(text,value){Object.assign(this,{text,value,dataset:{}})}});
assert(enh.disabled);assert(af.disabled);assert(up.disabled);
for(const [mode,key,base] of [['rt','stable','Nonprogressing'],['nr','equivocal','Equivocal']]){
 method.value=mode;method.onchange();assert.equal(out.textContent,'prompt');
 assert(!enh.options.some(o=>o.value===(mode==='rt'?'equivocal':'stable')));
 enh.choose(key);assert(out.textContent.startsWith('LR-TR '+base));
 if(mode==='rt'){af.choose('unchanged');assert(up.disabled);assert(!out.textContent.includes('Viable'))}
 for(const sign of ['dwi','t2','both']){
  af.choose(sign);assert(!up.disabled&&!up.checked);assert(out.textContent.startsWith('LR-TR '+base));
  up.checked=true;up.onchange();assert(out.textContent.startsWith('LR-TR Viable'));
 }
 af.choose('absent');assert(up.disabled&&!up.checked);
 af.choose('dwi');up.checked=true;up.onchange();
 for(const [k,v] of [['none','Nonviable'],['unevaluable','Nonevaluable'],['viable','Viable']]){
  enh.choose(k);assert(out.textContent.startsWith('LR-TR '+v));assert(af.disabled&&up.disabled&&!up.checked);
 }
 if(mode==='rt'){enh.choose('unknown');assert(!out.textContent.includes('LR-TR'))}
 enh.choose(key);af.choose('dwi');up.checked=true;up.onchange();
}
method.value='';method.onchange();assert(!up.checked&&af.disabled&&enh.disabled);

const pi=globalThis.ProstateRules.assess;
for(const dce of ['+','-','X'])for(const t2 of [1,2,3,4,5])for(const dwi of [1,2,3,4,5]){
 const tz=[[1,1,1,1,1],[2,2,2,3,3],[3,3,3,3,4],[4,4,4,4,4],[5,5,5,5,5]];
 assert.equal(pi({zone:'TZ',t2,dwi,dce}).score,tz[t2-1][dwi-1]);
 assert.equal(pi({zone:'PZ',t2,dwi,dce}).score,dce==='+'?[1,2,4,4,5][dwi-1]:dwi);
}
for(const zone of ['TZ','PZ'])for(const [dce,score] of [['+',4],['-',3],['X',null]])assert.equal(pi({zone,t2:3,dwi:'X',dce}).score,score);
for(const [a,b,c,score] of [[4,4,'-',2],[4,4,'X',3],[4,4,'+',3],[4,2,'+',2],[2,4,'-',1],[3,3,'-',2],[2,3,'+',1],[5,4,'+',null]])assert.equal(piQualV2(a,b,c),score);
for(const [therapy,dwi,dce,sameFocus,score] of [['RT',4,4,true,5],['RT',4,4,false,4],['RP',4,2,true,3],['RP',5,3,true,4],['RP',5,3,false,3],['RP',5,4,true,4]])assert.equal(recurrence({therapy,dwi,dce,sameFocus,adequate:true}).score,score);
for(const [sc,dw,ce,category] of [[1,1,1,1],[3,2,2,2],[3,2,3,3],[3,4,3,4],[5,5,4,5],[1,5,1,null],[5,5,'',null]])assert.equal(viRadsPattern({sc,dw,ce,context:'primary',adequate:true,sameLesion:true}).category,category);
for(const [pattern,kinetics,n] of [['endo','',2],['endoMulti','',3],['fatSolid','',4],['solid','earlyLow',4],['solid','earlyHigh',5],['solid','low',3],['solid','noUterus',null],['solid','late',0]])assert.equal(assessOvary({pattern,kinetics,context:'routine',adequate:'yes',implants:'no',origin:'adnexal'}).score,n);
for(const [n,v] of [[0,null],[.9,'T3a'],[1,'T3b'],[5,'T3b'],[5.1,'T3c'],[15,'T3c'],[15.1,'T3d']])assert.equal(t3Substage(n),v);
for(const margin of [0,1,1.1]){
 assert.equal(mrfAssessment(margin,'Опухоль').status,margin<=1?'MRF+':'MRF−');
 assert.equal(restagingMRF({context:'neo',source:'smooth',margin}).status,null);
}
for(const station of ['internal','obturator']){
 assert.equal(nodeAssessment({station,raw:7}).status,'suspicious');
 assert.match(restagingNode({station,current:7,context:'neo',visibility:'visible'}).text,/не устанавливает/);
}
assert.equal(responsePlan({context:'neo',quality:'adequate',response:'near'}).allowT,false);
for(const score of [0,1,2,3,4])assert.equal(restagingEMVI('neo',score),'yc'+emviStatus(score));
for(const [height,risk,extent,complex,garg] of [['low','no','none','simple','I'],['low','yes','none','simple','IIIB'],['high','','none','simple','IIIA'],['high','','ischio','complex','IV'],['high','','rifil','complex','V']])assert.equal(classifyFistula({type:'trans',height,risk,extent,complex}).garg,garg);
console.log('LR-TR, PI-RADS, PI-QUAL, PI-RR, VI-RADS, O-RADS MRI, ESGAR and fistula checks passed');

// Capture callbacks registered by the organ module, leaving the view outside this test.
const abdomen=read('abdomen456.js');
const controlsCode=abdomen.slice(abdomen.indexOf('const url='),abdomen.indexOf('function task('));
const taskCode=abdomen.slice(abdomen.indexOf('const wait='),abdomen.indexOf('function show('));
const calculators={};
const mock={children:Array.from({length:20},()=>({})),style:{},parentElement:{style:{}},before(){},querySelector(){return this},querySelectorAll(){return []}};
for(const organ of ['pancreas','kidneys','adrenals']){
 Function('organ','document','task',controlsCode+taskCode)(organ,{createElement:()=>mock,getElementById:()=>mock},(id,...args)=>{calculators[id]=args[4];return mock});
}
const {ipmn456:ipmn,bos456:bos,growth456:growth}=calculators;
for(const [field,value,expected] of [['duct',5,'WF'],['duct',9.9,'WF'],['duct',10,'HRS'],['growth',2.5,'WF'],['size',30,'WF'],['node',4.9,'WF'],['node',5,'HRS']]){
 assert(ipmn({[field]:value})[0].includes('('+expected+')'));
}
for(const [b,s,n,category] of [[1,1,1,'I'],[1,3,1,'II'],[1,4,1,'IIF'],[4,1,1,'IIF'],[5,1,1,'III'],[1,1,2,'III'],[1,1,3,'IV'],[1,1,4,'IV']]){
 assert(bos({ok:1,b,s,n})[0].startsWith('Bosniak '+category+' ·'));
}
assert(!bos({ok:1,b:1,s:1,n:5})[0].startsWith('Bosniak '));
for(const [prev,now,time,positive] of [[25,30,6,false],[25,30.1,12,true],[15,19,8,false],[15,20,8,true],[15,20,3,false]])
 assert.equal(growth({prev,now,time})[1]===true,positive);
const bowel=read('bowel79.js');
const evaluate=Function('form','$','saved','save',bowel.slice(bowel.indexOf('function evaluate()'),bowel.indexOf('if(saved.form&&'))+'\nreturn evaluate()');
for(const [wall,loss,up,positive] of [[3,65,25,false],[4,50,25,false],[4,51,24.9,false],[4,51,25,true],[7,65,36,true]]){
 const elements=Object.entries({wall,loss,up,extent:4.3}).map(([name,value])=>({name,value:String(value)}));
 elements.push({type:'checkbox',name:'ok',checked:true});elements.tract={selectedIndex:0};
 assert.equal(evaluate({elements},()=>({}),{},()=>{}).startsWith('Стриктура'),positive);
}
console.log('Kyoto, Bosniak, ESE and SAR boundary checks passed');
