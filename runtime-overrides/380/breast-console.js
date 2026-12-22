import {entry,topicFor} from './breast-atlas.js';
import {gallery as comparisonFrames} from './comparison-frames.js';
import {diagnostic,fromGallery} from './diagnostic-pairs.js';
import {review as foldCase, following, revealReview} from './clinical-review.js';
import {cases} from './breast-quick.js';
import {catalog} from './search252-catalog.js';
import {favoriteButton,rememberCase} from './personal252.js';

import {switcher} from './visual-links.js';

// Reuse the two anatomical outlines from case-schemes341. No patient coordinates.
function breastDiagram(plate){
 const img=plate?.querySelector('img'),caption=plate?.querySelector('figcaption');
 if(!img||!caption||plate.querySelector('atlas-switch'))return;
 const src=img.getAttribute('src'),alt=img.alt;
 if(!/^case-schemes341\/breast-(case|implant|pattern)-[\w-]+\.svg$/.test(src))return;
 const implant=src.includes('implant-'),pattern=src.includes('pattern-');
 const variant=/folds|bpe|fgt/.test(src);
 const labels=implant?['Капсула','Оболочка']:['Грудная стенка','Контур железы','Сосок'];
 const colors=implant?['#71c9bb','#d0dfe3']:['#87a8b6','#8cc6c0','#dda996'];
 const notes=implant?['Наружный контур · фиброзная капсула','Внутренний контур · оболочка импланта']:
  ['Задняя граница · грудная стенка','Наружный контур молочной железы','Передний ориентир · сосок'];
 const base=implant?[
  '<ellipse cx="280" cy="226" rx="191" ry="142" fill="#213d49"/>',
  '<ellipse cx="280" cy="226" rx="169" ry="122" fill="#647b95"/>'
 ]:pattern?[
  '<path d="M105 75 L105 370" fill="none"/>',
  '<path d="M110 85 C235 62 348 95 412 180 L463 216 L473 230 L453 241 L417 263 C347 354 234 383 110 361Z" fill="#284a50"/>',
  '<circle cx="450" cy="230" r="9" fill="#dda996"/>'
 ]:[
  '<path d="M25 15V99" fill="none"/>',
  '<path d="M25 18 Q110 5 154 44 L174 57 154 69 Q110 110 25 95Z" fill="#23434b"/>',
  '<circle cx="174" cy="57" r="3" fill="#dda996"/>'
 ];
 const large=implant||pattern;
 const note=el('small'),legend=el('div');
 legend.style.cssText='display:flex;flex-wrap:wrap;gap:4px;margin-block:4px';
 const choose=i=>{
  const paths=base.map((shape,k)=>'<g stroke="'+colors[k]+'" stroke-width="'+((i===k?4:1)*(large?3:1))+'" opacity="'+(i===k?1:.64)+'">'+shape+'</g>');
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 '+(large?'560 450':'200 125')+'">'+paths.join('')+'</svg>';
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  note.textContent=img.alt=notes[i]+' · учебная схема нормы';
  note.style.color=colors[i];
  [...legend.children].forEach((b,k)=>{b.setAttribute('aria-pressed',String(i===k));b.style.borderColor=i===k?colors[k]:'transparent'});
 };
 labels.forEach((text,i)=>{
  const b=action(text,()=>choose(i));
  b.style.cssText='min-height:42px;flex:1 1 74px;font:600 13px system-ui;background:#102633;border:2px solid transparent;border-radius:9px;padding:4px;color:'+colors[i];
  legend.append(b);
 });
 const bar=switcher([implant?'Целый имплант':'Норма',variant?'Вариант':'Схема случая'],1,i=>{
  note.hidden=!!i;legend.style.display=i?'none':'flex';caption.hidden=!i;
  if(i){img.setAttribute('src',src);img.alt=alt}else choose(implant?0:2);
 });
 img.before(bar);img.after(legend,note);
}

