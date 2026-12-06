import {groups,allSigns,match} from './shoulder-navigator-data.js';
const $=id=>document.getElementById(id),key='shoulder-navigation-10',names=new Map(groups.flatMap(x=>x[1]));
const selected=new Set(),controls=new Map(),summaries=new Map();
let allMethods=false;
try{const state=JSON.parse(sessionStorage.getItem(key)||'{}');for(const s of state.signs||[])if(allSigns.has(s))selected.add(s);allMethods=state.allMethods===true}catch{}
const param=new URLSearchParams(location.search).get('sign');
if(param&&allSigns.has(param))selected.add(param);
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
function save(){try{sessionStorage.setItem(key,JSON.stringify({signs:[...selected],allMethods}))}catch{}}
for(const [title,items] of groups){
 const details=el('details',null,'group'),summary=el('summary',title),chips=el('div',null,'chips');
 details.open=items.some(([id])=>selected.has(id))||!$('features').children.length;
 summaries.set(summary,{title,items});details.append(summary,chips);
 for(const [id,label] of items){
  const wrap=el('label'),input=el('input');input.type='checkbox';input.checked=selected.has(id);controls.set(id,input);
  input.addEventListener('change',()=>{input.checked?selected.add(id):selected.delete(id);render()});
  wrap.append(input,el('span',label));chips.append(wrap);
 }
 $('features').append(details);
}
$('allMethods').checked=allMethods;
$('allMethods').addEventListener('change',()=>{allMethods=$('allMethods').checked;render()});
$('reset').addEventListener('click',()=>{selected.clear();for(const input of controls.values())input.checked=false;render()});
function example(r){
 const a=el('a',null,'example');a.href=r.url;
 if(r.src){const img=el('img');img.src=r.src;img.alt=r.caption||r.title;img.width=180;img.height=150;img.loading='lazy';img.decoding='async';img.addEventListener('error',()=>{img.remove();a.prepend(el('span','Миниатюра недоступна; откройте полный материал.','missing'))});a.append(img)}
 a.append(el('span',r.method,'method'),el('strong',r.title+' →'));
 if(r.src&&r.caption)a.append(el('small',r.caption));
 if(r.src&&r.source)a.append(el('small',Array.isArray(r.source)?r.source[0]:r.source));
 return a;
}
function render(){
 save();$('selectedCount').textContent='Выбрано: '+selected.size;
 for(const [summary,{title,items}] of summaries){const n=items.filter(([id])=>selected.has(id)).length;summary.textContent=title+(n?' · '+n:'')}
 const results=$('results');results.replaceChildren();
 if(!selected.size){results.append(el('p','Отметьте хотя бы один признак.','muted'));return}
 const ranked=match(selected);
 if(!ranked.length){results.append(el('p','Нет прямого соответствия. Проверьте полные серии и клинические модули.','muted'));return}
 results.append(el('p','Вариантов для проверки: '+ranked.length,'muted'));
 for(const r of ranked){
  const card=el('article',null,'result'+(r.priority?' urgent':''));
  card.append(el('h3',r.title),el('p','Совпали: '+r.matched.map(id=>names.get(id)).join(' · '),'match'),el('p',r.check));
  const examples=el('div',null,'examples');
  const visible=r.refs.filter(x=>allMethods||!(/артрография|КТ|Составная|контрастированием/.test(x.method)));
  for(const ref of visible)examples.append(example(ref));
  if(visible.length)card.append(examples);
  if(visible.length<r.refs.length)card.append(el('p','Дополнительные методы: '+(r.refs.length-visible.length)+'. Включите их в фильтре выше.','muted'));
  results.append(card);
 }
}
render();
