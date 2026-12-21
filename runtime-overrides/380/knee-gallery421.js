import {bindViewer221} from './report-forms18.js';
import {kneeFrameReport} from './knee-examples421.js';
import {galleryControls} from './viewer-state22.js';
import {galleryImage} from './gallery-images421.js';
const normals={
 "cruciate-acl-normal": [
  "Волокна передней крестообразной связки непрерывно прослеживаются между бедренным и большеберцовым прикреплениями.",
  "Непрерывность передней крестообразной связки сохранена."
 ],
 "cruciate-pcl-normal": [
  "Задняя крестообразная связка имеет ровный контур, низкий сигнал и непрерывный ход волокон.",
  "Непрерывность задней крестообразной связки сохранена."
 ]
};
const make=(tag,text,cls)=>{
 const n=document.createElement(tag);
 if(text!==undefined)n.textContent=text;
 if(cls)n.className=cls;
 return n;
};
const normalize=s=>s.toLocaleLowerCase('ru').replaceAll('ё','е');
export function selectCases(input,filter){
 const words=normalize(filter.query.trim()).split(/\s+/).filter(Boolean);
 return input.filter(c=>filter.group==='all'||c.group===filter.group)
  .filter(c=>!words.length||words.every(w=>normalize([c.title,c.sign,c.trap,c.context,...c.frames.map(f=>f.label+' '+f.note)].join(' ')).includes(w)))
  .map(c=>({...c,frames:c.frames.filter(f=>filter.sequence==='all'||f.pd)})).filter(c=>c.frames.length);
}

