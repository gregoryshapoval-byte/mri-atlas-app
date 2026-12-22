import {bindViewer221,openForms} from './report-forms18.js';
import {diagnostic,material} from './diagnostic-pairs.js';
import {cases as atlasCases,leadingFrame} from './female-pelvis-navigator-data.js';
import {dimensions,catalog} from './vaginal-stage10-data.js';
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
export {catalog};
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
// The first line is the diagnosis, the second is the landmark to look for on T2.
const locations={
 gartner:['Киста Гартнера','Верхняя треть влагалища','Переднебоковая стенка выше промежностной мембраны.','Отделена от уретры.','Мюллерова киста может выглядеть так же.','гартнерова протока гарнера gartner'],
 mullerian:['Мюллерова киста','Стенка влагалища · УЗИ','Киста в толще влагалищной стенки.','Проверьте границы с шейкой и уретрой.','Тип эпителия по изображению не определить.','мюллерова мюллеровская mullerian'],
 bartholin:['Киста бартолиновой железы','Сбоку от входа во влагалище','Заднебоковое преддверие ниже промежностной мембраны.','Ближе к входу во влагалище, чем к меатусу.','Ищите воспаление стенки и усиливающийся узел.','бартолиновая бартолиновой бартолинит bartholin 4 8 часов'],
 inclusion:['Киста включения','Подкожная клетчатка вульвы','Поверхностная киста вульвы.','Ищите связь с кожей или рубцом.','Кератин тоже может ограничивать диффузию.','эпидермоидная эпидермальная инклюзионная inclusion'],
 skene:['Киста железы Скина','У наружного отверстия уретры','У меатуса, сбоку от дистальной уретры.','Проверьте связь с просветом на тонких T2.','Яркий сигнал на T1 возможен при белковом содержимом.','скина скена скине парауретральная skene'],
 diverticulum:['Дивертикул уретры','Вдоль уретры, часто седловидно','Парауретральная полость, иногда с охватом уретры.','На тонких T2 ищите шейку в двух плоскостях.','Отсутствие видимой шейки не исключает дивертикул.','парауретральная уретральный седловидный дивертикул'],
 nabothian:['Наботова киста','Строма шейки матки','Киста в строме шейки.','Проследите границу шейки и свода влагалища.','Глубокое многокистозное образование с солидной тканью требует отдельной оценки.','наботовы ретенционная эндоцервикса'],
 obstruction:['Гидро- и гематокольпос','Расширен просвет влагалища','Содержимое растягивает просвет влагалища.','Проследите стенки до уровня препятствия.','При удвоении проверьте обе половины и почки.','гидрокольпос гематометрокольпос обструкция перегородка']
};
const comparisons={gartner:'mullerian',mullerian:'gartner',skene:'diverticulum',diverticulum:'skene',bartholin:'abscess-bartholin','abscess-bartholin':'bartholin',inclusion:'bartholin',nabothian:'gartner',obstruction:'gartner','vulva-scc':'abscess-clitoris','vaginal-scc':'vaginal-paravaginal','vaginal-paravaginal':'vaginal-scc',angiomyxoma:'angiomyofibroblastoma',angiomyofibroblastoma:'angiomyxoma',melanoma:'vulva-scc',secondary:'vaginal-scc'};
const topic=id=>catalog.find(c=>c.id===id);
const brief=c=>locations[c.id]?.slice(2,5)||[c.where,c.signs.split(/(?<=\.) /)[0],c.trap.split(/(?<=\.) /)[0]];
function example(c,i){
 const id=c.id;
 let [description,conclusion]=c.report.split(/\s*Заключение:\s*/);
 const set=(d,k)=>{description=d;conclusion=k};
 switch(id){
  case 'gartner':
   set(['В передней стенке влагалища определяется округлая тонкостенная киста с высоким сигналом на T2.','В передней стенке влагалища определяются две смежные кисты.','В передневерхней стенке влагалища определяется многодольчатое кистозное образование.'][i],
    i===1?'По локализации наиболее вероятны кисты Гартнерова протока.':'По локализации наиболее вероятна киста Гартнерова протока.');break;
  case 'bartholin':
   if(i===3)set('На МРТ в заднебоковом отделе преддверия ниже промежностной мембраны определяется киста без контрастного усиления. Отдельно виден дивертикул уретры.','Киста бартолиновой железы. Сопутствующий дивертикул уретры.');
   break;
  case 'mullerian':set('В правой переднебоковой стенке влагалища на УЗИ определяется отграниченное кистозное образование.','Киста стенки влагалища. В данном наблюдении мюллеров тип подтверждён гистологически.');break;
  case 'diverticulum':
   set(['По заднему контуру уретры определяется однокамерная жидкостная полость с уровнем содержимого.','Жидкостное образование U-образно охватывает уретру.','Кпереди от уретры определяется многокамерное жидкостное образование с перегородками.',
    'Вдоль уретры определяется сложное кистозное образование, охватывающее уретру.','Многокамерное жидкостное образование охватывает уретру.','На постмикционной серии виден контрастный препарат в парауретральной полости.','Справа по заднебоковому контуру уретры определяется седловидное жидкостное образование.'][i],
    ['Вероятен простой дивертикул уретры.','МР-картина седловидного дивертикула уретры.','МР-картина сложного многокамерного дивертикула уретры.','По данным публикации, рецидив дивертикула уретры.','МР-признаки сложного дивертикула уретры.','Дивертикул с сообщением с просветом уретры.','МР-признаки седловидного дивертикула уретры.'][i]);break;
  case 'obstruction':set('Просвет влагалища расширен за счёт содержимого с высоким сигналом на T1 до уровня поперечной перегородки. В полости матки также определяется геморрагическое содержимое.','Гематометрокольпос на фоне обструкции влагалища.');break;
  case 'abscess-bartholin':set('В области бартолиновой железы определяется жидкостная полость с установленным катетером.','Состояние после дренирования абсцесса бартолиновой железы.');break;
  case 'vulva-upper':set('Опухоль вульвы распространяется на '+['проксимальный отдел уретры.','верхние отделы влагалища.','стенку прямой кишки.'][i],i===2?'Подозрение на инвазию прямой кишки. Вовлечение слизистой требует подтверждения.':'МР-признаки местно-распространённой опухоли вульвы.');break;
  case 'vulva-scc':set(i<4?'В вульве определяется узловое образование с ограничением диффузии и контрастным усилением.':'В мягких тканях вульвы определяется локальное утолщение с контрастным усилением.','МР-признаки опухоли вульвы. Гистологический тип устанавливают морфологически.');break;
  case 'vulva-nodes':
   if(i<2)set('В левой паховой области определяется увеличенный неоднородный лимфоузел с высоким сигналом на DWI.','Паховый лимфоузел подозрителен на метастатическое поражение.');
   else if(i===2)set('На постконтрастной T1 определяется изменение структуры левой наружной запирательной мышцы.','МР-признаки вовлечения левой наружной запирательной мышцы.');
   else set('В области вульвы определяется участок высокого сигнала на DWI.','Участок соответствует первичному образованию вульвы по данным публикации. Статус лимфоузлов по этому кадру не оценивается.');break;
  case 'vaginal-scc':set('Определяется локальное утолщение стенки влагалища с контрастным усилением. Прилежащая паравагинальная клетчатка сохранена.','МР-признаки опухоли влагалища без убедительного распространения за пределы стенки.');break;
  case 'urethral-cancer':set('В стенке уретры определяется солидный узел с контрастным усилением.','Подозрение на опухоль уретры. Необходима морфологическая верификация.');break;
 }
 return {id:'vag-'+id,title:c.title,description,conclusion:conclusion[0].toUpperCase()+conclusion.slice(1),
  notice:id==='mullerian'?'УЗИ · пример из публикации.':!c.panels.length?'Учебный пример без МР-снимка.':
   'Учебный пример по теме. '+(id==='bartholin'&&i===3?'Описаны только МР-панели A–C.':c.panels[i].label)};
}

