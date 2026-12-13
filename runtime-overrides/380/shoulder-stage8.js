import {shoulderConsole} from './shoulder-console.js';
import {createWindow,clinicalLabels,localize} from './shoulder-nerve-guide.js';
import {cases} from './shoulder-stage8-data.js';
import {scheme,cruess,cruessScheme} from './shoulder-stage8-schemes.js';
const groups=[['bone','Кости и хрящ'],['nerve','Нервы и денервация'],['arthritis','Артриты и синовия']];
const $=id=>document.getElementById(id);
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function link(text,href){const a=node('a',text);a.href=href;return a}
function button(text,action,active=false){const b=node('button',text);b.type='button';b.onclick=action;b.setAttribute('aria-pressed',String(active));return b}
export function normalUrl(frame){return 'shoulder-mri.html?'+new URLSearchParams({series:frame.series,frame:String(frame.frame),structure:String(frame.structure)})}
let index=0,compare=false,stage=0;
const params=new URLSearchParams(location.search),group=document.body?.dataset.scope271==='shoulder-nerves'?'nerve':params.get('group');
let saved=null;try{saved=JSON.parse(sessionStorage.getItem('shoulder-stage8')||'null')}catch{}
let active=cases.find(c=>c.id===params.get('case')&&(!group||c.group===group))||cases.find(c=>c.id===saved?.id&&(!group||c.group===group))||cases.find(c=>c.group===group)||cases[0];
const frames=()=>active.frames.length?active.frames:active.normals;
if(active.id===saved?.id){index=Math.min(Math.max(0,Math.trunc(Number(saved.index)||0)),frames().length-1);compare=Boolean(saved.compare);stage=Math.min(4,Math.max(0,Math.trunc(Number(saved.stage)||0)))}
if(params.has('frame')){index=Math.max(0,Math.min(frames().length-1,Math.trunc(Number(params.get('frame'))||0)));if(active.id==='on'&&Number.isInteger(frames()[index].cruessStage))stage=frames()[index].cruessStage;}
function save(){try{sessionStorage.setItem('shoulder-stage8',JSON.stringify({id:active.id,index,compare,stage}))}catch{}}
function choose(c){active=c;index=0;stage=0;render();save()}
function photo(f,label){const fig=node('figure',null,'imagebox'),b=button('',()=>{const d=$('zoom');d.querySelector('img').src=f.src;d.querySelector('img').alt=label;d.showModal()});b.setAttribute('aria-label','Увеличить: '+label);const img=node('img');img.src=f.src;img.alt=label;if(f.structure&&label.includes("другой пациент"))img.dataset.focusStructure=String(f.structure);b.append(img);fig.append(b,node('figcaption',label));return fig}
function render(){
 $('groups').replaceChildren(...groups.map(([id,title])=>button(title,()=>choose(cases.find(c=>c.group===id)),active.group===id)));
 $('choices').replaceChildren(...cases.filter(c=>c.group===active.group).map(c=>button(c.title,()=>choose(c),c===active)));
 const f=frames()[index],v=$('viewer'),isNormal=!active.frames.length,nerve=active.group==='nerve',comparison=!nerve&&compare&&f.normal;
 v.replaceChildren(node('h2',active.title),node('p',active.visibility,'method'));
 if(nerve){
  const normal=createWindow(active.id,index);
  v.append(normal,node('h3','2 · Клиническая МРТ'),node('p',clinicalLabels[active.id][index],'notice'));
  if(normal.isConnected)normal.mount();
 }
 if(isNormal)v.append(node('p','Клинический МР-пример пока отсутствует. Ниже — нормальная анатомия для ориентира, не изображение патологии.','notice'));
 const images=node('div',null,'images'+(comparison?' compare':''));
 images.append(photo(f,(isNormal?'НОРМА · ':'')+f.caption));
 if(comparison)images.append(photo(f.normal,'НОРМА · другой пациент, та же плоскость, ориентировочный уровень · '+f.normal.caption));
 v.append(images);
 const nav=node('div',null,'controls'),prev=button('←',()=>{index--;if(active.id==='on'&&Number.isInteger(frames()[index].cruessStage))stage=frames()[index].cruessStage;render();save()}),next=button('→',()=>{index++;if(active.id==='on'&&Number.isInteger(frames()[index].cruessStage))stage=frames()[index].cruessStage;render();save()});
 prev.disabled=index===0;next.disabled=index===frames().length-1;
 const count=node('span',(index+1)+' / '+frames().length);count.setAttribute('aria-live','polite');nav.append(prev,count,next);
 const toggle=button(comparison?'Скрыть норму':'Сравнить с нормой',()=>{compare=!compare;render();save()},Boolean(comparison));toggle.disabled=!f.normal;if(!nerve)nav.append(toggle);v.append(nav,node('p',f.source,'muted'));
 if(f.url)v.append(link('Источник кадра →',f.url));if(f.licenseUrl)v.append(link('Лицензия',f.licenseUrl));
 const controls=node('div',null,'controls');for(const n of active.normals)controls.append(link(n.caption+' →',normalUrl(n)));
 if(!nerve)v.append(node('h3','Открыть норму с анатомическими точками'),controls);
 const diagram=$('diagram');diagram.replaceChildren(node('h2',nerve?'3 · Уровень поражения и мышцы':'Учебная схема · локализация'));
 if(nerve)diagram.insertAdjacentHTML('beforeend',localize(active.id));
 if(active.id==='on'){
   const stages=node('div',null,'controls');for(let i=0;i<cruess.length;i++)stages.append(button(cruess[i][0],()=>{stage=i;const found=active.frames.findIndex(f=>f.cruessStage===i);if(found>=0)index=found;render();save()},stage===i));
   diagram.append(stages);diagram.insertAdjacentHTML('beforeend',cruessScheme(stage));diagram.append(node('p',cruess[stage][1]));if(f.cruessStage!==stage)diagram.append(node('p',active.frames.some(f=>f.cruessStage===stage)?'Текущий МР-кадр не соответствует выбранной стадии; нажмите кнопку стадии для перехода.':'Для выбранной стадии нет подтверждённого отдельного МР-примера; показан другой случай, не эта стадия.','notice'));
 }else if(!['proximal','distal'].includes(active.id))diagram.insertAdjacentHTML('beforeend',scheme(active.scheme));
 diagram.append(node('p','Оригинальная условная схема, не сегментация снимка.','muted'));
 const report=$('report');report.replaceChildren(node('h2','Что искать на МРТ'),node('p',active.sign),node('p',active.trap,'notice'),node('h3','Учебный пример описания (условный)'),node('p',active.description,'reportText'),node('h3','Заключение'),node('p',active.conclusion),button('Скопировать описание и заключение',async()=>{try{await navigator.clipboard.writeText(active.description+'\nЗаключение: '+active.conclusion)}catch{const selection=window.getSelection(),range=document.createRange();range.selectNodeContents(report);selection.removeAllRanges();selection.addRange(range)}}));
 if(active.reference)report.append(link('Клинический источник →',active.reference));
 if(active.id==='plexus')report.append(link('МР-анатомия плечевого сплетения →','brachial-plexus-mri.html'));
 if(active.id==='bony')report.append(link('Нестабильность и костные дефекты →','shoulder-instability.html'));
 shoulderConsole('other',active,cases,f);
}
$('closeZoom').onclick=()=>$('zoom').close();$('zoom').onclick=e=>{if(e.target===$('zoom'))$('zoom').close()};render();
