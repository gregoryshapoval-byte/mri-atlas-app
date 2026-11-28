import {panelLayouts} from './knee273-panels.js';
import {kneePages} from './knee272-data.js';
const page=location.pathname.split('/').pop().replace(/\.html$/,''),config=kneePages[page];
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e;};
const link=(text,target)=>{const a=el('a',text);a.href=target;return a;};
const start=()=>{
 if(config?.regional&&new URLSearchParams(location.search).get('from')!=='knee')return;
 document.body.dataset.knee272='';
 const main=document.querySelector('main');if(!main)return;
 if(page==='knee-mri')return; // The existing three-plane real MRI viewer remains the primary content.
 if(page==='knee-sif'){
  const root=document.querySelector('#local271'),photos=document.querySelector('#photos271'),compare=document.querySelector('#compare271'),topics=document.querySelector('#topics271');
  if(photos&&compare){root.insertBefore(photos,compare);compare.insertAdjacentHTML('beforebegin','<h2 class="k272-heading">Кратко по подкатегориям</h2>');}
  const nav=root?.querySelector('nav');if(nav){nav.replaceChildren(link('Реальные PD FS','#photos271'),link('SIFK / SIF-ON','#compare271'),link('Описание','#topics271'));}
  if(topics){for(const c of topics.querySelectorAll(':scope > article')){const d=el('details',null,'k272-topic'),s=el('summary',c.querySelector('h3')?.textContent||'Признаки');c.querySelector('h3')?.remove();d.append(s,...c.childNodes);c.replaceWith(d);}}
  return;
 }
 if(page==='knee'){
  const gallery=document.querySelector('.m266');if(!gallery)return;
  const nav=el('nav',null,'k272-nav');nav.setAttribute('aria-label','Быстрый переход');nav.append(link('Реальные снимки','#cases266-title'),link('Краткие признаки','#notes272'),link('3D-модель','knee-model.html'));gallery.before(nav);
  const section=el('section',null,'k272-notes');section.id='notes272';section.append(el('h2','Кратко по подкатегориям'));
  for(const [t,x]of [['Разрыв','Выход линии к поверхности или дефект ткани. Указать рог / тело, форму и поверхности. Повышенный внутрименисковый сигнал без выхода не равен разрыву.'],['Корни / экструзия','Проверить оба корня в двух плоскостях, радиальный дефект и ghost sign. Экструзия — отдельный признак, а не доказательство разрыва корня.'],['Лоскут / смещение','Найти дефект и проследить лоскут в другой плоскости. Выраженное смещение не обязательно; при его наличии указать положение фрагмента.'],['После операции','Учитывать резекцию / шов и срок. Сигнал в зоне шва сам по себе не доказывает повторный разрыв.']])section.append(note(t,x));
  gallery.after(section);return;
 }
 if(!config)return;
 const shell=el('section',null,'k272');shell.setAttribute('aria-label',config.title);
 if(config.model)shell.append(el('h2',config.title));
 const nav=el('nav',null,'k272-nav');nav.setAttribute('aria-label','Быстрый переход');nav.append(link('Снимки','#photos272'),link('Краткие признаки','#notes272'),link(config.model?'3D / анатомия':'Подробный справочник','#reference272'));shell.append(nav);
 if(page==='patellofemoral')nav.prepend(link('Надколенник · Insall–Salvati, Wiberg, Saupe','patella-atlas.html'));
 const photos=el('section');photos.id='photos272';photos.append(el('h2','Реальные МРТ · PD FS'));
 const filters=el('div',null,'k272-filters');filters.setAttribute('aria-label','Фильтр последовательностей');const count=el('p',null,'k272-hint');count.setAttribute('role','status');const cards=[];
 for(const [key,title]of [['all','Все примеры'],['pd','С PD FS']]){const b=el('button',title);b.type='button';b.dataset.filter272=key;b.setAttribute('aria-pressed',String(key==='all'));b.onclick=()=>{for(const {c,node}of cards)node.hidden=key==='pd'&&(!c.sequence.includes('PD FS')||c.sequence.includes('не PD FS'));filters.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));count.textContent=cards.filter(x=>!x.node.hidden).length+' примеров';};filters.append(b);}photos.append(filters,count);
 for(const c of config.photos){
  const card=el('article',null,'k272-case');card.id='case272-'+c.id;
  card.append(el('h3',c.title),el('p',c.sequence,'k272-sequence'));
  const boxes=panelLayouts[c.file]||[null];
  boxes.forEach((box,index)=>{
   const figure=el('figure'),button=el('button',null,'k272-image');button.type='button';
   const label=boxes.length>1?' · кадр '+String.fromCharCode(65+index):'';
   button.setAttribute('aria-label','Увеличить: '+c.title+label);
   button.append(panelImage(c,box));button.onclick=()=>openImage({...c,box,label},button);
   figure.append(button,el('figcaption',(c.source==='chien'?`Chien et al., 2020 · рис. ${c.figure} · CC BY-NC-ND 4.0`:c.source==='synovitis'?`Hindsø et al., 2024 · рис. 2 · CC BY 4.0`:`Perdikakis & Skiadas, 2013 · рис. ${c.figure} · CC BY-NC 2.0`)+label));card.append(figure);
  });card.append(el('p',c.sign));
  if(c.trap)card.append(el('p',c.trap,'k272-trap'));photos.append(card);cards.push({c,node:card});
 }count.textContent=cards.length+' примеров';shell.append(photos);
 const notes=el('section',null,'k272-notes');notes.id='notes272';notes.append(el('h2','Кратко по подкатегориям'));for(const g of config.groups)notes.append(note(g.title,g.text));shell.append(notes);
 const sources=el('details',null,'k272-sources');sources.append(el('summary','Источники реальных снимков'),el('p','Оригинальные рисунки сохранены без изменения анатомии и стрелок. Пояснения добавлены отдельно. Учебное некоммерческое использование; каждый пример показывает отдельную находку и не охватывает весь спектр патологии.'));
 if(config.photos.some(c=>c.source==='chien'))sources.append(link('Chien A et al. Magnetic resonance imaging of the knee. 2020. CC BY-NC-ND 4.0.','https://pmc.ncbi.nlm.nih.gov/articles/PMC7571514/'));
 if(config.photos.some(c=>c.source==='cysts'))sources.append(link('Perdikakis E, Skiadas V. MRI characteristics of cysts and cyst-like lesions in and around the knee. 2013.','https://pmc.ncbi.nlm.nih.gov/articles/PMC3675245/'));if(config.photos.some(c=>c.source==='synovitis'))sources.append(link('Hindsø L et al. Reduction in Synovitis Following Genicular Artery Embolization. Diagnostics. 2024. CC BY 4.0.','https://pmc.ncbi.nlm.nih.gov/articles/PMC11592601/'));shell.append(sources);
 if(config.model){shell.style.maxWidth='1100px';main.before(shell);main.id='reference272';}
 else{
  const old=el('details',null,'k272-reference');old.id='reference272';old.append(el('summary','Подробнее: схемы, измерения, протокол и описание'));
  const heading=main.querySelector('h1');const lead=main.querySelector('.lead');
  const topNode=n=>{if(!n)return null;while(n.parentElement&&n.parentElement!==main)n=n.parentElement;return n;};
  const preserve=new Set([topNode(heading),topNode(lead)]);
  // Preserve every original node, listener and identifier for search links and report tools.
  for(const node of [...main.childNodes])if(!preserve.has(node))old.append(node);
  main.append(shell,old);
 }
 const reveal=()=>{const q=new URLSearchParams(location.search);if([...q.keys()].some(k=>k!=='from'&&k!=='case272')){const d=document.querySelector('.k272-reference');if(d)d.open=true;}const id=q.get('case272');if(id){const c=document.getElementById('case272-'+id);c?.scrollIntoView();}if(location.hash){const n=document.getElementById(decodeURIComponent(location.hash.slice(1)));for(let e=n;e;e=e.parentElement)if(e.tagName==='DETAILS')e.open=true;}};
 document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a){const n=document.getElementById(a.hash.slice(1));for(let x=n;x;x=x.parentElement)if(x.tagName==='DETAILS')x.open=true;}});window.addEventListener('hashchange',reveal);reveal();
};
function note(title,text){const d=el('details',null,'k272-topic');d.append(el('summary',title),el('p',text));d.open=true;return d;}
function panelImage(c,box){
 const frame=el('span',null,'k273-panel'),img=el('img');img.src=c.file;img.alt=c.title+(c.label||'');img.loading='eager';frame.append(img);
 if(box){const [x,y,w,h]=box;frame.dataset.panel=box.join(',');frame.style.aspectRatio=w+'/'+h;
 const position=()=>{img.style.width=(img.naturalWidth/w*100)+'%';img.style.height='auto';img.style.left=(-x/w*100)+'%';img.style.top=(-y/h*100)+'%';};
 img.addEventListener('load',position,{once:true});if(img.complete&&img.naturalWidth)position();
 }else frame.classList.add('k273-whole');return frame;
}
let dialog,zoomImage,zoomRange,lastFocus;
function openImage(c,button){
 if(!dialog){dialog=el('dialog',null,'k272-zoom');dialog.setAttribute('aria-label','Увеличенный МР-снимок');const close=el('button','Закрыть ×');close.type='button';close.onclick=()=>dialog.close();const title=el('h2');title.id='zoomTitle272';dialog.setAttribute('aria-labelledby',title.id);const viewport=el('div',null,'k272-zoomviewport');zoomImage=el('div',null,'k273-zoomframe');viewport.append(zoomImage);const label=el('label','Масштаб ');zoomRange=el('input');zoomRange.type='range';zoomRange.min=100;zoomRange.max=400;zoomRange.step=25;zoomRange.setAttribute('aria-label','Масштаб изображения');zoomRange.oninput=()=>zoomImage.style.width=zoomRange.value+'%';label.append(zoomRange);dialog.append(close,title,label,viewport);dialog.addEventListener('close',()=>lastFocus?.focus());document.body.append(dialog);}
 lastFocus=button;dialog.querySelector('h2').textContent=c.title+(c.label||'')+' · '+c.sequence;zoomImage.replaceChildren(panelImage(c,c.box));zoomRange.value=100;zoomImage.style.width='100%';dialog.showModal();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
