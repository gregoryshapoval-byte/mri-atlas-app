import {palette,mark,focusView} from './visual-links.js';
import {meniscalLandmarks} from './knee-meniscal-anatomy.js';

// The figure is illustrative. Only the links below use source frame coordinates.
const {main:mint,secondary:gold,other:lilac,defect:rose}=palette, blue='#86caff';
const band=(d,c,w=7,dash='')=>`<path d="${d}" stroke="#081523" stroke-width="${w+3}" stroke-dasharray="${dash}"/><path d="${d}" stroke="${c}" stroke-width="${w}" stroke-dasharray="${dash}"/>`;
const bone=d=>`<path d="${d}" fill="url(#BONE)" stroke="#859aab" stroke-width="1.6"/>`;
const tissue=d=>`<path d="${d}" fill="url(#HORN)" stroke="#bce9f3" stroke-width="2"/>`;
const label=(x,y,t)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="#ecf6ff" font-size="15">${t}</text>`;
const side=bone('M30 12H210Q241 92 163 117Q111 132 48 94Z')+bone('M31 174Q150 169 213 181L197 234H38Z')+
 tissue('M58 159Q128 147 187 107Q210 115 205 162Q148 166 58 159Z')+
 label(113,64,'Бедро')+label(122,208,'Плато')+label(157,153,'Рог');
const plates=[
 {title:'RAMP · задний рог',view:'Сагиттально · справа кзади',art:side,items:[
 [mint,'Верхнее менискокапсулярное прикрепление','M190 110Q222 91 234 64',218,90,286,38,39415],
 [gold,'Задняя менискотибиальная связка','M199 158Q225 165 212 186',216,175,288,201,39416],
 [lilac,'Задняя капсула','M233 36Q255 124 236 191',244,122,308,115,'Проследите её позади заднего рога. Между капсулой и рогом бывает небольшой заворот с жидкостью.'],
 ],hint:'Сверху проследите переход в капсулу, снизу — к краю плато. При разрыве ищите место, где теряется непрерывность.'},
 {title:'ZIP · задний рог',view:'Сагиттально · справа кзади',art:side,items:[
 [lilac,'Задняя менискобедренная связка Врисберга','M197 128Q226 117 230 89T226 43',229,66,299,38,1707],
 [mint,'Менискокапсулярное прикрепление','M205 144Q248 134 253 98',243,123,307,115,'Вне подколенной щели задняя периферия связана с капсулой. При ZIP проследите продольную линию в ткани рога вдоль прикрепления Врисберга.'],
 [gold,'Заднелатеральная менискотибиальная связка','M201 159L216 182',210,174,291,203,39417]
 ],hint:'В норме между связкой Врисберга и рогом возможна короткая псевдощель. Проследите её до слияния связки с мениском. Ход связки показан в проекции.'},
 {title:'Хамфри и Врисберг',view:'Сзади · слева латерально',art:
 bone('M22 18H130L118 82Q92 136 42 100Q20 78 22 18Z')+bone('M211 18H325Q327 112 259 108Q212 100 211 18Z')+
 bone('M34 185Q168 163 306 185L296 225H48Z')+tissue('M24 144Q87 133 145 167L34 171Z')+label(77,160,'Латер.')+label(268,50,'Медиал.'),
 items:[
 [blue,'Задняя крестообразная связка','M172 178Q160 120 212 65',171,139,220,210,'Ориентир в межмыщелковой вырезке. Сагиттально найдите связку и проследите соседние тонкие тяжи до латерального мениска.',18],
 [gold,'Передняя менискобедренная связка Хамфри','M115 153Q160 81 211 86',148,111,89,52,1706,6,'5 5'],
 [lilac,'Задняя менискобедренная связка Врисберга','M109 145Q194 146 218 49',198,96,287,145,1707]
 ],hint:'Обе идут от заднего рога латерального мениска к медиальному мыщелку бедра. Хамфри проходит спереди от крестообразной связки (пунктир), Врисберга — сзади. Варианты с одной связкой обычны.'},
 {title:'Подколенная щель',view:'Косая проекция · справа кзади',art:
 bone('M16 181L235 186L218 228H26Z')+bone('M260 198Q288 178 316 200L309 232H274Z')+
 tissue('M20 121Q114 84 245 118L239 145Q142 123 26 152Z')+label(75,126,'Мениск')+label(287,222,'МБК'),
 items:[
 [blue,'Сухожилие подколенной мышцы','M71 39Q117 66 137 117T225 174',97,59,39,33,'Нормальная щель для сухожилия прерывает сплошное прикрепление мениска к капсуле. Проследите сухожилие на аксиальных кадрах.',16],
 [mint,'Передненижний подколенно-менисковый пучок','M65 136Q105 159 149 137',99,145,66,198,39412],
 [gold,'Задневерхний подколенно-менисковый пучок','M122 88Q168 70 206 110',172,89,169,32,39413],
 [lilac,'Задненижний подколенно-менисковый пучок','M224 136Q215 162 178 155',215,151,284,100,39414],
 [rose,'Менискомалоберцовый пучок','M239 138L277 197',256,166,317,150,'Вариабельное соединение с областью головки малоберцовой кости (МБК). Его изолированное отсутствие на срезе не доказывает разрыв.'],
 [blue,'Подколенно-малоберцовая связка','M215 172L291 194',242,180,189,213,'Соединяет область мышечно-сухожильного перехода подколенной мышцы с головкой малоберцовой кости. Соседний ориентир, не пучок мениска.']
 ],hint:'МБК — малоберцовая кость. Пучки показаны в развёртке. Не ожидайте увидеть их вместе на одном срезе. Жидкость вокруг сухожилия сама по себе не доказывает повреждение.'},
 {title:'Медиальная сторона',view:'Коронально · справа медиально',art:side.replace('>Рог<','>Тело<'),items:[
 [mint,'Менискобедренная часть глубокой медиальной коллатеральной связки','M204 44Q212 83 202 121',208,72,285,30,'От медиального мыщелка бедра к периферии тела медиального мениска. Не путать со связками Хамфри и Врисберга.'],
 [gold,'Менискотибиальная часть глубокой медиальной коллатеральной связки','M204 155L209 187',207,169,293,211,'Короткая нижняя часть прикрепляется у края медиального плато. Ищите локальный дефект и нарушение непрерывности.'],
 [blue,'Поверхностная медиальная коллатеральная связка','M225 34Q255 121 229 222',242,118,309,104,'Лежит поверхностнее глубокой части и продолжается дистальнее суставной щели. Проследите по корональной серии.',12],
 [lilac,'Задняя косая связка · проекция','M214 66Q222 139 257 185',242,165,310,157,'Укрепляет заднемедиальную капсулу, связана с сухожилием полуперепончатой мышцы. Расположена кзади от плоскости тела мениска.',5,'4 5']
 ],hint:'Разделяйте прикрепления тела медиального мениска и заднего рога. Для RAMP сместитесь кзади и перейдите на сагиттальную серию.'},
 {title:'Передние рога и корни',view:'Вид сверху · вверху кпереди',art:
 bone('M27 121Q18 19 153 40L186 40Q313 20 311 120Q313 217 174 194Q31 228 27 121Z')+
 tissue('M134 62C18 27 16 206 139 177L126 155C49 171 53 73 128 84Z')+
 tissue('M202 57C323 31 330 210 197 178L207 160C287 151 289 78 211 75Z')+label(100,125,'Латер.')+label(241,125,'Медиал.'),
 items:[
 [mint,'Поперечная связка колена','M116 69Q165 26 218 65',164,46,164,18,39411],
 [gold,'Передний и задний корни латерального мениска','M127 74L148 85M128 165L153 152',141,82,60,21,'Ищите оба прикрепления к плато отдельно. Спереди различайте поперечную связку и волокна передней крестообразной связки.'],
 [lilac,'Передний и задний корни медиального мениска','M206 66L190 58M204 170L177 180',190,175,250,219,'Корни фиксируют мениск к плато. Дефект корня и разрыв периферического прикрепления заднего рога оценивают отдельно.'],
 [blue,'Латеральная менискотибиальная связка','M49 89Q37 109 44 131',43,108,17,159,'Фиксирует периферию латерального мениска к плато. В области подколенной щели прикрепление прерывается.']
 ],hint:'Короткая линия у переднего рога может соответствовать месту прикрепления поперечной связки. На аксиальных срезах ищите её продолжение ко второму мениску.'}
];
function element(tag,text,cls){
 const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;
}
// Schematic paths refer to the illustrated horn only, never to MRI pixel coordinates.
const defects=[
 ['M191 104Q208 121 208 151','Повреждение на границе заднего рога и капсулы.'],
 ['M176 114L179 138','Линия открывается к бедренной поверхности.'],
 ['M177 162L181 141','Нижняя линия выходит к плато. Верхняя поверхность сохранена.'],
 ['M183 162L185 140M203 176L219 163','Нижний дефект и перерыв менискотибиального прикрепления.'],
 ['M178 113L181 161','Линия соединяет обе суставные поверхности.'],
 ['M163 123L166 161M186 109L191 161','Два периферических дефекта.'],
 ['M190 105Q207 112 209 128','Повреждение верхнего менискокапсулярного прикрепления.'],
 ['M191 104Q208 121 208 151','Зона менискокапсулярного дефекта. Тип не уточняется.'],
 ['', '']
];
export function attachmentCard(id,review){
 const start=Number(id==='zip-lateral');
 const box=element('div',null,'ka-atlas');
 const choice=element('select');
 defects.forEach((_,i)=>choice.add(new Option(String(i))));
 choice.selectedIndex=variants.find(v=>v[0]===id)?.[2]??0;
 atlas(box,start,choice,review);
 return box;
}
// A separate normal PD slice, never a mark transferred onto a clinical example.
let pdData,pdLabels;
async function preview(container,item,color,number){
 const target=(item.expected||item.original).find(([series])=>series===653);
 if(!target)return;
 try{
  pdData??=fetch('knee-mri-data.json').then(r=>r.json());
  const frame=(await pdData).series.find(s=>s.id==='653-contraste_dp').frames.find(f=>f.sourceFrame===target[1]);
  if(!frame)return;
  let [,,x,y]=target;
  if(item.original){
   pdLabels??=fetch('knee-mri-labels.json').then(r=>r.json());
   const point=(await pdLabels).slices[frame.annotation]?.points?.find(p=>p.structure===item.id);
   if(!point)return;
   x=point.x;y=point.y;
  }
  if(!container.isConnected||!(x>=0&&y>=0&&x<frame.width&&y<frame.height))return;
  const w=Math.min(frame.width,240),h=Math.min(frame.height,172);
  const left=Math.max(0,Math.min(frame.width-w,x-w/2)),top=Math.max(0,Math.min(frame.height-h,y-h/2));
  const tag=item.expected?'≈ Область поиска':'Метка атласа';
  container.innerHTML=`<svg viewBox="${left} ${top} ${w} ${h}" style="display:block;width:100%;border-radius:10px" role="img">
   <image href="${frame.src}" width="${frame.width}" height="${frame.height}"/>
   <circle cx="${x}" cy="${y}" r="10" stroke="#0a1421" stroke-width="3" fill="none"/>
   <circle cx="${x}" cy="${y}" r="10" stroke="${color}" stroke-width="2" fill="none" stroke-dasharray="${item.expected?'4 3':'none'}"/>
   <path d="M${x+8} ${y-8}l23 -23" stroke="${color}" stroke-width="2"/>
   <circle cx="${x+37}" cy="${y-37}" r="10" fill="${color}"/>
   <text x="${x+37}" y="${y-33}" fill="#071624" font-size="12" font-weight="bold" text-anchor="middle">${number}</text></svg>`;
  container.firstChild.setAttribute('aria-label',tag+' · '+item.name);
  const caption=element('small','Норма · сагиттальная PD · срез '+target[1]+' · '+tag);
  caption.style.color=color;container.prepend(caption);
 }catch{pdData=pdLabels=null}
}
function atlas(host,start,choice,review){
 const picker=element('select');picker.setAttribute('aria-label','Выберите область на схеме');
 plates.forEach((p,i)=>picker.add(new Option(p.title,i)));picker.value=start;
 const view=element('div',null,'ka-art'), rows=element('div',null,'ka-rows'), note=element('div',null,'ka-note');
 const orientation=element('p'), hint=element('p'), title=element('h3','Карта прикреплений');
 const sources=element('details');sources.innerHTML='<summary>Источники по анатомии</summary><p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7845568/">Grassi и соавт. · Подколенная щель</a></p><p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC8873958/">Медиальные структуры колена</a></p><p><a href="https://doi.org/10.1007/s00256-026-05281-5">Консенсус Общества скелетной радиологии · 2026</a></p>';
 const mode=element('div',null,'ka-mode'), keyText=element('p',null,'ka-finding');
 const buttons=['Норма','Разрыв'].map((name,i)=>{
  const button=element('button',name);button.type='button';button.onclick=()=>setMode(i);
  mode.append(button);return button;
 });
 host.append(title,picker,orientation,mode,view,keyText,hint,element('small','Нажмите на название, чтобы выделить структуру и открыть пояснение.'),rows,note,sources);
 function setMode(i){
  mode.hidden=Number(picker.value)!==start;
  const show=i===1&&!mode.hidden&&choice.value!=='8';
  if(choice.value==='8')mode.hidden=true;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  const [path,description]=start?['M189 117Q181 137 190 162','Условный продольный разрыв на поперечном сечении рога у прикрепления Врисберга. Глубина условна.']:defects[choice.selectedIndex];
  const overlay=view.querySelector('.ka-defect');
  overlay.innerHTML=show?band(path,rose,5):'';
  keyText.hidden=!show;
  keyText.textContent='Красным отмечен дефект. '+description;
 }
 choice.addEventListener('change',()=>{picker.value=start;draw();setMode(1)});
 function draw(){
  const p=plates[picker.value], key='ka'+start;
  orientation.textContent=p.view+' · условная схема';
  const lines=p.items.map(([color,name,d,x,y,u,v,ref,w,dash],i)=>
   `<g data-band="${i}">${band(d,color,w,dash)}</g>`).join('');
  const marks=p.items.map(([color,name,d,x,y,u,v],i)=>
   `<g data-pin="${i}"><path d="M${x} ${y}L${u} ${v}" stroke="${color}" stroke-width="1.7"/><circle cx="${x}" cy="${y}" r="3" fill="#091b2b" stroke="${color}"/><circle cx="${u}" cy="${v}" r="14" fill="${color}" stroke="#0f2436" stroke-width="2"/><text x="${u}" y="${v+5.7}" text-anchor="middle" fill="#091c2c" font-size="17" font-weight="800">${i+1}</text></g>`).join('');
  view.innerHTML=`<svg role="img" aria-label="${p.title}. ${p.view}" viewBox="0 0 340 248" fill="none" stroke-linecap="round" stroke-linejoin="round"><defs>
  <linearGradient id="${key}b" x2="0" y2="100%"><stop stop-color="#4c657a"/><stop offset="1" stop-color="#263749"/></linearGradient>
  <linearGradient id="${key}h" x2="0" y2="100%"><stop stop-color="#6497ae"/><stop offset="1" stop-color="#204668"/></linearGradient></defs>
  ${p.art.replaceAll('BONE',key+'b').replaceAll('HORN',key+'h')}${lines}<g class="ka-defect"></g>${marks}</svg>`;
  setMode(0);
  hint.textContent=p.hint;rows.replaceChildren();note.hidden=true;note.replaceChildren();
  p.items.forEach(([color,name,d,x,y,u,v,ref],i)=>{
   const b=element('button');b.type='button';b.style.setProperty('--key',color);
   b.append(element('b',String(i+1)),element('span',name));b.setAttribute('aria-pressed','false');
   b.onclick=()=>{
    const active=b.getAttribute('aria-pressed')!=='true';
    for(const child of rows.querySelectorAll('button'))child.setAttribute('aria-pressed',String(active&&child===b));
    view.querySelectorAll('[data-band],[data-pin]').forEach(g=>g.style.opacity=active&&Number(g.dataset.band??g.dataset.pin)!==i?'.28':'1');
    note.hidden=!active;note.replaceChildren();if(!active)return;
    const item=meniscalLandmarks.find(m=>m.id===ref);
    note.append(element('strong',name),element('p',item?.note||ref));
    if(item){
     note.append(element('small',item.expected?'≈ Область поиска на PD, без подтверждения отдельных волокон':'Исходные метки атласа · PD'));
     const nav=element('div',null,'ka-links');
     for(const [code,plane] of [[653,'Сагиттально'],[652,'Аксиально'],[654,'Коронально']]){
      const target=(item.original??item.expected).find(t=>t[0]===code);if(!target)continue;
      const link=element('a',plane);link.href='knee-mri.html?'+new URLSearchParams({series:code+'-contraste_dp',frame:target[1],structure:item.id,attachment:start,plate:picker.value,pin:i,example:choice.value});
      nav.append(link);
     }
     const window=element('div',null,'ka-reference');
     note.append(window,nav);preview(window,item,color,i+1);
    }
    b.after(note);
   };
   rows.append(b);
   for(const g of view.querySelectorAll('[data-pin="'+i+'"],[data-band="'+i+'"]')){
    mark(g,name,()=>{
     if(review)review.open=true;
     b.click();
     if(!note.hidden)focusView(note,color);
    });
   }
  });
 }
 picker.onchange=draw;draw();
 if(review){
  host.replaceChildren(mode,view);
  review.append(orientation,keyText,hint,rows,note,sources);
  setMode(1);
  return;
 }
 const query=new URLSearchParams(location.search);
 if(query.get('attachment')===String(start)&&plates[query.get('plate')]){
  picker.value=query.get('plate');draw();
  rows.querySelectorAll('button')[Number(query.get('pin'))]?.click();
  requestAnimationFrame(()=>host.scrollIntoView({block:'start'}));
 }
}
// Path, title, source, visual discriminator, centre and zoom. Each pair keeps its original arrows.

import {variants,attachmentId,attachmentURL} from './topic-routes23.js';
import {cases} from './meniscus266-data.js';
import {clinicalMeniscus,meniscus} from './knee-profiles.js';
import {frameNotes} from './meniscus-revision.js';
import {kneeFrameReport} from './knee-examples421.js';

function compare(root,start){
 if(!root)return;
 const pair=root.querySelector('.knee-ramp-pair');
 pair.classList.add('ka-pair');
 const rows=variants.filter(([id])=>attachmentId(id)===root.id);
 const query=new URLSearchParams(location.search);
 const choice=element('select');
 for(let i=0;i<9;i++)choice.add(new Option(String(i),i));
 const [normal,tear]=pair.querySelectorAll('figure');
 const norm=normal.querySelector('figcaption'), cap=tear.querySelector('figcaption');
 norm.textContent=start?'Прямая стрелка — короткая псевдощель. Наконечник — связка Врисберга, изогнутая стрелка — задний рог.':'Прямая стрелка — верхнее прикрепление, изогнутая — нижнее. Звёздочка — капсула. Контур рога ровный.';
 const credit=element('p',null,'ka-credit');pair.after(credit);
 function panel(fig,title){
  const button=fig.querySelector('button'),img=button.querySelector('img');
  const head=element('div',null,'ka-head'),tag=element('strong',title),seq=element('span'),toggle=element('button','Весь кадр');
  toggle.type='button';head.append(tag,seq,toggle);fig.prepend(head);
  let profile,full=false;
  function fit(){
   const w=button.clientWidth,h=button.clientHeight;
   if(!w||!h||!img.naturalWidth||!profile)return;
   const [x,y,z]=profile;
   const k=Math.min(w/img.naturalWidth,h/img.naturalHeight)*z;
   const offset=(v,n,c)=>Math.sign(.5-c)*Math.min(Math.max(0,(k*n-v)/2),Math.abs(.5-c)*k*n);
   img.style.transform=full?'none':`translate(${offset(w,img.naturalWidth,x)}px,${offset(h,img.naturalHeight,y)}px) scale(${z})`;
   toggle.textContent=full?'К области':'Весь кадр';
  }
  toggle.onclick=()=>{full=!full;fit()};
  img.onload=fit;new ResizeObserver(fit).observe(button);
  return (sequence,settings)=>{seq.textContent=sequence;profile=settings;full=false;fit()};
 }
 panel(normal,'Норма')(start?'PD':'PD FS',start?[.64,.48,1.24]:[.67,.52,1.12]);
 tear.style.order='-1';
 const set=panel(tear,'Пример'),pic=tear.querySelector('img');

 const more=element('details',null,'ka-more23');
 more.append(element('summary','Полный разбор · 1,5 Т и анатомия'));
 for(const node of [...root.children]){
  if(node.matches('summary,.knee-ramp-pair,.ka-credit'))continue;
  if(node.matches('.knee-ramp-reports')||node.querySelector('.knee-ramp-extra'))node.remove();
  else more.append(node);
 }
 const tabs=element('div',null,'ka-tabs23'),title=element('strong',null,'ka-title23');
 const description=element('div',null,'ka-text23'),controls=element('div',null,'ka-ctrl23');
 const back=element('button','‹'),next=element('button','›'),pos=element('span'),report=element('button','Описание и заключение','ka-axial');
 back.setAttribute('aria-label','Предыдущий кадр');next.setAttribute('aria-label','Следующий кадр');
 controls.append(back,pos,next);
 const box=element('section',null,'ka-atlas');
 pair.before(tabs,title);tear.append(controls);pair.after(report,description,box,credit,more);
 title.setAttribute('aria-live','polite');pos.setAttribute('aria-live','polite');
 root.querySelector('summary').textContent=start?'ZIP · латеральный мениск':'RAMP · типы по Greif';
 let c,selected,index;
 const buttons=rows.map(row=>{
  const b=element('button',row[1]);b.type='button';b.dataset.variant=row[0];
  b.onclick=()=>select(row,null,true);tabs.append(b);return b;
 });
 const saved=()=>{try{return JSON.parse(sessionStorage.getItem('attachment23:'+start))}catch{return null}};
 function select(row,frame,write){
  selected=row;
  const [id,label,example,diff]=row;
  const original=cases.find(t=>t.id===(id==='zip-taneja'?'zip-lateral':id));
  c=id==='zip-taneja'?original:clinicalMeniscus(original);
  index=frame!=null&&Number.isInteger(+frame)&&c.frames[+frame]?+frame:id==='ramp-type5'||id==='ramp-repair-followup'?1:0;
  choice.value=example;
  buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(rows[i]===row)));
  title.textContent=start?label+' · '+(id==='zip-taneja'?'Taneja':'Vanhoenacker'):id==='ramp'?'Обзор · заднее прикрепление':c.title;
  description.replaceChildren();
  for(const [key,text] of [['Признак',c.sign],['Отличие',diff],['Ловушка',c.trap]]){
   const line=element('p',text);line.prepend(element('b',key+' · '));description.append(line);
  }
  choice.dispatchEvent(new Event('change'));
  paint(write);
 }
 function paint(write){
  const [id,,,diff]=selected,f=c.frames[index],file=f.path||'meniscus266/'+f.file;
  pic.src=file;pic.alt=title.textContent+' · '+f.label;
  pic.parentElement.setAttribute('aria-label','Увеличить · '+pic.alt);
  cap.textContent=f.note||frameNotes[f.file]||f.label;
  set((index+1)+' / '+c.frames.length,meniscus[f.file.replace(/\.jpg$/,'')]);
  pos.textContent=f.label;back.disabled=index===0;next.disabled=index===c.frames.length-1;
  credit.textContent=(c.credit||c.source)+' · '+c.original+' · Норма и пример из разных исследований.';
  const source=element('a','Исходная иллюстрация');source.href=c.originalPath||'meniscus266/'+c.original;
  credit.append(' ',source);
  const post=id==='ramp-repair-followup';
  const pairData=id==='zip-taneja'?{
   id:'zip18-'+index,description:'На границе заднего рога латерального мениска и менискобедренной связки Врисберга прослеживается линейный дефект на сагиттальных и аксиальных изображениях.',
   conclusion:'МР-признаки периферического разрыва заднего рога латерального мениска типа ZIP.'
  }:kneeFrameReport(post?'post-ramp':'meniscus-'+id,{...f,file});
  root.report23={...pairData,comparisonId:start?'v221-zip':post?'post-ramp':'ramp',title:pic.alt,distinction:diff};
  root.dataset.current23=id;
  if(write){
   history.replaceState(history.state,'',attachmentURL(id,index));
   try{sessionStorage.setItem('attachment23:'+start,JSON.stringify([id,index]))}catch{}
  }
 }
 report.onclick=async()=>{const {openForms}=await import('./report-forms18.js');openForms([root.report23],report,root.report23.id)};
 const dialog=document.querySelector('#zoom266'),zoom=id=>dialog.querySelector('#'+id+'266');
 function syncZoom(){
  zoom('zoomTitle').textContent=pic.alt;zoom('zoomImage').src=pic.src;zoom('zoomImage').alt=pic.alt;
  zoom('zoomText').textContent=cap.textContent;zoom('position').textContent=(index+1)+' / '+c.frames.length;
  zoom('prev').disabled=back.disabled;zoom('next').disabled=next.disabled;
  zoom('scale').value=100;zoom('zoomImage').style.width='100%';dialog.querySelector('.zoomscroll266').scrollTo(0,0);
 }
 function step(d){
  if(!c.frames[index+d])return;
  index+=d;paint(true);
  if(dialog.open&&dialog.dataset.owner23===root.id)syncZoom();
 }
 back.onclick=()=>step(-1);next.onclick=()=>step(1);
 pic.parentElement.onclick=()=>{
  pic.parentElement.dispatchEvent(new CustomEvent('knee-zoom-origin',{bubbles:true}));
  dialog.dataset.owner23=root.id;syncZoom();dialog.showModal();zoom('close').focus();
 };
 dialog.addEventListener('close',()=>delete dialog.dataset.owner23);
 for(const dir of ['prev','next'])zoom(dir).addEventListener('click',e=>{
  if(dialog.dataset.owner23!==root.id)return;
  e.stopImmediatePropagation();step(dir==='prev'?-1:1);
 },true);
 for(const stage of [pic.parentElement,dialog.querySelector('.zoomscroll266')]){
  let x,y;
  stage.addEventListener('touchstart',e=>{x=e.touches[0].clientX;y=e.touches[0].clientY},{passive:true});
  stage.addEventListener('touchend',e=>{
   if(stage!==pic.parentElement&&(dialog.dataset.owner23!==root.id||Number(zoom('scale').value)>100))return;
   const t=e.changedTouches[0],dx=t.clientX-x;
   if(Math.abs(dx)>55&&Math.abs(t.clientY-y)<32)step(dx<0?1:-1);
  },{passive:true});
 }
 const key=location.hash.startsWith('#case266-')?location.hash.slice(9):query.get('meniscus266');
 const previous=saved();
 const legacy=query.get('attachment')===String(start)&&query.has('example');
 const legend=element('a','3D · прикрепления');
 if(!start){
  legend.href='knee-model.html?tear=ramp';
  legend.style.cssText='display:block;text-align:center;padding:12px';
  box.before(legend);
  more.querySelector('a[href*="knee-model"]')?.parentElement.remove();
 }
 const row=rows.find(([id])=>id===key)||(legacy&&rows.find(v=>v[2]===+query.get('example')))||rows.find(([id])=>id===previous?.[0])||rows[0];
 select(row,query.get('frame')??(!legacy&&row[0]===previous?.[0]?previous[1]:null),false);
 atlas(box,start,choice);
 if(!legacy||!query.has('plate'))choice.dispatchEvent(new Event('change'));
 root.addEventListener('toggle',()=>{
  if(!root.open)return;
  // Buttons above the viewer must act on this case, not on the old gallery.
  const toolbar=document.querySelector('#clinicalKeys');
  if(toolbar&&!toolbar.dataset.attach23){
   toolbar.dataset.attach23='1';
   toolbar.addEventListener('click',e=>{
    const active=document.querySelector('.knee-ramp[open][data-current23]');
    if(!active)return;
    const label=e.target.closest('button')?.textContent.trim();
    const dest=label==='Снимки'?active:label==='Отличия'?active.querySelector('.ka-text23'):null;
    if(dest){e.stopImmediatePropagation();dest.style.scrollMarginTop='68px';dest.scrollIntoView({block:'start'})}
   },true);
  }
  for(const other of document.querySelectorAll('.knee-ramp[open]'))if(other!==root)other.open=false;
 });
}
compare(document.getElementById('rampClassification335'),0);
compare(document.getElementById('zipKnee'),1);
