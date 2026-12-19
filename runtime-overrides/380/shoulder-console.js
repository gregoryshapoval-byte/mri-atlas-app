import {labrumVisibility,levels as visibilityLevels} from './shoulder-visibility-data.js';
import {diagnostic} from './diagnostic-pairs.js';
import {review as foldCase, following} from './clinical-review.js';
import {shoulderRoute} from './shoulder-quick.js';
const $=s=>document.querySelector(s);
const create=(tag,label='')=>{const el=document.createElement(tag);el.textContent=label;return el};
function button(label,fn){
 const b=create('button',label);b.type='button';b.onclick=fn;return b;
}
const pairings={
 cuff:'normal-ssp tendinosis magic|articular bursal intrasubstance full|normal-isp isp-layer combined|normal-ssc ssc-part ssc-sublux ssc-disloc ssc-full|tm-normal tm-tear|joint-layer bursa-layer partial-layer|patte1 patte2 patte3|goutallier tangent|mra full|mtj combined',
 biceps:'normal tendinopathy partial complete|pulley pulley-lesion|subluxation dislocation|subacromial subcoracoid internal|acromion os-acromiale',
 labrum:'bankart-conventional glad-conventional reverse-bankart|normal-native bankart-conventional|bankart perthes alpsa glad|slap-curve recess-pd slap-branch|slap-detachment recess recess-coexist|slap3 slap4|normal recess-compare|foramen buford-pd|foramen-mra buford buford-slap|cyst slap-curve|hagl gagl-example|meniscoid-example recess-pd|polpsa-example kim-example reverse-bankart|bony-bankart bankart|combined-example slap-detachment slap1-example',
 joint:'ac-normal sprain ac-tear|cc-normal cc-partial cc-tear rockwood|attachment ac-tear|osteo oa ac-inflammatory ac-septic|axillary interval anterior mimic|hagl axillary|sas subcoracoid subscap recess',
 other:'oa cartilage osteochondral|fracture bony on|loose cartilage|proximal distal|axillary plexus mrn|effusion ra septic cppd tgct bicepsfluid',
 postop:'sugaya-i sugaya-ii sugaya-iii sugaya-iv sugaya-v|intact retear scar debridement|arthro-cleft arthro-retear|muscle artifact|slap-intact slap-retear|bankart-intact bankart-retear|tenodesis tenotomy tenodesis-failure|latarjet latarjet-failure|infection hardware',
 bone:'hill reverse normal age bony'
};
const axis={
 cuff:'Сопоставьте поверхность дефекта, остаточные волокна и ретракцию.',
 biceps:'Проследите ход сухожилия и его положение относительно борозды.',
 labrum:'Сверьте сектор, направление щели и контур прикрепления.',
 joint:'Уточните, какая структура изменена и сохранена ли её непрерывность.',
 other:'Сопоставьте локализацию и распространённость изменений.',
 postop:'Уточните вид операции, срок и изменения относительно предыдущей МРТ.',
 bone:'Сверьте участок вдавления и направление вывиха.'
};
const specifics={
 'other/distal':'Сравните подостную с надостной. Проверьте задний край гленоида.',
 'other/proximal':'Проверьте обе мышцы и оба уровня вдоль надлопаточного нерва.',
 'other/axillary':'Сопоставьте дельтовидную и малую круглую мышцы.',
 'joint/osteo':'Сравните резорбцию ключицы с краевыми разрастаниями при артрозе.',
 'joint/oa':'Проверьте суставную щель и остеофиты с обеих сторон АКС.',
 'joint/ac-inflammatory':'Сопоставьте синовию, эрозии и изменения вокруг АКС.',
 'cuff/full':'Есть ли сообщение между суставной и бурсальной поверхностями?',
 'cuff/articular':'Проверьте непрерывность бурсальных волокон.',
 'cuff/bursal':'Проверьте непрерывность волокон со стороны сустава.',
 'labrum/slap-curve':'Сравните направление щели с подгубным карманом.',
 'labrum/recess-pd':'Сопоставьте контур кармана и ход линии при SLAP.',
 'labrum/bankart-conventional':'Сопоставьте прикрепление губы и дефект соседнего хряща.',
 'postop/retear':'Сравните со сплошным мостиком волокон после шва.'
};
const groupAxis={
 'joint/capsule':'Сравните аксиллярный карман и ротаторный интервал.',
 'joint/bursae':'Проследите жидкость относительно сухожилия и капсулы.',
 'other/nerve':'Сопоставьте уровень поражения и распределение мышечных изменений.',
 'other/arthritis':'Отдельно оцените жидкость, синовию, кость и окружающие ткани.',
 'cuff/muscle':'Оцените объём мышцы и жировую инфильтрацию отдельно.',
 'cuff/measure':'Уточните положение свободного края сухожилия относительно головки.',
 'biceps/impingement':'Сопоставьте клиническую локализацию и зону контакта.'
};
const prompts={
 cuff:'[Сухожилие, отдел, поверхность, глубина и ширина, ретракция, состояние мышцы].',
 biceps:'[Уровень, положение сухожилия, непрерывность, удерживающий комплекс].',
 labrum:'[Сектор, якорь бицепса, прикрепление, смещение, хрящ, костный край].',
 bone:'[Локализация, размеры дефекта, отёк, состояние края гленоида].',
 joint:'[Структура, отдел, характер и размеры изменений, смежные ткани].',
 other:'[Локализация, протяжённость, сигнал, смежные структуры].',
 postop:'[Вмешательство и срок, зона фиксации, целостность, артефакты, динамика].'
};
const css=`
body.shWork .shBar button,body.shWork #cuff-stage3 .shBar button{font:600 clamp(11px,3vw,14px)/1.1 system-ui;padding:2px;min-height:44px}
body.shWork .shBar{grid-template-columns:1fr 1fr 1.05fr 1.35fr}
body.shWork .shPick summary{box-sizing:border-box;padding:9px 6px}
.shWork .atlasTools251{display:flex;flex-flow:row wrap;gap:4px;padding-block:2px;margin:2px 0}
.shWork .atlasTools251 small,.shWork .eyebrow{display:none}
.shWork .atlasTools251 :is(a,button){padding:4px 6px;font-size:12px;min-height:44px}
.shWork .nerveWindow .nerveTabs:first-of-type{display:flex;flex-wrap:nowrap;overflow-x:auto;gap:4px}
.shWork .nerveWindow .nerveTabs:first-of-type button{flex:0 0 auto;min-height:44px}

.shWork{overflow-wrap:anywhere}
.shWork .shPick,.shWork .shBar,.shWork .shBrief,.shWork .shAction,.shWork .shPanel{box-sizing:border-box;width:100%;margin:4px 0;min-width:0;font:14px/1.3 system-ui;text-align:left;color:#e3edf6}
.shWork .shPick{padding:0;border:1px solid #335466;border-radius:11px;background:#152838}
.shWork .shPick summary{cursor:pointer;min-height:44px;box-sizing:border-box;padding:11px 8px;color:#a6e7dc;font:600 14px/1.35 system-ui}
.shWork .shPick[open]{padding:0 6px 6px}
.shWork .shBar{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;position:sticky;top:0;z-index:16;background:#0d1924;padding:4px 0}
.shWork .shBar button,.shWork .shAction button,.shWork .shPanel button,.shWork .shPanel a{font:600 clamp(11px,3vw,14px)/1.15 system-ui;min-width:0;min-height:44px;padding:4px;border:1px solid #38566a;background:#192d3e;color:#b1e6e5;border-radius:10px;overflow-wrap:anywhere;white-space:normal;cursor:pointer;margin:0}
.shWork .shBar button[aria-pressed=true]{color:#092437;background:#86decf}
.shWork .shBrief,.shWork .shPanel{border-inline-start:3px solid #7ae2ce;border-radius:9px;padding:6px 9px;background:#122d38}
.shWork .shBrief p,.shWork .shPanel p{color:#e5eff8;margin:3px 0;font:14px/1.3 system-ui}
.shWork .shBrief b,.shWork .shPanel b{color:#8ce8d7}
.shWork .shBrief p:last-child b{color:#ffd697}
.shWork .shAction{display:flex;gap:6px}
.shWork .shAction button{flex:1;font-size:13px}
.shWork .shPanel a{display:flex;align-items:center;text-decoration:none;margin:5px 0;padding:7px;box-sizing:border-box;font-size:14px}
.shWork .shPanel textarea{width:100%;box-sizing:border-box;background:#0e202e;color:#e2eef5;font:14px/1.35 system-ui}
.shWork .shPanel[hidden],.shWork .shBrief[hidden],.shWork .shBar[hidden]{display:none!important}
.shWork main>header>p,.shWork main>p.lead,.shWork .inst5>h2,.shWork .inst5>p:first-of-type,.shWork #viewer>h2:first-child,.shWork .cs3-head h3{display:none}
.shWork main>header h1,.shWork main>h1{font-size:16px;line-height:1.2;margin:5px 0}
.shWork main>header,.shWork>header{padding-block:5px;min-height:0;margin:0}
.shWork #viewer,.shWork #cuff-stage3,.shWork .ls4,.shWork .cs3-card{margin-block:4px;padding-block:4px}
.shWork #viewer>p,.shWork #ls4-rating{margin:4px 0;font-size:13px;line-height:1.25}
.shWork .shAux{margin:6px 0;font-size:13px}
.shWork .shAux summary{min-height:44px;cursor:pointer}
.shWork .shBrief small{color:#bbd2df}
.shWork .shBrief strong{color:#ffd697}
.shWork .shBrief details{margin:2px 0;background:none;padding:0;border:none}
.shWork .shBrief details summary{color:#a7e9da;font:13px system-ui;cursor:pointer}
.shWork #viewer .images,.shWork #viewer figure{margin-block:4px}
.shWork #viewer .imagebox>button:first-child{min-height:0}
@media(orientation:landscape) and (max-height:520px){
.shWork .shBrief p{font-size:13px}
.shWork .shBrief{max-height:27dvh;overflow:auto}
}
.shWork .shBody>header{margin:0;padding:0}
.shWork .shBody>header h1{font-size:15px;margin-top:2px}
.shWork .shBody>.shPick{margin-top:0}
.shWork #viewer .nerveWindow{display:flex;flex-direction:column}
.shWork .nerveWindow h3{margin:3px 0}
.shWork .nerveWindow .nerveTabs:first-of-type{order:1}
.shWork .nerveWindow svg~*{order:2}
.shWork .nerveWindow p{margin:3px 0}
.shWork .shBrief{font-size:13px}
.shWork .shBrief small{font-size:12px}
.shWork .shBrief p{line-height:1.22}
.shWork main:has(#cuff-stage3)>.atlasTools251{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:center;margin:0;padding:2px}
.shWork main:has(#cuff-stage3)>.atlasTools251 :is(button,a){min-width:0;max-width:100%;margin:0;overflow-wrap:anywhere;padding:2px}
@media(max-width:355px){
.shWork .shBrief p{font-size:13px}
.shWork .shBrief{padding:4px 6px}
.shWork .shBody #viewer>p{font-size:12px}
.shWork .shBar button,.shWork #cuff-stage3 .shBar button{font-size:11px!important}
}
@media(min-width:620px) and (max-height:520px){
.shWork main:has(#cuff-stage3)>.atlasTools251{float:right;width:48%}
.shWork .shBody{display:grid;grid-template-columns:minmax(0,44fr) minmax(0,56fr);align-content:start;gap:4px 8px;clear:both}
.shWork .shBody>*{grid-column:1/-1;min-width:0}
.shWork .shBody>.shBrief,.shWork .shBody>.shPanel{grid-column:1;grid-row:var(--shRow);margin:0;max-height:none;overflow:visible}
.shWork .shBody>.shView{grid-column:2;grid-row:var(--shRow);margin:0;min-width:0}
.shWork .shBody>#ls4-rating{grid-column:1/-1;margin:0}
.shWork .shBody .shBar,.shWork .shBody .shPick{margin:0;padding:0}
.shWork .shBody .shPick summary{min-height:44px;padding:7px}
.shWork .shBody #viewer>p{font-size:12px}
.shWork .shBody .shView .nerveWindow h3{font-size:14px}
}
`;
function first(text){
 const s=String(text||'').trim();
 return s.length<112?s:s.split(/(?<=[.!?])\s+/)[0];
}
function install(kind){
 const root=kind==='cuff'?$('#cuff-stage3'):kind==='labrum'?$('.ls4'):kind==='bone'?$('#bone-review'):$('#viewer')?.parentElement;
 if(!root)return;
 const start=kind==='cuff'?$('#cs3-groups'):kind==='labrum'?$('.ls4-controls'):kind==='bone'?$('.inst5-nav'):$('#groups');
 const stop=kind==='cuff'?$('.cs3-card'):kind==='labrum'?$('#ls4-rating'):kind==='bone'?$('.inst5-viewer'):$('#viewer');
 if(!start||!stop||start.parentElement!==stop.parentElement)return;
 document.body.classList.add('shWork');
 const compactTools=()=>{
  const tools=$('.atlasTools251');if(!tools)return;
  for(const [sel,label] of [['button:not(.atlasFavorite252)','Конструктор'],['.atlasSearchLink252','Поиск']]){
   const item=tools.querySelector(sel);
   if(item){item.title=item.textContent;item.textContent=label}
  }
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',compactTools,{once:true});else compactTools();document.head.append(create('style',css));
 const pick=create('details'),summary=create('summary'),bar=create('nav'),brief=create('div'),panel=create('section');
 pick.className='shPick';pick.append(summary);start.before(pick);
 while(pick.nextElementSibling&&pick.nextElementSibling!==stop)pick.append(pick.nextElementSibling);
 if(kind==='cuff')root.querySelector(':scope>h2')?.remove();
 if(kind==='labrum'||kind==='cuff'){
  const aux=create('details');aux.className='shAux';aux.append(create('summary','Справка и связанные модули'));
  const title=$('main>h1');
  if(title&&title.parentElement===root.parentElement){
   while(title.nextElementSibling&&title.nextElementSibling!==root)aux.append(title.nextElementSibling);
   root.after(aux);
  }
 }
 bar.id=kind==='labrum'?'caseKeys':'clinicalKeys';
 bar.className='shBar';bar.setAttribute('aria-label','Разбор текущего случая');
 brief.className='shBrief';panel.className='shPanel';panel.hidden=true;
 pick.after(bar,brief,panel);
 const parent=pick.parentElement;
 parent.classList.add('shBody');
 const viewNode=kind==='labrum'?$('#ls4-content'):stop;
 viewNode.classList.add('shView');
 // Explicit rows leave the original document order intact on narrow displays.
 const before=[...parent.children].slice(0,[...parent.children].indexOf(brief));
 const row=before.filter(n=>!n.hidden&&getComputedStyle(n).display!=='none').length+1;
 parent.style.setProperty('--shRow',row);
 if(kind==='labrum')viewNode.prepend(stop);
 const view={pick,summary,bar,brief,panel,root,stop};
 pick.addEventListener('click',e=>{
  if(e.target.closest('#groups,#cs3-groups')){
   view.changingGroup=true;
   queueMicrotask(()=>{view.changingGroup=false});
  }else if(e.target.closest('#choices,#cs3-cases,.inst5-nav'))pick.open=false;
 },true);
 return view;
}
let ui;
export function shoulderConsole(kind,c,cases,frame,extra={}){
 if(typeof document==='undefined')return;
 ui??=install(kind);
 if(!ui)return;
 const {pick,summary,bar,brief,panel,root,stop}=ui;
 if(!c){
  pick.open=true;summary.textContent='Изменить метод или раздел';
  bar.hidden=brief.hidden=panel.hidden=true;return;
 }
 const old=bar.dataset.case;
 if(old!==c.id&&!ui.changingGroup)pick.open=false;
 bar.dataset.case=c.id;
 const empty=!c.frames.length;
 const method=extra.method||frame?.method||'';
 summary.textContent=(kind==='cuff'?$('#cs3-groups [aria-pressed=true]')?.textContent+' · ':'')+c.title;
 bar.hidden=brief.hidden=false;panel.hidden=true;
 const candidate=pairings[kind].split('|').map(g=>g.split(' ')).find(ids=>ids.includes(c.id))||[];
 const normalId=candidate.find(id=>id!==c.id&&/(^|-)normal(-|$)/.test(id));
 const peer=cases.find(x=>x.id===(normalId||candidate[(candidate.indexOf(c.id)+1)%candidate.length]));
 const sign=kind==='labrum'&&frame?.note?frame.note:c.sign||c.conclusion;
 const trap=c.trap||c.tip||c.visibility;
 const diff=specifics[kind+'/'+c.id]||groupAxis[kind+'/'+c.group]||axis[kind];
 const ref=peer?.frames?.find(f=>f.mode==='mri'&&f.plane&&f.plane===frame?.plane)||peer?.frames?.find(f=>f.mode==='mri')||peer?.frames?.[0];
 const assessment=kind==='labrum'&&labrumVisibility[({'slap-curve':'slap2','slap-branch':'slap2','slap-detachment':'slap2','recess-pd':'recess'})[c.id]||c.id];
 diagnostic(root,{caseId:c.id,normal:!!normalId,currentNormal:/(^|-)normal(-|$)/.test(c.id),sign,peerSign:peer?.sign,title:peer?.title,axis:diff,method,
  grade:assessment&&({limited:'Ограничено',conditional:'Условно',visible:'Обычно видно',variant:'Вариант'})[assessment.level],
  limit:assessment?[visibilityLevels[assessment.level],assessment.sign,assessment.limit].filter(Boolean).join(' · '):extra.limit||trap,
  frame:ref&&{...ref,zoom:kind==='labrum'&&peer.id==='recess-pd'?[.36,.41,1.35]:ref.zoom,file:ref.src||(kind==='labrum'?'labrum267/'+ref.file:ref.file),method:ref.mode==='mra'?'МР-артрография':ref.method}});
 brief.replaceChildren();
 if(method&&!empty&&method!=='МРТ')brief.append(create('small',method));
 if(empty)brief.append(create('strong',' Клинического кадра нет · учебный разбор'));
 for(const [key,value] of [['Признак',sign],['Отличие',diff],['Ловушка',trap]]){
  const line=create('p');line.append(create('b',key+' · '),first(value));brief.append(line);
 }
 const image=()=>root.querySelector('.nerveWindow,.images,.ls4-frame,#cs3-picture,.inst5-images')||stop;
 const sample=extra.description||c.description;
 const ending=extra.conclusion||c.conclusion;
 function jump(target){
  target.style.scrollMarginTop=bar.offsetHeight+8+'px';
  target.scrollIntoView({block:'start',behavior:'instant'});
 }
 function show(i){
  pick.open=false;
  [...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  brief.hidden=i!==0;panel.hidden=i===0;panel.replaceChildren();
  if(!i){jump(c.group==='nerve'?root.querySelector('.images')||image():image());return}
  if(i===1){
   panel.append(create('b',c.title),create('p',sign),create('p',diff),create('p',trap));
   if(extra.limit)panel.append(create('p',extra.limit));
   if(peer){
    panel.append(create('b','Сопоставить · '+peer.title),create('p',peer.sign||peer.conclusion),create('p',peer.trap||peer.tip||peer.visibility));
    const a=create('a','Открыть разбор →');
    const mode=peer.frames[0]?.mode;
    if(mode==='mra')a.textContent='Открыть МР-артрографию →';
    if(mode==='mixed')a.textContent='Открыть составной пример →';
    a.href=shoulderRoute(kind,peer.id,mode);
    a.addEventListener('click',()=>{
     if(kind==='labrum'||kind==='cuff')return;
     const url=new URL(location.href);
     url.searchParams.delete('group');
     url.searchParams.set(kind==='bone'?'bone':'case',c.id);
     url.searchParams.set('frame',String(Math.max(0,c.frames.indexOf(frame))));
     history.replaceState(history.state,'',url);
    });
    panel.append(a);
   }
  }else{
   const blank=i===2?'[Правое / левое плечо]. '+(c.group==='nerve'?'[Уровень, структура, отношение к нерву, изменённые и сохранные мышцы, ограничения].':prompts[kind]):'МР-признаки [изменения, сторона, структура, локализация]. [Ограничения и степень уверенности].';
   panel.append(create('b',i===2?'Описание · учебный пример':'Заключение · учебный пример'),create('p',i===2?sample:ending),create('small','Сверьте с собственным исследованием. Копируется только пустой шаблон.'));
   const status=create('p'),area=create('textarea');area.value=blank;area.readOnly=true;area.rows=3;area.setAttribute('aria-label','Пустой шаблон');status.setAttribute('role','status');
   panel.append(area,button('Копировать шаблон',async()=>{
    try{await navigator.clipboard.writeText(blank);status.textContent='Шаблон скопирован'}
    catch{area.focus();area.select();status.textContent='Скопируйте выделенный текст.'}
   }),status);
  }
  panel.append(button('К ориентирам и снимкам',()=>{show(0);jump(brief)}));jump(panel);
 }
 bar.replaceChildren(...[empty?'Разбор':'Снимки','Отличия','Описание','Заключение'].map((label,i)=>button(label,()=>show(i))));
 bar.firstChild.setAttribute('aria-pressed','true');
 import('./personal252.js').then(m=>m.caseTools(root));
 root.querySelector('.shAction')?.remove();
 const anchor=root.querySelector('.images,.ls4-buttons,#cs3-caption,.inst5-images');
 if(anchor&&peer&&(!ref||c.group==='nerve')){
  const row=create('div');row.className='shAction';
  if(!ref)row.append(button('Отличия и ограничения',()=>show(1)));
  if(c.group==='nerve')row.append(button('Уровень и мышцы',()=>jump($('#diagram'))));
  anchor.after(row);
 }
 queueMicrotask(()=>{
 const plate=root.querySelector('#cs3-scheme-block,#ls4-scheme,.inst5-scheme,#diagram');
 if(plate){
  const extra=[...root.querySelectorAll('.shAction,#cs3-caption,#cs3-source,#cs3-source + .muted,.cs3-links,.ls4-caption,#ls4-context,.inst5-note')];
  foldCase(root,plate,[...extra,...following(plate)],c.id);
 }
 });
}
