import {femalePanel} from './female-console.js';
import {targets,dimensions,normals,differential} from './cervical-stage9-data.js';
import {uterineCases,uterineSources} from './uterine281-data.js';
import {appendUterineScheme} from './female-case-schemes.js';
import {APP_VERSION} from './app-version-data.js';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn)=>{const n=el('button',text);n.type='button';n.onclick=fn;return n;};
const link=(text,url)=>{const n=el('a',text);n.href=url;return n;};

export function cropRect(panel,full=false){
 const [width,height]=dimensions[panel.src]||[1,1];
 let [x,y,w,h]=panel.box||[0,0,1,1];
 if(!full&&(panel.focus||targets[panel.src])){const [cx,cy,f]=panel.focus||targets[panel.src];x+=Math.max(0,Math.min(w*(1-f),w*(cx-f/2)));y+=Math.max(0,Math.min(h*(1-f),h*(cy-f/2)));w*=f;h*=f;}
 return {x,y,w,h,width,height};
}
export function frameViewer(panels,{start=0,onFrame=()=>{},zoom,original}={}){
 const host=el('div',null,'ec8-viewer'),stage=el('div',null,'ec8-stage'),nav=el('div',null,'ec8-controls'),caption=el('p',null,'ec8-caption'),choices=el('div',null,'ec8-choices');
 let index=Math.max(0,Math.min(panels.length-1,Number.isFinite(+start)?Math.trunc(+start):0)),full=false;
 if(!panels.length)return host;
 const render=()=>{
  const p=panels[index],rect=cropRect(p,full),{x,y,w,h,width,height}=rect,box=el('div',null,'ec8-image-box'),im=el('img');
  const label=[p.label,p.sequence,p.clue].filter(Boolean).join(' · ');im.alt=label;im.src=p.src;
  box.style.setProperty('--ratio',String(width*w/(height*h)));
  Object.assign(im.style,{width:100/w+'%',height:100/h+'%',left:-100*x/w+'%',top:-100*y/h+'%'});
  box.append(im);stage.replaceChildren(box);caption.textContent=label;
  const prev=button('‹',()=>step(index-1)),next=button('›',()=>step(index+1));prev.disabled=index===0;next.disabled=index===panels.length-1;
  const toggle=button(full?'Прицельно':'Весь кадр',()=>{full=!full;render();});
  nav.replaceChildren(prev,el('output',(index+1)+' / '+panels.length),next,toggle,button('Оригинал',()=>zoom?.(original||p.src,label,'Полное опубликованное изображение; исходные стрелки сохранены.')));
  choices.replaceChildren(...panels.map((p,i)=>{const b=button((i+1)+'. '+(p.sequence||p.label||'Кадр'),()=>step(i));b.setAttribute('aria-pressed',String(i===index));return b;}));
  host.dataset.frame=String(index);host.dataset.full=String(full);onFrame(index);
 };
 function step(i){index=Math.max(0,Math.min(panels.length-1,i));full=false;render();}
 host.append(stage,nav,caption,choices);render();return host;
}
export function editableReport(description,conclusion=''){
 const wrap=el('div',null,'ec8-report'),area=el('textarea');area.rows=6;area.value=description+(conclusion?'\nЗаключение: '+conclusion:'');area.setAttribute('aria-label','Редактируемый учебный пример');const status=el('output');status.setAttribute('aria-live','polite');
 wrap.append(el('h4','Учебный пример · не данные пациентки'),area,button('Копировать',async()=>{try{await navigator.clipboard.writeText(area.value);status.textContent='Скопировано';}catch{area.focus();area.select();status.textContent='Выделено для ручного копирования';}}),status);return wrap;
}
export function normalLinks(id,frame,kind='case'){
 return normals.map(([label,series,f])=>link('Норма · '+label,'female-pelvis-mri.html?'+new URLSearchParams({series,frame:f,profile:'cervix',structure:'3466',returnCc:id,returnCcKind:kind,returnFrame:frame,pelvisOrigin:'female'})));
}
export function sizeBand(values){
 if(values.length!==3||values.some(v=>String(v).trim()===''||!Number.isFinite(Number(v))||Number(v)<=0))return null;
 const max=Math.max(...values.map(Number));return {max,ib:max<=20?'IB1':max<=40?'IB2':'IB3',iia:max<=40?'IIA1':'IIA2'};
}
const fields=['Нарушение наружной стромы','Передний параметрий справа','Передний параметрий слева','Латеральный параметрий справа','Латеральный параметрий слева','Задний параметрий справа','Задний параметрий слева','Верхние 2/3 влагалища','Нижняя треть влагалища','Правая боковая стенка таза','Левая боковая стенка таза','Обструкция правого мочеточника','Обструкция левого мочеточника','Слизистая мочевого пузыря','Слизистая прямой кишки','Тазовые лимфоузлы','Парааортальные лимфоузлы','Отдалённые очаги','Распространение в тело матки'];
function scheme(type){
 const f=el('figure',null,'ec-scheme'),base='<ellipse cx="110" cy="81" rx="65" ry="52" fill="#536b7e" stroke="#c2d7e2" stroke-width="2"/><ellipse cx="110" cy="81" rx="50" ry="39" fill="#22394a" stroke="#9fb6c7"/><path d="M110 25V137" stroke="#8cdeed" stroke-width="8"/>';
 const marks={normal:'',cyst:'<circle cx="85" cy="54" r="13" fill="#8cdeed"/><circle cx="137" cy="104" r="16" fill="#8cdeed"/>',multi:'<g fill="#8cdeed"><circle cx="90" cy="53" r="10"/><circle cx="113" cy="53" r="5"/><circle cx="127" cy="65" r="6"/><circle cx="142" cy="47" r="12"/><circle cx="108" cy="69" r="5"/></g>',infil:'<path d="M106 36Q155 30 169 57L186 82L158 96L173 116Q125 130 107 91Z" fill="#ff9a6d"/><circle cx="143" cy="58" r="8" fill="#8cdeed"/>',inflammation:'<ellipse cx="110" cy="81" rx="45" ry="36" stroke="#eb977a" stroke-width="12" fill="none"/>',polyp:'<path d="M101 42L108 68" stroke="#eb977a" stroke-width="5"/><ellipse cx="111" cy="84" rx="14" ry="21" fill="#eb977a"/>',solid:'<ellipse cx="135" cy="80" rx="27" ry="30" fill="#172733" stroke="#c7d2e0"/>',blood:'<path d="M125 115L155 123L163 143L123 140Z" fill="#6b4057"/><circle cx="146" cy="132" r="5" fill="#ffa6ad"/>'};
 f.innerHTML='<svg viewBox="0 0 220 168" role="img" aria-label="Условная схема шейки">'+base+marks[type]+'<text x="110" y="160" text-anchor="middle" font-size="11" fill="#e5e9ef">Условная схема · не МРТ</text></svg>';return f;
}
const worked={
 'cc-3':['В передней губе шейки определяется опухолевый очаг около 15 мм, умеренно гиперинтенсивный на T2, с высоким сигналом на DWI и низким ADC. Оценить наружную строму и остальные зоны по полному исследованию.','МР-картина небольшой опухоли шейки. Размерный диапазон IB1 при подтверждённой инвазии >5 мм и ограничении шейкой.'],
 'cc-4':['Эндоцервикальное образование длиной 28 мм. Наружное низкосигнальное стромальное кольцо прослеживается на косоаксиальной T2.','Опухоль шейки с сохранённым наружным стромальным контуром; размерный диапазон IB2 при ограничении шейкой.'],
 'cc-5':['Объёмное образование задней губы шейки 45 мм, деформирует задний свод. На представленных T2 задняя влагалищная стенка не нарушена.','Опухоль шейки, размерный диапазон IB3 при ограничении шейкой. Растяжение свода не равно инвазии.'],
 'cc-6':['Опухолевая ткань шейки с распространением к нижнему сегменту матки; двусторонне за наружным контуром шейки определяются узловые компоненты в параметрии.','МР-признаки двусторонней параметриальной инвазии, местный критерий IIB при отсутствии более высокого местного критерия.'],
 'cc-7':['Опухолевое образование шейки распространяется вдоль влагалища до нижней трети с нарушением нормального контура стенки.','МР-признаки вовлечения нижней трети влагалища — местный критерий IIIA, если стенка таза не поражена.'],
 'cc-8':['Опухоль шейки с инфильтрацией параметрия; левый мочеточник расширен проксимальнее зоны опухолевого вовлечения. Уточнить уровень обструкции и состояние левой почки по обзору.','Подозрение на опухолевую обструкцию слева. При гидронефрозе или нефункционирующей почке опухолевого происхождения — критерий IIIB.'],
 'cc-9':['В левой запирательной области увеличенный лимфоузел, подозрительный на метастатический. Короткую ось, морфологию и другие станции уточнить по полному исследованию.','Подозрительный левый запирательный лимфоузел; при принятом радиологическом узловом критерии — IIIC1r, местную протяжённость указать отдельно.'],
 'cc-10':['Определяются подозрительные парааортальные и преаортальные лимфоузлы; на данном срезе также расширена чашечно-лоханочная система правой почки.','Подозрение на парааортальные метастазы — IIIC2r при узловом критерии по визуализации; обструкцию справа оценить отдельно.'],
 'cc-12':['На фоне опухоли шейки определяются очаги в левой вертлужной впадине и левом крыле крестца, подозрительные на вторичное поражение.','Подозрение на отдалённые костные метастазы; при подтверждении — IVB.'],
 'cc-bladder':['Непрерывная опухолевая ткань распространяется от шейки через стенку пузыря к его просвету, с высоким сигналом опухолевого участка на DWI.','МР-подозрение на инвазию слизистой пузыря. Для формального IVA требуется соответствующее подтверждение; отразить уверенность.'],
 'cc-edema':['Смежно с опухолью шейки стенка мочевого пузыря отёчна, с буллёзными изменениями. Убедительного выступания опухолевого компонента сквозь слизистую на представленном кадре нет.','Буллёзный отёк не доказывает IVA; при сомнении требуется клиническая/эндоскопическая корреляция.'],
 'cc-vagina':['Нарушен низкосигнальный контур передней стенки влагалища, определяются участки опухолевой инфильтрации. Степень вовлечения по длине и параметрий уточнить по полному исследованию.','МР-признаки вовлечения влагалищной стенки. Полная FIGO и размерная подстадия по данным панелям не определяются.']
};
function mount(){
 const $=id=>document.getElementById(id),q=new URLSearchParams(location.search),cases=uterineCases.filter(c=>c.organ==='cervical'),select=$('cc9-select'),query=$('u281query'),filter=$('u281stage'),root=$('u281cases'),diff=$('cc9-diff-select'),diffRoot=$('cc9-diff-card'),dialog=$('u281zoom');
 document.querySelector('header>span').textContent='MRIAtlas · '+APP_VERSION;
 const zoom=(src,label,caption)=>{$('u281zoomStage').textContent=label;$('u281zoomImage').src=src;$('u281zoomImage').alt=label;$('u281zoomText').textContent=caption;dialog.showModal();};
 $('u281close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 const opt=(value,label)=>{const o=el('option',label);o.value=value;return o;};
 for(const v of new Set(cases.map(c=>c.stage)))filter.append(opt(v,v));
 function renderCase(start=0){
  const c=cases.find(c=>c.id===select.value);root.replaceChildren();if(!c){root.append(el('p','Нет примеров по фильтру.'));return;}
  const a=el('article',null,'u281case');a.id='u281-'+c.id;const refs=el('div',null,'ec8-controls');
  a.append(el('h3',c.stage),el('p',c.basis,'u281basis'),frameViewer(c.panels,{start,zoom,original:c.original,onFrame:i=>refs.replaceChildren(...normalLinks(c.id,i))}));
  const viewer=a.querySelector('.ec8-viewer');femalePanel('stage',c,viewer,viewer,{report:worked[c.id]?.[0],conclusion:worked[c.id]?.[1]});
  appendUterineScheme(a,c);a.append(el('h4','Ключевые признаки'),el('p',c.why),el('h4','Ограничения и ловушки'),el('p',c.limit,'trap'),refs);
  const source=uterineSources[c.source];a.append(link(source.authors+' · рис. '+c.figure+' · '+source.license,source.url));
  a.append(editableReport(...worked[c.id]));
  const comparator={'cc-3':'cc-4','cc-4':'cc-6','cc-5':'cc-vagina','cc-6':'cc-4','cc-7':'cc-vagina','cc-8':'cc-6','cc-9':'cc-10','cc-10':'cc-9','cc-12':'cc-3','cc-bladder':'cc-edema','cc-edema':'cc-bladder','cc-vagina':'cc-5'}[c.id];
  if(comparator){const other=cases.find(x=>x.id===comparator);const box=el('details');box.append(el('summary','Сравнить с '+other.stage+' · отдельный пациент'),frameViewer(other.panels,{zoom,original:other.original}),el('p',other.why),el('p',other.limit),link('Открыть случай', 'cervical-cancer.html?ucase281='+other.id+'#real281'));a.append(box);}
  root.append(a);
 }
 function update(preferred=select.value,start=0){
  const term=query.value.trim().toLowerCase(),list=cases.filter(c=>(!filter.value||c.stage===filter.value)&&(!term||[c.stage,c.why,c.limit,...c.panels.map(p=>p.clue)].join(' ').toLowerCase().includes(term)));
  select.replaceChildren(...list.map(c=>opt(c.id,c.stage+' · '+c.why)));if(list.some(c=>c.id===preferred))select.value=preferred;
  $('u281count').textContent='Примеров: '+list.length+' из '+cases.length+' · кадров: '+list.reduce((n,c)=>n+c.panels.length,0);renderCase(start);
 }
 query.oninput=filter.onchange=()=>update();select.onchange=()=>renderCase();$('u281reset').onclick=()=>{query.value=filter.value='';update();};
 update(q.get('ucase281'),q.get('frame')||0);
 for(const c of differential)diff.append(opt(c.id,c.title));
 diff.value=differential.some(c=>c.id===q.get('ccdiff'))?q.get('ccdiff'):'normal';
 function renderDiff(start=0){const c=differential.find(c=>c.id===diff.value),refs=el('div',null,'ec8-controls');diffRoot.replaceChildren(el('h3',c.title));if(c.panels.length){diffRoot.append(frameViewer(c.panels,{start,zoom,original:c.original,onFrame:i=>refs.replaceChildren(...normalLinks(c.id,i,'diff'))}));if(c.id==='nabothian')diffRoot.append(el('p','Shroff и Bhargava 2021 · рис. 1 · CC BY-NC-ND 4.0 · без изменения композиции. A — КТ, B–E — МРТ.','ec-note'));}else{diffRoot.append(el('p','Отдельный подтверждённый локальный МР-пример отсутствует; ниже схема и критерии.','ec-note'));refs.replaceChildren(...normalLinks(c.id,0,'diff'));}
  femalePanel('cc',c,diffRoot.children[1]);diffRoot.append(scheme(c.scheme),el('h4','На что смотреть'),el('p',c.finding),el('h4','Ловушки'),el('p',c.trap),refs);if(c.credit)diffRoot.append(el('p',c.credit,'ec-note'),link('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'));if(c.source)diffRoot.append(link('Источник и клинические примеры',c.source));if(c.link)diffRoot.append(link('Связанный модуль',c.link));diffRoot.append(editableReport(c.report));}
 diff.onchange=()=>renderDiff();renderDiff(q.get('diffFrame')||0);
 const measurements=['ap','tr','cc','os','stroma'].map(id=>$('cc9-'+id)),uncertain=$('cc9-uncertain'),notes=$('cc9-notes'),draft=$('cc9-draft'),controls=[];
 for(const name of fields){const label=el('label',name),s=el('select');for(const v of ['Не оценено','Не выявлено','Подозрительно','Неопределённо','Вне зоны сканирования'])s.append(opt(v,v));label.append(s);$('cc9-fields').append(label);controls.push([name,s]);s.onchange=assessment;}
 function assessment(){const b=uncertain.checked?null:sizeBand(measurements.slice(0,3).map(x=>x.value));$('cc9-size').textContent=uncertain.checked?'Размер неопределён':b?'Максимум '+b.max+' мм. Только размерные диапазоны: '+b.ib+' при ограничении шейкой и морфологически подтверждённой IB; '+b.iia+' при подтверждённом местном критерии IIA.':'Введите три положительных размера.';draft.value='Первичное МР-стадирование шейки (не окончательная FIGO).\nРазмеры: '+(b?measurements.slice(0,3).map(x=>x.value).join(' × ')+' мм':'не оценены / неопределённы')+'.\nДо внутреннего зева: '+(measurements[3].value!==''&&measurements[3].valueAsNumber>=0?measurements[3].value+' мм':'не оценено')+'.\nМинимальная остаточная строма: '+(measurements[4].value!==''&&measurements[4].valueAsNumber>=0?measurements[4].value+' мм':'не оценено')+'.\n'+controls.map(([t,s])=>t+': '+s.value).join('.\n')+'.\n'+notes.value+'\nЗаключение: местная распространённость и подозрительные узлы отдельно. IA и подтверждение слизистой — морфология; IIICr — визуализация, IIICp — патология.';}
 measurements.forEach(x=>x.oninput=assessment);uncertain.onchange=notes.oninput=assessment;$('cc9-copy').onclick=async()=>{try{await navigator.clipboard.writeText(draft.value);$('cc9-status').textContent='Скопировано';}catch{draft.focus();draft.select();$('cc9-status').textContent='Выделено для ручного копирования';}};assessment();
 if([...q.keys()].some(k=>/^(focus252|tab252|compare256|tab|feature)$/.test(k))||location.hash==='#u281reference')$('u281reference').open=true;
 for(const a of document.querySelectorAll('a[href="#u281reference"]'))a.onclick=()=>{$('u281reference').open=true;};
 if(q.has('ucase281'))requestAnimationFrame(()=>root.scrollIntoView({block:'start'}));
}
if(typeof document!=='undefined')mount();
