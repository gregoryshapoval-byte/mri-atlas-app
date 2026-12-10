import {installNavigatorMode,observationSelect} from './navigator-common.js';
import {groups,allSigns,match} from './shoulder-navigator-data.js';
const $=id=>document.getElementById(id),key='shoulder-navigation-10',names=new Map(groups.flatMap(x=>x[1]));
const selected=new Set(),absent=new Set(),controls=new Map(),summaries=new Map();
let allMethods=false;
try{const state=JSON.parse(sessionStorage.getItem(key)||'{}');for(const s of state.signs||[])if(allSigns.has(s))selected.add(s);for(const id of state.absent||[])if(allSigns.has(id)&&!selected.has(id))absent.add(id);allMethods=state.allMethods===true}catch{}
const param=new URLSearchParams(location.search).get('sign');
if(param&&allSigns.has(param)){selected.add(param);absent.delete(param)}
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
function save(){try{sessionStorage.setItem(key,JSON.stringify({signs:[...selected],absent:[...absent],allMethods}))}catch{}}
for(const [title,items] of groups){
 const details=el('details',null,'group'),summary=el('summary',title),chips=el('div',null,'chips');
 details.open=items.some(([id])=>selected.has(id)||absent.has(id))||!$('features').children.length;
 summaries.set(summary,{title,items});chips.classList.add('navigator-observation-list');details.append(summary,chips);
 for(const [id,label] of items){
  const {wrap,select}=observationSelect(label,selected.has(id)?'present':absent.has(id)?'absent':'unknown',value=>{selected.delete(id);absent.delete(id);if(value==='present')selected.add(id);if(value==='absent')absent.add(id);render()});controls.set(id,select);chips.append(wrap);
 }
 $('features').append(details);
}
$('allMethods').checked=allMethods;
$('allMethods').addEventListener('change',()=>{allMethods=$('allMethods').checked;render()});
$('reset').addEventListener('click',()=>{selected.clear();absent.clear();render()});
function example(r){
 const a=el('a',null,'example');a.href=r.url;
 if(r.src){const img=el('img');img.src=r.src;img.alt=r.caption||r.title;img.width=180;img.height=150;img.loading='lazy';img.decoding='async';img.addEventListener('error',()=>{img.remove();a.prepend(el('span','Миниатюра недоступна; откройте полный материал.','missing'))});a.append(img)}
 a.append(el('span',r.method,'method'),el('strong',r.title+' →'));
 if(r.src&&r.caption)a.append(el('small',r.caption));
 if(r.src&&r.source)a.append(el('small',Array.isArray(r.source)?r.source[0]:r.source));
 return a;
}
const mode=installNavigatorMode($('features'),{key:'shoulder-navigator',onChange:()=>render()});
function render(){
 save();for(const [id,select] of controls){select.value=selected.has(id)?'present':absent.has(id)?'absent':'unknown';select.dataset.state=select.value;}$('selectedCount').textContent='Есть: '+selected.size+' · Нет: '+absent.size;
 for(const [summary,{title,items}] of summaries){const n=items.filter(([id])=>selected.has(id)||absent.has(id)).length;summary.textContent=title+(n?' · '+n:'')}
 const results=$('results');results.replaceChildren();
 if(absent.size)results.append(el('p','Отрицательные признаки сохранены: '+[...absent].map(id=>names.get(id)).join(' · ')+'. Для эталонных паттернов они пока не индексированы; не используются для исключения вариантов.','muted'));
 if(!selected.size){results.append(el('p','Отметьте хотя бы один присутствующий признак.','muted'));return}
 const ranked=match(selected);
 if(!ranked.length){results.append(el('p','Нет прямого соответствия. Проверьте полные серии и клинические модули.','muted'));return}
 results.append(el('p','Вариантов для проверки: '+ranked.length,'muted'));
 for(const r of ranked.slice(0,mode.catalog?ranked.length:8)){
  const card=el('article',null,'result'+(r.priority?' urgent':''));
  card.append(el('h3',r.title),el('p','Совпали: '+r.matched.map(id=>names.get(id)).join(' · '),'match'),el('p',r.check));
  const examples=el('div',null,'examples');
  const visible=r.refs.filter(x=>allMethods||!(/артрография|КТ|Составная|контрастированием/.test(x.method)));
  for(const ref of visible)examples.append(example(ref));
  if(visible.length)card.append(examples);
  if(visible.length<r.refs.length)card.append(el('p','Дополнительные методы: '+(r.refs.length-visible.length)+'. Включите их в фильтре выше.','muted'));
  results.append(card);
 }
 if(!mode.catalog&&ranked.length>8){const b=el('button','Все '+ranked.length+' вариантов →');b.type='button';b.onclick=()=>mode.set(true);results.append(b)}
}
render();
