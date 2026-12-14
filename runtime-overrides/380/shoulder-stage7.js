import {switcher} from './visual-links.js';
import {shoulderConsole} from './shoulder-console.js';
import {shoulderVisibilityDetails} from './shoulder-visibility-inline.js';
import {cases} from './shoulder-stage7-data.js';
import {scheme,rockwood,rockDiagram} from './shoulder-stage7-schemes.js';
const groups=[['ac','АКС и КК-связки'],['capsule','Капсулит и травма'],['bursae','Сумки и завороты']];
const aliases={};
const $=id=>document.getElementById(id);
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function link(text,href){const a=node('a',text);a.href=href;return a}
function button(text,action,active=false){const b=node('button',text);b.type='button';b.onclick=action;b.setAttribute('aria-pressed',String(active));return b}
export function normalUrl(frame){return 'shoulder-mri.html?'+new URLSearchParams({series:frame.series,frame:String(frame.frame),structure:String(frame.structure)})}
let active=cases[0],index=0,compare=false, rockIndex=0;
let hash=location.hash.slice(1);try{hash=decodeURIComponent(hash)}catch{}
const params=new URLSearchParams(location.search);const requested=params.get('case')||aliases[hash]||hash;const initialGroup=params.get('group');
let saved=null;try{saved=JSON.parse(sessionStorage.getItem('shoulder-stage7')||'null')}catch{}
active=cases.find(c=>c.id===requested)||cases.find(c=>c.id===saved?.id&&(!initialGroup||c.group===initialGroup))||cases.find(c=>c.group===initialGroup)||active;index=active.id===saved?.id?Math.min(Math.max(0,Math.trunc(Number(saved.index)||0)),Math.max(0,active.frames.length-1)):0;compare=Boolean(saved?.compare);rockIndex=active.id===saved?.id?Math.min(5,Math.max(0,Number(saved.rockIndex)||0)):0;
if(new URLSearchParams(location.search).has('frame'))index=Math.max(0,Math.min(Math.max(0,active.frames.length-1),Math.trunc(Number(new URLSearchParams(location.search).get('frame'))||0)));
function save(){try{sessionStorage.setItem('shoulder-stage7',JSON.stringify({id:active.id,index,compare,rockIndex}))}catch{}}
function choose(c){active=c;index=0;rockIndex=0;render();save()}
function photo(f,label){const fig=node('figure',null,'imagebox'), b=button('',()=>{const d=$('zoom');d.querySelector('img').src=f.src;d.querySelector('img').alt=label;d.showModal()});b.setAttribute('aria-label','Увеличить: '+label);const img=node('img');img.src=f.src;img.alt=label;if(f.structure&&label.includes("другой пациент"))img.dataset.focusStructure=String(f.structure);b.append(img);fig.append(b,node('figcaption',label));return fig}
function render(){
 $('groups').replaceChildren(...groups.map(([id,title])=>button(title,()=>choose(cases.find(c=>c.group===id)),active.group===id)));
 $('choices').replaceChildren(...cases.filter(c=>c.group===active.group).map(c=>button(c.title,()=>choose(c),c===active)));
 const f=active.frames[index],v=$('viewer');v.replaceChildren(node('h2',active.title),node('p',active.visibility,'method'));
 v.append(node('p','Отдельные наблюдения, не динамика одного пациента, если не указано иное.','muted'));
 if(f){
 const images=node('div',null,'images'+(compare&&f.normal&&f.normal.src!==f.src?' compare':''));
 images.append(photo(f,f.caption));if(compare&&f.normal&&f.normal.src!==f.src)images.append(photo(f.normal,'Норма · другой пациент, близкий уровень · '+f.normal.caption+' · '+f.normal.source));
 v.append(images);
 const nav=node('div',null,'controls'),prev=button('←',()=>{index--;render();save()}),next=button('→',()=>{index++;render();save()});
 prev.disabled=index===0;next.disabled=index===active.frames.length-1;nav.append(prev,node('span',(index+1)+' / '+active.frames.length),next);
 const toggle=button(compare&&f.normal&&f.normal.src!==f.src?'Скрыть норму':'Сравнить с нормой',()=>{compare=!compare;render();save()},compare);toggle.disabled=!f.normal||f.normal.src===f.src;nav.append(toggle);v.append(nav);
 v.append(node('p',f.source,'muted'));if(f.url)v.append(link('Источник →',f.url));if(f.licenseUrl)v.append(link('Лицензия',f.licenseUrl));
 if(f.normal){const p=node('p');p.append(link('Открыть норму в той же плоскости с точками →',normalUrl(f.normal)));v.append(p)}
 }else{
  v.append(node('p','Подтверждённого патологического МР-кадра именно АКС в этой карточке пока нет. Ниже учебная схема и критерии; изображения нормы не являются примером артрита.','notice'));
  if(active.reference)v.append(link('Клинический обзор и опубликованные изображения →',active.reference));
 }
 if(active.group==='ac')v.append(link('Дифференциальная диагностика: остеолиз / артроз / артрит →','shoulder-ac-joint.html#ac-differential'));
 if(active.normals.length){const controls=node('div',null,'controls');for(const n of active.normals){controls.append(link(n.caption+' →',normalUrl(n)))} v.append(node('h3','Контрольные срезы с точками'),controls)}
 const diagram=$('diagram');diagram.replaceChildren(node('h2','Учебная схема · локализация'));if(active.scheme==='rockwood'){
   const nav=node('div',null,'controls');
   for(let i=0;i<rockwood.length;i++)nav.append(button(rockwood[i][0],()=>{rockIndex=i;render();save()},rockIndex===i));
   diagram.append(nav);diagram.insertAdjacentHTML('beforeend',rockDiagram(rockIndex));diagram.append(node('h3','Тип '+rockwood[rockIndex][0]),node('p',rockwood[rockIndex][1]),node('p',rockwood[rockIndex][2]),node('p','КК-расстояние: (повреждённая сторона / здоровая сторона − 1) × 100%. Для IV и VI направление смещения важнее процента.','notice'));
 }else if(['sprain','ac-tear','attachment','cc-tear','cc-partial','osteo','ac-inflammatory','ac-septic','oa','axillary','interval','anterior','hagl'].includes(active.scheme)){
   const canvas=node('div'),base=['axillary','interval','anterior','hagl'].includes(active.scheme)?'capsule-base':'ac-base';
   diagram.append(switcher(['Норма','Патология'],1,i=>{canvas.innerHTML=scheme(i?active.scheme:base)}),canvas);
 }else diagram.insertAdjacentHTML('beforeend',scheme(active.scheme));diagram.append(node('p','Оригинальная условная схема, не сегментация показанного изображения.','muted'));
 const report=$('report');report.replaceChildren(node('h2','Что искать на МРТ'),node('p',active.sign),node('p',active.trap,'notice'),node('h3','Учебный пример описания (условный)'),node('p',active.description,'reportText'),node('h3','Заключение'),node('p',active.conclusion),button('Скопировать описание и заключение',async()=>{try{await navigator.clipboard.writeText(active.description+'\nЗаключение: '+ active.conclusion)}catch{const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(report);selection.removeAllRanges();selection.addRange(range)}}));
 const topic=active.group==='ac'?'ac':active.group==='capsule'?'capsulitis':null;
 if(topic)report.append(shoulderVisibilityDetails(topic));
 shoulderConsole('joint',active,cases,f);
}
$('closeZoom').onclick=()=>$('zoom').close();$('zoom').onclick=e=>{if(e.target===$('zoom'))$('zoom').close()};
render();
