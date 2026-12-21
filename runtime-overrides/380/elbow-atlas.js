import {projectPoint} from './brain-screen-labels.js';
// Approximate teaching fields in native PD pixels relative to the source point.
// Never transfer outlines to T1, another slice, or a differently sized image.
const fields={
 '8255:84':[[-10,-31],[9,-29],[9,4],[2,34],[-9,40]],
 '8256:83':[[12,-35],[26,-40],[21,-8],[9,9],[-8,10],[-5,-6]],
 '9310:48':[[-26,-37],[-14,-39],[5,-14],[11,4],[0,9],[-17,-7]],
 '7343:29':[[-15,-9],[0,-19],[14,-12],[16,2],[8,14],[-9,12],[-16,4]],
 '9311:120':[[-8,-37],[17,-37],[13,2],[3,40],[-16,40],[-13,0]],
 '9371:43':[[-8,-4],[8,-23],[15,-14],[9,1],[-6,21],[-15,14]]
};
// Source frame numbers, never array offsets. The three views are independent.
const frames={"2165": [25, 74, 112], "2168": [32, 70, 114], "2170": [20, 80, 118], "9375": [42, 81, null], "9269": [20, 91, 119],"1098":[31,82,110],"1099":[31,83,118],"1100":[22,86,120],"1104":[27,89,126],"1107":[38,83,112],"1112":[48,81,114],"1127":[37,88,123],"1128":[36,82,121],"1420":[29,85,117],"1424":[31,84,116],"1626":[32,85,127],"1627":[34,84,106],"1628":[38,83,112],"2200":[45,81,111],"2387":[24,96,122],"2390":[49,79,114],"7334":[40,75,117],"7343":[29,89,126],"8255":[35,84,107],"8256":[33,83,125],"9310":[48,81,115],"9311":[22,93,120],"9371":[43,81,107],"146201":[35,83,125],"146204":[37,87,107],"932001":[47,81,115],"932002":[49,81,115]};
export function nerveField5(f,p){
 if(f.width!==640||f.height!==670)return;
 return fields[p.structure+':'+f.sourceFrame]?.map(([x,y])=>[p.x+x,p.y+y]);
}
Object.assign(frames,{2388:[24,94,121],2389:[25,92,122],2391:[49,81,null],7354:[20,79,108],7337:[52,79,114],9372:[40,74,107],7360:[62,87,112]});
const landmarks=[
 [7354,'Лучевой нерв до деления',0],
 [7337,'Передний межкостный нерв',0],
 [9372,'Поверхностная ветвь лучевого нерва',0],
 [7360,'Задний межкостный нерв',0],
 [2165,'Бицепс · дистальная часть мышцы',0],
 [2168,'≈ Апоневроз бицепса',0],
 [2170,'Плечевая мышца',0],
 [9375,'Сухожилие плечевой мышцы',0,'brachialis'],
 [9269,'Трицепс · медиальная головка',0],
 [8255,'Общее сухожилие разгибателей',1,'normal lateral lateral-partial'],
 [8256,'Общее сухожилие сгибателей',1,'medial-normal medial medial-partial medial-apophysis'],
 [9310,'Дистальное сухожилие бицепса',0,'biceps-tend biceps-partial biceps-full'],
 [932001,'≈ Длинная головка · прикрепление',0],
 [932002,'≈ Короткая головка · прикрепление',0],
 [1112,'Бугристость лучевой кости',0],
 [9311,'Сухожилие трицепса',2,'triceps-partial triceps-full'],
 [2387,'≈ Подкожная сумка локтевого отростка',2,'olecranon'],
 [2388,'≈ Внутрисухожильная сумка трицепса',2],
 [2389,'≈ Подсухожильная сумка трицепса',2],
 [2390,'≈ Двуглаволучевая сумка',0,'biceps-bursa'],
 [2391,'≈ Межкостная локтевая сумка',0],
 [1626,'Локтевая коллатеральная связка',1,'ucl-full'],
 [146201,'≈ Передний пучок локтевой коллатеральной связки',1,'ucl-partial'],
 [1627,'Лучевая коллатеральная связка',1,'lcl'],
 [146204,'≈ Латеральная локтевая коллатеральная связка',1,'posttraumatic-instability'],
 [1628,'Кольцевая связка лучевой кости',0],
 [7343,'Локтевой нерв',0,'cubital-tunnel'],
 [1104,'Борозда локтевого нерва',0,'anconeus-epitrochlearis'],
 [9371,'Глубокая ветвь лучевого нерва',0,'posterior-interosseous'],
 [7334,'Срединный нерв',0,'pronator-syndrome'],
 [2200,'Супинатор',0,'elbow-denervation'],
 [1107,'Головка лучевой кости',1,'dislocation'],
 [1128,'Венечный отросток',2,'anteromedial-coronoid'],
 [1098,'Головка мыщелка плечевой кости',2,'capitellar-ocd panner-disease traumatic-cartilage elbow-plica elbow-marrow'],
 [1099,'Блок плечевой кости',2,'occult-fracture'],
 [1127,'Локтевой отросток',2,'valgus olecranon-stress elbow-oa'],
 [1100,'Ямка локтевого отростка',2,'loose-body'],
 [1420,'Суставная полость',2,'synovitis-arthritis synovial-chondromatosis'],
 [1424,'Суставная капсула',1,'tenosynovial-giant-cell-tumor']
];
const find=id=>landmarks.find(r=>r[0]===id);
export function elbowTarget(key){
 const item=landmarks.find(r=>r[3]?.split(' ').includes(key));
 if(!item)return;
 const [structure,title,plane]=item;
 return {structure,title,series:(642+plane)+'-contraste_dpfs',frame:frames[structure][plane]};
}
const colors={9310:'#69e6e2',932001:'#77c8ff',932002:'#ffbf73',1626:'#ffac88',146201:'#ffac88',1627:'#c5a1ff',146204:'#ff95c0',1628:'#94e77a',7354:'#73c3ff',9372:'#b4e882',7360:'#ff9e85',7337:'#bca4ff',7343:'#ffcf69',7334:'#57e1d0',9371:'#ff9e85'};
export function landmarkURL(id,key){
 const item=find(id);if(!item)return;
 const plane=item[2];
 return 'elbow-mri.html?'+new URLSearchParams({series:(642+plane)+'-contraste_dpfs',frame:frames[id][plane],structure:id,elbowCase:key});
}
const color=id=>colors[id]||'#7de5cc';
const at=(panel,series,f,id)=>panel.ann.slice(f,series)?.points?.find(p=>p.structure===id);
export function locate(panel,series,id,plane){
 const n=frames[id]?.[plane];
 if(!n||!series)return -1;
 return series.frames.findIndex(f=>f.sourceFrame===n&&at(panel,series,f,id));
}
// Educational geometry in a common XYZ frame, viewed from the front at 0°.
function model(svg,angle,selected,go){
 const ns='http://www.w3.org/2000/svg',a=angle*Math.PI/180;
 const paths=[];
 function stroke(id,w,pts,paint){
  const z=pts.reduce((n,[x,y,z])=>n+z*Math.cos(a)-x*Math.sin(a),0)/pts.length;
  const line=document.createElementNS(ns,'polyline');
  for(const [k,v] of Object.entries({points:pts.map(([x,y,z])=>[145+x*Math.cos(a)+z*Math.sin(a),y].join(',')).join(' '),
   stroke:paint||color(id),'stroke-width':w+(selected===id?3:0),'stroke-linejoin':'round','stroke-linecap':'round',fill:'none',opacity:paint?.length?0.68:selected===id?1:0.83}))line.setAttribute(k,v);
  if(id){line.setAttribute('aria-label',find(id)[1]);line.style.cursor='pointer';line.onclick=()=>go(id)}
  paths.push([z,line]);
 }
 const bone='#8095ab';
 stroke(0,39,[[0,18,0],[0,71,0]],bone);
 stroke(0,35,[[-49,87,0],[-26,83,0],[18,87,0],[53,78,0]],bone);
 stroke(0,26,[[28,79,-28],[18,110,-12],[14,140,0],[16,226,0]],bone);
 stroke(0,24,[[-37,119,0],[-37,150,0],[-30,172,3],[-37,224,5]],bone);
 stroke(0,15,[[-49,111,0],[-25,111,0]],bone);
 stroke(146201,6,[[55,75,5],[42,102,12],[26,123,14]]);
 stroke(1627,5,[[-55,80,0],[-60,97,2],[-56,115,3]]);
 stroke(146204,5,[[-55,80,-3],[-58,106,-19],[-31,133,-23],[2,151,-14]]);
 for(let j=0;j<20;j++){
  const ring=i=>[-34+25*Math.cos(i*.314),116,18*Math.sin(i*.314)];
  stroke(1628,4,[ring(j),ring(j+1)]);
 }
 stroke(9310,9,[[-16,16,34],[-12,77,39],[-17,132,27],[-19,156,15]]);
 stroke(932001,5,[[-19,155,15],[-22,162,9]]);
 stroke(932002,5,[[-15,155,16],[-20,174,10]]);
 svg.replaceChildren(...paths.sort((a,b)=>a[0]-b[0]).map(p=>p[1]));
}
export function attachElbow(panel,seriesList,params,initial){
 const ann=panel.ann,box=document.createElement('section');
 box.className='elbowAtlas';
 box.innerHTML=`<select aria-label="Структура локтя"><option value="">Все структуры · выбрать ориентир</option></select>
 <div class="eaRow" hidden><button>Акс</button><button>Кор</button><button>Саг</button><button>Зона</button></div>
 <small role="status"></small><details><summary>Поворотная схема · связки и бицепс</summary>
 <svg viewBox="0 0 290 248" aria-label="Условная модель локтя"></svg>
 <label>Поворот <input type="range" min="-180" max="180" value="0" step="5"><output>0°</output></label>
 <div class="eaKeys"></div><small>При 0° вид спереди, лучевая кость слева. Выберите линию или название для перехода к срезу. Модель условная, размеры и глубина схематичны. Пучки бицепса показаны у прикрепления.</small></details>`;
 panel.el.prepend(box);
 const q=s=>box.querySelector(s),select=q('select'),bar=q('.eaRow'),status=q('small'),buttons=[...bar.children],angle=q('input'),sheet=q('details');
 let id=0,zone=true,prior;
 function restore(){
  if(!prior)return;
  Object.assign(ann,prior);
  prior=null;
 }
 const isBursa=k=>k>=2387&&k<=2391;
 const group=document.createElement('optgroup');group.label='Сумки локтя';
 for(const [key,name] of landmarks){
  if(isBursa(key))group.append(new Option(name,key));
  else select.add(new Option(name,key));
 }
 select.append(group);
 // A ribbon replaces the old landmark ring. Release the transient nerve or tendon
 // filter before switching to the shared menu, including when a second panel is open.
 ann.exitLandmark=()=>{
  if(!id)return;
  restore();id=0;select.value='';bar.hidden=true;status.textContent='';
  select.options[0].textContent='Все структуры · выбрать ориентир';
  panel.focusedStructure=null;ann.syncSwitches();
 };
 ann.enterBursa=key=>{
  ann.exitLandmark();sheet.open=false;
  select.options[0].textContent='Вернуться к общей разметке';select.value=String(key);
 };
 ann.leaveBursa=()=>{
  if(isBursa(ann.selected))ann.selected=null;
  if(isBursa(panel.focusedStructure))panel.focusedStructure=null;
  select.value='';select.options[0].textContent='Все структуры · выбрать ориентир';
 };
 ann.controls.addEventListener('click',e=>{
  if(id&&e.target.closest('.hipBursaItem label,.filterButtons,.searchResults button,.individualRow,.compactGroup input')){
   ann.exitLandmark();ann.render();
  }
 },true);
 const pd=i=>seriesList.find(s=>s.id===(642+i)+'-contraste_dpfs');
 function draw(){model(q('svg'),Number(angle.value),id,go);q('output').value=angle.value+'°'}
 angle.oninput=draw;
 sheet.ontoggle=()=>{if(sheet.open)draw()};
 for(const k of [9310,932001,932002,146201,1627,146204,1628]){
  const b=document.createElement('button');b.textContent=find(k)[1];b.style.borderLeft='5px solid '+color(k);b.onclick=()=>go(k);q('.eaKeys').append(b);
 }
 function refresh(){
  if(!id)return;
  const s=panel.series,f=s.frames[panel.index],pt=at(panel,s,f,id);
  const on=ann.on&&ann.markers&&pt&&ann.active().has(pt.filter)&&!ann.hiddenStructures.has(id);
  status.textContent=!pt?'На этом срезе метки нет. Выберите проекцию.':!on?'Метка скрыта. Нажмите проекцию для возврата.':
   (zone?'Цветная зона поиска ≈, без точного контура. ':'')+'Кадр '+(panel.index+1)+' из '+s.frames.length;
  buttons[3].setAttribute('aria-pressed',String(zone));
  for(let i=0;i<3;i++)buttons[i].setAttribute('aria-pressed',String(s===pd(i)));
  if(!zone||!on||ann.displayedFrame!==f||ann.displayedSeries!==s)return;
  const marker=ann.overlay.querySelector('g[data-structure="'+id+'"] circle');
  if(!marker)return;
  const shape=s.id.endsWith('_dpfs')&&f.width===640&&f.height===670&&fields[id+':'+f.sourceFrame];
  const ring=shape?document.createElementNS('http://www.w3.org/2000/svg','polygon'):marker.cloneNode(false);
  if(shape){
   const w=panel.stage.clientWidth||360,h=panel.stage.clientHeight||500;
   ring.setAttribute('points',shape.map(([x,y])=>{
    const v=projectPoint({x:pt.x+x,y:pt.y+y},f,panel,w,h);
    return v.sx+','+v.sy;
   }).join(' '));
  }
  for(const [key,val] of Object.entries({r:16,fill:color(id),'fill-opacity':.2,stroke:color(id),'stroke-dasharray':'4 3','stroke-width':1.6,'pointer-events':'none'}))ring.setAttribute(key,val);
  marker.before(ring);
 }
 const original=ann.drawOverlay.bind(ann);
 ann.drawOverlay=(...args)=>{original(...args);refresh()};
 function go(key,plane=find(key)?.[2],source=null){
  if(ann.bursaeOnly&&!isBursa(key))ann.data.bursaMenu.isolate(ann,false);
  if(!key){restore();id=0;panel.reset();select.options[0].textContent='Все структуры · выбрать ориентир';bar.hidden=true;status.textContent='';ann.syncSwitches();ann.filtersUI();ann.render();return}
  if(!find(key))return;
  if(isBursa(key)){
   const suffix=panel.series.id.endsWith('dpfs')?'dpfs':'';
   const s=seriesList.find(s=>s.id===(642+plane)+'-contraste_'+suffix);
   const index=locate(panel,s,key,plane);
   if(index<0)return;
   if(panel.series!==s){panel.select.value=s.id;panel.select.onchange()}
   panel.move(index,false);ann.data.bursaMenu.focus(ann,key);
   return;
  }
  id=key;select.options[0].textContent='Вернуться к общей разметке';select.value=String(id);sheet.open=false;bar.hidden=false;
  const indexes=[0,1,2].map(i=>locate(panel,pd(i),id,i));
  if(source&&plane===0){
   const axial=pd(0),j=axial?.frames.findIndex(f=>f.sourceFrame===source&&at(panel,axial,f,key));
   if(j>=0)indexes[0]=j;
  }
  indexes.forEach((v,i)=>buttons[i].disabled=v<0);
  const s=pd(plane),index=indexes[plane];
  if(!(index>=0)){ann.selected=null;ann.render();status.textContent='На заданном кадре метка отсутствует. Выберите доступную проекцию.';return}
  if(!prior){
   prior={};
   for(const k of ['on','names','markers','selected','profileTransient','hiddenStructures','enabled'])prior[k]=ann[k];
   ann.profileTransient=true;
   ann.enabled=new Map([...ann.enabled].map(([k,v])=>[k,new Set(v)]));
   ann.hiddenStructures=new Set(ann.hiddenStructures);
  }
  if(panel.series!==s){panel.select.value=s.id;panel.select.onchange()}
  panel.move(index,false);panel.reset();
  const p=at(panel,s,s.frames[index],id);
  ann.on=ann.markers=true;ann.names=false;
  ann.active().clear();ann.active().add(p.filter);ann.hiddenStructures.delete(id);ann.selected=id;
  ann.syncSwitches();ann.filtersUI();ann.render();
  panel.focusedStructure=id;panel.focusAnatomyPoint();
  refreshButtons();
  if(box.isConnected&&box.getBoundingClientRect().top<0)box.scrollIntoView({block:'start'});
 }
 function refreshButtons(){buttons[3].setAttribute('aria-pressed',String(zone))}
 select.onchange=()=>go(Number(select.value));
 for(let i=0;i<3;i++)buttons[i].onclick=()=>go(id,i);
 buttons[3].onclick=()=>{zone=!zone;ann.drawOverlay()};
 if(initial&&isBursa(Number(params.get('structure')))&&ann.data.bursaMenu.focus(ann,Number(params.get('structure'))))return;
 if(initial==='restored'){
  const key=Number(params.get('structure'));
  if(find(key)&&at(panel,panel.series,panel.series.frames[panel.index],key)){
   id=key;select.value=String(key);bar.hidden=false;
   for(let i=0;i<3;i++)buttons[i].disabled=locate(panel,pd(i),id,i)<0;
   refreshButtons();
  }
 }else if(initial){
  const target=elbowTarget(params.get('elbowCase')),key=Number(params.get('structure'))||target?.structure;
  if(find(key)){
   const plane=[0,1,2].find(i=>pd(i)?.id===params.get('series')&&frames[key][i]===Number(params.get('frame')));
   go(key,plane,Number(params.get('nerveFrame')));
  }
 }
}
