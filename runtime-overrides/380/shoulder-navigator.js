import {createComparisonViewer} from './navigator-compare.js';
import {installNavigatorMode,observationSelect,rankTopicTags,topicPanel,evidencePanel,guidancePanel} from './navigator-common.js';
import {groups,allSigns,match,patterns} from './shoulder-navigator-data.js';
const $=id=>document.getElementById(id),key='shoulder-navigation-10',names=new Map(groups.flatMap(x=>x[1]));
const selected=new Set(),absent=new Set(),controls=new Map(),summaries=new Map();
let allMethods=false,pinned=[],compareFrames={};
 const caseId=r=>r.key+'/'+r.id;
 const registry=new Map();for(const p of patterns)for(const r of p.refs){if(!r.src)continue;const id=caseId(r);if(!registry.has(id))registry.set(id,[]);const refs=registry.get(id);if(!refs.some(x=>x.url===r.url))refs.push(r);}
try{const state=JSON.parse(sessionStorage.getItem(key)||'{}');for(const s of state.signs||[])if(allSigns.has(s))selected.add(s);for(const id of state.absent||[])if(allSigns.has(id)&&!selected.has(id))absent.add(id);allMethods=state.allMethods===true;pinned=(Array.isArray(state.pinned)?state.pinned:[]).filter((id,i,a)=>registry.has(id)&&a.indexOf(id)===i).slice(0,3);compareFrames=state.compareFrames&&typeof state.compareFrames==='object'?state.compareFrames:{}}catch{}
const param=new URLSearchParams(location.search).get('sign');
if(param&&allSigns.has(param)){selected.add(param);absent.delete(param)}
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;if(cls)e.className=cls;return e};
function save(){try{sessionStorage.setItem(key,JSON.stringify({signs:[...selected],absent:[...absent],allMethods,pinned,compareFrames}))}catch{}}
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
const comparison=el('section',null,'panel');$('results').before(comparison);const compareTitle=el('h2','Сравнение материалов'),compareHost=el('div');comparison.append(compareTitle,compareHost);
const viewer=createComparisonViewer(compareHost,{getIndex:c=>compareFrames[c.id],onFrame:(c,index)=>{compareFrames[c.id]=index;save()},onRemove:c=>{pinned=pinned.filter(x=>x!==c.id);delete compareFrames[c.id];render()}});
function renderCompare(){comparison.hidden=!pinned.length;compareTitle.textContent='Сравнение материалов · '+pinned.length+'/3';viewer.update(pinned.map(id=>{const refs=registry.get(id);return {id,title:refs[0].title,frames:refs.map(r=>({file:r.src,method:r.method,label:r.caption,route:r.url,source:Array.isArray(r.source)?r.source.join(' · '):r.source,note:r.sign}))}}));}
const mode=installNavigatorMode($('features'),{key:'shoulder-navigator',onChange:()=>render()});
const topics=el('section');$('features').after(topics);
 const topicDefinitions=[...names].map(([id,label])=>({id,label}));
function render(){
 save();renderCompare();for(const [id,select] of controls){select.value=selected.has(id)?'present':absent.has(id)?'absent':'unknown';select.dataset.state=select.value;}$('selectedCount').textContent='Есть: '+selected.size+' · Нет: '+absent.size;
 for(const [summary,{title,items}] of summaries){const n=items.filter(([id])=>selected.has(id)||absent.has(id)).length;summary.textContent=title+(n?' · '+n:'')}
 const results=$('results');results.replaceChildren();topics.hidden=mode.catalog;
 const ranked=match(selected);topicPanel(topics,{tags:rankTopicTags(ranked,topicDefinitions,{used:[...selected,...absent],getTags:r=>r.signs}),prompt:!selected.size?'Сначала выберите ведущий признак соответствующей анатомической группы.':'Связанные признаки из описаний текущих паттернов. Метки не означают документированное наличие или отсутствие признака в отдельном случае.',onSelect:id=>{const control=controls.get(id);if(!control)return;control.closest('details').open=true;control.focus();}});
 if(absent.size)results.append(el('p','Отрицательные признаки сохранены: '+[...absent].map(id=>names.get(id)).join(' · ')+'. Для эталонных паттернов они пока не индексированы; не используются для исключения вариантов.','muted'));
 if(!selected.size){results.append(el('p','Отметьте хотя бы один присутствующий признак.','muted'));return}
 if(!ranked.length){results.append(el('p','Нет прямого соответствия. Проверьте полные серии и клинические модули.','muted'));return}
 results.append(el('p','Вариантов для проверки: '+ranked.length,'muted'));
 for(const r of ranked.slice(0,mode.catalog?ranked.length:8)){
  const card=el('article',null,'result'+(r.priority?' urgent':''));
  card.append(el('h3',r.title),evidencePanel({matched:r.matched,unknown:[...selected].filter(id=>!r.matched.includes(id)).concat([...absent]),label:id=>(absent.has(id)?'Не наблюдается: ':'')+names.get(id),scope:'Совпадения с тематикой паттерна, а не доказательство диагноза. Отрицательные эталоны не размечены.'}),guidancePanel({check:r.check,trap:[...new Set(r.refs.filter(x=>x.trap).map(x=>x.trap))].join(' · '),scope:'Нативная МРТ: оценивать полные серии и ограничения метода; примеры других методов маркированы.',urgent:r.priority?r.check:'',open:true}));
  const examples=el('div',null,'examples');
  const visible=r.refs.filter(x=>allMethods||!(/артрография|КТ|Составная|контрастированием/.test(x.method)));
  for(const ref of visible){const box=el('div'),a=example(ref);box.append(a);if(ref.src){const id=caseId(ref),on=pinned.includes(id),pin=el('button',on?'Убрать из сравнения':'К сравнению');pin.type='button';pin.disabled=!on&&pinned.length>=3;pin.setAttribute('aria-pressed',String(on));pin.onclick=()=>{if(on){pinned=pinned.filter(x=>x!==id);delete compareFrames[id];}else if(pinned.length<3){pinned.push(id);compareFrames[id]=registry.get(id).findIndex(x=>x.url===ref.url);}render()};box.append(pin);}examples.append(box);}
  if(visible.length)card.append(examples);
  if(visible.length<r.refs.length)card.append(el('p','Дополнительные методы: '+(r.refs.length-visible.length)+'. Включите их в фильтре выше.','muted'));
  results.append(card);
 }
 if(!mode.catalog&&ranked.length>8){const b=el('button','Все '+ranked.length+' вариантов →');b.type='button';b.onclick=()=>mode.set(true);results.append(b)}
}
render();
