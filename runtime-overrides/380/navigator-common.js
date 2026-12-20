import './webview421.js';
// Shared console navigator: observations are not probabilities or diagnostic criteria.
export const Observation=Object.freeze({unknown:'unknown',present:'present',absent:'absent'});
export function compareObservations(positive=[],negative=[],present=[],absent=[]){
 const pos=new Set(positive),neg=new Set(negative),yes=new Set(present),no=new Set(absent),matched=[],different=[],unknown=[];
 for(const id of new Set([...yes,...no])){
  const p=pos.has(id),n=neg.has(id),y=yes.has(id),a=no.has(id);
  if(p===n||y===a)unknown.push(id);
  else if(p===y)matched.push(id);
  else different.push(id);
 }
 return {matched,different,unknown,rank:different.length?3:unknown.length?(matched.length?1:2):0};
}
export function observationSelect(label,value,onChange){
 const wrap=document.createElement('label');wrap.className='navigator-observation';
 const title=document.createElement('span');title.textContent=label;
 const select=document.createElement('select');select.setAttribute('aria-label',label);
 for(const [id,text] of [['unknown','Не оценено'],['present','Есть'],['absent','Нет']])select.add(new Option(text,id));
 select.value=value;select.onchange=()=>onChange(select.value);wrap.append(title,select);return {wrap,select};
}
export function installNavigatorMode(anchor,{key,onChange,catalog=false}={}){
 if(!anchor)return {get catalog(){return false},set(){}};
 if(!document.querySelector('link[data-navigator-common]')){
  const css=document.createElement('link');css.rel='stylesheet';css.href='navigator-common.css';css.dataset.navigatorCommon='1';document.head.append(css);
 }
 const root=document.createElement('div');root.className='navigator-mode';root.setAttribute('role','group');root.setAttribute('aria-label','Режим навигатора');
 const quick=document.createElement('button'),all=document.createElement('button');
 quick.type=all.type='button';quick.textContent='Быстрая диагностика';all.textContent='Расширенный каталог';root.append(quick,all);anchor.before(root);
 let current=catalog;try{current=sessionStorage.getItem('navigator-mode:'+key)==='catalog'||catalog}catch{}
 function set(value,notify=true){current=!!value;root.dataset.mode=current?'catalog':'quick';quick.setAttribute('aria-pressed',String(!current));all.setAttribute('aria-pressed',String(current));try{sessionStorage.setItem('navigator-mode:'+key,current?'catalog':'quick')}catch{}if(notify)onChange?.(current);}
 quick.onclick=()=>set(false);all.onclick=()=>set(true);set(current,false);return {get catalog(){return current},set};
}

