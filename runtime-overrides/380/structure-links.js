// Reference images have their own coordinate system. Never draw on a published case.

const page=(globalThis.location?.pathname||'').split('/').pop().replace(/\.html$/,'');
const carpus=[1146,1148,1149,1106,1126,1151,1153,1154,1155];
const topics={
 'shoulder-arthritis':[1060,1078,1618],'shoulder-hill-sachs':[1078,1060,1618],
 'shoulder-nerves':[7317,7364,1050,1064], 'wrist-nerve-atlas':[7334,7343,1155],
 'knee-tissues':[1257,1291,1315,1286], 'knee-nerves':[7450,7461,7424,1315],
 'biceps-elbow':[9310,1112,1107], 'prostate-adt':[9661,9662,9659,9658],
 'prostate-comparisons':[9661,9662,9659,9658], 'dural-av-fistula':[5620,4995,5002,5009],
 'pelvis-stress':[957,1193,1185,1260], 'foot-stress':[1382,9833,9834,9821,1355],
 'morton-neuroma':[1383,9833,9834,9821],
 cuff:[9316,9319,1081,1078,1050], 'biceps-tendon':[1083,1082,1081,1078],
 'shoulder-labrum':[1618,1060,1078], 'shoulder-instability':[1060,1078,1618],
 'shoulder-stage7':[1600,1050,1065,1064,1604,1605,1601],
 'shoulder-stage8':[1060,1078,1618], 'shoulder-stage9':[9316,1050,1078,1060],
 'wrist-clinical':[1106,1126,1148,1149], 'wrist-druj':[1106,1126],
 'wrist-bone-atlas':carpus,'wrist-arthritis-atlas':carpus,'wrist-cartilage-atlas':carpus,
 'wrist-interosseous':[1146,1148,1149], 'wrist-tendon-atlas':[1106,1126,1155],
 'wrist-mass-atlas':[1106,1126,1146,1148,7334,7343],
 'knee-navigator':[], 'knee-arthritis':[1257,1291,1286], 'knee-bursae':[1286,1291,1257],
 'acl-postop':[1712,1713,1257,1291],'patellofemoral':[1286,1257],
 'optic-pathway':[7024,6340,6342], 'orbit-globe':[865812,865811,7024,865810],
 'orbit-lacrimal':[865830,865831,865832], 'orbit-apex':[7024,5009,865810],
 'orbit-muscles':[5014,5015,5016,5017,5018,5019,7024],
 'orbit-vascular':[865810,7024,865821,865822,5009],
 'orbit-inflammation':[865810,7024,865821,865822,865830],
 'orbit-tumors':[865810,7024,865821,865822,865830],
 meningioma:[5620,5622,5002,4995,5009],glioblastoma:[6642,6881,6372],
 atrophy:[6760,6632,6642,6348],'brain-infections':[6760,6372,5819,5620],
 'brain-metastases':[6881,6256,5819],stroke:[4395,4370,4431,6838,6372],
 demyelination:[6642,6881,5819,6099,7024],
 'prostate-cancer':[9661,9662,9659,9658,3632,3609],
 'prostate-recurrence':[3370,2822,3617,3621,3609],
 'rectal-cancer':[2822,2829,2121,958],'rectal-post-treatment':[2822,958,2829,2121],
 'presacral-masses':[2822,958,980,2121],'testis-benign':[3556,3581],
 virads:[3370,3617,3609], 'male-urethra':[3370,9717,9737,1673],
 'perianal-cases':[2848,158801,2135,3722,2130,2124,158802,158803,2838],
 'pilonidal-sinus':[980,958,2822],
 adenomyosis:[3482,8315,3480,3458],fibroids:[3482,3480,3457,3466],
 'cervical-cancer':[3466,3469,3492,3370,2822],
 'endometrial-cancer':[3482,3480,8315,3466],
 'female-pelvis-clinical':[3370,3401,3466,3492,3717,2822],
 'mullerian-anomalies':[3457,3459,3482,3466,3492],
 'female-post-treatment':[3370,3492,2822,3401],
 'pelvic-prolapse':[3370,3492,2822,1673,9249],
 'orads-mri':[3410,3434,3458,3370], 'liver-lesions':[5256,5175,5176,5177,4644,2876,2877]
};
const female=['adenomyosis','fibroids','cervical-cancer','endometrial-cancer','female-pelvis-clinical','mullerian-anomalies','female-post-treatment','pelvic-prolapse','orads-mri'];
const foot=['ankle-ligaments','ankle-tendons','heel-pain','talar-olt','ankle-impingement'];
const bone=page.startsWith('bone-');
const enabled=topics[page]||foot.includes(page)||page==='elbow-clinical'||bone;
const compact=t=>t.toLowerCase().replace(/ё/g,'е').replace(/[\s.·]/g,'');
const aliases={
 1106:['Лучевая'],1126:['Локтевая'],1146:['Ладьевидная'],1148:['Полулунная','Пл'],1149:['Трёхгранная','Тр'],
 1151:['Трапеция'],1153:['Трапециев.'],1154:['Головчатая'],1155:['Крючковид.'],
 1060:['Гленоид'],1078:['Головка'],1065:['Дистальная ключица'],1600:['АКС'],
 1604:['Трапециевидная'],1605:['Коническая'],9316:['Надостное'],1712:['ПКС'],1713:['ЗКС'],
 7024:['Зрительные нервы','Жёлтый — зрительный нерв'],6340:['Хиазма'],6342:['Тракты / ЛКТ'],
 865810:['Глаз'],5009:['Кавернозный синус'],865830:['Железы — верхнелатерально'],
 9661:['PZ'],9662:['TZ'],9659:['CZ'],9658:['AFS'],3370:['Пузырь'],2822:['ПК'],
 3581:['Придаток'],3458:['Матка'],3492:['Влаг.'],1673:['Симфиз'],8315:['JZ'],
 1334:['TAL'],1315:['FIB'],1291:['TIB'],1355:['CALC'],2306:['Ахиллово сухожилие'],
 1689:['Передняя нижняя межберцовая связка'],1690:['Задняя нижняя межберцовая связка'],
 9830:['Передняя таранно-малоберцовая связка'],9831:['Задняя таранно-малоберцовая связка'],
 9828:['Пяточно-малоберцовая связка']
};
const labels={9833:'II плюсневая кость',9834:'III плюсневая кость',9821:'IV плюсневая кость',9658:'Передняя строма',9717:'Простатическая уретра',9737:'Губчатая уретра',3609:'Семенной пузырёк',
 2135:'Наружный сфинктер',2848:'Внутренний сфинктер',2124:'Леватор',9249:'Лобково-прямокишечная мышца',
 980:'Копчик',8315:'Переходная зона',3480:'Миометрий',3482:'Эндометрий',3401:'Уретра',
 7024:'Зрительный нерв',6340:'Хиазма',4370:'ПМА',4395:'СМА',4431:'ЗМА',6348:'III желудочек',6099:'IV желудочек'};