export function mountVaginal(){
 const $=id=>document.getElementById(id),root=$('cyst-image'),query=$('vag10-query'),index=$('vIndex'),reader=$('vReader');
 const dialog=$('vag10-original'),diff=$('vDiff'),compare=$('vCompare'),report=$('formLink18');
 let active,frame=0;
 const zoom=(src,label)=>{$('vag10-original-image').src=src;$('vag10-original-image').alt=label;$('vag10-original-caption').textContent=label;dialog.showModal()};
 $('vag10-close').onclick=()=>dialog.close();
 const urlFor=(id,i)=>{
  const u=new URL(location.href);
  u.hash='cysts';
  for(const key of ['vagcase','frame'])u.searchParams.delete(key);
  if(id){u.searchParams.set('vagcase',id);u.searchParams.set('frame',i)}
  return u;
 };
 const top=()=>$('cysts').scrollIntoView({block:'start',behavior:'instant'});
 const groups=[
  ['Воспаление и абсцессы',catalog.filter(c=>c.group==='Воспаление')],
  ['Эндометриоз и доброкачественные опухоли',catalog.filter(c=>c.group==='Доброкачественные опухоли')],
  ['Злокачественные опухоли и лимфоузлы',catalog.filter(c=>c.group==='Онкология')]
 ];
 const normalize=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
 function addChoice(parent,c){
  const [name,hint]=locations[c.id]||[c.title,c.panels.length?'Кадров · '+c.panels.length:'Без МР-снимка'];
  const b=button('',()=>choose(c.id));b.dataset.cyst=c.id;
  b.append(el('span',name),el('small',hint));parent.append(b);
 }
 for(const id of Object.keys(locations))addChoice($('cyst-buttons'),topic(id));
 const normal=index.querySelector('[data-cyst=normal]');normal.onclick=()=>choose('normal');
 for(const [name,list] of groups){
  const block=el('details'),items=el('div',null,'vList');
  block.append(el('summary',name+' · '+list.length),items);
  for(const c of list)addChoice(items,c);
  $('vGroups').append(block);
 }
 const choices=[...index.querySelectorAll('[data-cyst]')];
 function filter(){
  const terms=normalize(query.value).split(' ').filter(Boolean);
  let count=0;
  for(const b of choices){
   const c=topic(b.dataset.cyst);
   const labels=locations[c.id]||[];
   const text=normalize([c.id,c.title,c.group,c.where,labels[0],labels[1],labels[2],labels[5]].join(' '));
   b.hidden=!terms.every(term=>text.includes(term));
   if(!b.hidden)count++;
  }
  $('vag10-reset').hidden=!terms.length;
  $('cyst-buttons').hidden=!$('cyst-buttons').querySelector('button:not([hidden])');
  index.querySelector('h2').hidden=$('cyst-buttons').hidden;
  for(const g of $('vGroups').children){
   g.hidden=!g.querySelector('button:not([hidden])');
   g.open=!!terms.length&&!g.hidden;
  }
  $('vag10-count').textContent=!terms.length?'':count?'Найдено тем · '+count:'Ничего не найдено. Попробуйте название структуры.';
 }
 query.oninput=filter;
 $('vag10-reset').onclick=()=>{query.value='';filter();query.focus()};
 function toggleDiff(open){
  diff.setAttribute('aria-expanded',String(open));compare.hidden=!open;
  diff.textContent=open?'Закрыть':'Отличия';
  compare.replaceChildren();
  if(!open)return;
  const peer=topic(comparisons[active.id]||'normal');
  compare.append(el('h3',active.title),el('p',brief(active)[0]),el('h3',peer.title+(peer.id==='mullerian'?' · УЗИ':'')),el('p',brief(peer)[0]));
  if(peer.panels.length){
   const viewer=frameViewer(peer.panels,{zoom});
   compare.append(viewer);
   diagnostic(viewer,{caseId:'vag-'+peer.id,nonMRI:peer.id==='mullerian',sign:brief(peer)[0],noPair:true});
  }
  compare.append(button('Открыть · '+peer.title,()=>choose(peer.id)));
 }
 diff.onclick=()=>{toggleDiff(compare.hidden);top()};
 report.onclick=()=>{if(active&&active.id!=='normal')openForms([example(active,frame)],report)};
 function render(c,start){
  active=c;toggleDiff(false);root.replaceChildren();
  index.hidden=!!c;reader.hidden=!c;
  for(const b of choices)b.setAttribute('aria-pressed',String(!!c&&c.id===b.dataset.cyst));
  if(!c)return;
  const id=c.id,normalView=id==='normal';
  $('cyst-name').textContent=c.title+(id==='mullerian'?' · УЗИ':'');
  report.hidden=diff.hidden=normalView;
  $('vChoose').textContent=normalView?(history.state?.prior?'‹ Вернуться к находке':'Кисты и патология'):'Норма';
  const note=el('div',null,'vBrief'),refs=el('div',null,'vNormal');
  note.dataset.fc='vag-'+id;
  const [sign,axis,limit]=brief(c);
  for(const [name,value] of [['Признак',sign],['Отличие',axis],['Ловушка',limit]]){
   const row=el('p',value);row.prepend(el('b',name+' · '));note.append(row);
  }
  root.append(note);
  function update(i){
   frame=i;refs.replaceChildren(...normalLinks(id,i));
   bindViewer221(note,id,normalView?null:example(c,i),normalView);
   if(i!==+new URLSearchParams(location.search).get('frame'))history.replaceState(history.state,'',urlFor(id,i));
  }
  if(c.panels.length)root.append(frameViewer(c.panels,{start,zoom,onFrame:update}));
  else{update(0);root.append(el('p','Отдельного МР-снимка нет. Ниже учебная схема и клинические ориентиры.','ec-note'))}
  const peer='vag-'+(normalView?'gartner':comparisons[id]||'normal'),other=atlasCases.find(x=>x.id===peer);
  diagnostic(root,{caseId:'vag-'+id,nonMRI:id==='mullerian',currentNormal:normalView,normal:peer==='vag-normal',title:other?.title,axis,sign,limit,peerSign:brief(topic(peer.slice(4)))[0],frame:material(atlasCases,peer,leadingFrame)});
  root.append(refs,scheme(c));
  const more=el('details');
  more.append(el('summary','Полный разбор'),el('h3','Локализация'),el('p',c.where),el('h3','МР-признаки'),el('p',c.signs),el('h3','Ловушки'),el('p',c.trap),link('Клинический источник',c.source));
  if(media[id]?.related)more.append(el('p'),link(media[id].related.title,media[id].related.url));
  root.append(more);
 }
 function choose(id){
  const c=topic(id);if(!c)return;
  history.pushState({vaginal:true,fromMenu:!active,prior:active?.id},'',urlFor(id,0));
  render(c,0);top();
 }
 function menu(){
  query.value='';filter();
  if(history.state?.vaginal&&history.state.fromMenu){history.back();return}
  history.replaceState(null,'',urlFor(null));render(null);top();
 }
 $('vBack').onclick=menu;
 $('vChoose').onclick=()=>{
  if(active.id!=='normal')choose('normal');
  else if(history.state?.prior)history.back();
  else menu();
 };
 function restore(){
  const q=new URLSearchParams(location.search),hash=location.hash.slice(1);
  const c=topic(hash)||topic(q.get('vagcase'));
  render(c,q.get('frame')||0);
  if(c||hash==='cysts'||hash==='vag10-map')top();
 }
 window.addEventListener('popstate',restore);
 restore();
}