// Stage 3–4. Evidence is about indexed atlas materials, not disease likelihood.
export const resultGroups=Object.freeze([
 ['all','Совпали все оценённые признаки'],['partial','Часть признаков совпала'],
 ['unknown','Недостаточно документированных сведений'],['different','Есть документированные отличия']
]);
export function evidenceGroup({matched=[],different=[],unknown=[]}={}){
 return different.length?'different':!matched.length?'unknown':unknown.length?'partial':'all';
}
// Score a question only by pairs of materials with explicitly opposed observations.
// Unknown / conflicting observations never count as absence. No disease probabilities.
export function rankQuestions(rows,questions,{answered=[],status,limit=3,allowLimited=false}={}){
 const used=new Set(answered),ranked=[],limited=[];
 for(const q of questions){
  if(used.has(q.id))continue;
  let best=null,bestLimited=null;
  for(const option of q.options||['present']){
   let present=0,absent=0;
   for(const row of rows){const v=status(row,q.id,option);if(v==='match')present++;else if(v==='different')absent++;}
   const pairs=present*absent;
   const record={id:q.id,label:q.label,option,optionLabel:q.optionLabels?.[option]||'',present,absent,unknown:rows.length-present-absent,pairs};
   if(pairs&&(!best||pairs>best.pairs))best=record;
   else if(!pairs&&present+absent>0&&(!bestLimited||present+absent>bestLimited.present+bestLimited.absent))bestLimited={...record,limited:true};
  }
  if(best)ranked.push(best);else if(bestLimited)limited.push(bestLimited);
 }
 const order=(a,b)=>b.pairs-a.pairs||(b.present+b.absent)-(a.present+a.absent);
 return (ranked.length?ranked:allowLimited?limited:[]).sort(order).slice(0,limit);
}
export function binaryEvidence(row,id){
 const p=row.positive?.includes(id)===true,n=row.negative?.includes(id)===true;
 return p===n?'unknown':p?'match':'different';
}
// At least one item per populated group in quick view; no silent disappearance
// of contradictory or unknown materials behind the leading group.
export function limitResultGroups(groups,limit=12){
 const keys=resultGroups.map(([key])=>key);
 if(!Number.isFinite(limit))return Object.fromEntries(keys.map(k=>[k,[...(groups[k]||[])]]));
 const out=Object.fromEntries(keys.map(k=>[k,[]]));
 let remaining=Math.max(0,Math.floor(limit));
 for(const k of keys){if(remaining&&groups[k]?.length){out[k].push(groups[k][0]);remaining--;}}
 for(const k of keys){const next=(groups[k]||[]).slice(out[k].length,out[k].length+remaining);out[k].push(...next);remaining-=next.length;}
 return out;
}
const element=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
export function questionPanel(host,{questions=[],prompt='',onAnswer,options}={}){
 host.replaceChildren();host.classList.add('navigator-question-panel');host.append(element('h3','Следующее уточнение'));
 if(prompt){host.append(element('p',prompt,'navigator-muted'));return;}
 if(!questions.length){host.append(element('p','В текущей подборке нет достаточно размеченных противоположных наблюдений для приоритетного вопроса. Используйте остальные фильтры; отсутствие сведений не является отрицательным признаком.','navigator-muted'));return;}
 host.append(element('p',questions.every(q=>q.limited)?'Разметка односторонняя: предлагаются признаки, по которым есть сведения. Различающая способность не установлена; отсутствующие сведения не равны отрицанию.':'Приоритет определяется разделением документированных примеров, а не диагностической вероятностью.','navigator-muted'));
 for(const q of questions){
  const row=element('div',null,'navigator-question-row');
  row.append(element('strong',q.label),element('small',(q.optionLabel?'Для варианта «'+q.optionLabel+'»: ':'В материалах: ')+q.present+' совпадающих, '+q.absent+' отличающихся, '+q.unknown+' без сведений.'));
  const choices=element('div',null,'navigator-answers');
  for(const [value,label] of (options?options(q):[['present','Есть'],['absent','Нет'],['unknown','Не оценено / пропустить']])){
   const b=element('button',label);b.type='button';b.onclick=()=>onAnswer(q.id,value);choices.append(b);
  }
  row.append(choices);host.append(row);
 }
}
export function evidencePanel({matched=[],different=[],unknown=[],label=x=>x,scope='',empty='Не выбраны оценённые признаки.'}={}){
 const root=element('div',null,'navigator-evidence');
 if(!matched.length&&!different.length&&!unknown.length)root.append(element('p',empty,'navigator-muted'));
 else for(const [name,values,cls] of [['Совпадения',matched,'match'],['Документированные отличия',different,'diff'],['Нет сведений',unknown,'unknown']]){
  const line=element('p',null,'navigator-evidence-line '+cls);line.append(element('strong',name+': '),element('span',values.length?values.map(label).join(' · '):'—'));root.append(line);
 }
 if(scope)root.append(element('p',scope,'navigator-muted'));return root;
}
// Display only supplied guidance. Absence of an urgency annotation is not a negative triage result.
export function guidancePanel({check='',trap='',scope='',urgent='',source='',description='',open=false}={}){
 const root=element('div',null,'navigator-guidance');
 if(urgent){const alert=element('div',null,'navigator-urgent navigatorUrgent');alert.append(element('strong','Срочная оценка'),element('p',urgent));root.append(alert);}
 const details=element('details',null,'navigator-support');details.open=open;details.append(element('summary','Что проверить · ловушки · ограничения'));
 for(const [name,value] of [['Разбор материала',description],['Что проверить',check],['Диагностическая ловушка',trap],['Ограничения',scope],['Источник',source]])if(value){const p=element('p',null,name==='Диагностическая ловушка'?'navigatorTrap':undefined);p.append(element('strong',name+': '),element('span',value));details.append(p);}
 if(!check&&!trap&&!scope)details.append(element('p','Уточнения в профильном материале; отдельно не индексированы.'));
 if(!urgent)details.append(element('p','Срочность отдельно не индексирована; отсутствие предупреждения не исключает срочное состояние.','navigator-muted'));
 root.append(details);return root;
}

 // Topic tags are descriptive catalogue metadata, never negative case evidence.
