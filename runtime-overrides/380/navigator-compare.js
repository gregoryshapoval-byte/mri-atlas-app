// Common viewer for published atlas panels, not a registered DICOM viewer.
const planes={ax:'AX',cor:'COR',sag:'SAG'};
const exactSequences={t1pre:'T1 до КУ',t1post:'T1 после КУ',t1postfs:'T1 FS после КУ',t1prefs:'T1 FS до КУ',t1ir:'T1 IR',t2:'T2',t2fs:'T2 FS',heavyt2:'Тяжёлая T2',flairpre:'FLAIR до КУ',flairpost:'FLAIR после КУ',dwi:'DWI',adc:'ADC',swi:'SWI',swan:'SWAN',t2star:'T2*',stir:'STIR',ciss:'CISS',fiesta:'FIESTA',pd:'PD',pdfs:'PD FS',pd3d:'3D PD',tofmip:'TOF MIP',tofcor:'TOF COR',cemrvsrc:'Контрастная МР-венография, исходные срезы',cemrvmip:'Контрастная МР-венография MIP',vwt2:'T2 стенки сосуда',t1wallpost:'T1 стенки сосуда после КУ'};
const fold=s=>String(s||'').toLowerCase().replaceAll('ё','е').replaceAll('т1','t1').replaceAll('т2','t2');
function single(values){const unique=[...new Set(values)];return unique.length===1?unique[0]:'';}
export function inferMetadata({seq,plane,method='',sequence='',label='',kind='',native=false}={}){
 // Only explicit, unambiguous annotations; never infer from file name, anatomy or diagnosis.
 const text=fold([method,sequence,label].join(' · ')),m=fold(method),all=fold([method,sequence,label].join(' · '));
 if(/смешан|составн|композиц|гистолог|эндоскоп|макропрепарат|(?:^|[^\p{L}])(?:кт|узи|пэт|рентген)(?:$|[^\p{L}])|схема|график|tic|другой метод|фотограф/iu.test(all)||kind==='other')return {seq:'',plane:'',family:'',key:''};
 const family=kind==='mra'||/артрограф/.test(m)?'mra':native||kind==='mri'||kind==='normal'||/мрт|\bmri?\b|магнитно.резонанс/.test(m)?'mr':'';
 const plan=plane!==undefined?((Object.hasOwn(planes,plane)?plane:'')):single([[/\bax(?:ial)?\b|аксиал/iu,'ax'],[/\bcor(?:onal)?\b|коронал/iu,'cor'],[/\bsag(?:ittal)?\b|сагиттал/iu,'sag']].filter(([r])=>r.test(all)).map(x=>x[1]));
 let series='';
 if(seq!==undefined)series=Object.hasOwn(exactSequences,seq)?seq:'';
 else {
  const sequences=[];
  const fs=/\bfs\b|fat.?sat|подавлени[ея]м? жира|жироподавлен/i.test(all);
  const pre=/до (?:ку|контраст|введения)|без контраст|pre.?contrast|\bpre\b/i.test(text);
  const post=/после (?:ку|контраст|введения)|постконтраст|post.?contrast|t1\s*\+\s*c\b/i.test(text);
  if(/\bt1\b/i.test(text)){if(pre!==post)sequences.push(post?(fs?'t1postfs':'t1post'):(fs?'t1prefs':'t1pre'));else sequences.push('ambiguous-t1');}
  if(/\bt2\b(?!\*)/i.test(text))sequences.push(fs?'t2fs':'t2');
  if(/\bpd\b|протонн[а-я]* плотност/i.test(all))sequences.push(fs?'pdfs':'pd');
  for(const [r,k] of [[/\bdwi\b|\bдви\b/i,'dwi'],[/\badc\b|\bикд\b/i,'adc'],[/\bstir\b/i,'stir'],[/\bswi\b/i,'swi'],[/\bswan\b/i,'swan'],[/\bt2\*/i,'t2star'],[/\bciss\b/i,'ciss'],[/\bfiesta\b/i,'fiesta']])if(r.test(text))sequences.push(k);
  if(/\bflair\b/i.test(text))sequences.push(pre!==post?(post?'flairpost':'flairpre'):'ambiguous-flair');
  series=single(sequences);if(!Object.hasOwn(exactSequences,series))series='';
 }
 // An explicitly mixed or multi-plane caption is never assigned a match key.
 return {seq:series,plane:plan,family,key:family&&series&&plan?[family,series,plan].join('|'):''};
}
export function normalizeComparisonFrame(frame){
 const meta=inferMetadata(frame);
 return {...frame,...meta};
}
export function pairChoices(cases){
 const counts=new Map();
 for(const c of cases)for(const key of new Set(c.frames.map(f=>f.key).filter(Boolean)))counts.set(key,(counts.get(key)||0)+1);
 return [...counts].map(([key,count])=>{const [family,seq,plane]=key.split('|');return {key,count,label:exactSequences[seq]+' · '+planes[plane]+(family==='mra'?' · МР-артрография':'')};}).sort((a,b)=>b.count-a.count||a.label.localeCompare(b.label,'ru'));
}
export function eligibleFrames(c,key=''){return c.frames.map((f,index)=>({f,index})).filter(({f})=>!key||f.key===key);}
export function synchronizationState(cases,key,indexes){
 const lists=cases.map(c=>eligibleFrames(c,key)),positions=lists.map((list,i)=>list.findIndex(f=>f.index===indexes[i]));
 const available=!!key&&cases.length>=2&&lists.every(l=>l.length>=2)&&positions.every(p=>p>=0);
 return {available,prev:available&&positions.every(p=>p>0),next:available&&positions.every((p,i)=>p<lists[i].length-1),lists,positions};
}
export function synchronizedStep(cases,key,indexes,delta){
 const s=synchronizationState(cases,key,indexes);
 if(delta!==1&&delta!==-1||!(delta===1?s.next:s.prev))return indexes.slice();
 return s.lists.map((list,i)=>list[s.positions[i]+delta].index);
}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
const button=(label,action,disabled=false)=>{const n=el('button',label);n.type='button';n.onclick=action;n.disabled=disabled;return n};
const link=(label,href)=>{const a=el('a',label);a.href=href;return a};
function addStyle(){if(document.querySelector('link[data-navigator-compare]'))return;const css=el('link');css.rel='stylesheet';css.href='navigator-compare.css';css.dataset.navigatorCompare='1';document.head.append(css);}
function validCrop(c){return Array.isArray(c)&&c.length===6&&c.every(Number.isFinite)&&c[0]>0&&c[1]>0&&c[2]>=0&&c[3]>=0&&c[4]>0&&c[5]>0&&c[2]+c[4]<=c[0]+.1&&c[3]+c[5]<=c[1]+.1;}
function media(f,full,onError){
 const rect=full?f.fullCrop:f.crop;
 if(validCrop(rect)){
  const [w,h,x,y,cw,ch]=rect,ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),im=document.createElementNS(ns,'image');
  svg.setAttribute('viewBox',[x,y,cw,ch].join(' '));svg.setAttribute('preserveAspectRatio','xMidYMid meet');svg.setAttribute('role','img');svg.setAttribute('aria-label',f.label||'МР-панель');im.setAttribute('href',f.file);im.setAttribute('width',String(w));im.setAttribute('height',String(h));im.onerror=onError;svg.append(im);return svg;
 }
 const img=el('img');img.src=f.file;img.alt=f.label||'Исходная панель';img.loading='lazy';img.decoding='async';img.onerror=onError;return img;
}
// Each column has independent view state. Synchronized steps are atomic, no substitution
// of missing panels and no wraparound; they are not anatomical registration.
export function createComparisonViewer(host,{onFrame=()=>{},onRemove,renderExtra,getIndex=()=>undefined,initialKey='',onKey=()=>{}}={}){
 addStyle();let cases=[],key=initialKey,sync=false,views=new Map(),indexes=new Map();
 const stateFor=id=>{if(!views.has(id))views.set(id,{scale:1,x:0,y:0,full:false});return views.get(id)};
 const resetView=id=>views.set(id,{scale:1,x:0,y:0,full:false});
 function update(raw,{preferredKey}={}){
  cases=raw.slice(0,3).map(c=>({...c,frames:(c.frames||[]).map(normalizeComparisonFrame)}));
  const ids=new Set(cases.map(c=>c.id));for(const id of indexes.keys())if(!ids.has(id))indexes.delete(id);for(const id of views.keys())if(!ids.has(id))views.delete(id);
  for(const c of cases)if(!indexes.has(c.id)){const saved=getIndex(c);indexes.set(c.id,Number.isInteger(saved)&&c.frames[saved]?saved:0);}
  if(preferredKey!==undefined)key=preferredKey;
  if(key&&!pairChoices(cases).some(p=>p.key===key))key='';
  render();
 }
 function current(c){const items=eligibleFrames(c,key),current=indexes.get(c.id);return items.find(x=>x.index===current)||items[0];}
 function selectFrame(c,i){indexes.set(c.id,i);resetView(c.id);onFrame(c,i);}
 function setKey(value){key=value;sync=false;for(const c of cases){const item=current(c);if(item&&item.index!==indexes.get(c.id))selectFrame(c,item.index);}onKey(key);render()}
 function render(){
  host.replaceChildren();host.classList.add('navigator-compare-host');if(!cases.length){host.append(el('p','Выберите до трёх материалов для сравнения.'));return;}
  const toolbar=el('div',null,'ncv-toolbar'),select=el('select');select.setAttribute('aria-label','Серия и плоскость сравнения');select.add(new Option('Все кадры · независимо',''));
  for(const c of pairChoices(cases))select.add(new Option(c.label+' · '+c.count+'/'+cases.length,c.key));
  select.value=key;select.onchange=()=>setKey(select.value);
  toolbar.append(el('strong','Серия и плоскость'),select);
  const active=cases.map(c=>current(c)?.index??-1),s=synchronizationState(cases,key,active);
  if(!s.available)sync=false;
  const toggle=button(sync?'Синхронное листание: включено':'Синхронное листание: выключено',()=>{sync=!sync;render()},!s.available);toggle.setAttribute('aria-pressed',String(sync));toolbar.append(toggle);
  const moveAll=delta=>{const next=synchronizedStep(cases,key,active,delta);cases.forEach((c,i)=>{if(next[i]!==active[i])selectFrame(c,next[i]);});render()};
  if(sync){const steps=el('div',null,'ncv-actions');steps.append(button('‹ Все',()=>moveAll(-1),!s.prev),button('Все ›',()=>moveAll(1),!s.next));toolbar.append(steps);}
  toolbar.append(el('p',key?'Только кадры с одной явно указанной серией и плоскостью. Отсутствующие панели не заменяются.':'Показываются исходные панели независимо; серия или плоскость может быть не указана.','ncv-muted'),el('p',s.available?'Синхронное листание — шаг по опубликованным панелям, не по одинаковому анатомическому уровню.':'Синхронизация доступна только при наличии минимум двух сопоставимых панелей у каждого материала.','ncv-muted'),el('p','Учебные панели могут относиться к разным пациентам, полям и протоколам; это не совмещённые DICOM-срезы.','ncv-muted'));
  host.append(toolbar);
  const grid=el('div',null,'ncv-grid');grid.style.setProperty('--ncv-cols',String(cases.length));
  for(const [i,c] of cases.entries()){
   const col=el('article',null,'ncv-column');col.append(el('h3',(i+1)+'. '+c.title));
   const item=current(c);if(!item){col.append(el('div',key?'Нет отдельной панели выбранной серии / плоскости.':'Нет подтверждённых кадров для этого материала.','ncv-empty'));if(renderExtra)renderExtra(col,c,null);if(onRemove)col.append(button('Убрать',()=>onRemove(c)));grid.append(col);continue;}
   if(item.index!==indexes.get(c.id)){indexes.set(c.id,item.index);resetView(c.id);onFrame(c,item.index);}
   const f=item.f,view=stateFor(c.id),viewport=el('div',null,'ncv-viewport'),imageHost=el('div',null,'ncv-image');imageHost.append(media(f,view.full,()=>imageHost.replaceChildren(el('p','Изображение недоступно; подстановка не выполняется.','ncv-muted'))));viewport.append(imageHost);
   const scale=()=>{imageHost.style.transform='translate('+view.x+'px,'+view.y+'px) scale('+view.scale+')';viewport.style.touchAction=view.scale>1?'none':'pan-y';};
   scale();let drag=null;
   viewport.onpointerdown=e=>{if(view.scale<=1)return;drag={x:e.clientX,y:e.clientY,bx:view.x,by:view.y};viewport.setPointerCapture?.(e.pointerId);};
   viewport.onpointermove=e=>{if(!drag)return;const w=viewport.clientWidth||200,h=viewport.clientHeight||200;view.x=Math.max(-w*(view.scale-1)/2,Math.min(w*(view.scale-1)/2,drag.bx+e.clientX-drag.x));view.y=Math.max(-h*(view.scale-1)/2,Math.min(h*(view.scale-1)/2,drag.by+e.clientY-drag.y));scale();};
   viewport.onpointerup=viewport.onpointercancel=()=>{drag=null;};
   col.append(viewport);
   const tools=el('div',null,'ncv-actions'),factor=el('span',view.scale.toFixed(1)+'×');
   const zoom=delta=>{view.scale=Math.max(1,Math.min(4,view.scale+delta));const w=viewport.clientWidth||200,h=viewport.clientHeight||200;view.x=Math.max(-w*(view.scale-1)/2,Math.min(w*(view.scale-1)/2,view.x));view.y=Math.max(-h*(view.scale-1)/2,Math.min(h*(view.scale-1)/2,view.y));scale();factor.textContent=view.scale.toFixed(1)+'×';minus.disabled=view.scale<=1;plus.disabled=view.scale>=4;};
   const minus=button('−',()=>zoom(-.5),view.scale<=1),plus=button('+',()=>zoom(.5),view.scale>=4);
   minus.setAttribute('aria-label','Уменьшить пример '+(i+1));plus.setAttribute('aria-label','Увеличить пример '+(i+1));
   tools.append(minus,factor,plus,button(view.full?'Прицельно':f.fullCrop?'Вся панель':'Весь кадр',()=>{view.full=!view.full;view.scale=1;view.x=view.y=0;render()}),button('Сброс вида',()=>{resetView(c.id);render()}));col.append(tools);
   const items=eligibleFrames(c,key),pos=items.findIndex(x=>x.index===item.index),pager=el('div',null,'ncv-actions');
   const move=delta=>{if(sync){moveAll(delta);return;}if(!items[pos+delta])return;selectFrame(c,items[pos+delta].index);render()};
   pager.append(button('‹',()=>move(-1),sync?!s.prev:pos===0),el('span',(pos+1)+' / '+items.length),button('›',()=>move(1),sync?!s.next:pos===items.length-1));col.append(pager);
   col.append(el('p',f.label||'Исходная панель','ncv-caption'),el('small',f.method||'Метод / поле не уточнены'),el('small',f.key?(exactSequences[f.seq]+' · '+planes[f.plane]):'Серия / плоскость недостаточно подтверждены для синхронизации','ncv-muted'));
   if(f.note)col.append(el('p',f.note,'ncv-muted'));if(f.route){const a=link('Открыть кадр в модуле →',f.route);if(f.onOpen)a.onclick=f.onOpen;col.append(a);}
   const original=link('Оригинал изображения целиком',f.file);original.target='_blank';original.rel='noopener';col.append(original);if(f.source)col.append(el('p',f.source,'ncv-muted'));if(f.sourceUrl)col.append(link('Публикация',f.sourceUrl));if(f.licenseUrl)col.append(link('Лицензия',f.licenseUrl));
   if(renderExtra)renderExtra(col,c,f);if(onRemove)col.append(button('Убрать',()=>onRemove(c)));grid.append(col);
  }
  host.append(grid);
 }
 return {update,setKey,render,get key(){return key}};
}
