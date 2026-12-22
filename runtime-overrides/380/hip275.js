import {hipIllustration22,showPair} from './report-forms18.js';
import {galleryZoom} from './frame-zoom421.js';
import {hipPages,sources275} from './hip275-data.js';
const page=location.pathname.split('/').pop().replace(/\.html$/,''),config=hipPages[page];
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const a=(text,href)=>{const n=el('a',text);n.href=href;return n;};
function frame(c,p){const n=el('span',null,'a274-frame'),im=el('img');im.src=c.file;im.alt=c.title+(p?' · '+p.label:'');im.loading='eager';n.append(im);if(p){const[x,y,w,h]=p.box;n.dataset.box=p.box.join(',');n.style.aspectRatio=w+'/'+h;const position=()=>{im.style.width=(im.naturalWidth/w*100)+'%';im.style.transform=`translate(${-x/im.naturalWidth*100}%,${-y/im.naturalHeight*100}%)`;};im.addEventListener('load',position);if(im.complete&&im.naturalWidth)position();}return n;}
function init(){if(!config)return;const main=document.querySelector('main');if(!main)return;const section=el('section',null,'a274');section.setAttribute('aria-label','Реальные МРТ и краткие признаки');const nav=el('nav',null,'a274-nav');nav.setAttribute('aria-label','Быстрый переход');if (config.caseGroups) {
  for (const group of config.caseGroups) nav.append(a(group.title, '#' + group.id));
} else {
  nav.append(a('Реальные снимки','#photos275'));
}
nav.append(a('Краткие признаки','#notes275'),a('МР-анатомия','hip-mri.html'),a('3D-ракурсы','hip-mri.html?set=vascular'),a('Схемы и описание','#reference275'));section.append(nav);
if(config.stages){const intro=el('section');intro.id='stages275';intro.append(el('h2','АНГБК · ARCO 2019'),el('p','I → II → IIIA / IIIB → IV. Каждая стадия ниже разобрана на реальных изображениях. I и II различают с учётом рентгенографии; IIIA / IIIB — по перелому и максимальной депрессии, IV — по вторичному артрозу. На учебных картинках миллиметры не измеряются.','a274-hint'));const stageNav=el('nav',null,'a274-nav');stageNav.setAttribute('aria-label','Стадии АНГБК');for(const c of config.photos.slice(0,5))stageNav.append(a('ARCO '+c.stage,'#case275-'+c.id));const note=el('details');
note.append(el('summary','Как различать стадии'),intro.querySelector('p'));
intro.append(stageNav,note);section.append(intro);}const photos=el('section');photos.id='photos275';photos.append(el('h2',config.stages?'Стадии на реальных снимках':'Реальные снимки'),el('p','Каждый кадр отдельно. Последовательности указаны по исходной публикации. Нажмите на снимок для увеличения.','a274-hint'));
const filters=el('div',null,'a274-filters'),status=el('p',null,'a274-hint'),cards=[];status.setAttribute('role','status');for(const[key,title]of[['all','Все'],['pd','Есть PD FS']]){const b=el('button',title);b.type='button';b.dataset.filter275=key;b.setAttribute('aria-pressed',String(key==='all'));b.onclick=()=>{for(const[c,node]of cards){node.hidden=key==='pd'&&!pd(c);}filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));status.textContent=cards.filter(x=>!x[1].hidden).length+' примеров';};filters.append(b);}const pd=c=>c.panels.some(p=>p.sequence.includes('PD FS'))||c.sequence.includes('PD FS');
if(config.photos.some(pd)&&!config.photos.every(pd))photos.append(filters,status);
if(config.stages){
 const short=['Снимки','Признаки','Анатомия','3D','Схемы'];
 if(nav.children.length===short.length)Array.from(nav.children).forEach((a,i)=>{
  a.setAttribute('aria-label',a.textContent);a.textContent=short[i];
 });
 const heading=photos.querySelector('h2'),hint=photos.querySelector('p');
 heading.hidden=true;hint.hidden=true;
 const style=el('style');
 style.textContent=`
 .a274:has(#stages275) .a274-nav{gap:4px;margin:6px 0}
 .a274:has(#stages275)>nav a{font-size:13px;padding:4px;display:grid;align-items:center;min-height:44px;box-sizing:border-box}
 .a274 #stages275 nav a{white-space:normal;overflow-wrap:normal;line-height:1.15}
 .a274 #stages275{padding:8px;margin:6px 0}
 #stages275 h2{font-size:17px;margin:4px 0}
 #stages275 nav{display:grid;grid-template-columns:repeat(5,minmax(0,1fr))}
 #stages275 nav a{padding:5px 1px;display:grid;align-items:center;text-align:center;min-height:44px;box-sizing:border-box;font-size:13px}
 #stages275 summary{padding:7px 0;color:#9be6d6;cursor:pointer}
 #stages275 + #photos275 .a274-case{margin-top:8px}
 .a274-case:target{border-color:#6dd3bc}
 `;section.append(style);
}
const caseContainers = new Map();
for (const group of config.caseGroups || []) {
  const panel = el('section');
  panel.id = group.id;
  panel.append(el('h2', group.title));
  for (const topic of group.topics) {
    const detail = el('details', null, 'a274-topic');
    detail.append(el('summary', topic.title), el('p', topic.text));
    if (topic.case) detail.append(a('Смотреть пример', '#case275-' + topic.case));
    panel.append(detail);
  }
  photos.append(panel);
  for (const id of group.cases) caseContainers.set(id, panel);
}
const dialog=el('dialog',null,'a274-zoom'),close=el('button','Закрыть','a274-close'),dh=el('h2'),body=el('div'),desc=el('p');close.type='button';dialog.append(close,dh,body,desc);document.body.append(dialog);let opener;close.onclick=()=>dialog.close();dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
const openZoom=galleryZoom(dialog,close,dh,body);
const paging=el('div'),previous=el('button','‹'),next=el('button','›'),count=el('span');
paging.style.cssText='display:flex;align-items:center;gap:8px;justify-content:center;margin:0 auto';
paging.append(previous,count,next);
const zoomTools=dialog.firstElementChild;
const wide=matchMedia('(min-width:650px)');
function placePaging(){
 if(wide.matches)zoomTools.insertBefore(paging,close);
 else body.before(paging);
 body.style.maxHeight=!wide.matches&&paging.style.display!=='none'?'min(78dvh,100dvh - 146px)':'min(78dvh,100dvh - 94px)';
}
wide.addEventListener('change',placePaging);
paging.style.fontSize='14px';
for(const [b,name] of [[previous,'Предыдущий кадр'],[next,'Следующий кадр']]){
 b.type='button';b.setAttribute('aria-label',name);
 b.style.cssText='border:1px solid #46727b;border-radius:10px;background:#16343e;color:#b1eee4;min-height:44px;min-width:52px;font:22px system-ui';
}
function display(button){
 const siblings=[...button.closest('article').querySelectorAll('button.a274-image')],index=siblings.indexOf(button);
 paging.style.display=siblings.length>1?'flex':'none';
 count.textContent='Кадр '+(index+1)+' из '+siblings.length;
 placePaging();
 previous.disabled=index===0;next.disabled=index===siblings.length-1;
 previous.onclick=()=>siblings[index-1]?.click();
 next.onclick=()=>siblings[index+1]?.click();
}
dialog.addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
  if(e.target.closest('[aria-label="Просмотр снимка"]'))return;
  e.preventDefault();(e.key==='ArrowLeft'?previous:next).click();
 }
});
for(const c of config.photos){const card=el('article',null,'a274-case');card.id='case275-'+c.id;card.append(el('h3',c.title),el('p',c.sequence,'a274-sequence'));if(c.criterion&&!c.stage)card.append(el('p','Критерий стадии: '+c.criterion,'a274-trap'));const source=sources275[c.source];for(const p of(c.panels.length?c.panels:[null])){const f=el('figure'),button=el('button',null,'a274-image');button.type='button';button.setAttribute('aria-label','Увеличить: '+c.title+(p?' · '+p.label:''));button.append(frame(c,p));button.onclick=()=>{if(!dialog.open)opener=button;display(button);dh.textContent=c.title+(p?' · '+p.label:'');desc.textContent=(p?p.sequence:c.sequence)+' · '+c.sign;openZoom(()=>frame(c,p));};f.append(button,el('figcaption',(p?p.label+' · '+p.sequence+' · ':'')+(source.short+' · рис. '+c.figure+' · '+source.license)));if(p?.sign)f.append(el('p',p.sign,'h275-panel-note'));card.append(f);
if(c.stage&&c.criterion&&p===c.panels[0])card.append(el('p','Критерий стадии: '+c.criterion,'a274-trap'));
}card.append(el('p',c.sign));
if(c.id==='chen4')card.append(el('p','Панель D демонстрирует границу очага. Двойную линию проверяют на T2. На этом фрагменте она видна недостаточно отчётливо.','a274-trap'));
if(c.id==='arco3b')card.append(el('p','Рентгенограмма другого пациента. Подстадия приведена по публикации. Для собственного случая нужна измеренная глубина депрессии.','a274-trap'));
const linked=hipIllustration22[c.id];
if(linked){
 const pair=el('details'),body=el('div');
 pair.append(el('summary','Описание и заключение по иллюстрации · рис. '+c.figure),body);
 showPair(body,{id:'hip22-'+c.id,title:c.title,description:linked[0],conclusion:linked[1]});
 card.append(pair);
}
if(config.stages&&c.stage){
 const sample=el('button','Описание и заключение · условный пример ARCO '+c.stage);
 sample.type='button';
 sample.style.cssText='max-width:100%;min-height:44px;background:#17323f;color:#a5e8dc;border:1px solid #39616c;border-radius:10px;padding:8px;white-space:normal';
 sample.onclick=async()=>{
  sample.disabled=true;
  try{
   const {showPageExample}=await import('./report-forms18.js');
   if(sample.isConnected)showPageExample(page,sample,c.id);
  }catch(e){sample.textContent='Повторить открытие примера';console.error(e)}
  finally{sample.disabled=false}
 };
 card.append(sample);
}
if(c.report&&!c.stage)card.append(el('p','В описание: '+c.report,'h275-report'));if(c.trap)card.append(el('p',c.trap,'a274-trap'));const original=el('details');original.append(el('summary','Исходный рисунок целиком'),a('Открыть оригинал',c.file));card.append(original);(caseContainers.get(c.id) || photos).append(card);cards.push([c,card]);}status.textContent=cards.length+' примеров';section.append(photos);
const notes=el('section');notes.id='notes275';notes.append(el('h2','Кратко по подкатегориям'));for(const g of config.groups){const d=el('details',null,'a274-topic');d.open=true;d.append(el('summary',g.title),el('p',g.text));notes.append(d);}section.append(notes);const sources=el('details',null,'a274-source');sources.append(el('summary','Источники и подписи к кадрам'),el('p','Составные рисунки показаны отдельными панелями. Оригиналы сохранены, анатомия и исходные стрелки не изменены. Объяснения и последовательности указаны отдельно; рентгенограммы, КТ и МР-артрография явно подписаны. Подборка не охватывает все варианты патологии.'));for(const key of new Set(config.photos.map(c=>c.source))){const src=sources275[key];sources.append(a(src.title,src.url),a(src.license,src.licenseUrl));}for (const ref of config.references || []) sources.append(a(ref.title, ref.url));
section.append(sources);
const old=el('details',null,'a274-reference');old.id='reference275';old.append(el('summary','Подробнее: схемы, классификации, протокол и описание'));for(const node of[...main.childNodes])if(!(node.nodeType===1&&node.matches('h1,.lead,#formLink18')))old.append(node);main.append(section,old);const lead=main.querySelector(':scope>.lead');if(lead&&config.stages)lead.hidden=true;if(lead)lead.textContent=config.stages?'ARCO I–IV · реальные МРТ, рентгенограммы и КТ · критерии и описание':config.caseGroups?'Внутри- и внесуставные причины конфликта, суставная губа и хрящ.':'Реальные снимки · краткие признаки · анатомия и справочник';
section.addEventListener('click',e=>{
 const target=e.target.closest('a[href^="#"]');
 if(!target)return;
 const node=document.getElementById(target.hash.slice(1));
 if(node&&(node.hidden||node.querySelector('.a274-case[hidden]')))filters.querySelector('[data-filter275=all]')?.click();
});
const reveal=()=>{const q=new URLSearchParams(location.search),id=q.get('case275');if([...q.keys()].some(k=>!['case275','from','guide419','finding22'].includes(k)))old.open=true;if(id)document.getElementById('case275-'+id)?.scrollIntoView();if(location.hash){let n=document.getElementById(decodeURIComponent(location.hash.slice(1)));while(n){if(n.tagName==='DETAILS')n.open=true;n=n.parentElement;}}};window.addEventListener('hashchange',reveal);section.addEventListener('click',e=>{if(e.target.closest('a[href="#reference275"]'))old.open=true;});reveal();}
if(document.readyState==='complete')init();else window.addEventListener('load',init,{once:true});
