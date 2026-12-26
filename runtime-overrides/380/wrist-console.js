import {worked423,lesson425} from './case-pairs423.js';
import {appendCasePair,bindViewer221} from './report-forms18.js';
import {diagnostic} from './diagnostic-pairs.js';
import {review as foldCase, following} from './clinical-review.js';
import {entries} from './wrist-navigator-index.js';
import {tfccAssessment} from './wrist-tfcc-injuries.js';
const $=s=>document.querySelector(s),page=location.pathname.split('/').pop(),anatomy=page==='wrist-tfcc-normal.html';
const el=(tag,text='')=>{const e=document.createElement(tag);e.textContent=text;return e};
function button(text,fn){const b=el('button',text);b.type='button';b.onclick=fn;return b}
const pairs={
 clinical:'central fovea|styloid fovea|normal recess|ulnar-attachment peripheral-markers|palmer-1c split|palmer-1d central|palmer-2a palmer-2b palmer-2c palmer-2d palmer-2e|sl-tear sl-normal sl-dorsal sl-disi|lt-ligament lt-visi|extensor-compartments de-quervain intersection-proximal intersection-distal|tendon-tear ecu|carpal-tunnel guyon-canal|dorsal-ganglion volar-ganglion intraosseous-ganglion|scaphoid-occult scaphoid-nonunion|triquetral-fracture hamate-hook-fracture|kienbock ulnocarpal-impaction|wrist-cartilage wrist-slac wrist-snac|wrist-synovitis wrist-erosions',
 'tfcc-normal':'disc recess|styloid fovea|volar dorsal|ul ut|meniscus ecu',
 druj:'normal position|dorsal volar|stabilizers tfcc ecu|cartilage synovitis',
 interosseous:'sl-normal sl-membrane sl-dorsal sl-volar sl-complete|lt-normal lt-membrane lt-volar lt-dorsal lt-tear|degeneration sl-membrane',
 instability:'volar dorsal-rc dorsal-ic|ulnocarpal pisotriquetral|midcarpal combined|disi visi|perilunate combined|angles disi',
 'tendon-atlas':'overview channel-i channel-ii channel-iii channel-iv channel-v channel-vi|de-quervain intersection-proximal intersection-distal|variants de-quervain|epl-rupture channel-iii|ecu-tendinopathy ecu-split|ecu-subsheath ecu-position|flexors flexor-tenosynovitis|fcr fcu palmaris|partial-tear flexor-tear retraction|retinaculum flexors|magic-angle partial-tear',
 'bone-atlas':'occult-scaphoid contusion|proximal-pole nonunion|distal-radius contusion|triquetral hamate-hook other-carpal|viable partial avascular|kienbock impaction|lichtman-i lichtman-ii lichtman-iiia lichtman-iiib lichtman-iiic lichtman-iv|preiser avascular|marrow-differential contusion',
 'nerve-atlas':'median-normal carpal-tunnel|median-measure median-normal|median-variant median-causes|guyon-zone1 guyon-zone2 guyon-zone3|guyon-normal guyon-causes|radial-superficial median-normal|thenar-edema thenar-fat|ulnar-denervation thenar-edema|post-release post-trauma',
 'mass-atlas':'dorsal volar intraosseous|guyon nerve-sheath|tgct dorsal|lipoma indeterminate|vascular indeterminate|post-tfcc post-sl|post-release post-complication',
 'cartilage-atlas':'cartilage radiocarpal|stt pisotriquetral|slac snac|slac-snac slac|ulnar-impaction styloid|radial-styloid radiocarpal|kienbock-diff ulnar-impaction|geodes cartilage',
 'arthritis-atlas':'effusion synovitis|tenosynovitis infectious-teno|osteitis erosion|ra psa|ramris ra|gout cppd|septic osteomyelitis|differential synovitis'
};
const kind=page.slice(6,-5);
const axes={
 'bone-atlas':'Линия перелома, контур кости, распределение отёка и коллапс.',
 'mass-atlas':'Локализация, содержимое, связь с суставом, сухожилием или нервом.',
 'tendon-atlas':'Канал, калибр, непрерывность и положение сухожилия.',
 'nerve-atlas':'Уровень изменения нерва и распределение изменений мышц.',
 'cartilage-atlas':'Какие суставные поверхности изменены и какие сохранены?',
 'arthritis-atlas':'Сопоставьте выпот, синовию, эрозии и изменения костного мозга.',
 druj:'Положение предплечья, конгруэнтность и состояние стабилизаторов.',
 instability:'Оси костей, направление смещения и сочетанные повреждения связок.',
 interosseous:'Мембранозная часть и оба краевых пучка оцениваются отдельно.'
};
const conclusions={
 central:'МР-признаки центральной перфорации диска ТФХК.',
 fovea:'МР-признаки повреждения глубокого фовеального прикрепления ТФХК.',
 styloid:'МР-признаки частичного повреждения поверхностного шиловидного прикрепления ТФХК.',
 recess:'Предшиловидный карман без убедительных признаков разрыва прилежащих волокон.',
 'peripheral-markers':'Косвенные признаки возможного периферического повреждения ТФХК. Локализация отрыва не установлена.'
};
const style=`
.wWork #clinicalKeys:not(.wBar),.wWork #clinicalBrief,.wWork #clinicalDraft,.wWork .wrist-case-jumps,.wWork #patternTitle,.wWork #title,.wWork #wrist-case-photos>h3,.wWork main>label{display:none!important}
.wWork main{padding-block:4px!important;min-width:0}
.wWork header{position:static!important;padding-block:4px!important;min-height:0}
.wWork main>h1,.wWork #app>div:first-child h1{font-size:17px!important;line-height:1.15!important;margin:4px 0!important}
.wWork .wPick,.wWork .wBar,.wWork .wBrief,.wWork .wPanel,.wWork .wLinks{box-sizing:border-box;min-width:0;max-width:100%;font:14px/1.3 system-ui;overflow-wrap:anywhere;margin:4px 0}
.wWork .wPick{border:1px solid #406070;background:#172834;border-radius:9px;padding:0 8px}
.wPick summary{cursor:pointer;padding:9px 0;font-weight:650;color:#d9eef6}
.wWork .wPick label{display:block;font-size:13px}
.wWork .wPick select{width:100%;min-width:0}
.wWork .wBar{display:grid;grid-template-columns:${anatomy?'repeat(4,minmax(0,1fr))':'1fr 1fr 1.65fr'};gap:3px;position:sticky;top:0;z-index:20;background:#101b24;padding:3px 0}
.wWork .wBar button,.wWork .wPanel button,.wWork .wLinks button,.wWork .wLinks a,.wWork .wPanel a{display:block;min-width:0;width:auto;height:auto;min-height:40px;padding:6px;border:1px solid #416470;border-radius:8px;background:#18333d;color:#b5ece5;font:600 13px/1.15 system-ui;text-align:center;margin:0;white-space:normal;overflow-wrap:anywhere}
.wWork .wBar button{padding:3px 0;font-size:clamp(10px,3.1vw,14px)}
.wWork .wBar button[aria-pressed=true]{background:#89e1cd;color:#10242e}
.wWork .wBrief,.wWork .wPanel{background:#122c31;border-left:3px solid #81dcc8;border-radius:7px;padding:6px 9px;color:#e3edf5}
.wWork .wBrief p,.wWork .wPanel p{font:inherit;margin:3px 0;color:inherit}
.wWork .wBrief b,.wWork .wPanel b{color:#92e5d6}
.wWork .wBrief p:last-child b{color:#ffd39d}
.wPanel textarea{box-sizing:border-box;width:100%;font:inherit;padding:6px;margin:6px 0;color:inherit;background:#101c26}
.wWork .wLinks{display:flex;flex-wrap:wrap;gap:4px}
.wWork .wLinks>*{flex:1 1 105px}
.wWork .wLinks a{display:grid;place-items:center;box-sizing:border-box}
.wWork .wPanel a,.wWork .wPanel button{margin:6px 0}
.wWork .wPanel[hidden],.wWork .wBrief[hidden],.wWork .wLinks [hidden]{display:none!important}
.wWork .patternView,.wWork #panel0,.wWork .tfcc-gallery,.wWork .panel{margin-top:3px!important;padding-top:4px!important}
.wWork .tfcc-gallery article,.wWork .tfcc-gallery figure{margin-block:3px!important;padding-block:2px!important}
.wWork .tfcc-gallery h3,.wWork #frameTitle,.wWork #method,.wWork .tfcc-method-note{font:13px/1.2 system-ui;margin:4px 0}
.wWork .tfcc-gallery select{min-width:0;width:100%;font-size:14px}
.wWork .controls,.wWork .tfcc-gallery-bar{margin:3px 0;gap:3px;flex-wrap:wrap}
.wWork .controls button,.wWork .tfcc-gallery-bar button{padding:5px;font-size:13px;min-height:38px}
 .wWork header{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:6px!important;padding:4px 8px!important;flex-wrap:nowrap!important}
 .wWork header a{display:grid!important;place-items:center;min-height:36px!important;font:13px/1.1 system-ui!important;margin:0!important;padding:0!important;white-space:normal!important;text-align:center}
 .wWork .wTabs summary{font:13px/1.2 system-ui;color:#91dfd5;padding:5px;cursor:pointer}
 .wWork .wTabs{margin:0;padding:0;border:none}
 .wWork .tfcc-gallery article>.credit{order:4}
 .wWork .tfcc-frame{height:auto;max-height:70svh}
 .wWork .tfcc-gallery .tfcc-method-note{font-size:12px}
 .wWork .wBrief+.panel figure{margin-block:4px}
 .wWork .wBrief{font:13px/1.25 system-ui}
 .wWork .wBrief small{color:#ffdcab;font-size:12px}
 .wWork #levels button{min-width:0}
 @media(max-width:355px){
  .wWork .wBrief{font:12.5px/1.21 system-ui;padding:4px 6px}
  .wWork .wBrief p{margin:2px 0}
  .wWork .wPick summary{font-size:13px;padding:7px 0}
  .wWork main>h1,.wWork #app>div:first-child h1{font-size:15px!important}
  .wWork .panel h3{margin:4px 0;font-size:14px}
  .wWork .controls button{font-size:12px}
 }
 @media(min-width:650px) and (max-height:520px){
 .wWork main>h1{display:none}
 .wWork header{height:32px!important}
 .wWork #app>div:first-child{display:none}
 .wWork .wBrief~.patternView{display:flow-root;width:56%;box-sizing:border-box}
 .wWork .wBrief~.patternView .tfcc-gallery{padding:0!important}
 .wWork .wBrief~.patternView .tfcc-gallery select{min-height:32px;height:32px}
 .wWork .tfcc-gallery article .wrist-photo-button{order:-1}
 
 .wWork .wBrief{float:left;width:43%;margin-right:1%}
 .wWork .wBrief+.panel,.wWork .wBrief+.patternView{display:flow-root;width:56%;box-sizing:border-box}
 .wWork .wLinks{clear:both}
}
`;
let ui;
function install(anchor,picker){
 document.body.classList.add('wWork');document.head.append(el('style',style));
 const pick=el('details'),summary=el('summary'),bar=el('nav'),brief=el('div'),panel=el('section'),links=el('div');
 if(kind==='clinical')$('#clinicalKeys')?.remove();
 bar.id=kind==='clinical'?'clinicalKeys':'caseKeys';
 pick.className='wPick';bar.className='wBar';brief.className='wBrief';panel.className='wPanel';links.className='wLinks';
 anchor.before(pick,bar,panel,brief);pick.append(summary,...picker);panel.hidden=true;
 return {pick,summary,bar,brief,panel,links}
}
const short=s=>String(s||'').split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z])/)[0];
function present(t,resolve,image){
 const {pick,summary,bar,brief,panel,links}=ui;
 const [description,end]=(t.report||'').split(/\s*(?:Заключение|Вывод)\s*[:.]\s*/i);
 if(!t.tfcc){
  const common={'wrist-slac':'slac','wrist-snac':'snac'};
  const lesson=lesson425(page.slice(0,-5),t.id,t.title)||
   (kind==='clinical'&&common[t.id]?lesson425('wrist-cartilage-atlas',common[t.id],t.title):lesson425('wrist',t.id,t.title));
  if(lesson&&t.referenceOnly)lesson.notice='Снимки показывают нормальную анатомию. Ниже отдельный учебный пример по теме.';
  const sample=lesson||worked423('wrist',t.id,{title:t.title,description,conclusion:t.end||end});
  bindViewer221(bar,t.id,sample,anatomy||(!lesson&&(t.referenceOnly||t.id==='normal')));
 }
 const list=pairs[kind].split('|').map(x=>x.split(' ')).find(x=>x.includes(t.id));
 const peer=list&&resolve(list[(list.indexOf(t.id)+1)%list.length]);
 const axis=t.axis||axes[kind]||(peer?'Сопоставьте с темой «'+peer.title+'».':'Проверьте анатомические ориентиры.');
 const row=entries.find(x=>x.page===page&&x.topic===peer?.id);
 // Some differential topics reuse exactly the same published panel.
 const own=entries.find(x=>x.page===page&&x.topic===t.id)?.frames||[];
 const unique=row?.frames.filter(f=>!f.normal&&!own.some(o=>o.src===f.src&&String(o.crop)===String(f.crop)))||[];
 const ref=own.find(f=>f.normal)||row?.frames.find(f=>f.normal)||unique[0];
 diagnostic(document,{caseId:t.id,noPair:t.referenceOnly,currentNormal:/(^|-)normal(-|$)/.test(t.id),sign:t.sign,peerSign:ref?.normal?'Анатомический ориентир нормы':peer?.sign,title:ref?.normal?'Анатомический ориентир · норма':peer?.title,
  frame:ref,axis,limit:t.limit||t.trap});
 const context=t.tfcc?'Укажите локализацию дефекта, его глубину и состояние обоих локтевых прикреплений.':axis;
 const choices=pick.querySelector('#topic,#wrist-case');
 const count=choices?.options.length;
 summary.textContent=(count?'Выбор · '+count+' — ':'Выбор · ')+t.title;
 if(!pick.dataset.ready){
  pick.open=!location.hash&&!location.search;
  pick.dataset.ready='1';
 }else if(document.activeElement!==pick.querySelector('#group,#wrist-group'))pick.open=false;
 bar.dataset.case=t.id;panel.hidden=true;brief.hidden=false;brief.replaceChildren();
 if(t.referenceOnly)brief.append(el('small','В подборке только снимки нормы'));
 for(const [label,value] of [['Признак',t.sign],['Отличие',axis],['Ловушка',t.trap]]){
  const line=el('p');line.append(el('b',label+' · '),short(value));brief.append(line)
 }
 function jump(node){node.style.scrollMarginTop=bar.offsetHeight+6+'px';node.scrollIntoView({block:'start',behavior:'instant'})}
 function show(i){
  pick.open=false;brief.hidden=!!i;panel.hidden=!i;panel.replaceChildren();
  [...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  if(!i){jump(image());return}
  if(i===1){
   panel.append(el('b',t.title),el('p',t.sign),el('p',t.trap));
   if(t.limit)panel.append(el('p',t.limit));
   if(peer){
   const a=el('a','Открыть · '+peer.title);a.href=page+'#'+peer.id;
   a.addEventListener('click',()=>{
    if($('#group'))history.replaceState({...history.state,wristGroup:$('#group').value},'',location.href);
   });
   panel.append(el('b','Сопоставить · '+peer.title),el('p',peer.sign),el('p',peer.trap),a);
   if(kind==='clinical'&&['central','styloid','fovea','ulnar-attachment'].includes(t.id)){
    for(const [id,title] of [['central','Центр диска'],['styloid','Шиловидное прикрепление'],['fovea','Фовеа']]){
     if(id===t.id||id===peer.id)continue;
     const link=el('a',title);link.href=page+'#'+id;panel.append(link)
    }
   }
   if(kind==='clinical'&&['central','styloid','fovea','ulnar-attachment'].includes(t.id)){
    panel.append(el('b','Центр и периферия · примеры МР-артрографии'));
    for(const id of ['central','fovea']){
     const data=entries.find(x=>x.page===page&&x.topic===id);
     const f=data.frames.find(f=>f.photoId===id);
     const img=el('img');img.src=f.src;img.alt=f.caption;img.style.cssText='display:block;width:100%;height:auto;max-height:58svh;object-fit:contain';
     const open=el('a',f.caption);open.href=f.src;open.prepend(img);
     panel.append(el('p',f.method),open,el('small',f.credit))
    }
   }
   }
  }else if(anatomy){
   panel.append(el('b',t.title),el('p',$(i===2?'#anatomy':'#limit').textContent));
   const a=el('a','Срез с ориентирами');a.href=$('#atlas').href;panel.append(a)
  }else{
   const desc=i===2;
   if(t.tfcc&&bar.viewerReport221?.empty){
    panel.append(el('small','Для выбранного метода нет доступного снимка.'));
   }else if(t.tfcc&&bar.viewerReport221?.normal){
    panel.append(el('p','Открыт анатомический ориентир. Заключение по патологии не формируется.'));
   }else if(t.tfcc&&bar.viewerReport221?.sample?.byPhoto){
    const sample=bar.viewerReport221.sample;
    appendCasePair(panel,sample.title,sample.description,sample.conclusion,bar.viewerReport221.id,sample.notice);
   }else{
   if(t.tfcc){
    const current=$('#wrist-case-photos article:not([hidden]) h3');
    panel.append(el('small',current?'На выбранном кадре · '+current.textContent:'Нет снимка для выбранного метода.'));
   }
   if(desc)panel.append(el('small',context));
   const worked=bar.viewerReport221?.sample||{};
   if(!appendCasePair(panel,t.title,worked.description,worked.conclusion,t.id,worked.notice,worked.refs))panel.append(el('b',t.title),el('p',t.sign));
   if(!desc&&t.limit)panel.append(el('p',t.limit));
   }
  }
  panel.append(button('К ориентирам и снимкам',()=>{show(0);jump(brief)}));jump(panel)
 }
 bar.replaceChildren(...(anatomy?['Срез','Отличия','Анатомия','1,5 Т']:['Снимки','Отличия','Описание и заключение']).map((name,i)=>button(name,()=>show(i))));
 bar.firstChild.setAttribute('aria-pressed','true');
 links.replaceChildren();if(peer&&!ref&&peer.sign)links.append(button('С чем перепутать?',()=>show(1)));
}
export function installAtlas(){
 const select=$('#topic'),group=$('#group'),main=$('main'),first=select.nextElementSibling;
 const controls=[...main.children].filter(e=>e.matches('label,select,.muted'));
 const image=()=>$('#reference')||$('#mri')||$('#viewer');
 ui=install(first,controls);
 const rows=entries.filter(x=>x.page===page);
 const resolve=id=>{const x=rows.find(r=>r.topic===id);return {id,title:x.title,sign:x.sign,trap:x.pitfall}};
 function update(){
  if(ui.bar.dataset.case===select.value){
  if(group&&document.activeElement===group)ui.pick.open=true;
   return
  }
  const t=resolve(select.value);
  if(group&&history.state?.wristGroup&&[...group.options].some(o=>o.value===history.state.wristGroup)){
   group.value=history.state.wristGroup;
   const opts=[...select.options].filter(o=>rows.some(r=>r.group===group.value&&r.topic===o.value));
   if(opts.some(o=>o.value===t.id))select.replaceChildren(...opts);
  }
  t.referenceOnly=!anatomy&&rows.find(r=>r.topic===t.id).frames.every(f=>f.normal);
  t.sign=$('#sign').textContent;t.trap=$('#pitfall').textContent;t.limit=$('#limit').textContent;
  t.report=$('#report')?.textContent;t.axis=anatomy?undefined:axes[kind];
  present(t,resolve,image);
  (image().closest('figure')||image()).after(ui.links);
  const normal=$('#normal')||$('#atlas');
  if(normal?.href){
   const a=el('a',anatomy?'Срез с метками':'Срез нормы');
   a.href=normal.href;a.onclick=e=>{e.preventDefault();normal.click()};ui.links.append(a)
  }
  const plate=$('#scheme')?.closest('.panel');
  if(!anatomy&&plate)foldCase(plate,plate,[ui.links,$('#credit'),$('#scope'),$('#normal'),...following(plate).filter(n=>n.matches('.panel'))],t.id);
  if(group&&document.activeElement===group)ui.pick.open=true;
 }
 new MutationObserver(update).observe($('#sign'),{childList:true,subtree:true,characterData:true});
 update()
}
export function clinicalCase(item,cases,comparisons,hints,chooser,photos,jumps,figure,anatomyLink,other){
 if(!ui){
  const tabs=$('#tab0').parentElement,more=el('details'),label=el('summary','Классификации и протокол');
  tabs.addEventListener('click',e=>{
   const tab=e.target.closest('button');
   if(tab){more.open=tab.id!=='tab0';label.textContent=more.open?'Разделы · '+tab.textContent:'Классификации и протокол'}
  });
  more.className='wTabs';tabs.before(more);more.append(label,tabs);
  ui=install(jumps,[chooser]);
 }
 const resolve=id=>{
  const c=cases.get(id),v=comparisons[id],assessment=tfccAssessment[id];
  return {id,title:c.label,sign:hints[id],trap:assessment?.[1]||v?.visibility,axis:assessment?.[0],limit:v?.scope,report:v?.report,end:conclusions[id],tfcc:c.group==='tfcc'}
 };
 const t=resolve(item.id);
 if(t.tfcc){
  const byPhoto={
   'complete-ulnar':['Полный отрыв локтевого комплекса','У локтевой кости нарушена непрерывность глубоких и поверхностных волокон ТФХК.','Полный отрыв локтевого комплекса ТФХК с вовлечением фовеального прикрепления.'],
   styloid:['Шиловидное прикрепление','Часть поверхностных волокон ТФХК прерывается у шиловидного отростка локтевой кости.','Частичный отрыв поверхностного локтевого прикрепления ТФХК.'],
   fovea:['Фовеальное прикрепление','Нарушена непрерывность глубоких волокон ТФХК у ямки головки локтевой кости.',conclusions.fovea],
   central:['Центральная перфорация','В центральной части диска ТФХК прослеживается сквозной дефект.',conclusions.central]
  };
  const update=()=>{
   const photo=photos.dataset.activePhoto221;
   const frame=entries.find(x=>x.page===page&&x.topic===item.id)?.frames.find(f=>f.photoId===photo);
   const pair=Object.hasOwn(byPhoto,photo)?byPhoto[photo]:null;
   const [description,end]=(t.report||'').split(/\s*(?:Заключение|Вывод)\s*[:.]\s*/i);
   const sample=pair?{title:pair[0],description:pair[1],conclusion:pair[2],byPhoto:true,
    comparisonId:item.id==='fovea'?'fovea':undefined,notice:'По выбранной иллюстрации.'}:
    {title:t.title,description,conclusion:t.end||end,notice:'Учебный пример по теме. Он может отличаться от показанного кадра.'};
   const bar=ui.bar;
   bindViewer221(bar,pair?photo:item.id,pair?sample:worked423('wrist',item.id,sample),frame?.normal||['normal','recess','bursa'].includes(photo));
   bar.viewerReport221.empty=photos.classList.contains('tfcc-gallery')&&!photo;
   if(!ui.panel.hidden)bar.firstChild.click();
   if(!frame)return;
   const note=photos.querySelector('.tfcc-method-note');
   if(note&&frame.photoId==='complete-ulnar')note.append(' · Полный отрыв локтевого комплекса. Фовеа — часть повреждения.');
  };
  photos.onchange=update;
  photos.onclick=e=>{if(e.target.closest('.tfcc-gallery-bar button'))update()};
  update()
 }else{photos.onchange=photos.onclick=null}
 if(!t.tfcc)t.axis=undefined;
 if(t.tfcc)t.axis=({central:'Центр диска или локтевое прикрепление? Проверьте оба отдела.',fovea:'Глубокие волокна идут к ямке, поверхностные — к шиловидному отростку.',styloid:'Отдельно проследите глубокие волокна до ямки локтевой кости.'})[item.id]||undefined;
 present(t,resolve,()=>photos.hidden?figure:photos);
 photos.after(ui.links);
 ui.links.append(anatomyLink,other);
 const anchor=figure.hidden?ui.links:figure;
 foldCase(photos,anchor,[ui.links,photos.parentElement.querySelector('.scan-hint'),...following(figure)],item.id);
}

// A supplied anatomical crop always wins over a plate-level default.
if(typeof document!=='undefined'&&page!=='wrist-clinical.html'){
 const view=$('#viewer'),picture=$('#image'),toggle=$('#full');
 if(view&&picture&&toggle)import('./clinical-frames.js').then(({panels,panelPicker,enlarge})=>{
  let bar;
  const refresh=()=>{
   bar?.remove();delete view.openPlate426;
   const file=picture.getAttribute('href'),list=panels(file);
   if(!list.length||!toggle.disabled)return;
   const whole=view.getAttribute('viewBox');
   if(whole!=='0 0 '+list[0].width+' '+list[0].height)return;
   const img=new Image();img.src=file;img.alt=$('#title')?.textContent||'Снимок';
   let index=0;
   const apply=j=>{
    index=j;const p=list[j];
    view.setAttribute('viewBox',[p.x,p.y,p.w,p.h].join(' '));
   };
   bar=panelPicker(list,0,apply);view.before(bar);apply(0);
   const memory=new Map();
   view.openPlate426=()=>enlarge(img,list,index,j=>bar.choosePanel(j),memory);
  };
  new MutationObserver(refresh).observe(picture,{attributes:true,attributeFilter:['href']});
  refresh();
 });
}
