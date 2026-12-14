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
 ['M163 123L166 161M186 109L191 161','Два периферических дефекта.']
];
export function attachmentCard(id,review){
 const start=Number(id==='zip-lateral');
 const box=element('div',null,'ka-atlas');
 const choice=element('select');
 defects.forEach((_,i)=>choice.add(new Option(String(i))));
 choice.selectedIndex=({'ramp-type2':1,'ramp-type3a':2,'ramp-type3b':3,'ramp-type4a':4,'ramp-type5':5})[id]??0;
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
  const show=i===1&&!mode.hidden;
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
const ramp=[
 [null,'Дефект у капсулы','Taneja · 13A','Стрелка указывает на разрыв соединения с капсулой. Видна жидкостная щель позади рога.',.53,.47,1.18],
 ['fig5-b','Верхняя поверхность','Taneja · 5B','Линия доходит до бедренной поверхности. Проследите её в ткани мениска, отдельно от заворота.',.69,.55,2.1],
 ['fig7-a','Нижняя поверхность','Taneja · 7A','Ищите нижний выход линии под стрелкой. Верхний контур может сохраняться. Проверьте нижнее прикрепление отдельно.',.70,.57,2.25],
 ['fig9-a','Нижнее прикрепление','Taneja · 9A','Прямая стрелка указывает на нижний дефект, изогнутая — на повреждённое менискотибиальное прикрепление.',.65,.55,1.75],
 ['fig11-a','Через всю толщину','Taneja · 11A','Вертикальная линия пересекает периферию рога от верхней поверхности до нижней.',.67,.55,2.18],
 ['fig15-b','Две линии','Taneja · 15B','Тонкие стрелки отмечают две периферические линии. Проверьте каждую на соседних срезах.',.66,.57,2.15]
];
const zip=[
 ['zip-sag-a','A · Щель у связки Врисберга','Vanhoenacker · 14A','Чёрная стрелка указывает на жидкостную щель у прикрепления связки Врисберга.',.645,.56,3.15],
 ['zip-sag-b','B · Соседний срез','Vanhoenacker · 14B','На соседнем срезе того же колена линия продолжается в заднем роге.',.708,.55,3.05]
];
function compare(root,start,examples){
 if(!root)return;
 const pair=root.querySelector('.knee-ramp-pair');
 pair.classList.add('ka-pair');
 const choice=element('select',null,'ka-example');
 choice.setAttribute('aria-label','Пример повреждения');
 examples.forEach((e,i)=>choice.add(new Option(e[1],i)));
 pair.before(choice);
 const query=new URLSearchParams(location.search);
 if(query.get('attachment')===String(start)&&examples[query.get('example')])choice.value=query.get('example');
 const [normal,tear]=pair.querySelectorAll('figure');
 const norm=normal.querySelector('figcaption'), cap=tear.querySelector('figcaption');
 const src=tear.querySelector('img').getAttribute('src');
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
 const set=panel(tear,'Разрыв'),pic=tear.querySelector('img');
 const extra=element('button','Аксиальный срез','ka-axial');
 extra.type='button';credit.after(extra);
 const companion='knee-zip/zip-ax-c.webp';
 const axial=root.querySelector('.knee-ramp-extra').parentElement;
 function update(){
  const [file,name,source,text,x,y,z]=examples[choice.value];
  pic.src=!file?src:file.startsWith('zip')?'knee-zip/'+file+'.webp':'meniscus335/'+file+'.jpg';
  pic.alt=name+' · '+source;pic.parentElement.setAttribute('aria-label',start?'Увеличить ZIP-повреждение':'Увеличить · '+name);
  cap.textContent=text;
  set('T2 FS',[x,y,z]);
  credit.textContent='Сагиттально · '+source+' · разные исследования. Поле не указано. Сравнивайте контур и ход линии, а не яркость.';
  axial.hidden=!start&&Boolean(file);
  const related=start?companion:['meniscus335/fig13-b.jpg',null,null,'meniscus335/fig9-b.jpg','meniscus335/fig11-b.jpg',null][choice.selectedIndex];
  extra.hidden=!related;
  extra.onclick=()=>{
   if(!related)return;
   extra.dispatchEvent(new CustomEvent('knee-zoom-origin',{bubbles:true}));
   const dialog=document.querySelector('#zoom266');
   const image=dialog.querySelector('#zoomImage266');
   image.src=related;image.alt='Аксиальный срез · '+name;
   dialog.querySelector('#zoomTitle266').textContent=image.alt;
   dialog.querySelector('#zoomText266').textContent=(start?'Проследите периферическую щель вдоль заднего рога латерального мениска.':'Проследите задний край медиального мениска вдоль капсулы.')+' '+source.split(' · ')[0]+' · то же исследование.';
   dialog.querySelector('#position266').textContent='';
   dialog.querySelector('#scale266').value=100;image.style.width='100%';
   dialog.querySelector('#prev266').disabled=dialog.querySelector('#next266').disabled=true;
   dialog.showModal();dialog.querySelector('.zoomscroll266').scrollTo(0,0);
  };
 }
 choice.onchange=update;update();
 const box=element('section',null,'ka-atlas');
 const field=root.querySelector('.ka-field');
 field.before(box);atlas(box,start,choice);
 const brief=element('p',start?'1,5 Т · Проследите линию за местом слияния со связкой Врисберга.':'1,5 Т · Ищите разрыв контура. Изолированная жидкость в завороте неспецифична.','ka-brief');
 box.before(brief);
}
compare(document.getElementById('rampClassification335'),0,ramp);
compare(document.getElementById('zipKnee'),1,zip);