export function mountGallery(num,zone,cases,sources,target){
 const get=name=>document.getElementById(name+num);
 const state={group:'all',sequence:'all',query:''};
 const cards=new Map();
 let frames=[],index=0,previousFocus;
 const zoom=get('zoom');
 const magnify=galleryControls(get('zoomViewport'),get('scale'));
 function panel(f,large=false){
  const span=make('span',undefined,'panel'+num),img=make('img');
  img.alt=f.label+' · '+f.note;span.append(img);
  if(f.box){
   const [x,y,w,h]=f.box;
   span.style.aspectRatio=w+'/'+h;
   img.addEventListener('load',()=>{
    img.style.width=img.naturalWidth/w*100+'%';
    img.style.height='auto';
    img.style.left=-x/w*100+'%';
    img.style.top=-y/h*100+'%';
   },{once:true});
  }else span.classList.add('whole');
  galleryImage(img,f.file,f.box,large);
  return span;
 }
 const exampleHost=get('reportCards');
 let active=cases.find(c=>c.id===target)||cases[0];
 let examples;
 function bindFrame(c,f){
  const host=cards.get(c.id);
  if(!host||!f)return;
  for(const other of cards.values())if(other!==host){delete other.dataset.viewer221;delete other.viewerReport221}
  const key=zone+'-'+c.id;
  const row=kneeFrameReport(key,f);
  bindViewer221(host,row?.id||key,row?{...row,notice:'По выбранному кадру.'}:null,!!normals[key]);
 }
 async function renderExample(){
  const [{kneeExamples},{displayExamples}]=await Promise.all([import('./knee-examples421.js'),import('./report-forms18.js')]);
  examples??=cases.map(c=>{
   const id=zone+'-'+c.id;
   const [description,conclusion]=kneeExamples[id]||normals[id];
   return {id,title:c.title,description,conclusion};
  });
  displayExamples(exampleHost,examples,zone+'-'+active.id);
 }
 for(const c of cases){
  const card=make('article',undefined,'case'+num);
  card.id='case'+num+'-'+c.id;card.dataset.group=c.group;
  card.append(make('h3',c.title),make('p',c.context,'context'));
  const grid=make('div',undefined,'frames');
  c.frames.forEach((f,i)=>{
   const figure=make('figure'),b=make('button',undefined,'imageButton');
   b.type='button';b.setAttribute('aria-label','Увеличить · '+c.title+' · '+f.label);
   figure.dataset.frame=i;b.append(panel(f));b.onclick=()=>open(c,i,b);
   const caption=make('figcaption');
   caption.append(make('b',f.label),make('p',f.note));
   if(f.context)caption.append(make('small',f.context));
   const source=sources[f.source];
   caption.append(make('small',source.name+' · '+source.license,'credit'));
   const report=make('details'),text=make('div');
   const summary=make('summary','Описание и заключение к кадру');
   summary.style.cssText='cursor:pointer;min-height:44px;padding:10px 0';
   report.append(summary,text);
   report.ontoggle=async()=>{
    if(!report.open||text.childElementCount)return;
    const [{kneeFrameReport},{showPair}]=await Promise.all([import('./knee-examples421.js'),import('./report-forms18.js')]);
    const row=kneeFrameReport(zone+'-'+c.id,f);
    if(row)showPair(text,row);
    else text.textContent='Для этого кадра нет связанного описания.';
   };
   caption.append(report);
   figure.append(b,caption);grid.append(figure);
  });
  const signs=make('div',undefined,'signs');
  for(const [t,v] of [['Искать',c.sign],['Ловушка',c.trap]]){
   const p=make('p');p.append(make('b',t+' · '),document.createTextNode(v));signs.append(p);
  }
  card.append(grid,signs);
  const link=make('button','Описание и заключение · условный пример','reportLink');
  link.type='button';
  link.onclick=async()=>{
   active=c;bindFrame(c,c.frames[0]);
   await renderExample();
   if(active!==c||document.querySelector('dialog[open]'))return;
   const {openForms}=await import('./report-forms18.js');
   if(!document.querySelector('dialog[open]'))openForms(examples,link,zone+'-'+c.id);
  };
  card.append(link);get('gallery').append(card);cards.set(c.id,card);
 }
 const groups=document.querySelectorAll('button[data-group]');
 function filter(){
  const visible=selectCases(cases,state);
  const selected=new Set(visible.flatMap(c=>c.frames));
  frames=[];
  for(const c of cases){
   const card=cards.get(c.id);
   card.hidden=!c.frames.some(f=>selected.has(f));
   for(const figure of card.querySelectorAll('[data-frame]')){
    const i=Number(figure.dataset.frame),f=c.frames[i];
    figure.hidden=!selected.has(f);
    if(!figure.hidden)frames.push({c,f,i});
   }
  }
  for(const b of groups)b.setAttribute('aria-pressed',String(b.dataset.group===state.group));
  const current=Array.from(cards.values()).find(n=>n.dataset.viewer221);
  if(current?.hidden){delete current.dataset.viewer221;delete current.viewerReport221}
  get('count').textContent=visible.length+' разборов · '+frames.length+' МР-кадров';
  get('empty').hidden=frames.length>0;
 }
 for(const b of groups)b.onclick=()=>{state.group=b.dataset.group;filter()};
 get('query').oninput=e=>{state.query=e.target.value;filter()};
 get('sequence').onchange=e=>{state.sequence=e.target.value;filter()};
 get('reset').onclick=()=>{
  Object.assign(state,{group:'all',sequence:'all',query:''});
  get('query').value='';get('sequence').value='all';filter();
 };
 function paint(paging=false){
  const {c,f}=frames[index];bindFrame(c,f);
  get('zoomTitle').textContent=c.title+' · '+f.label;
  const frame=get('zoomPanel'),crop=panel(f,true);
  frame.replaceChildren(crop);
  magnify(c.id+':'+frames[index].i,frame,crop.querySelector('img'),f.box?f.box[2]/f.box[3]:undefined,paging);
  get('zoomNote').textContent=f.note+(f.context?' '+f.context:'')+' '+c.trap;
  get('zoomSource').textContent=sources[f.source].name+' · '+sources[f.source].license;
  get('prev').disabled=index===0;get('next').disabled=index===frames.length-1;
  get('position').textContent=(index+1)+' / '+frames.length;
  zoom.scrollTop=0;
 }
 function open(c,i,button){
  index=frames.findIndex(x=>x.c===c&&x.i===i);if(index<0)return;
  previousFocus=button;zoom.showModal();paint();get('close').focus({preventScroll:true});
 }
 get('close').onclick=()=>zoom.close();
 zoom.addEventListener('close',()=>{get('zoomPanel').replaceChildren();previousFocus?.focus({preventScroll:true})});
 get('prev').onclick=()=>{if(index>0){index--;paint(true)}};
 get('next').onclick=()=>{if(index<frames.length-1){index++;paint(true)}};
 zoom.addEventListener('keydown',e=>{
  if(e.target.type==='range')return;
  if(e.key==='ArrowLeft'){get('prev').click();e.preventDefault()}
  if(e.key==='ArrowRight'){get('next').click();e.preventDefault()}
 });
 for(const source of Object.values(sources)){
  const p=make('p'),a=make('a',source.name),license=make('a',source.license);
  a.href=source.url;license.href=source.licenseUrl;
  p.append(a,document.createTextNode(' · '),license);get('sourceList').append(p);
 }
 filter();
 if(target)bindFrame(active,active.frames[0]);
 if(target)cards.get(target)?.scrollIntoView({block:'start'});
 // Old report bookmarks still point to the associated case.
 function route(){
  const prefix='#report'+num+'-';
  if(!location.hash.startsWith(prefix))return;
  active=cases.find(c=>c.report===location.hash.slice(prefix.length))||active;
  get('reports').scrollIntoView({block:'start'});renderExample();
 }
 window.addEventListener('hashchange',route);route();
 if(typeof IntersectionObserver==='function'){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(e=>e.isIntersecting)){
    observer.disconnect();if(!exampleHost.childElementCount)renderExample();
   }
  },{rootMargin:'240px 0px'});
  observer.observe(exampleHost);
 }else renderExample();
}
