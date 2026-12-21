// From repository root after runtime preparation: node --expose-internals tools/inventory221.mjs (Node 24).
import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const root=resolve('build/runtime-assets'),out='build/inventory221';
fs.mkdirSync(out,{recursive:true});
const read=f=>fs.readFileSync(resolve(root,f),'utf8'),exists=f=>fs.existsSync(resolve(root,f)),load=f=>import(pathToFileURL(resolve(root,f+'.js')));
const {regions}=await load('anatomy-regions'),{catalog}=await load('search252-catalog'),{guideRows}=await load('guide-data419'),{regionalGuide}=await load('regional-guide');
const {forms,pageExamples,showPageExample,hipIllustration22}=await load('report-forms18'),{examples}=await load('casebook421'),{examplePages}=await load('examples-entry421');
const {media}=await load('console-media'),{reportGroups,linkedReport,focusFrame,panelDestination221}=await load('console-work'),{panels}=await load('clinical-frames'),{topics,frames}=await load('focus21-data');
const {hipPages}=await load('hip275-data'),{kneeFrameReport,kneeExamples}=await load('knee-examples421'),{differentialFor}=await load('differential22');
const {combinations,matchFindings,findingDestination}=await load('finding-search');
const names=Object.fromEntries(regions.map(r=>[r.id,r.name])),page=u=>u.split(/[?#]/)[0].replace(/\.html$/,'');
const area=a=>names[a]||a||'Без области';
const routes=[],links=[],placements=[],files=[],groups=[],pages=[],data=[];
const split=u=>new URL(u,'https://local/');
function route(source,a,title,url,query='',rank=''){routes.push([source,area(a),title,url,query,rank])}
for(const r of regions){
 for(const i of r.items)route('Меню',r.id,i.title,i.url);
 const g=regionalGuide(r.id);
 for(const i of g?.pins||[])route('Быстрый доступ',r.id,i.title,i.url);
 for(const k of g?.groups||[])for(const i of k.links)route('Группа',r.id,k.title+' · '+i.title,i.url);
}
for(const r of catalog)route('Индекс · '+r.kind,r.area,r.title,r.url);
for(const [a,url,t] of guideRows)route('Схемы',a,t,url);
const expected=fs.readFileSync('tests/standard22-scenarios.tsv','utf8').trim().split('\n').map(l=>l.split('\t'));
for(const [a,u,t,signs] of combinations){
 const query=signs.join(' + '),{rows,signs:list}=matchFindings(query);
 const rank=rows.findIndex(r=>r.area===a&&(r.url===u||r.url.replace('?case421=sci','')===u));
 assert(rank>=0,query);
 route('Признаки',a,t,findingDestination(rows[rank],list),query,rank+1);
}
// Read data declarations from the checked-out application; no changes to the runtime.
async function fragment(s){
 const js=s.replace(/from (['"])\.\//g,(_,q)=>'from '+q+pathToFileURL(root).href+'/');
 return import('data:text/javascript;base64,'+Buffer.from(js).toString('base64'));
}
const {directIndex}=await fragment(read('search252-core.js')+'\nexport {directIndex}');
const direct=new Map();
for(const [k,l] of directIndex)for(const r of l){
 const id=JSON.stringify([r.area,r.url,r.title]);
 if(!direct.has(id))direct.set(id,[]);
 direct.get(id).push(k);
}
for(const [key,aliases] of direct){const [a,u,t]=JSON.parse(key);route('Словарь',a,t,u,aliases.join(' | '))}
const all=[...forms,...examples],byId=new Map(all.map(x=>[x.id,x]));
for(const [key,ids] of Object.entries(reportGroups))for(const id of ids)groups.push([area(key.split('/')[0]),key,id,byId.get(id)?.title]);
const owners=new Map();
for(const [,a,,url] of routes){
 if(!url)continue;
 const p=page(url);if(!owners.has(p))owners.set(p,new Set());
 for(const ar of a.split(' · '))if(!['Без области',''].includes(ar))owners.get(p).add(ar);
}
const scope=p=>[...owners.get(p)||[]].join(' · ');
for(const f of fs.readdirSync(root).sort().filter(f=>f.endsWith('.html'))){
 const p=page(f),list=pageExamples(p);
 pages.push([scope(p),f,read(f).match(/<title[^>]*>(.*?)<\/title>/is)?.[1],routes.filter(x=>x[3]&&page(x[3])===p).length,list.length,examplePages.has(p)?'Общая кнопка':'Собственный интерфейс / проверить']);
 for(const [i,r] of list.entries())placements.push([scope(p),f,i+1,r.id,r.title,r.description,r.conclusion,r.refs?.join(' '),differentialFor(r.id,r.title)?.title]);
}
function link(a,source,url,key,title,file,part,row,kind,coords=''){
 links.push([area(a),source,url,key,title,file,part,row?.id,row?.description,row?.conclusion,kind,file?exists(file)?'Есть':'Не найден':'Без файла',JSON.stringify(coords)]);
}
function photo(a,source,u,k,f){
 for(let j=0;j<(panels(f.file).length||1);j++){
  const r=linkedReport(f,j);if(!r)continue;
  const p=r.panel;
  const box=p?[p.x,p.y,p.w,p.h]:f.tile!=null?[f.tile%6*256,Math.floor(f.tile/6)*256,256,256]:undefined;
  const target=source==='Регион'?panelDestination221(f,j):u;
  link(a,source,target,k,f.title,f.file,j+1,r,r.scope,box);
 }
}
for(const [k,g] of Object.entries(media))for(const f of g.frames)photo(k.split('/')[0],'Регион',f.url,k,f);
for(const [t,o] of Object.entries(topics))for(const id of o.frames){
 const k=o.area+'/'+o.key;
 photo(o.area,'Детальный разбор','focus21.html?topic='+t+'&shot='+id,k,focusFrame(k,frames[id].file,id));
}
function hip(u,k,id,t,f){
 const [description,conclusion]=hipIllustration22[id]||[];
 link('hip','ТБС',u,k,t,f,'',{id,description,conclusion},'Случай');
}
for(const [p,g] of Object.entries(hipPages))for(const c of g.photos)hip(p+'.html?case275='+c.id,c.id,c.id,c.title,c.file);
for(const [p,n] of [['hip-soft','rows'],['hip-findings','data']]){
 const s=read(p+'.html');
 for(const r of JSON.parse(s.split('const '+n+'=')[1].split(', $=')[0])){
  const k=r[0],soft=n==='rows',v=soft?r[9]:r[7];
  const extra=soft&&s.split('const photos={')[1].split('};')[0].includes(' '+k+':[');
  const f=extra?'hip6/'+k+'.jpg':soft&&[5,6,10].includes(v)?'endo-stage5/nerve'+v+'.jpg':typeof v==='number'?'hip275/mak-'+v+'.jpg':v;
  hip(p+'.html#'+k,k,soft?({med:'mak33',bursa:'mak32',psoas:'mak31',ifi:'mak30'}[k]||k):typeof v==='number'?'mak'+v:({lesion:'kumar10',trauma:'neck'}[k]||k),r[1],f);
 }
}
const {anklePages}=await load('ankle274-data'),{ankleTopics,newCases}=await load('ankle-console-data');
const {joint,model}=await load('ankle-joint'),{bone}=await load('ankle-bone'),{soft,insertion}=await load('ankle-soft'),{cues}=await load('ankle-instability');
const ankle=read('ankle274.js'),{photoNotes}=await fragment('export '+ankle.match(/const photoNotes = \{[\s\S]*?\n\};/)[0]);
for(const [p,blocks] of Object.entries(ankleTopics)){
 const photos=new Map([...anklePages[p].photos,...newCases[p]||[]].map(c=>[c.id,c]));
 for(const [label,cases] of blocks)for(const [id,schemes,conclusion,indices,title,orig=id] of cases){
  const f=photos.get(orig),learn=p==='ankle-impingement'&&model.has(id)||id==='olt-iib';
  const cue=p==='ankle-ligaments'?cues[id]:p==='talar-olt'?bone[id]:p==='heel-pain'&&id==='g10'?insertion:soft[id];
  const description=!f?cue?.[4]:p==='ankle-impingement'?joint[id][5]:id==='olt-iib'?cue[4]:id==='r2cd'?ankle.match(/id==='r2cd'\?'([^']+)'/)[1]:p==='heel-pain'&&id==='g10'?photoNotes[p]:f.id==='g6'?photoNotes.g6:photoNotes[id]??f.sign;
  const ps=indices?indices.map(j=>f.panels[j]):f?.panels;
  for(const [j,x] of (ps?.length?ps:[null]).entries()){
   const normal=!!x?.normal||orig==='g6';
   const row=normal?{id:'normal274',description:x?.label||title,conclusion:'Анатомический ориентир. Заключение по патологии не формируется.'}:{id,description,conclusion};
   const url=p+'.html?case274='+id+(f?'#shot-'+j:'');
   link('foot','Стопа',url,id,title||f?.title||label,x?.file||x?.src||f?.file,indices?indices[j]+1:j+1,row,normal?'Норма':!f?'Схема':learn?'Учебное сравнение':'Случай',x?.box||x?.crop);
  }
 }
}
globalThis.location=split('knee-navigator.html');
globalThis.window={addEventListener(){}};
globalThis.document={querySelector:()=>null,getElementById:()=>null,querySelectorAll:()=>[]};
const src=read('knee-navigator.js').split('// Only observations')[0].split('\n').slice(5).join('\n').split('for(const c of library)Object.assign')[0];
const {library}=await fragment(src+'\nexport {library}');
for(const c of library){
 for(const [j,f] of (c.frames.length?c.frames:[{}]).entries()){
  const r=kneeFrameReport(c.id,f),[description,conclusion]=kneeExamples[c.id]||[c.report,c.conclusion];
  link('knee','Колено','knee-navigator.html#case='+c.id,c.id,c.title,f.file,j+1,r||{id:c.id,description,conclusion},r?'Кадр':'Общий случай',f.box);
 }
}
delete globalThis.document;delete globalThis.window;delete globalThis.location;
class Element {
 constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.style={}}
 append(...nodes){this.children.push(...nodes)}
 replaceChildren(...nodes){this.children=nodes}
 all(){return [this,...this.children.flatMap(n=>n instanceof Element?n.all():[])]}
 querySelector(s){return this.all().slice(1).find(n=>n.tag===s||s==='[data-illustration]'&&n.illustration)}
 setAttribute(name,value){this[name]=value}
 closest(){return null}
 showModal(){this.open=true}
}
globalThis.Option=class {};
globalThis.document={createElement:t=>new Element(t),body:new Element('body')};
const stage2=fs.readFileSync('tests/standard221-reports.tsv','utf8').trim().split('\n').map(l=>l.split('\t'));
const updated=new Map(stage2.map(([a,q,u,id])=>[q+'|'+u,id]));
assert.equal(updated.size,43);
const stage3=fs.readFileSync('tests/standard221-viewers.tsv','utf8').trim().split('\n').map(l=>l.split('\t'));
const finalChecks=new Map(stage3.map(([a,q,u,id])=>[q+'|'+u,id]));
assert.equal(finalChecks.size,30);
const prior=new Map();
for(const [a,q,u,id] of expected)prior.set(q+'|'+u,id);
for(const s of routes){
 const [type,a,title,url,query]=s;
 assert(url,title);
 const p=page(url),list=pageExamples(p);
 globalThis.location=split(url);
 let candidate;
 if(examplePages.has(p)){
  document.body.replaceChildren();showPageExample(p,new Element('button'));
  candidate=byId.get(document.body.all().find(n=>n.dataset.example)?.dataset.example);
 }
 const revised=type==='Признаки'&&updated.get(query+'|'+url);
 const reviewed=type==='Признаки'&&finalChecks.get(query+'|'+url);
 const target=reviewed||revised||(type==='Признаки'?prior.get(query+'|'+url):null);
 if(type==='Признаки')assert(target,query);
 if(reviewed&&/^(normal:|diffusion327)/.test(reviewed))candidate=undefined;
 else if(reviewed&&reviewed.startsWith('frame22:')){
  const topic=topics[split(url).searchParams.get('topic')],shot=topic.frames[0];
  candidate=linkedReport(focusFrame(topic.area+'/'+topic.key,frames[shot].file,shot),0);
 }else if(revised||reviewed)assert(candidate,query);
 if(target&&candidate)assert.equal(target,candidate.id,query);
 const control=reviewed?'Контроль 2.2.1 · этап 3':revised?'Контроль 2.2.1':target?'Контроль 2.2':candidate?candidate.id===list[0].id?'Первый в списке':'Другой из списка':'Отдельный интерфейс';
 s.push(candidate?.id,candidate?.title,list.map(x=>x.id).join(' '),control,target,exists(p+'.html')?'Есть':'Нет страницы');
}
console.log('sizes',pages.length,routes.length,links.length,placements.length,groups.length,library.length);
console.log('files',links.filter(x=>x[11]==='Не найден').map(x=>x[5]).slice(0,12));

delete globalThis.document;delete globalThis.Option;
const {createRequire}=await import('node:module');
const require=createRequire(import.meta.url);
let acorn;
try{acorn=require('acorn')}catch{acorn=require('internal/deps/acorn/acorn/dist/acorn')}
const rasters=fs.readdirSync(root,{recursive:true}).filter(x=>/\.(?:png|webp|jpe?g|gif|avif)$/i.test(x)).sort();
const baseMap=new Map(),assets=new Set(rasters),used=new Map(),deps=new Map(),parsed=[];
for(const f of rasters){const name=f.split('/').pop();baseMap.set(name,baseMap.has(name)?null:f)}
const resources=fs.readdirSync(root).sort().filter(f=>/\.(js|html)$/.test(f));
for(const file of resources){
 const text=read(file);
 deps.set(file,[...text.matchAll(/(?:\bfrom\s*|\bimport\s*\(?\s*|<script[^>]*?src=["'])(?:["'])?(?:\.\/)?([\w.-]+\.js)['"]/gi)].map(m=>m[1]));
}
const pageSets=new Map();
for(const [,f] of pages){
 const seen=new Set([f]);
 for(const n of seen)for(const d of deps.get(n)||[])seen.add(d);
 for(const n of seen){if(!pageSets.has(n))pageSets.set(n,[]);pageSets.get(n).push(f)}
}
function label(x){
 if(!x)return '';
 if(x.type==='Literal')return String(x.value??'');
 if(x.type==='TemplateLiteral'&&!x.expressions.length)return x.quasis[0].value.cooked||'';
 if(x.type==='ArrayExpression')return x.elements.map(y=>y?.type==='Literal'?label(y):'').filter(Boolean).join(' | ');
 return '';
}
function inventory(js,file,start=0){
 let tree;
 try{tree=acorn.parse(js,{ecmaVersion:'latest',sourceType:'module',locations:true})}
 catch(e){parsed.push([file,start,e.message]);return}
 function visit(x,context,depth){
  if(!x?.type)return;
  if(x.type==='ObjectExpression'){
   let obj={};
   for(const p of x.properties)if(p.key)obj[p.key.name||p.key.value]=label(p.value);
   const id=obj.id||obj.case_id||obj.key,t=obj.title||obj.name||obj.diagnosis;
   if(id||t||obj.report||obj.conclusion||obj.description||obj.impression){
    const row=[id||'',t||'',obj.description||obj.report||obj.example||'',obj.conclusion||obj.impression||'',obj.sign||obj.signs||''];
    context={row,hits:[],line:x.loc.start.line+start,owner:x};
   }
  }
  if(x.type==='Literal'||x.type==='TemplateLiteral'){
   const v=label(x);
   if(/\.(?:png|webp|jpe?g|gif|avif)$/i.test(v)&&v.length<280)image(v.replace(/^\.\//,''),x.loc.start.line+start,context);
  }
  for(const c of Object.values(x))if(Array.isArray(c)){for(const n of c)visit(n,context,depth+1)}else if(c?.type)visit(c,context,depth+1);
  if(context?.owner===x&&(context.hits.length||context.row[2]||context.row[3]))data.push([file,context.line,...context.row,[...new Set(context.hits)].join(' | ')]);
 }

 function image(v,line,c){
  const key=assets.has(v)?v:!v.includes('/')?baseMap.get(v):null;
  if(!key)return;
  const how=key===v?'Путь':'Уникальное имя';
  if(!used.has(key))used.set(key,new Set());
  used.get(key).add(file);
  if(c)c.hits.push(key);
  files.push([file,line,key,how,c?.row[0],c?.row[1],c?.line]);
 }
 visit(tree,null,0);
}
for(const f of resources){
 const src=read(f);
 if(f.endsWith('.js'))inventory(src,f);
 else{
  for(const m of src.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi))if(m[1].trim()&&!/^<script[^>]*type=["'](?:application\/json|importmap)["']/i.test(m[0]))inventory(m[1],f,src.slice(0,m.index).split('\n').length-1);
  for(const m of src.matchAll(/<img\b[^>]*?src=["'](?:\.\/)?([^"']+)["']/gi))if(assets.has(m[1])){
   const k=m[1];if(!used.has(k))used.set(k,new Set());used.get(k).add(f);
   files.push([f,src.slice(0,m.index).split('\n').length,k,'HTML']);
  }
 }
}
assert.equal(resources.length,1011);
const panelRows=[];
const checker=fs.readFileSync('tools/check_media421.mjs','utf8');
const sources=checker.split('const sources=[')[1].split('];')[0].match(/[\w-]+\.js/g);
const folders={'spine246-cases.js':'spine246','oncology247-cases.js':'oncology247','virads339-data.js':'virads339','perianal-stage8-figures.js':'perianal-cases'};
for(const n of sources){
 const seen=new Set();
 function visit(x,parent,owner,path){
  if(!x||typeof x!=='object'||seen.has(x))return;
  seen.add(x);
  const own=x.file||x.src||parent;
  const r=x.title||x.id||x.report||x.conclusion?x:owner;
  if(Array.isArray(x.panels))for(const [i,p] of x.panels.entries()){
   let f=p.src||p.file||own;
   if(!f.includes('/')&&folders[n])f=folders[n]+'/'+f;
   assert(assets.has(f),f);
   panelRows.push([n,path,r.id||r.case_id,r.title,f,i+1,p.label||p.sequence||p.caption||p.title,JSON.stringify(p.box||p.crop||p.rect),r.description||r.report,r.conclusion||r.impression,r.page]);
  }
  for(const [k,v] of Object.entries(x))visit(v,assets.has(k)?k:own,r,path?path+'.'+k:k);
 }
 visit(await load(n.slice(0,-3)),null,{},'');
}
const layouts=[];
for(const [,f] of read('clinical-frames.js').matchAll(/^ "([^"]+)":/gm))for(const [i,p] of panels(f).entries())layouts.push([f,i+1,p.note,p.x,p.y,p.w,p.h]);
const marked=new Set(links.map(r=>r[5]).filter(Boolean)),known=new Set(panelRows.map(r=>r[4]));
for(const f of fs.readdirSync(root).sort().filter(k=>k.endsWith('.json'))){
 const obj=JSON.parse(read(f));
 function visit(x,path){
  if(typeof x==='string'&&assets.has(x)){
   if(!used.has(x))used.set(x,new Set());
   used.get(x).add(f);files.push([f,path,x,'JSON']);
  }
  if(x&&typeof x==='object')for(const [k,v] of Object.entries(x))visit(v,path+'.'+k);
 }
 visit(obj,'$');
}
assert.equal(parsed.length,0);
const evidence=rasters.map(k=>[k,marked.has(k)?'Разбор':known.has(k)?'Панели':used.has(k)?'Упоминание':'Нет статической связи',[...used.get(k)||[]].join(' | ')]);
const modules=resources.map(f=>[f,[...pageSets.get(f)||[]].join(' | '),deps.get(f).join(' | ')]);
const issues=new Map();
for(const [why,ids] of [
 ['Другая тема',[18,19,20,27,31,39,41,43,47,49,84,87,108,109,116,128,138,139,143,145,148,154,160,172]],
 ['Другая степень повреждения',[151]],
 ['Проверить контекст',[12,51,60,67,76,78,83,100,102,119,120,124,126,133,156,158,162,166]]
])for(const i of ids)issues.set(i,why);
// Review decisions refer only to this exact ordered set of sign profiles.
const {createHash}=await import('node:crypto');
const digest=createHash('sha256').update(JSON.stringify(combinations)).digest('hex');
assert.equal(digest,'7b7b6366cafdb8687297cf17d930c3d492b9b7b281a4554b6affa615d8015569','Re-review the changed profiles');
const flags=[];
for(const [i,r] of routes.filter(r=>r[0]==='Признаки').entries()){
 const [a,u,t,signs]=combinations[i];
 assert.equal(t,r[2]);
 const reason=issues.get(i);
 const exact=links.filter(l=>l[2]===r[3]||(l[1]==='Стопа'&&l[2]===r[3].split('#')[0]));
 assert.equal(!!reason,r[9]==='Контроль 2.2.1',r[4]);
 const state=r[10]?r[9]:!r[6]?'Отдельный интерфейс':'Вне теста';
 flags.push([i+1,area(a),r[4],t,r[3],r[7],state,r[6],r[8],exact.map(l=>l[5]).filter(Boolean).join(' | '),exact[0]?.[9],r[5],r[10],reason]);
}
const libraryRows=all.map(r=>[r.id,r.title,r.description,r.conclusion,r.refs?.join(' '),differentialFor(r.id,r.title)?.title,placements.filter(p=>p[3]===r.id).map(p=>p[1]).join(' | ')]);
// Join only on a complete URL. A shared file or page is insufficient.
for(const l of links)if(!l[2]&&l[1]==='Регион')l[2]='region.html?area='+l[3].split('/')[0];
const cross=new Map();
for(const [i,l] of links.entries()){
 if(!l[2]||l[2].startsWith('region.html'))continue;
 const urls=[l[2]];
 if(l[1]==='Стопа'&&l[2].endsWith('#shot-0'))urls.push(l[2].split('#')[0]);
 for(const url of urls){
  if(!cross.has(url))cross.set(url,[]);
  cross.get(url).push(i+1);
 }
}
for(const r of routes){
 const u=r[3],ids=cross.get(u)||[];
 r.push(ids.join(' '),byId.get(r[6])?.description,byId.get(r[6])?.conclusion);
}
for(const r of flags)r.splice(13,0,byId.get(r[7])?.description,byId.get(r[7])?.conclusion);
const graph={flags,routes,links,placements,groups,pages,libraryRows,panelRows,layouts,data,files,evidence,modules,parsed};
console.log(Object.entries(graph).map(([k,v])=>[k,v.length]));
for(const [k,v] of Object.entries({flags:173,links:773,placements:651,libraryRows:350,pages:263,panelRows:3925,layouts:575}))assert.equal(graph[k].length,v,k);
assert(routes.every(r=>r[11]==='Есть'));
assert(links.every(l=>l[11]!=='Не найден'&&l[8]&&(l[9]||l[4].startsWith('Норма'))));
assert(groups.every(g=>byId.has(g[2])));
assert.equal(library.length,132);
fs.writeFileSync(out+'/inventory.json',JSON.stringify(graph));