function context(node){
 const extra={'biceps-elbow':'elbow-mri','dural-av-fistula':'brain','pelvis-stress':'hip-mri','foot-stress':'foot-mri','morton-neuroma':'foot-mri'};
 if(extra[page])return [extra[page],topics[page]];
 if(page.startsWith('wrist-'))return ['wrist-mri',topics[page]];
 if(page.startsWith('shoulder-')||page==='cuff'||page==='biceps-tendon')return ['shoulder-mri',topics[page]];
 if(page==='knee-navigator'){
  if(!node.matches('.kPlate'))return []; // RAMP and ZIP own their series-specific marks.
  const zone=node.closest('#kReader')?.querySelector('#kTitle')?.dataset.id?.split('-')[0];
  const ids={meniscus:[1708,1703,1706,1707],cruciate:[1712,1713,1257,1291],collateral:[1257,1291,1315],
   cartilage:[1286,1257,1291],subchondral:[1277,1280,1291],motion:[1257,1291,1286]}[zone];
  return ids?['knee-mri',ids]:[];
 }
 if(page.startsWith('knee-')||page==='acl-postop'||page==='patellofemoral')return ['knee-mri',topics[page]];
 if(bone){
  const key=page.slice(5)+'/'+location.hash.slice(1).split('/')[0];
  const frame=document.getElementById('frame')?.value||'';
  if(key==='cartilage/matrix')return frame.startsWith('3a')||frame.startsWith('3b')?['knee-mri',[1291,1315]]:['foot-mri',[1291,1315]];
  if(['mimics/shoulder','spread/joint','cartilage/follow','cartilage/surface'].includes(key))return ['shoulder-mri',[1078,1081,1082,1080,1077]];
  if(['edema/hip','fractures/neck','mimics/fat'].includes(key))return ['hip-mri',[1258,1260,1185,1261]];
  if(['cysts/fd','fractures/sacrum','cartilage/pelvis'].includes(key))return ['hip-mri',[957,1193,1185,1215]];
  if(['mimics/triangle','mimics/heel','edema/heel','edema/vessel'].includes(key))return ['foot-mri',[1355,1356,2360,2306]];
  if(['edema/knee','primary/patella','cysts/knee','cartilage/grade','cartilage/epiphysis'].includes(key))return ['knee-mri',[1277,1280,1286,1291]];
  if(['primary/blastoma','spread/flare','mimics/extension','mimics/typical','mimics/atypical'].includes(key))return ['spine-mri',[908,1543,911,918]];
  if(key==='cysts/levels')return [];
  if(key==='cysts/simple')return frame==='17a'?['hip-mri',[1258,1260,1261]]:['knee-mri',[1257,1277,1280]];
  if(key==='cysts/elbow')return ['elbow-mri',[1127,1099,1128]];
  const area=['series','note'].map(k=>document.getElementById(k)?.textContent||'').join(' ').toLowerCase();
  if(/позвон|поясничн|спондил|грудн[а-я]+ отдел/.test(area))return ['spine-mri',[908,1543,911,918]];
  if(/тазобедр|головк[а-я]+ бедр|шейк[а-я]+ бедр|вертел|вертлуж/.test(area))return ['hip-mri',[1258,1260,1185,1261]];
  if(/дистальн[^.]+бедр|проксимальн[^.]+голен|колен|мыщел[оа-я]+ бедр|надколен|проксимальн[а-я]+ отдел[а-я]* большеберц/.test(area))return ['knee-mri',[1277,1280,1286,1291,1257]];
  if(/лодыжк|дистальн[^.]+голен|голеностоп|таранн|пяточн/.test(area))return ['foot-mri',[1334,1355,1291,1315]];
  if(/локтев|головк[а-я]+ лучевой/.test(area))return ['elbow-mri',[1107,1098,1127]];
  return [];
 }
 if(foot.includes(page)){
  const current=(node.dataset.references||'').split(',').map(Number);
  const items=[...node.querySelectorAll('li[data-atlas-id]')].map(li=>Number(li.dataset.atlasId));
  return ['foot-mri',[...current,...items,1291,1315,1334,1355]];
 }
 if(page==='elbow-clinical'){
  const id=[...node.querySelectorAll('[data-figure]')].find(b=>b.offsetWidth)?.dataset.figure||new URLSearchParams(location.search).get('pattern240')||'normal';
  const sets=[[/^normal$/,[8256,8255,1105,1103]],[/cubital|anconeus/,[7343,1103,1127]],[/interosseous/,[9371,7354,1107]],[/pronator|denervation/,[7334,7343,7354]],[/biceps/,[9310,1112,1107]],[/triceps/,[9311,1127]],[/medial|ucl/,[8256,1626,1103,7343]],[/lateral|lcl/,[8255,1627,1105,1107,1628]]];
  return ['elbow-mri',sets.find(([re])=>re.test(id))?.[1]||[1098,1107,1099,1128,1127]];
 }
 const neuro=['meningioma','glioblastoma','atrophy','brain-infections','brain-metastases','stroke','demyelination','optic-pathway'];
 const atlas=female.includes(page)?'female-pelvis-mri':page==='perianal-cases'?'perianal-mri':page==='liver-lesions'?'abdomen-ct':neuro.includes(page)||page.startsWith('orbit-')?'brain':'male-pelvis-mri';
 return [atlas,topics[page]];
}
const colors=['#69e3cb','#ffc677','#bfadff','#88caff','#ffa3ce','#bef594','#f4ac81','#80eeee','#d9b8ff'];
const style=`
:host{display:block;grid-column:1/-1;width:100%;min-width:0;margin:6px 0;color:#e5f1fc;font:14px/1.35 system-ui;text-align:left}
*{box-sizing:border-box}button{background:#162e40;color:#e0f3ff;border:1px solid #456078;min-height:42px;border-radius:10px;font:600 13px/1.24 system-ui;padding:6px 10px;cursor:pointer}
button:focus-visible{outline:2px solid white;outline-offset:-3px}
.row{display:flex;gap:5px;align-items:stretch;overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:thin;padding-block:4px}
.row button{flex:none;max-width:min(215px,80%);color:var(--ink);border-left:4px solid var(--ink);overflow-wrap:anywhere}
button[aria-pressed=true]{border-color:var(--ink);background:#294758;box-shadow:inset 0 0 0 1px var(--ink)}
small{color:#aecbd8;font-size:12px}
section{padding:9px;border-radius:12px;background:#0b1c29;border:1px solid #375468}
svg{display:block;max-height:52vh;width:100%;margin:7px auto;background:#05090b;border-radius:8px;cursor:pointer}
nav{display:flex;gap:4px;flex-wrap:wrap}nav button{flex:1 0 auto;min-width:40px;font-size:12px;padding:4px}b{color:var(--ink)}
`;
function el(tag,text){
 const n=document.createElement(tag);if(text)n.textContent=text;return n;
}
function button(text,run){
 const b=el('button',text);b.type='button';b.onclick=run;return b;
}
// Only copy verified geometry from local drawings. The clinical image remains independent.
async function diagramLayer(img,db,ids,select,inks,report){
 const url=new URL(img.src);
 if(url.origin!==location.origin||!/(case-schemes341|ankle-ligaments|hindfoot228)\/[\w-]+\.svg$/.test(url.pathname))return;
 const doc=new DOMParser().parseFromString(await (await fetch(url)).text(),'image/svg+xml');
 if(!img.isConnected||img.src!==url.href||!doc.documentElement.hasAttribute('viewBox'))return;
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),targets=[];
 svg.setAttribute('viewBox',doc.documentElement.getAttribute('viewBox'));
 const source=img.parentElement;
 for(const shape of doc.querySelectorAll('path,ellipse,text')){
  const text=shape.localName==='text',label=shape.textContent.trim();
  let id;
  if(page==='prostate-cancer')id=({PZ:9661,CZ:9659,TZ:9662,AFS:9658})[text?label:shape.dataset.zone];
  if(page==='rectal-cancer'&&shape.matches('ellipse[stroke="#d9b27a"]'))id=2822;
  if(page==='virads'&&label==='Просвет пузыря')id=3370;
  if(page==='perianal-cases')id=({
   'M22 92 L65 108 L81 94 M139 94 L155 108 L201 92':2124,
   'M70 110 L70 208 M150 110 L150 208':2135,
   'M96 104 L96 198 M124 104 L124 198':2848
  })[shape.getAttribute('d')];
  if(foot.includes(page)&&text){
   id=({TIB:1291,FIB:1315,TAL:1334,CALC:1355})[label];
   if(/^[123]$/.test(label))id=Number(img.closest('.a274-diagram')?.querySelector('li:nth-child('+label+')')?.dataset.atlasId);
  }
  if(!id||!ids.includes(id))continue;
  const target=document.createElementNS(ns,text?'rect':shape.localName);
  if(text){
   const size=Number(shape.getAttribute('font-size'))||13;
   const width=size*label.length*.65;
   target.setAttribute('x',Number(shape.getAttribute('x'))-(shape.getAttribute('text-anchor')==='middle'?width/2:0)-4);
   target.setAttribute('y',Number(shape.getAttribute('y'))-size-4);
   target.setAttribute('width',width+8);target.setAttribute('height',size+12);target.setAttribute('rx',5);
  }else for(const a of ['d','cx','cy','rx','ry'])if(shape.hasAttribute(a))target.setAttribute(a,shape.getAttribute(a));
  const transform=shape.parentElement.getAttribute('transform');
  if(transform)target.setAttribute('transform',transform);
  const band=page==='perianal-cases';
  target.style.cssText='cursor:pointer;pointer-events:'+(band?'stroke':'all');
  target.setAttribute('fill','none');target.setAttribute('stroke-width',band?14:3);
  target.setAttribute('stroke',inks.get(id));target.setAttribute('stroke-opacity','0');
  target.dataset.refId=id;target.setAttribute('role','button');target.setAttribute('aria-label',db[id][0]);
  target.setAttribute('tabindex',0);
  target.onclick=e=>{e.preventDefault();e.stopPropagation();select(id)};
  target.onkeydown=e=>{if(['Enter',' '].includes(e.key))target.onclick(e)};
  svg.append(target);targets.push([target,id]);
 }
 if(!targets.length)return;
 const layer=el('atlas-targets'),saved=source.style.position,overflow=source.style.overflow;
 source.style.overflow='hidden';
 if(getComputedStyle(source).position==='static')source.style.position='relative';
 layer.style.cssText='display:block;position:absolute;pointer-events:none;z-index:2';
 svg.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
 layer.attachShadow({mode:'open'}).append(svg);source.append(layer);
 const fit=()=>Object.assign(layer.style,{top:img.offsetTop+'px',left:img.offsetLeft+'px',width:img.offsetWidth+'px',height:img.offsetHeight+'px'});
 const ro=new ResizeObserver(fit);ro.observe(img);ro.observe(source);fit();
 report({layer,targets,remove(){ro.disconnect();layer.remove();source.style.position=saved;source.style.overflow=overflow}});
}
const native={2848:'#49e0cf',2135:'#f28bcb',2124:'#cf9bff',9661:'#71b9ed',9662:'#e8b979',9659:'#b79be5',9658:'#a4b1bf',7024:'#ffe258'};
// Preserve each structure's colour across cases, even when the button order changes.
const fixed={7317:'#ffe258',7364:'#ffc677',7450:'#ffe258',7461:'#ffdf77',7424:'#ffd693',7354:'#ffe258',
 7334:'#ffe258',7343:'#ffdf77',1106:'#69e3cb',1126:'#ffc677',1146:'#bfadff',1148:'#88caff',1149:'#ffa3ce',
 1151:'#bef594',1153:'#f4ac81',1154:'#80eeee',1155:'#d9b8ff',1060:'#69e3cb',1078:'#ffc677',1618:'#bfadff',
 9316:'#88caff',9319:'#ffa3ce',1081:'#bef594',1050:'#f4ac81',1082:'#80eeee',1083:'#d9b8ff',
 1257:'#69e3cb',1291:'#ffc677',1286:'#bfadff',1712:'#88caff',1713:'#ffa3ce',1315:'#bef594',
 3370:'#88caff',2822:'#ffc677',3458:'#ffa3ce',3466:'#bfadff',3492:'#69e3cb'};
