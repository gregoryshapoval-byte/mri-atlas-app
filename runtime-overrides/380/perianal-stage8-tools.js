import {classifyFistula,followupNote} from './perianal-stage8-rules.js';
const root=document.getElementById('stage8Classification');
const fields=[
 ['type','Основной ход',[['','Не установлен'],['inter','Межсфинктерный'],['trans','Транссфинктерный'],['supra','Супрасфинктерный'],['extra','Экстрасфинктерный'],['sinus','Слепой синус / ЭКХ']]],
 ['extent','Пространство осложнения / распространения',[['','Не установлено'],['none','Дополнительных ветвей / полостей нет'],['inter','Межсфинктерное'],['ischio','Седалищно-анальное'],['supra','Выше леватора'],['through','Через леватор'],['rifil','В толще леватора (RIFIL)']]],
 ['complex','Морфология',[['','Не установлена'],['simple','Одиночный линейный ход без полости'],['complex','Ветви / подкова / абсцесс']]],
 ['height','Доля пересечённого наружного сфинктера',[['','Не установлена / неприменимо'],['low','Не более 1/3'],['high','Более 1/3']]],
 ['risk','Клинические факторы Garg IIIB',[['','Не уточнены'],['no','Отсутствуют'],['yes','Документированы (Крон, повреждение сфинктера, облучение, передний свищ у женщины и др.)']]]
];
if(root){
 const controls={};for(const [id,title,options] of fields){const l=document.createElement('label'),s=document.createElement('select');l.textContent=title;for(const [value,name] of options){const o=document.createElement('option');o.value=value;o.textContent=name;s.append(o)}l.append(s);root.append(l);controls[id]=s;s.onchange=render;}
 const out=document.createElement('p');out.setAttribute('aria-live','polite');root.append(out);
 function render(){const r=classifyFistula(Object.fromEntries(Object.entries(controls).map(([k,s])=>[k,s.value])));out.textContent='Parks: '+r.parks+' · St James: '+r.james+' · Garg: '+r.garg+(r.reason?' · '+r.reason:'');}render();
}
const follow=document.getElementById('stage8Followup');
if(follow){
 const w=document.createElement('input');w.type='number';w.min='0';w.placeholder='Недели после лечения';w.setAttribute('aria-label','Недели после лечения');
 const s=document.createElement('select');for(const [v,t] of [['routine','Плановая оценка'],['urgent','Подозрение на осложнение']]){const o=document.createElement('option');o.value=v;o.textContent=t;s.append(o)}s.setAttribute('aria-label','Цель исследования');
 const o=document.createElement('p');o.setAttribute('aria-live','polite');function render(){o.textContent=followupNote(w.value===''?NaN:Number(w.value),s.value)}w.oninput=s.onchange=render;follow.append(w,s,o);render();
}