const byId=id=>document.getElementById(id);
function el(tag,text,cls){
 const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;
}
function action(text,fn){
 const b=el('button',text);b.type='button';b.onclick=fn;return b;
}
function link(text,url){
 const a=el('a',text);a.href=url;return a;
}
// [horizontal origin %, vertical origin %, magnification relative to fit].
// null retains an entire panel, bilateral overview or already cropped detail.
const views={
 fibroadenoma:[[2,61,2.1],[1,59,2],[1,63,2.06],[1,62,2]],
 'invasive-mass':[[99,54,1.94],[99,54,1.95],[98,54,2.05],[99,53,1.98]],
 'segmental-dcis':[[46,60,1.18]],
 'linear-idc':[[5,50,1.48],[1,44,1.88],[1,45,1.86]],
 'clumped-ilc':[[68,46,1.42],[76,47,1.78],[75,46,1.76]],
 'linear-inflammation':[[29,43,1.47],[24,43,1.8],[24,42,1.77]],
 seroma:[[39,54,1.27],[40,51,1.24],[42,50,1.19],[44,54,1.18]],
 scar:[[0,49,1.95],[0,51,1.92]],radiation:[null,null],
 'fat-necrosis':[[11,32,1.8],[11,32,1.78],[10,31,1.76]],
 'enhancing-fat-necrosis':[[70,39,1.46],[70,39,1.44],[70,39,1.42]],
 recurrence:[[58,71,1.33],[55,71,1.31],[52,70,1.3]],
 'implant-folds':[null],'implant-intracapsular':[[95,67,1.78]],
 'implant-extracapsular':[[56,70,1.06]],'implant-seroma':[null],
 extent:[null,null],nipple:[null,null],skin:[null,null,null],posterior:[null,null,null],
 nodes:[[99,51,1.77],[97,42,1.73],[98,42,1.72],null],
 complete:[[97,55,1.91],[97,55,1.91]],partial:[[7,50,1.86],[7,50,1.86],[7,50,1.86]],
 'residual-dcis':[[90,33,1.8],[91,33,1.8],[91,33,1.8]],
 'false-residual':[[99,51,1.85],[99,51,1.85],[99,51,1.85]],
 papilloma:[[45,70,1.25],[45,72,1.23]],adenosis:[[100,66,1.87],[100,66,1.87],[100,66,1.87]],
 abscess:[[27,35,1.7],[27,35,1.69],[27,35,1.68]],'rim-cancer':[[55,41,1.37]],
 cysts:[null,null],'follow-up':[null],biopsy:[null,null],cancer:[[0,39,1.45]],
 levels:[null,null,null,null],fgt:[null,null,null,null]
};
const prompts={
 cysts:['Сопоставьте T2 и T1 после контраста','Оцените содержимое и стенки','Сравнивайте одни и те же участки'],
 'follow-up':['Оцените форму и контур','Учтите возраст и внутреннее усиление','Не ориентируйтесь только на диаметр'],
 biopsy:['Проследите весь контур','Сопоставьте две плоскости','Один срез может быть обманчив'],
 cancer:['Опишите форму образования','Оцените края и внутреннюю структуру','Разделите оценку и гистологию']
};
function brief(items){
 const box=el('div','','bBrief');
 items.forEach((v,i)=>{
  const line=el('div');line.append(el('b',['Признак ','Отличие ','Ловушка '][i]),v);box.append(line);
 });return box;
}
function viewer(id,grid){
 const figures=grid.matches('figure')?[grid]:[...grid.querySelectorAll('figure')];
 const key='breastFrame:'+id;
 let index=0,full=false;
 try{index=Number(sessionStorage.getItem(key))||0}catch{}
 // Apply the preview once. Later visits restore the last frame as usual.
 if(location.hash==='#'+id){
  const u=new URL(location.href),n=Number(u.searchParams.get('quickPhoto'));
  if(Number.isInteger(n)&&n>=1&&n<=figures.length){
   index=n-1;
   u.searchParams.delete('quickPhoto');
   history.replaceState(history.state,'',u);
  }
 }
 if(!figures[index])index=0;
 const tools=el('div','','bTools'),count=el('span'),toggle=action('',()=>{full=!full;paint()});
 const caption=action('Подпись',()=>{caption.setAttribute('aria-expanded',String(caption.getAttribute('aria-expanded')!=='true'));paint()});
 caption.setAttribute('aria-expanded','false');
 const step=d=>{index=(index+d+figures.length)%figures.length;full=false;paint()};
 if(figures.length>1)tools.append(action('‹',()=>step(-1)),count,action('›',()=>step(1)));
 tools.append(toggle,caption);
 grid.classList.add('bViewer');grid.after(tools);
 function paint(){
  figures.forEach((f,i)=>{
   f.hidden=i!==index;
   if(f.hidden)return;
   const img=f.querySelector('img'),p=views[id][i];
   img.loading='eager';
   if(p){
    // Use the fitted image, excluding letterboxing on wide displays.
    const orient=()=>{
     if(!img.naturalWidth||!img.clientWidth)return;
     const w=img.clientWidth,h=img.clientHeight;
     const fit=Math.min(w/img.naturalWidth,h/img.naturalHeight);
     const x=w/2+(p[0]/100-.5)*fit*img.naturalWidth;
     const y=h/2+(p[1]/100-.5)*fit*img.naturalHeight;
     img.style.transformOrigin=x+'px '+y+'px';
    };
    img.onload=orient;orient();
   }
   img.style.transform=p&&!full?'scale('+p[2]+')':'none';
   toggle.hidden=!p;toggle.textContent=full?'Приблизить область':'Весь кадр';
   count.textContent=(i+1)+'/'+figures.length;
   f.querySelector('figcaption').hidden=caption.getAttribute('aria-expanded')!=='true';
  });
  try{sessionStorage.setItem(key,index)}catch{}
 }
 figures.forEach((f,i)=>{
  const a=f.querySelector('a');
  a.classList.add('bWindow');
  const label=a.getAttribute('aria-label')?.replace(/^[^.]+\. /,'').split('. ')[0]||'';
  if(label)a.after(el('small',label,'bLabel'));
  if(f.id&&f!==grid)f.dataset.index=i;
 });
 new ResizeObserver(paint).observe(grid);
 paint();
 return target=>{const i=figures.indexOf(target);if(i>=0){index=i;full=false;paint()}};
}
const fields={
 implants:'Сторона __. Оболочка __. Капсула __. Силикон вне капсулы __. Жидкость __.',
 staging:'Сторона __. Локализация __. Размеры __ мм. Общая протяжённость __ мм. Сосок, кожа, грудная стенка __. Лимфоузлы __.',
 response:'Сторона __. Ложе __. Даты сравнения __. Размеры до и после __ мм. Остаточное усиление __. Лимфоузлы __.',
 postop:'Сторона __. Операция и сроки __. Ложе __. Размеры __ мм. Усиление __. Динамика __.',
 bpe:'Количество фиброгландулярной ткани __. Фоновое усиление __. Симметричность __.'
};
function template(node,page){
 const value=(fields[page]||'Сторона __. Локализация по часам __. От соска __ мм. Размеры __ мм. Морфология __. Распределение и характер усиления __. Динамика __.')+'\nЗаключение __.';
 const area=el('textarea'),status=el('span'),box=el('div','','atlasCopy');
 area.readOnly=true;area.hidden=true;area.value=value;area.setAttribute('aria-label','Пустой шаблон');
 box.append(action('Скопировать пустой шаблон',async()=>{
  try{await navigator.clipboard.writeText(value);status.textContent='Скопировано'}
  catch{area.hidden=false;area.focus();area.select()}
 }),status,area);node.append(box);
}
const viewers=new Map();
for(const id of Object.keys(views)){
 const card=byId(id);if(!card)continue;
 const c=cases[id],bpe=c?.page==='bpe',birads=!!prompts[id];
 const grid=bpe?card.querySelector('.bpe-grid'):byId(id+'-images');
 if(!grid)continue;
 const nav=card.querySelector('.breast-card-jumps')||el('nav','','breast-card-jumps');
 card.classList.add('bCase');
 const report=byId(bpe?'report-bpe':id+'-report');
 if(bpe){grid.before(nav);nav.append(link('Снимки','#'+id),link('Описание','#report-bpe'))}
 else [...nav.children].forEach((a,i)=>a.textContent=['Снимки','Схема',birads?'Описание и заключение':'Описание'][i]);
 nav.before(brief(prompts[id]||[c.sign,c.diff,c.trap]));
 viewers.set(card,viewer(id,grid));
 const comparisonKey=topicFor(id);
 if(birads)entry(card.querySelector('.case-answer summary'),comparisonKey);
 else if(comparisonKey)entry(nav,comparisonKey);
 if(!birads&&c)diagnostic(card,{noPair:c.page==='staging',...fromGallery(comparisonFrames.breast[c.peer],c.diff,c.trap),caseId:id,sign:c.sign,peerSign:cases[c.peer]?.sign});
 const tools=grid.nextElementSibling;
 if(birads){
  const scheme=byId(id+'-scheme');
  scheme.hidden=true;
  const show=()=>{scheme.hidden=false;breastDiagram(scheme)};
  nav.children[1].addEventListener('click',show);
  nav.children[2].addEventListener('click',()=>{show();report.closest('details').open=true});
  card.querySelector('.case-answer').addEventListener('toggle',event=>{if(event.target.open)show()});
 }
 if(!birads){
  const peer=cases[c.peer],compare=el('div','','bCompare');
  compare.append(link((c.page==='staging'?'По теме · ':'С чем перепутать? · ')+peer.title,peer.url),el('small','Другой пример · '+peer.sign));
  if(id==='adenosis'||id==='fibroadenoma'||id==='invasive-mass'){
   const training=id==='adenosis'?link('Как читать цветовую карту','breast-station.html#map'):link('Сопоставить ДВИ и ИКД',id==='fibroadenoma'?'breast-station.html?example=2#dwi':'breast-station.html#dwi');
   training.style.gridColumn='1/-1';compare.append(training);
  }
  const plate=card.querySelector('.case-scheme,.breast-case-scheme,[id$="-scheme"]');
  (plate||tools).after(compare);
  const review=card.querySelector(".case-review");
  if(review){review.id||=id+"-review";compare.append(link("Разбор","#"+review.id))}
  nav.append(action('Отличия',()=>{revealReview(compare);compare.scrollIntoView({block:'center'})}));
  if(id==='segmental-dcis')compare.append(link('BI-RADS 4 · другие примеры','breast-birads.html#biopsy'));
  if(id==='adenosis')compare.append(link('BI-RADS 5 · другие примеры','breast-birads.html#cancer'));
  const entry=catalog.find(e=>e.url===c.url);
  if(entry)compare.append(favoriteButton(entry));
 }
 if(!bpe){
  new ResizeObserver(()=>card.style.setProperty('--b-offset',nav.offsetHeight+6+'px')).observe(nav);
  const conclusion=[...report.querySelectorAll('p')].find(p=>p.textContent.trim().startsWith('Заключение'));
  if(conclusion&&!birads)nav.append(action('Заключение',()=>{revealReview(conclusion);conclusion.scrollIntoView({block:'center'})}));
  if(!birads)template(report,c?.page);
 }
 if(!birads){
  const plate=card.querySelector('.case-scheme,.breast-case-scheme,[id$="-scheme"]');
  breastDiagram(plate);
  if(plate)foldCase(card,plate,following(plate),id);
 }
}
if(byId('report-bpe'))template(byId('report-bpe'),'bpe');
function restore(){
 const target=byId(location.hash.slice(1));if(!target)return;
 // Building the viewers changes the height above standalone reports.
 if(['category3-example','bpe-birads4','postop-birads4','report-bpe','postop-report'].includes(target.id)){
  requestAnimationFrame(()=>{
   if(location.hash==='#'+target.id)target.scrollIntoView({block:target.matches('blockquote')?'center':'start',behavior:'instant'});
  });
  return;
 }
 const card=target.closest('.bCase');if(!card)return;
 revealReview(target);viewers.get(card)?.(target);
 const entry=catalog.find(e=>e.url===cases[card.id]?.url);
 if(entry)rememberCase(entry.id);
 if(target.id.endsWith('-scheme'))target.hidden=false;
 if(target.closest('.case-answer'))target.closest('.case-answer').open=true;
 if(target===card&&byId('biMode'))byId('biMode').scrollIntoView({block:'start',behavior:'instant'});else target.scrollIntoView();
}
window.addEventListener('hashchange',restore);
restore();