function create(node,atlas,db,ids){
 const host=el('atlas-structures'),root=host.attachShadow({mode:'open'});
 const row=el('div'),panel=el('section'),ct=atlas==='abdomen-ct';
 row.className='row';row.setAttribute('aria-label','Выбор ориентира');panel.hidden=true;
 root.append(el('style',style),el('small',ct?'Анатомия по теме · КТ с метками ↔':'Анатомия по теме · МР-срезы с метками ↔'),row,panel);
 const original=new Map(),bindings=new Map(),buttons=new Map(),inks=new Map();
 let active,plane=0,full=false,external,disposed=false;
 const positions=new Map();
 const frameOnly=node.localName==='atlas-ab';
 const back=button(frameOnly?'К снимку ↑':'К схеме ↑',()=>{
  const dest=[...bindings].find(([t,id])=>id===active&&t.getClientRects().length)?.[0]||
    (external?.targets.some(([,id])=>id===active)?external.layer:node);
  dest.scrollIntoView({block:'center',inline:'nearest'});
  dest.animate([{opacity:.35},{opacity:1}],{duration:450});
 });
 back.title=back.textContent;
 function outline(){
  for(const [shape,id] of external?.targets||[])shape.setAttribute('stroke-opacity',id===active?'.85':'0');
 }
 function paint(){
  for(const [id,b] of buttons)b.setAttribute('aria-pressed',String(id===active));
  for(const [label,id] of bindings){
   if(label.dataset.atlasId&&label.localName!=='li'){
    label.style.opacity=!active||active===id?'1':'.45';
    label.style.filter=active===id?'drop-shadow(0 0 3px '+inks.get(id)+')':'';
    continue;
   }
   label.style.opacity=!active||active===id?'1':'.5';
   label.style.setProperty(label.localName==='text'?'fill':'color',inks.get(id),'important');
   label.style.textDecoration=active===id?'underline solid':'underline dotted';
  }
  outline();panel.hidden=!active;panel.replaceChildren();
  if(!active)return;
  positions.set(active,{plane,full});
  const [rawName,approx,views]=db[active];
  const name=[9833,9834,9821].includes(active)?labels[active]:rawName;
  const [series,title,n,src,w,h,points]=views[plane],ink=inks.get(active);
  panel.style.setProperty('--ink',ink);
  const titleLine=el('b',name),note=el('small',(ct?'КТ':'МРТ')+' · '+title+' · срез '+n+(approx?' · ≈ область поиска':' · метка атласа'));
  const box=el('div'),nav=el('nav');
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),min=Math.min,max=Math.max;
  const width=full?w:min(w,max(w*.57,max(...xs)-min(...xs)+100));
  const height=full?h:min(h,max(width*.75,max(...ys)-min(...ys)+80));
  const origin=(v,size,bound)=>max(0,min(bound-size,(max(...v)+min(...v)-size)/2));
  const view=[origin(xs,width,w),origin(ys,height,h),width,height].join(' ');
  box.innerHTML='<svg viewBox="'+view+'" tabindex="0" role="button" aria-label="Вернуться к ориентиру на схеме"><image width="'+w+'" height="'+h+'"/>'+
    points.map(([x,y,line])=>(line?'<polyline points="'+line.map(p=>p.join(',')).join(' ')+'" fill="none" stroke="'+ink+'" stroke-width="4"/>':'')+
     '<circle cx="'+x+'" cy="'+y+'" r="11" stroke="#071423" stroke-width="5" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="11" fill="none" stroke="'+ink+'" stroke-width="3" stroke-dasharray="'+(approx?'5 3':'none')+'"/>').join('')+'</svg>';
  const svg=box.firstChild;
  svg.querySelector('image').setAttribute('href',src);
  // Flip both raster and coordinates about the current crop, like source-mri-viewer.
  if(atlas==='wrist-mri'&&/^(668|669)-/.test(series))svg.style.transform='scaleY(-1)';
  if(frameOnly)svg.setAttribute('aria-label','Вернуться к снимку');
  svg.onclick=back.onclick;
  svg.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();svg.onclick()}};
  if(views.length>1)views.forEach(([,t],i)=>{
   const short=/сагит/i.test(t)?'Саг.':/корон|фронт/i.test(t)?'Кор.':/акси|попер/i.test(t)?'Акс.':String(i+1);
   const b=button(short,()=>{plane=i;paint()});b.setAttribute('aria-pressed',String(i===plane));b.title=t;nav.append(b);
  });
  nav.append(button(full?'Прицельно':'Весь срез',()=>{full=!full;paint()}),back,button('Скрыть',()=>select(null)));
  panel.append(titleLine,el('br'),note,box,nav);
 }
 function select(id){
  active=id===active?null:id;
  plane=positions.get(active)?.plane??0;full=positions.get(active)?.full??false;paint();
  if(active){
   buttons.get(id).scrollIntoView({block:'nearest',inline:'nearest'});
   if(panel.getBoundingClientRect().bottom>innerHeight)host.scrollIntoView({block:'center'});
  }
 }
 for(const [i,id] of ids.entries()){
  const name=[9833,9834,9821].includes(id)?labels[id]:db[id][0];
  const used=new Set([...inks.values()]);
  const reserved=new Set(ids.map(k=>native[k]||fixed[k]));
  const ink=native[id]||fixed[id]||colors.find(c=>!used.has(c)&&!reserved.has(c))||colors[i%colors.length];
  const b=button(labels[id]||db[id][3]||name,()=>select(id));
  b.title=name;b.dataset.id=id;b.style.setProperty('--ink',ink);
  inks.set(id,ink);buttons.set(id,b);row.append(b);
 }
 function bind(){
  for(const t of bindings.keys())if(!node.contains(t))bindings.delete(t);
  for(const t of node.querySelectorAll('svg text,[data-atlas-id],.a274-diagram ol li')){
   if(t.onclick||t.onkeydown||t.closest('[role=button]:not(svg),[data-zone],[data-pin]')||bindings.has(t)||!t.getBoundingClientRect().width)continue;
   const key=compact(t.textContent.split(':')[0]);
   const id=Number(t.dataset.atlasId)||ids.find(k=>[db[k][0],...(aliases[k]||[])].some(s=>compact(s)===key));
   if(!id||!ids.includes(id))continue;
   original.set(t,['style','role','tabindex','aria-label'].map(a=>[a,t.getAttribute(a)]));
   bindings.set(t,id);t.setAttribute('aria-label',db[id][0]+' · открыть срез');t.setAttribute('role','button');t.setAttribute('tabindex','0');t.dataset.refId=id;
   t.style.cursor='pointer';t.style.pointerEvents='auto';
   t.onclick=e=>{e.preventDefault();e.stopPropagation();select(id)};
   t.onkeydown=e=>{if(['Enter',' '].includes(e.key))t.onclick(e)};
  }
 }
 bind();paint();
 const img=node.querySelector('img');
 if(img)diagramLayer(img,db,ids,select,inks,result=>{
  if(disposed){result.remove();return}
  external=result;outline();
 }).catch(()=>{}); // The named controls remain usable if an SVG cannot be parsed.
 host.dispose=()=>{
  disposed=true;external?.remove();
  for(const t of bindings.keys()){
  for(const [a,v] of original.get(t))if(v===null)t.removeAttribute(a);else t.setAttribute(a,v);
  delete t.dataset.refId;t.onclick=t.onkeydown=null;
 }host.remove()};
 return host;
}
let index,loading;
const mounted=new Map();
export function linkStructures(plates,rescan){
 if(!enabled)return;
 const visible=new Set(plates.filter(n=>!n.closest('details:not([open])')));
 // Older galleries have no diagram. Offer one regional rail at the first visible frame.
 if(!visible.size&&topics[page]?.length){
  const first=[...document.querySelectorAll('atlas-ab')].find(row=>row.offsetHeight&&row.pairPlate);
  if(first)visible.add(first);
 }
 for(const [node,host] of mounted)if(!visible.has(node)||!host.isConnected){host.dispose();mounted.delete(node)}
 for(const node of visible){
  if(!node?.isConnected)continue;
  const [atlas,list]=context(node);
  const old=mounted.get(node);
  const key=atlas+':'+list+':'+(node.querySelector('img')?.src||'').slice(-80);
  const graphic=node.matches('svg,img')?node:[...node.querySelectorAll('svg,img')].find(t=>t.getBoundingClientRect().width);
  const token=graphic?.querySelector('text')||graphic;
  if(old&&old.key===key&&old.token===token)continue;
  old?.dispose();mounted.delete(node);
  if(!atlas)continue;
  if(!index){
   if(loading)return;
   loading=fetch('structure-index.json').then(r=>r.json()).then(data=>{
    index=data;requestAnimationFrame(rescan);
   }).catch(()=>{loading=null});
   return;
  }
  if(!index[atlas])continue;
  const db=index[atlas],ids=[...new Set(list)].filter(id=>db[id]);
  if(!ids.length)continue;
  const host=create(node,atlas,db,ids);
  host.key=key;host.token=token;host.dataset.atlas=atlas;
  const anchor=node.closest('button,a')||node;
  anchor.after(host);mounted.set(node,host);
 }
}

if(typeof document!=='undefined')void import('./examples-entry421.js');
