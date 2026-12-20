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
if(config.stages){const intro=el('section');intro.id='stages275';intro.append(el('h2','АНГБК · ARCO 2019'),el('p','I → II → IIIA / IIIB → IV. Каждая стадия ниже разобрана на реальных изображениях. I и II различают с учётом рентгенографии; IIIA / IIIB — по перелому и максимальной депрессии, IV — по вторичному артрозу. На учебных картинках миллиметры не измеряются.','a274-hint'));const stageNav=el('nav',null,'a274-nav');stageNav.setAttribute('aria-label','Стадии АНГБК');for(const c of config.photos.slice(0,5))stageNav.append(a('ARCO '+c.stage,'#case275-'+c.id));intro.append(stageNav);section.append(intro);}const photos=el('section');photos.id='photos275';photos.append(el('h2',config.stages?'Стадии на реальных снимках':'Реальные снимки'),el('p','Каждый кадр отдельно. Последовательности указаны по исходной публикации. Нажмите на снимок для увеличения.','a274-hint'));
const filters=el('div',null,'a274-filters'),status=el('p',null,'a274-hint'),cards=[];status.setAttribute('role','status');for(const[key,title]of[['all','Все'],['pd','Есть PD FS']]){const b=el('button',title);b.type='button';b.dataset.filter275=key;b.setAttribute('aria-pressed',String(key==='all'));b.onclick=()=>{for(const[c,node]of cards){node.hidden=key==='pd'&&!c.panels.some(p=>p.sequence.includes('PD FS'))&&!c.sequence.includes('PD FS');}filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));status.textContent=cards.filter(x=>!x[1].hidden).length+' примеров';};filters.append(b);}photos.append(filters,status);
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
for(const c of config.photos){const card=el('article',null,'a274-case');card.id='case275-'+c.id;card.append(el('h3',c.title),el('p',c.sequence,'a274-sequence'));if(c.criterion)card.append(el('p','Критерий стадии: '+c.criterion,'a274-trap'));const source=sources275[c.source];for(const p of(c.panels.length?c.panels:[null])){const f=el('figure'),button=el('button',null,'a274-image');button.type='button';button.setAttribute('aria-label','Увеличить: '+c.title+(p?' · '+p.label:''));button.append(frame(c,p));button.onclick=()=>{opener=button;dh.textContent=c.title+(p?' · '+p.label:'');desc.textContent=(p?p.sequence:c.sequence)+' · '+c.sign;openZoom(()=>frame(c,p));};f.append(button,el('figcaption',(p?p.label+' · '+p.sequence+' · ':'')+(source.short+' · рис. '+c.figure+' · '+source.license)));if(p?.sign)f.append(el('p',p.sign,'h275-panel-note'));card.append(f);}card.append(el('p',c.sign));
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
const old=el('details',null,'a274-reference');old.id='reference275';old.append(el('summary','Подробнее: схемы, классификации, протокол и описание'));for(const node of[...main.childNodes])if(!(node.nodeType===1&&node.matches('h1,.lead,#formLink18')))old.append(node);main.append(section,old);const lead=main.querySelector(':scope>.lead');if(lead)lead.textContent=config.stages?'ARCO I–IV · реальные МРТ, рентгенограммы и КТ · критерии и описание':config.caseGroups?'Внутри- и внесуставные причины конфликта, суставная губа и хрящ.':'Реальные снимки · краткие признаки · анатомия и справочник';
const reveal=()=>{const q=new URLSearchParams(location.search),id=q.get('case275');if([...q.keys()].some(k=>k!=='case275'&&k!=='from'))old.open=true;if(id)document.getElementById('case275-'+id)?.scrollIntoView();if(location.hash){let n=document.getElementById(decodeURIComponent(location.hash.slice(1)));while(n){if(n.tagName==='DETAILS')n.open=true;n=n.parentElement;}}};window.addEventListener('hashchange',reveal);section.addEventListener('click',e=>{if(e.target.closest('a[href="#reference275"]'))old.open=true;});reveal();}
if(document.readyState==='complete')init();else window.addEventListener('load',init,{once:true});
