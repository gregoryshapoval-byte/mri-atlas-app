import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {pathToFileURL} from 'node:url';
const root=path.resolve('build/runtime-assets'),url=n=>pathToFileURL(path.join(root,n)).href;
const {rectalCases,media,normalLink,stage6Groups}=await import(url('rectal-stage6-data.js'));
const {t3Substage,emviStatus,nodeAssessment,stationCategory,stations}=await import(url('rectal-stage6-rules.js'));
const {mrfAssessment,report}=await import(url('rectal-cancer-data.js'));
const {searchEntries}=await import(url('search252-data.js'));
const {cases:old}=await import(url('rectal-cases-data.js'));
const primary=rectalCases.filter(c=>c.tab!=='response');
assert.equal(primary.length,22);assert.equal(primary.reduce((s,c)=>s+media(c).panels.length,0),59);assert.equal(rectalCases.length,30);
assert.equal(new Set(rectalCases.map(c=>c.id)).size,30);for(const c of old)assert.ok(rectalCases.some(x=>x.id===c.id));
const hash=f=>createHash('sha256').update(fs.readFileSync(path.join(root,f))).digest('hex');
const anatomy=JSON.parse(fs.readFileSync(path.join(root,'male-pelvis-mri-data.json')));
for(const c of rectalCases){
 const m=media(c);assert.equal(hash(m.path),m.layout.sha256);
 for(const p of m.panels){const [x,y,w,h]=p.box;assert.ok(x>=0&&y>=0&&w>0&&h>0&&x+w<=m.layout.width&&y+h<=m.layout.height,c.id)}
 assert.ok(searchEntries.some(e=>e.url==='rectal-cancer.html?case252='+c.id+'&tab252=cases'),c.id);
 if(c.tab!=='response'){assert.ok(c.report&&c.scheme);for(const plane of ['ax','sag','cor']){const q=new URL(normalLink(c,1,plane),'https://atlas.test');const s=anatomy.series.find(x=>x.id===q.searchParams.get('series'));assert.ok(s.frames.some(f=>f.sourceFrame===+q.searchParams.get('frame')));assert.equal(q.searchParams.get('returnRectal'),c.id);assert.equal(q.searchParams.get('returnFrame'),'1')}}
}
const credits=JSON.parse(fs.readFileSync(path.join(root,'rectal-stage6/ATTRIBUTION.json')));
assert.equal(credits.length,2);for(const c of credits){assert.equal(c.license,'CC BY 4.0');assert.equal(hash(c.file),c.layout.sha256);assert.equal(c.layout.panels.length,4)}
for(const [val,want] of [['',null],['0',null],['-1',null],['bad',null],['0,5','T3a'],['0.99','T3a'],['1','T3b'],['5','T3b'],['5.01','T3c'],['15','T3c'],['15.1','T3d']])assert.equal(t3Substage(val),want);
for(const [v,want] of [['',null],['0','EMVI−'],['1','EMVI−'],['2','EMVI−'],['3','EMVI+'],['4','EMVI+'],['5',null]])assert.equal(emviStatus(v),want);
for(const source of ['Опухоль','EMVI','Неровный депозит / узел с выходом за капсулу'])for(const [v,status] of [['0','MRF+'],['1','MRF+'],['1.01','MRF−'],['','не оценена']])assert.equal(mrfAssessment(v,source).status,status);
assert.equal(mrfAssessment('0','Гладкий лимфоузел').status,'не оценена');
let n=0;for(const size of [4.9,5,6.9,7,8.9,9])for(let mask=0;mask<8;mask++){
 const round=!!(mask&1),irregular=!!(mask&2),heterogeneous=!!(mask&4),count=[round,irregular,heterogeneous].filter(Boolean).length;
 const r=nodeAssessment({station:'mesorectal',raw:String(size),round,irregular,heterogeneous});
 assert.equal(r.status==='suspicious',size>=9||(size>=5?count>=2:count===3));n++;
 for(const station of ['obturator','internal']){const x=nodeAssessment({station,raw:String(size),round,irregular,heterogeneous});assert.equal(x.status,size>=7?'suspicious':size>=5&&count?'morphology':'not-threshold');n++}
}
for(const [station] of stations)for(const dentate of ['below','not-below','unknown']){
 const cat=['mesorectal','obturator','internal'].includes(station)?'N':station==='inguinal'?(dentate==='below'?'N':dentate==='not-below'?'M':null):'M';
 assert.equal(stationCategory(station,dentate),cat)
}
assert.equal(nodeAssessment({station:'external',raw:'9',elongatedDorsal:true}).status,'benign-pattern');
assert.equal(nodeAssessment({station:'inguinal',raw:'9',dentate:'unknown'}).category,null);
assert.equal(nodeAssessment({station:'obturator',raw:'x'}).status,'unknown');
const v=report({height:'5',arj:'2',length:'24',mrf:'1',source:'EMVI',emvi:'выявлена',emviGrade:'3',depth:'4',sto:'ниже / на уровне STO',ct:'cT3b',cn:'possible'});
for(const part of ['перехода: 2 см','края: 5 см','cT3b','возможное cN+','MRF+','балл 3','Нерегионарные узлы','Внутренний сфинктер'])assert.ok(v.includes(part),part);
assert.ok(report({}).includes('cT___')&&report({}).includes('cN___'));
const html=fs.readFileSync(path.join(root,'rectal-cancer.html'),'utf8');
for(const id of ['cases','staging','nodes','report','localStage','nodeTool','emviTool','clinicalT','extraDepth','cnConfidence','arj'])assert.ok(html.includes('id="'+id+'"'));
for(const script of ['rectal-cases.js','rectal-cancer.js','rectal-stage6-tools.js'])assert.ok(html.includes('src="'+script+'"'));
assert.ok(html.includes('≤3 мм')&&html.includes('77%')&&html.includes('зубчатой линии'));
class El{
 constructor(tag='div'){this.tag=tag;this.children=[];this.dataset={};this.style={};this.attrs={};this.listeners={};this.value='';this.className='';this.ownerDocument=globalThis.document;this.classList={add:s=>this.className+=' '+s};this.checked=false}
 append(...ns){this.children.push(...ns)}
 replaceChildren(...ns){this.children=ns}
 setAttribute(k,v){this.attrs[k]=v}
 getAttribute(k){return this.attrs[k]??null}
 addEventListener(k,v){(this.listeners[k]??=[]).push(v)}
 dispatchEvent(e){for(const f of this.listeners[e.type]||[])f(e);if(e.type==='change')this.onchange?.(e)}
 querySelectorAll(t){return this.children.flatMap(x=>typeof x==='object'?[...(x.tag===t||t.startsWith('.')&&x.className.split(' ').includes(t.slice(1))?[x]:[]),...x.querySelectorAll(t)]:[])}
 querySelector(t){return this.querySelectorAll(t)[0]||null}
 get childElementCount(){return this.children.length}
 focus(){} scrollIntoView(){} showModal(){this.open=true} close(){this.open=false;this.dispatchEvent({type:'close'})}
}
const storage=new Map();globalThis.sessionStorage={getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)};
function mount(query){
 const els=new Map(),get=id=>{if(!els.has(id))els.set(id,new El());return els.get(id)};
 const d=globalThis.document={createElement:t=>new El(t),createElementNS:(_,t)=>new El(t),getElementById:get,head:new El('head'),body:new El('body'),activeElement:new El(),querySelector:()=>null,querySelectorAll:()=>[]};
 const dlg=get('caseZoom'),scroll=new El();scroll.className='caseZoomScroll';const close=new El('button');close.className='close';dlg.append(scroll,close);
 globalThis.location={pathname:'/rectal-cancer.html',search:query,href:'https://atlas.test/rectal-cancer.html'+query};
 globalThis.history={state:null,replaceState:(_,__,href)=>{globalThis.location.href=href}};
 return get;
}
let get=mount('?case252=t3b-depth&frame=1');
await import(url('rectal-cases.js')+'?test=1');
let section=get('realCase'),select=get('caseChoices').querySelector('select');
assert.equal(select.value,'t3b-depth');assert.equal(select.children.length,22);assert.ok(section.querySelector('img').alt.startsWith('f ·'));
section.querySelectorAll('button').find(b=>b.attrs['aria-label']==='Следующая панель').onclick();
assert.ok(section.querySelector('img').alt.startsWith('e ·'));assert.ok(location.href.includes('frame=0'));
for(const c of primary){select.value=c.id;select.onchange();assert.equal(select.value,c.id);assert.ok(section.querySelector('img').src===media(c).path);assert.ok(section.querySelectorAll('figure').length>=1,c.id)}
const group=get('caseFilters').querySelector('select');group.value='После лечения · архив';group.onchange();
select=get('caseChoices').querySelector('select');assert.equal(select.children.length,8);select.value='shine';select.onchange();assert.equal(select.value,'shine');
get=mount('?case252=low-eas&frame=0');
await import(url('rectal-cases.js')+'?test=2');assert.equal(get('caseChoices').querySelector('select').value,'low-eas');
assert.ok(get('realCase').querySelectorAll('a').some(a=>a.href.includes('series=314-contraste_&frame=197')));
get=mount('?case252=complete');await import(url('rectal-cases.js')+'?test=3');assert.equal(get('caseChoices').querySelector('select').children.length,8);
console.log('PASS primary rectal: 22 cards / 59 positions, 8 archived response routes, 2 new licensed compositions, '+n+' node boundary cases, 18 regional mappings, T3/MRF/EMVI, report, normal AX/SAG/COR return and DOM viewer');
