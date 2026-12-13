import {femalePanel} from './female-console.js';
import {dimensions,topics} from './vaginal-stage10-data.js';
import {cysts} from './female-pelvis-clinical-data.js';
import {media} from './female-pelvis-clinical-media.js';
import {drawScheme} from './female-pelvis-clinical-schemes.js';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn)=>{const n=el('button',text);n.type='button';n.onclick=fn;return n;};
const link=(text,url)=>{const n=el('a',text);n.href=url;return n;};

export function cropRect(panel,full=false,imageDimensions=dimensions){
 const [width,height]=imageDimensions[panel.src]||[1,1];
 let [x,y,w,h]=panel.box||[0,0,1,1];
 if(!full&&(panel.focus)){const [cx,cy,f]=panel.focus;x+=Math.max(0,Math.min(w*(1-f),w*(cx-f/2)));y+=Math.max(0,Math.min(h*(1-f),h*(cy-f/2)));w*=f;h*=f;}
 return {x,y,w,h,width,height};
}
export function frameViewer(panels,{start=0,onFrame=()=>{},zoom,original,imageDimensions=dimensions}={}){
 const host=el('div',null,'ec8-viewer'),stage=el('div',null,'ec8-stage'),nav=el('div',null,'ec8-controls'),caption=el('p',null,'ec8-caption'),choices=el('div',null,'ec8-choices');
 let index=Math.max(0,Math.min(panels.length-1,Number.isFinite(+start)?Math.trunc(+start):0)),full=false;
 if(!panels.length)return host;
 const render=()=>{
  const p=panels[index],rect=cropRect(p,full,imageDimensions),{x,y,w,h,width,height}=rect,box=el('div',null,'ec8-image-box'),im=el('img');
  const label=[p.label,p.modality,p.clue].filter(Boolean).join(' · ');im.alt=label;im.src=p.src;
  box.style.setProperty('--ratio',String(width*w/(height*h)));
  Object.assign(im.style,{width:100/w+'%',height:100/h+'%',left:-100*x/w+'%',top:-100*y/h+'%'});
  box.append(im);stage.replaceChildren(box);caption.textContent=label;if(p.credit){caption.append(' · ',link(p.credit,p.url),' · ',link('Лицензия',p.licenseUrl));}
  const prev=button('‹',()=>step(index-1)),next=button('›',()=>step(index+1));prev.disabled=index===0;next.disabled=index===panels.length-1;
  const toggle=button(full?'Прицельно':'Весь кадр',()=>{full=!full;render();});
  nav.replaceChildren(prev,el('output',(index+1)+' / '+panels.length),next,toggle,button('Оригинал',()=>zoom?.(p.src,label,'Полное опубликованное изображение; исходные стрелки сохранены.')));
  choices.replaceChildren(...panels.map((p,i)=>{const b=button((i+1)+'. '+(p.label.split(' · ').slice(1,2)[0]||p.modality||'Кадр'),()=>step(i));b.setAttribute('aria-pressed',String(i===index));return b;}));
  host.dataset.frame=String(index);host.dataset.full=String(full);onFrame(index);
 };
 function step(i){index=Math.max(0,Math.min(panels.length-1,i));full=false;render();}
 host.append(stage,nav,caption,choices);render();return host;
}
export function editableReport(description,conclusion=''){
 const wrap=el('div',null,'ec8-report'),area=el('textarea');area.rows=6;area.value=description+(conclusion?'\nЗаключение: '+conclusion:'');area.setAttribute('aria-label','Редактируемый учебный пример');const status=el('output');status.setAttribute('aria-live','polite');
 wrap.append(el('h4','Учебный пример · не данные пациентки'),area,button('Копировать',async()=>{try{await navigator.clipboard.writeText(area.value);status.textContent='Скопировано';}catch{area.focus();area.select();status.textContent='Выделено для ручного копирования';}}),status);return wrap;
}
export const catalog=topics.map(t=>{
 const c=cysts.find(c=>c.id===t.id);
 if(!c)return t;
 const m=media[t.id];
 return {...t,title:c.title,where:c.where,signs:c.check,trap:t.trap|| (t.id==='mullerian'?'МР-представление мюллеровой кисты может совпадать с кистой Гартнера. Единственный локальный пример в этой теме — УЗИ.':t.id==='diverticulum'?'Невидимая шейка не исключает дивертикул. Укажите численность, длину контакта, сложность, камни и солидные участки.':'Учитывайте локализацию, содержимое и наличие истинного усиливающегося солидного компонента; не устанавливайте гистотип по одному сигналу.'),panels:t.panels.map(p=>p.src===m.image?{...p,credit:m.credit+' · '+m.license,url:m.url,licenseUrl:m.licenseUrl,clue:m.caption}:p)};
});
const normals=[['AX','629-contraste_',18],['SAG','630-contraste_',35],['COR','631-contraste_',58]];
export function normalLinks(id,frame){
 return normals.map(([label,series,f])=>link('Норма · '+label,'female-pelvis-mri.html?'+new URLSearchParams({series,frame:f,profile:'vagina',structure:'3492',returnVag:id,returnFrame:frame,pelvisOrigin:'female'})));
}
function scheme(t){
 if(cysts.some(x=>x.id===t.id)||t.scheme==='bartholin')return drawScheme(t.scheme);
 const s=el('figure',null,'case-scheme');s.dataset.caseScheme=t.id;
 const base='<path d="M38 76Q53 42 90 50Q115 64 101 93Q74 106 48 92Z" fill="#496779" stroke="#b4cbd9"/><path d="M86 97L83 185" stroke="#8ddcff" stroke-width="9"/><path d="M150 56L163 89L192 184L179 193L142 88Z" fill="#496779" stroke="#b4cbd9" stroke-width="2"/><path d="M154 89L185 185" stroke="#8ddcff" stroke-width="3"/><path d="M224 52Q245 120 231 188" fill="none" stroke="#829bac" stroke-width="22"/><path d="M40 157H263" stroke="#a5c7dc" stroke-dasharray="5 5"/><text x="21" y="35">Пузырь</text><text x="10" y="134">Уретра</text><text x="145" y="39">Влагалище</text><text x="213" y="35">Кишка</text><text x="97" y="151" font-size="10">Промежностная мембрана</text><text x="25" y="215">Спереди</text><text x="228" y="215">Сзади</text>';
 const marks={normal:'<ellipse cx="54" cy="176" rx="12" ry="7" fill="#89c7de"/>',clitoris:'<ellipse cx="53" cy="184" rx="12" ry="8" fill="#f0a86f"/>',vulva:'<ellipse cx="168" cy="193" rx="19" ry="10" fill="#f0a86f"/>',urethra:'<path d="M77 151Q65 170 79 193Q102 201 102 172L96 151Z" fill="#f0a86f" opacity=".85"/>',paravag:'<path d="M158 100Q190 100 202 125L206 165L188 174L168 128Z" fill="#f0a86f" opacity=".85"/>',nodes:'<g fill="#f0a86f"><ellipse cx="39" cy="165" rx="10" ry="15"/><ellipse cx="253" cy="165" rx="10" ry="15"/></g>',solid:'<ellipse cx="173" cy="143" rx="17" ry="20" fill="#f0a86f"/>'};
 if(t.scheme==='nodes'){
 s.innerHTML='<svg viewBox="0 0 300 240" role="img" aria-label="Условные пахово-бедренные территории"><g fill="none" stroke="#a5c7dc" stroke-width="3"><path d="M30 35L94 93L136 189M270 35L206 93L164 189"/><path d="M90 40L150 99L210 40"/><path d="M92 98L62 188M208 98L238 188"/></g><g fill="#f0a86f"><ellipse cx="91" cy="114" rx="10" ry="15"/><ellipse cx="209" cy="114" rx="10" ry="15"/><ellipse cx="109" cy="139" rx="8" ry="12"/><ellipse cx="191" cy="139" rx="8" ry="12"/></g><g fill="#e5eef7" font-size="12"><text x="150" y="22" text-anchor="middle">Фронтальная топография</text><text x="150" y="217" text-anchor="middle">Пахово-бедренные группы</text></g></svg>';
 }else{s.innerHTML='<svg viewBox="0 0 300 240" role="img" aria-label="Условная сагиттальная топография"><g fill="#e5eef7" font-size="12">'+base+'</g>'+ (marks[t.scheme]||marks.solid)+'</svg>';}
 s.append(el('figcaption','Условная топографическая схема · не МРТ. Цвет показывает область интереса, а не сегментированную границу.'));
 return s;
}
const comparisons={gartner:'skene',skene:'diverticulum',diverticulum:'skene',bartholin:'abscess-bartholin','abscess-bartholin':'bartholin',inclusion:'vulva-scc',mullerian:'gartner',normal:'vulva-scc','vulva-scc':'abscess-clitoris','vaginal-scc':'vaginal-paravaginal','vaginal-paravaginal':'vaginal-scc',angiomyxoma:'angiomyofibroblastoma',angiomyofibroblastoma:'angiomyxoma',melanoma:'vulva-scc',secondary:'vaginal-scc'};
export function mountVaginal(){
 const $=id=>document.getElementById(id),root=$('cyst-image'),query=$('vag10-query'),group=$('vag10-group'),select=$('vag10-select'),dialog=$('vag10-original');
 const opt=(v,t)=>{const n=el('option',t);n.value=v;return n;};
 const zoom=(src,label)=>{$('vag10-original-image').src=src;$('vag10-original-image').alt=label;$('vag10-original-caption').textContent=label;dialog.showModal();};
 $('vag10-close').onclick=()=>dialog.close();
 for(const g of new Set(catalog.map(t=>t.group)))group.append(opt(g,g));
 let selected='gartner';
 function render(id,start=0){
  const c=catalog.find(x=>x.id===id);if(!c)return;
  selected=c.id;
  $('cyst-name').textContent=c.title;$('cyst-where').textContent=c.group;$('cyst-check').textContent='';
  root.replaceChildren();
  const refs=el('div',null,'ec8-controls');refs.append(...normalLinks(id,0));
  if(c.panels.length)root.append(frameViewer(c.panels,{start,zoom,onFrame:i=>refs.replaceChildren(...normalLinks(id,i))}));
  else root.append(el('p','Отдельный подтверждённый локальный МР-пример отсутствует. Ниже схема и клинические ориентиры.','ec-note'));
  femalePanel('vag',c,root.firstElementChild);if(c.id==='mullerian')root.append(el('p','Локальный пример — УЗИ, не МРТ.','ec-note'));
  root.append(scheme(c),el('h4','Локализация'),el('p',c.where),el('h4','МР-признаки и ориентиры'),el('p',c.signs),el('h4','Дифференциальная диагностика и ловушки'),el('p',c.trap),refs,link('Клинический источник',c.source),editableReport(c.report));
  if(media[id]?.related)root.append(link(media[id].related.title,media[id].related.url));
  const other=catalog.find(x=>x.id===comparisons[id]);
  if(other?.panels.length){const box=el('details');box.append(el('summary','Сопоставить: '+other.title+' · отдельный пример'),frameViewer(other.panels,{zoom}),el('p',other.where),el('p',other.signs));root.append(box);}
  for(const b of $('cyst-buttons').children)b.setAttribute('aria-pressed',String(b.dataset.cyst===id));
 }
 function update(preferred=selected,start=0){
  const term=query.value.trim().toLowerCase();
  const list=catalog.filter(c=>(!group.value||group.value===c.group)&&(!term||[c.title,c.group,c.where,c.signs,c.trap].join(' ').toLowerCase().includes(term)));
  select.replaceChildren(...list.map(c=>opt(c.id,c.title)));$('vag10-count').textContent='Тем: '+list.length+' / '+catalog.length;
  if(list.some(c=>c.id===preferred))select.value=preferred;
  if(list.length)render(select.value,start);else{$('cyst-name').textContent='Нет совпадений';$('cyst-where').textContent='';root.replaceChildren();for(const b of $('cyst-buttons').children)b.setAttribute('aria-pressed','false');}
 }
 function show(id,start=0){query.value=group.value='';update(id,start);}
 query.oninput=group.onchange=()=>update();select.onchange=()=>render(select.value);
 $('vag10-reset').onclick=()=>show('gartner');
 const fields=['Эпицентр / сторона / треть влагалища','Промежностная мембрана','Связь с меатусом / шейка к уретре','Солидный компонент / стенка / перегородки','Сигнал T1/T2, DWI и ADC','Усиление','Клитор / наружные половые органы','Уретра — нижняя треть и верхние 2/3','Влагалище — нижняя треть и верхние 2/3','Паравагинальная клетчатка / леваторы','Слизистая пузыря','Анальный канал / слизистая прямой кишки','Пахово-бедренные узлы справа','Пахово-бедренные узлы слева','Тазовые узлы'];
 const controls=[];for(const field of fields){const l=el('label',field),s=el('select');for(const t of ['Не оценено','Без подозрительных изменений','Изменено / подозрительно','Неопределённо','Вне зоны сканирования'])s.append(opt(t,t));l.append(s);$('vag10-fields').append(l);controls.push([field,s]);s.onchange=assessment;}
 function assessment(){const size=['ap','tr','cc'].map(k=>$('vag10-'+k).value);const valid=size.every(v=>v!==''&&Number.isFinite(+v)&&+v>0);$('vag10-draft').value='МР-описание влагалища / вульвы / парауретральной области.\nРазмеры: '+(valid?size.join(' × ')+' мм':'не оценены / неопределённы')+'.\n'+controls.map(([k,s])=>k+': '+s.value).join('.\n')+'.\n'+$('vag10-notes').value+'\nЗаключение: эпицентр, местная распространённость, узлы и степень уверенности отдельно. Стадирование зависит от гистологии и клинического обследования.';}
 for(const k of ['ap','tr','cc','notes'])$('vag10-'+k).oninput=assessment;
 $('vag10-copy').onclick=async()=>{const a=$('vag10-draft');try{await navigator.clipboard.writeText(a.value);$('vag10-status').textContent='Скопировано';}catch{a.focus();a.select();$('vag10-status').textContent='Выделено для ручного копирования';}};assessment();
 const q=new URLSearchParams(location.search);const target=q.get('vagcase')||location.hash.slice(1);show(catalog.some(c=>c.id===target)?target:'gartner',q.get('frame')||0);
 return {show,selected:()=>selected};
}
