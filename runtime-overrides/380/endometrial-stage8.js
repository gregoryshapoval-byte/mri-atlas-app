import {createPanelViewer} from './pelvic-frame.js';
import {femalePanel} from './female-console.js';
import {targets,dimensions,differential} from './endometrial-stage8-data.js';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn)=>{const n=el('button',text);n.type='button';n.onclick=fn;return n;};
const link=(text,url)=>{const n=el('a',text);n.href=url;return n;};
export const normals=[['AX','629-contraste_',5],['SAG','630-contraste_',35],['COR','631-contraste_',54]];
export const {cropRect,frameViewer}=createPanelViewer(dimensions,targets);
export function normalLinks(returnId,frame,kind='case'){
 return normals.map(([label,series,f])=>link('Норма · '+label,'female-pelvis-mri.html?'+new URLSearchParams({series,frame:f,profile:'uterus',structure:'3482',returnEc:returnId,returnEcKind:kind,returnFrame:frame,pelvisOrigin:'female'})));
}
export function editableReport(description,conclusion=''){
 const wrap=el('div',null,'ec8-report'),area=el('textarea');area.rows=6;area.value=description+(conclusion?'\nЗаключение: '+conclusion:'');area.readOnly=true;area.setAttribute('aria-label','Учебный пример');
 wrap.append(el('h4','Учебный пример · не данные пациентки'),area);return wrap;
}
function benignScheme(type){
 const n=el('figure',null,'ec-scheme');const pattern={
 normal:'<path d="M75 52Q110 45 145 52L113 115V151H107V115Z" fill="#64c7d2"/>',
 hyperplasia:'<path d="M70 50Q110 38 150 50L119 116V151H101V116Z" fill="#64c7d2"/>',
 polyp:'<path d="M75 52Q110 45 145 52L113 115V151H107V115Z" fill="#64c7d2"/><path d="M90 55L98 74" stroke="#e4b568" stroke-width="3"/><ellipse cx="104" cy="82" rx="13" ry="19" fill="#e4b568"/><circle cx="105" cy="80" r="4" fill="#97e2ed"/>',
 adenomyosis:'<path d="M75 52Q110 45 145 52L113 115V151H107V115Z" fill="#64c7d2"/><path d="M146 55L126 82L130 93L115 117" stroke="#3b263e" stroke-width="13" fill="none"/><circle cx="132" cy="84" r="3" fill="#9de0ed"/>',
 fibroid:'<path d="M75 52Q110 45 145 52L113 115V151H107V115Z" fill="#64c7d2"/><ellipse cx="138" cy="70" rx="24" ry="23" fill="#66738e" stroke="#d6e5ff"/>',
 cornual:'<path d="M75 52Q110 45 145 52L113 115V151H107V115Z" fill="#64c7d2"/><ellipse cx="144" cy="54" rx="13" ry="10" fill="#ff9a6d"/><path d="M145 52L160 46" stroke="#fff" stroke-dasharray="3 2"/>',
 blood:'<path d="M75 52Q110 45 145 52L113 115V151H107V115Z" fill="#64c7d2"/><path d="M88 61Q110 53 132 61L113 105L102 89Z" fill="#934b5d"/>',
 inflammation:'<path d="M71 52Q110 39 149 52L117 117V151H103V117Z" fill="#b56d66"/><path d="M84 57Q110 52 137 57L113 106H107Z" fill="#64c7d2"/>'
 }[type];
 n.innerHTML='<svg viewBox="0 0 220 180" role="img" aria-label="Условная схема эндометрия"><path d="M59 45Q110 18 161 45Q158 83 128 116V151Q110 168 92 151V116Q62 83 59 45Z" fill="#66788a" stroke="#b9d1e2" stroke-width="2"/>'+pattern+'<text x="110" y="174" text-anchor="middle" fill="#e5e9ef" font-size="11">Условная схема · не МРТ</text></svg>';
 return n;
}
export function mountDifferential(zoom){
 const select=document.getElementById('ec8-diff-select'),target=document.getElementById('ec8-diff-card'),q=new URLSearchParams(location.search);
 for(const group of new Set(differential.map(c=>c.type))){const g=el('optgroup');g.label=group;for(const c of differential.filter(c=>c.type===group)){const o=el('option',c.title);o.value=c.id;g.append(o);}select.append(g);}
 select.value=differential.some(c=>c.id===q.get('ecdiff'))?q.get('ecdiff'):'normal';
 function render(start=0){const c=differential.find(x=>x.id===select.value)||differential[0],links=el('div',null,'ec8-controls');target.replaceChildren(el('h3',c.title));
  if(c.panels.length)target.append(frameViewer(c.panels,{start,zoom,onFrame:i=>{links.replaceChildren(...normalLinks(c.id,i,'diff'));const u=new URL(location.href);u.searchParams.set('ecdiff',c.id);u.searchParams.set('diffFrame',i);if(location.hash==='#ec8-differential')history.replaceState(null,'',u);}}));
  else{target.append(el('p','Отдельный подтверждённый локальный МР-пример отсутствует. Ниже — схема и критерии.','ec-note'));links.replaceChildren(...normalLinks(c.id,0,'diff'));const u=new URL(location.href);u.searchParams.set('ecdiff',c.id);u.searchParams.set('diffFrame',0);if(location.hash==='#ec8-differential')history.replaceState(null,'',u);}
  femalePanel('ec',c,target.children[1]);if(c.panels.some(p=>p.src.includes('endometrial-lessons')))target.append(link('Ninkova et al. · ESR 2026 · CC BY 4.0 · виртуальные панели исходной композиции','https://doi.org/10.1007/s00330-026-12705-2'));
  if(c.panels.some(p=>p.src.includes('endometrial-stage8/')))target.append(link('Latif, Tantawy, Mosaad · 2021 · оригинал A–F, виртуальные панели A–D','https://doi.org/10.1186/s43055-021-00487-0'),link(' · CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'));
  target.append(benignScheme(c.scheme),el('h4','На что смотреть'),el('p',c.finding),el('h4','Ловушки'),el('p',c.trap),links);
  if(c.source)target.append(link('Внешний клинический источник и опубликованные примеры',c.source));
  if(c.link)target.append(link('Перейти к подробному разделу',c.link));
  target.append(editableReport(c.report));
 }
 select.onchange=()=>{render();const u=new URL(location.href);u.searchParams.set('ecdiff',select.value);u.searchParams.delete('ucase281');u.hash='ec8-differential';history.replaceState(history.state,'',u)};render(q.get('diffFrame')||0);
}
export function depthCategory(depth,wall){
 if(depth===''||wall==='')return null;
 const d=Number(depth),w=Number(wall);if(!Number.isFinite(d)||!Number.isFinite(w)||d<0||w<=0||d>w)return null;
 return {percent:d/w*100,category:d===0?'Видимой инвазии нет':d/w<.5?'<50%':'≥50%'};
}
export function mountAssessment(){
 const root=document.getElementById('ec8-assessment'),depth=document.getElementById('ec8-depth'),wall=document.getElementById('ec8-wall'),result=document.getElementById('ec8-ratio'),quality=document.getElementById('ec8-quality'),rows=document.getElementById('ec8-fields'),report=document.getElementById('ec8-draft');
 const hint=el('p','', 'ec-note');result.after(hint);
 const fields=['Строма шейки','Субсероза/сероза','Придатки','Влагалище/параметрий','Тазовая брюшина','Внетазовая брюшина','Тазовые лимфоузлы','Парааортальные лимфоузлы','Слизистая мочевого пузыря','Слизистая кишки','Отдалённые очаги'];const controls=[];
 for(const title of fields){const label=el('label',title),sel=el('select');for(const value of ['Не оценено','Не выявлено','Подозрительно','Неопределённо','Вне зоны сканирования'])sel.append(el('option',value));label.append(sel);rows.append(label);controls.push([title,sel]);sel.onchange=update;}
 function update(){const r=quality.checked?null:depthCategory(depth.value,wall.value);result.textContent=quality.checked?'Глубина неопределённа':r?r.percent.toFixed(1)+'% · '+r.category:'Введите достоверные измерения 0 ≤ глубина ≤ толщина > 0';const localOnly=controls.every(([,s])=>s.value==='Не выявлено');
 const depthHint=r&&r.percent===0?'МРТ не исключает микроскопическую инвазию.':r?'При неагрессивном гистотипе, отсутствии или фокальной лимфоваскулярной инвазии и ограничении телом матки глубина соответствует критерию '+(r.percent<50?'IA2':'IB')+' FIGO 2023 до учёта молекулярного профиля.':'';
 hint.textContent=controls[0][1].value==='Подозрительно'?'Проверьте строму шейки. При неагрессивном гистотипе её инвазия соответствует критерию IIA. Оцените и остальные пути распространения.':!localOnly?'Проверьте распространение за пределы тела матки. Одной глубины инвазии для стадии недостаточно.':quality.checked?'При неопределённой границе не присваивайте стадию по глубине.':depthHint;
 report.value='Первичное стадирование по МРТ (не окончательная FIGO).\nЭпицентр и размеры: __.\nГлубина инвазии: '+(quality.checked?'неопределённа':r?r.category+' ('+depth.value+' / '+wall.value+' мм)':'не оценена')+'.\n'+controls.map(([t,s])=>t+': '+s.value).join('.\n')+'.\nГистотип, LVSI, размер метастатического депозита и молекулярный профиль — по морфологии.';}
 depth.oninput=wall.oninput=quality.onchange=update;
 root.querySelector('#ec8-copy').onclick=async()=>{try{await navigator.clipboard.writeText(report.value);root.querySelector('#ec8-status').textContent='Скопировано';}catch{report.focus();report.select();root.querySelector('#ec8-status').textContent='Выделено для ручного копирования';}};update();
}
