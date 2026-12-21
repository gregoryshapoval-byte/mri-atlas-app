// Called from standard22-scenarios after runtime preparation. No layout engine.
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {groups,postCases} from '../build/runtime-assets/prostate-post-stage5.js';
import {topics} from '../build/runtime-assets/optic-pathway-data.js';
import {orbitSelection} from '../build/runtime-assets/orbits-menu.js';
import {jointPhotos} from '../build/runtime-assets/ankle-joint.js';
import {tracks} from '../build/runtime-assets/ankle-fields.js';
import {media} from '../build/runtime-assets/console-media.js';
import {linkedReport,panelDestination221} from '../build/runtime-assets/console-work.js';
import {bindViewer221} from '../build/runtime-assets/report-forms18.js';
const root=new URL('../build/runtime-assets/',import.meta.url);
const read=f=>readFileSync(new URL(f,root),'utf8');
const address=u=>new URL(u,'https://local/');
function between(file,start,end){
 const src=read(file),a=src.indexOf(start),b=src.indexOf(end,a);
 assert(a>=0&&b>a,file+' '+start);
 return src.slice(a,b);
}
export function orbits({choose,get,selected,section}){
 const brain=between('brain.js','if(orbitEntry){const main=', 'const point=Number(params.get(\'point\'))');
 const tract=between('brain.js',"if(!orbitEntry&&params.get('returnOptic')",'const navRegion=');
 let count=0;
 for(const t of topics){
  choose(t.id);
  if(!t.frames.length){
   assert(get('normalLink').hidden&&!get('normalLink').href&&!get('image').href);
   continue;
  }
  for(const [i,f] of t.frames.entries()){
   if(i)get('next').onclick();
   assert.equal(get('image').href,f.src);
   assert.equal(get('caption').textContent,f.caption);
   assert(existsSync(new URL(f.src,root)));
   const params=address(get('normalLink').href).searchParams;
   const ids=orbitSelection(params.get('orbit')),links=[];
   const node={style:{},append(x){links.push(x)},prepend(x){if(x.href)links.push(x)},setAttribute(){}};
   const document={querySelector:()=>node,createElement:()=>({...node})};
   runInNewContext(brain+tract,{params,point:Number(params.get('point')),orbitEntry:!!ids,orbitParams:params,
    orbitIds:ids,document,data:{series:[]},regionalAnnotations:{},orbitalPlaneFrame:()=>true});
   const back=links.find(x=>x.href.startsWith('optic-pathway.html'));
   assert.equal(back?.href,'optic-pathway.html?topic='+t.id+'&frame='+(i+1));
   const key=selected(back.href);
   if(f.credit==='normal')assert.equal(key,undefined);
   else{
    assert(key);
    assert.equal(section('description'),get('report').textContent);
    assert.equal(section('conclusion'),get('conclusion').textContent);
   }
   count++;
  }
 }
 assert.equal(count,24);
 const rows=Object.values(media).flatMap(g=>g.frames);
 for(const [name,order] of [['neuritis.png',[1,2,3,1,2,3]],['mog.jpg',[1,2,3,4]]]){
  const f=rows.find(x=>x.file==='optic-cases/'+name);
  for(const [i,n] of order.entries()){
   const r=linkedReport(f,i);
   assert.equal(+address(panelDestination221(f,i)).searchParams.get('frame'),n);
   if(name==='neuritis.png')assert.match(r.conclusion,i<3?/не формируется/:/правостороннего/);
   else assert.match(r.description,[/обоих/,/слева/,/левого/,/обоих/][i]);
  }
 }
 console.log('Optic frames and return URLs',count);
}
export function ankle(){
 const source=between('ankle274.js',"if(id==='common'||panel?.normal&&panel.n){","else if(id==='super-fib')");
 const knee=between('knee-mri.html','const origin221=', '</script>');
 const foot=between('foot-mri.html','const params = new URLSearchParams(location.search);','const delta=');
 const restore=between('ankle274.js',"if (/^shot-","Promise.allSettled(");
 let checked=0;
 for(const {id,panels} of jointPhotos){
  for(const [index,panel] of panels.entries()){
   if(id!=='common'&&!panel.normal)continue;
   const normal={setAttribute(){}},page='ankle-impingement';
   runInNewContext(source,{URLSearchParams,tracks,id,index,panel,page,normal});
   const url=address(normal.href),q=url.searchParams;
   if(id==='common'){
    assert.equal(url.pathname,'/knee-mri.html');
    assert.equal(q.get('structure'),'7450');
    assert.equal(+q.get('frame'),[39,43,46,43,43][index]);
   }else{
    assert.equal(url.pathname,'/foot-mri.html');
    assert.equal(+q.get('frame'),panel.n);
   }
   const series=JSON.parse(read(id==='common'?'knee-mri-data.json':'foot-mri-data.json')).series.find(s=>s.id===q.get('series'));
   const frame=series.frames.find(f=>f.sourceFrame===+q.get('frame'));
   assert.equal(frame?.src,panel.normal?panel.file:panels[1].file,id);
   const back={setAttribute(){}};
   runInNewContext(id==='common'?knee:foot,{location:url,URLSearchParams,document:{getElementById:()=>back}});
   assert.equal(back.href,page+'.html?case274='+id+'#shot-'+index);
   let pos=-1;
   const target={parentElement:{dispatchEvent(e){pos=e.detail}}};
   runInNewContext(restore+'}',{hash:address(back.href).hash.slice(1),target,CustomEvent:class{
    constructor(name,{detail}){assert.equal(name,'ankle-frame');this.detail=detail}
   }});
   assert.equal(pos,index);checked++;
  }
 }
 assert.equal(checked,33);
 console.log('Knee and foot atlas return URLs',checked);
}
export function prostate({Element,cards,selected,section}){
 const constraints={
  'rp-low-1':[/симметричный/,/PI-RR 1/],'rp-low-2':[/слева/,/PI-RR 2/],'rp-low-3':[/6 часах/,/PI-RR 3/],
  'pirr-3':[/слева на уровне верхушки/,/PI-RR 5/],'pirr-6':[/4–5 часах/,/PI-RR 4/],
  'pirr-5':[/8–9 часах/,/PI-RR 5/],'pirr-4':[/два фокуса/,/PI-RR 5.*PI-RR 4/],
  hematoma:[/гиперденсного/,/гематома/],urinoma:[/из левого мочеточника/,/левосторонняя уринома/],
  abscess:[/левых наружных подвздошных/,/абсцесса.*лимфоцеле/],lymphocele:[/STIR/,/правого запирательного нерва/]
 };
 const post=read('prostate-post-viewer.js').replace(/^import .*$/gm,'');
 const ret=between('male-pelvis-mri.js','const postProstate=',"const caseId=params.get('returnCase')");
 const parts=between('pelvis-console.js','function reportParts','export function keepProstate');
 const keep=between('pelvis-console.js','function keepProstate','export function foldOptions');
 class E extends Element{
  constructor(tag){super(tag);this.classList={add(){}}}
  contains(){return false}
  querySelectorAll(tag){return this.all().filter(n=>n.tag===tag)}
 }
 const slot=new E('article');slot.isConnected=true;
 cards.splice(0,cards.length,slot);
 const make=(tag,label)=>Object.assign(new E(tag),{textContent:label});
 function open(url,saved={}){
  const host=new E('section');
  const env={groups,postCases,URLSearchParams,URL,location:address(url),history:{replaceState(s,t,u){env.location=address(u)}},
   document:{body:new E('body'),createElement:make,getElementById:id=>id==='real338'?host:null},
   sessionStorage:{getItem:()=>JSON.stringify(saved),setItem(){}},foldOptions:()=>({}),setMalePelvisBreadcrumbs(){},
   txt:v=>v,bindViewer221,slot};
  return runInNewContext(parts+keep+`
   function pelvicCase(host,c,kind,config){
    const [description,conclusion]=reportParts(c.report);
    bindViewer221(slot,c.id,{title:c.title,description,conclusion,notice:config.notice});
   }
  `+post+`
   ;({select,panels,pairs,read:()=>[current.id,frame,pair,img.src,nodesLink.href,location.href]})
  `,env);
 }
 const viewer=open('prostate-recurrence.html?case338=pirr-3#real338',{id:'pirr-3',frame:1,pair:1});
 assert.deepEqual([...viewer.read()].slice(0,3),['pirr-3',5,-1]);
 let frames=0,pairs=0;
 for(const c of postCases.filter(c=>c.group!=='adt')){
  viewer.select(c.id);
  const check=()=>{
   const [id,index,pair,src,href,currentURL]=viewer.read();
   assert.equal(id,c.id);
   assert.equal(src,c.panels[index].file);
   assert(existsSync(new URL(src,root)));
   const params=address(href).searchParams;
   let back;
   runInNewContext(ret,{params,URLSearchParams,make,showReturn:a=>back=a.href});
   const restored=open(back,{id:'pirr-3',frame:0,pair:0}).read();
   assert.deepEqual([...restored].slice(0,4),[id,index,pair,src]);
   const report=selected(currentURL);
   assert.equal(report,c.id==='pirr-3'?'v221-rr':'viewer221-prostate-recurrence-'+c.id);
   const desc=section('description'),end=section('conclusion');
   assert.equal(desc+' Заключение: '+end,c.report);
   if(constraints[id]){
    assert.match(desc,constraints[id][0]);assert.match(end,constraints[id][1]);
   }
   if(c.panels[index].method==='КТ'){
    assert.match(desc,/КТ/);assert.doesNotMatch(c.report,/МР|T1|T2|DWI/);
   }
  };
  for(const button of viewer.panels.children){button.onclick();check();frames++}
  for(const button of viewer.pairs.children){button.onclick();check();pairs++}
 }
 assert.equal(frames,63);assert.equal(pairs,14);
 console.log('Post-treatment panels and comparisons',frames,pairs);
}