export function rankTopicTags(rows,tags,{used=[],getTags=row=>row.tags||[],limit=3}={}){
 const selected=new Set(used),counts=new Map();
 for(const row of rows)for(const id of new Set(getTags(row)))counts.set(id,(counts.get(id)||0)+1);
 return tags.filter(t=>!selected.has(t.id)&&counts.get(t.id)>0)
  .map(t=>({...t,count:counts.get(t.id)})).sort((a,b)=>b.count-a.count).slice(0,limit);
}
export function topicPanel(host,{tags=[],prompt='',onSelect}={}){
 host.replaceChildren();host.classList.add('navigator-question-panel');host.append(element('h3','Уточнить тему'));
 host.append(element('p',prompt||'Тематические метки — не документированные отрицательные признаки и не диагностические критерии.','navigator-muted'));
 if(!tags.length)return;
 const choices=element('div',null,'navigator-answers');
 for(const t of tags){const b=element('button',t.label+' · '+t.count+' материалов');b.type='button';b.onclick=()=>onSelect(t.id);choices.append(b);}
 host.append(choices);
}

// Browser only. Keep the clinical filters and the ranking owned by each navigator.
function compactFilters(){
 const area=location.pathname.split('/').pop().replace('-navigator.html','');
 const selectors={shoulder:'#features',knee:'#features',wrist:'.filter-grid','male-pelvis':'#filters','female-pelvis':'#filters'};
 if(!Object.hasOwn(selectors,area))return;
 const controls=document.querySelector(selectors[area]);
 const results=document.getElementById(area==='wrist'?'nav-list':'results');
 if(!controls||!results)return;
 const wrap=document.createElement('div'),toggle=document.createElement('button'),show=document.createElement('button');
 wrap.id='consoleFilters';wrap.style.cssText='display:flex;flex-wrap:wrap;gap:5px;margin:6px 0';
 for(const b of [toggle,show]){
  b.type='button';b.style.cssText='font:14px/1.3 system-ui;min-height:44px;background:#193342;color:#a6e6db;border:1px solid #366276;border-radius:10px;padding:7px;cursor:pointer;overflow-wrap:anywhere';
  wrap.append(b);
 }
 controls.before(wrap);
 const finding=area==='wrist'?document.querySelector('.navigator-observation')?.closest('details'):null;
 const fields=finding?[controls,finding]:[controls];
 const css=document.createElement('style');css.textContent='[data-atlas-folded],#consoleFilters[hidden]{display:none!important}';document.head.append(css);
 let once=false,folded=false;
 const list=()=>[...document.querySelectorAll('.navigator-observation select,#filters button[data-filter][aria-pressed=true],.filter-grid select')].flatMap(e=>{
   if(e.tagName==='BUTTON')return [e.textContent.replace(/ · \d+$/,'')];
   if(!e.value||e.value==='unknown'||e.value==='all')return [];
   if(e.closest('.navigator-observation'))return [(e.value==='absent'?'Нет · ':'')+e.getAttribute('aria-label')];
   return [e.selectedOptions[0].textContent];
 });
 function update(){
   const selected=list(),found=results.querySelectorAll('article').length;
   if(!selected.length){once=false;folded=false}
   if(!found)folded=false;
   if(selected.length>=3&&!once&&found){once=true;folded=true}
   for(const node of fields)node.toggleAttribute('data-atlas-folded',folded);
   wrap.hidden=!selected.length;
   toggle.textContent=folded?'Изменить · '+selected.join(' · '):'Скрыть фильтры · '+selected.length;
   toggle.setAttribute('aria-expanded',String(!folded));
   show.textContent=found?'К результатам ↓':'Нет совпадений · измените условия';show.disabled=!found;
 }
 toggle.onclick=()=>{folded=!folded;once=true;update();if(!folded&&controls.tagName==='DETAILS')controls.open=true;toggle.scrollIntoView({block:'nearest'})};
 show.onclick=()=>results.scrollIntoView({block:'start'});
 new MutationObserver(update).observe(results,{childList:true});
 update();
}
if(typeof document!=='undefined'&&typeof document.addEventListener==='function'&&typeof location!=='undefined'&&/-navigator\.html$/.test(location.pathname)){
 document.addEventListener('DOMContentLoaded',compactFilters,{once:true});
}

if(typeof document!=='undefined')void import('./examples-entry421.js');
