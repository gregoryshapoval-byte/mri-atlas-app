import {shoulderConsole} from './shoulder-console.js';
import {cases} from './shoulder-stage9-data.js';
import {scheme} from './shoulder-stage9-schemes.js';
const groups=[['sugaya','Sugaya I–V'],['cuff','Шов манжеты'],['labrum','Пластика губы'],['biceps','Тенодез / тенотомия'],['latarjet','Latarjet'],['complications','Осложнения и анкеры']];
const $=id=>document.getElementById(id);
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function link(text,href){const a=node('a',text);a.href=href;return a}
function licence(f){const m=f.source?.match(/CC BY(-NC-ND|-NC)? (3\.0|4\.0)/);if(!m)return null;const name='CC BY'+(m[1]||'')+' '+m[2];return link(name,'https://creativecommons.org/licenses/by'+(m[1]||'').toLowerCase()+'/'+m[2]+'/')}
function button(text,action,active=false){const b=node('button',text);b.type='button';b.onclick=action;b.setAttribute('aria-pressed',String(active));return b}
export function normalUrl(frame){return 'shoulder-mri.html?'+new URLSearchParams({series:frame.series,frame:String(frame.frame),structure:String(frame.structure)})}
let index=0,compare=false,opener;
const params=new URLSearchParams(location.search),group=params.get('group');
let saved=null;try{saved=JSON.parse(sessionStorage.getItem('shoulder-stage9')||'null')}catch{}
let active=cases.find(c=>c.id===params.get('case'))||cases.find(c=>c.id===saved?.id&&(!group||c.group===group))||cases.find(c=>c.group===group)||cases[0];
const frames=()=>active.frames.length?active.frames:active.normals;
if(active.id===saved?.id){index=Math.min(Math.max(0,Math.trunc(Number(saved.index)||0)),frames().length-1);compare=Boolean(saved.compare)}
if(params.has('frame'))index=Math.max(0,Math.min(frames().length-1,Math.trunc(Number(params.get('frame'))||0)));
function save(){try{sessionStorage.setItem('shoulder-stage9',JSON.stringify({id:active.id,index,compare}))}catch{}}
function choose(c){active=c;index=0;compare=false;render();save()}
function zoom(f,label,b){opener=b;$('zoomImage').src=f.src;$('zoomImage').alt=label;$('zoomRange').value='100';scale();$('zoomView').scrollTop=0;$('zoomView').scrollLeft=0;$('zoom').showModal()}
function scale(){const v=$('zoomRange').value;$('zoomImage').style.width=v+'%';$('zoomValue').textContent=v+'%'}
function photo(f,label){const fig=node('figure',null,'imagebox'),b=button('',()=>zoom(f,label,b));b.setAttribute('aria-label','Увеличить: '+label);const img=node('img');img.src=f.src;img.alt=label;if(f.structure&&label.includes("другой пациент"))img.dataset.focusStructure=String(f.structure);b.append(img);fig.append(b,node('figcaption',label));return fig}
export function comparisonFor(c,f,i){
 if(f.normal)return {frame:f.normal,label:'Норма · другой пациент, та же плоскость, близкий уровень'};
 const control=c.comparison&&(c.comparisonFrame===undefined||c.comparisonFrame===i)&&cases.find(x=>x.id===c.comparison);
 if(control?.frames?.[0])return {frame:control.frames[0],label:'Контроль · другой пациент, интактный шов'};
 return null;
}
function render(){
 $('groups').replaceChildren(...groups.map(([id,title])=>button(title,()=>choose(cases.find(c=>c.group===id)),active.group===id)));
 $('choices').replaceChildren(...cases.filter(c=>c.group===active.group).map(c=>button(c.title,()=>choose(c),c===active)));
 const f=frames()[index],v=$('viewer'),isNormal=!active.frames.length,ref=comparisonFor(active,f,index),comparison=compare&&ref;
 v.replaceChildren(node('h2',active.title),node('p',active.visibility,'method'));
 if(isNormal)v.append(node('p','Подтверждённый клинический послеоперационный пример пока отсутствует. Ниже — нативная нормальная анатомия для ориентира, не патологический кадр.','notice'));
 else v.append(node('p','Метод: '+f.method+' · отдельные наблюдения, если в подписи не указана динамика.','muted'));
 const images=node('div',null,'images'+(comparison?' compare':''));
 images.append(photo(f,(isNormal?'НОРМА · ':'')+f.caption));
 if(comparison)images.append(photo(ref.frame,ref.label+' · '+ref.frame.caption));
 v.append(images);
 const nav=node('div',null,'controls'),prev=button('←',()=>{index--;render();save()}),next=button('→',()=>{index++;render();save()});
 prev.disabled=index===0;next.disabled=index===frames().length-1;
 const count=node('span',(index+1)+' / '+frames().length);count.setAttribute('aria-live','polite');nav.append(prev,count,next);
 const toggle=button(comparison?'Скрыть сравнение':f.normal?'Сравнить с нормой':'Сравнить с интактным швом',()=>{compare=!compare;render();save()},Boolean(comparison));toggle.disabled=!ref;nav.append(toggle);v.append(nav,node('p',f.source,'source muted'));
 if(f.url)v.append(link('Источник кадра →',f.url));const licenceLink=licence(f);if(licenceLink)v.append(licenceLink);
 if(comparison){v.append(node('p',ref.frame.source,'muted'));if(ref.frame.url)v.append(link('Источник контрольного кадра →',ref.frame.url));const refLicence=licence(ref.frame);if(refLicence)v.append(refLicence)}
 const controls=node('div',null,'controls');for(const n of active.normals)controls.append(link(n.caption+' →',normalUrl(n)));
 v.append(node('h3','Нативная норма с анатомическими точками'),controls);
 const diagram=$('diagram');diagram.replaceChildren(node('h2','Учебная схема · локализация'));diagram.insertAdjacentHTML('beforeend',scheme(active.scheme));diagram.append(node('p','Условная схема, не сегментация снимка.','muted'));
 const report=$('report');report.replaceChildren(node('h2','Что искать'),node('p',active.sign),node('p',active.trap,'notice'),node('h3','Учебный пример описания (условный)'),node('p',active.description,'reportText'),node('h3','Заключение'),node('p',active.conclusion),button('Скопировать описание и заключение',async()=>{try{await navigator.clipboard.writeText(active.description+'\nЗаключение: '+active.conclusion)}catch{const sel=window.getSelection(),r=document.createRange();r.selectNodeContents(report);sel.removeAllRanges();sel.addRange(r)}}));
 if(active.reference)report.append(link('Клинический источник →',active.reference));
 shoulderConsole('postop',active,cases,f);
}
$('zoomRange').oninput=scale;$('closeZoom').onclick=()=>$('zoom').close();$('zoom').onclick=e=>{if(e.target===$('zoom'))$('zoom').close()};$('zoom').addEventListener('close',()=>opener?.focus());render();
