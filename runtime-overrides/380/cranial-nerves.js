import {categories as atlasColors} from './anatomy-colors.js';
// T1 cranial nerve atlas. The original labels are landmarks, not segmentations.
// No nerve is extrapolated into unmarked slices or an absent sagittal hemisphere.
import {projectPoint} from './brain-screen-labels.js';
import {sellarDetailVisible} from './sellar-anatomy-menu.js';

export const nerveColor = atlasColors.nerves.color;
export const nerveDefinitions = [
 [7022,4901,'I','Обонятельный нерв','Обонятельная луковица и тракт у основания лобной доли; отдельные обонятельные нити на этой T1 не разрешены.'],
 [7024,4902,'II','Зрительный нерв','Внутричерепный, каналикулярный и видимый внутриорбитальный отделы. Контур траектории не является точной сегментацией оболочек.'],
 [7026,4903,'III','Глазодвигательный нерв','Межножковая цистерна, кавернозный синус, верхняя глазничная щель; мелкие орбитальные ветви на T1 не отделяются уверенно.'],
 [7032,4904,'IV','Блоковый нерв','Огибает средний мозг и проходит в латеральной стенке кавернозного синуса; тонкий нерв обычно неразличим на этой серии.'],
 [7033,4905,'V','Тройничный нерв','Цистернальный корешок и вход в Меккелеву полость.'],
 [7035,4913,'V','Тройничный (Гассеров) узел','Учебный ориентир узла в Меккелевой полости.'],
 [7037,4914,'V1','Глазной нерв','Кавернозный синус, верхняя глазничная щель и доступный проксимальный орбитальный ход.'],
 [7063,4915,'V2','Верхнечелюстной нерв','Круглое отверстие, крылонёбная ямка и доступные внечерепные ориентиры; тонкие дистальные ветви отдельно не подтверждены.'],
 [7094,4916,'V3','Нижнечелюстной нерв','Овальное отверстие и инфратемпоральное пространство; доступны проксимальные внечерепные ориентиры.'],
 [7131,4906,'VI','Отводящий нерв','Премостовая цистерна, канал Дорелло, кавернозный синус, верхняя глазничная щель. В орбите отдельный нерв часто неразличим.'],
 [7135,4907,'VII','Лицевой нерв','Мостомозжечковый угол, внутренний слуховой проход и проксимальные височные ориентиры. Дистальные околоушные ветви на общей T1 не подтверждены.'],
 [7159,4908,'VIII','Преддверно-улитковый нерв','Мостомозжечковый угол и внутренний слуховой проход; разделение отдельных пучков требует тонкой высококонтрастной серии.'],
 [7173,4909,'IX','Языкоглоточный нерв','Цистернальный сегмент, яремное отверстие и проксимальные внечерепные ориентиры.'],
 [7193,4910,'X','Блуждающий нерв','Цистернальный сегмент, яремное отверстие, верхняя часть каротидного пространства; нерв нельзя автоматически приравнивать к сосудам.'],
 [7228,4911,'XI','Добавочный нерв','Корешки и яремное отверстие; доступный проксимальный внечерепной ход по меткам источника.'],
 [7235,4912,'XII','Подъязычный нерв','Переднебоковая поверхность продолговатого мозга, канал подъязычного нерва и доступные проксимальные внечерепные ориентиры.'],
 [6340,4917,'','Зрительный перекрёст (хиазма)','Непарная структура над гипофизом; соединяет зрительные нервы с трактами.'],
 [6342,4918,'','Зрительный тракт','Продолжение зрительного пути от хиазмы до латерального коленчатого тела; не отдельная пара черепных нервов.'],
];
export const nerveFilterIds = nerveDefinitions.map(d=>d[1]);
export const isNerveFilter = id => nerveFilterIds.includes(id);
const byStructure = new Map(nerveDefinitions.map(def=>[def[0],def]));
const sourceName = def=>[def[2],def[3]].filter(Boolean).join(' · ');
const sideName = side=>side==='L'?'слева':side==='R'?'справа':'';
// Segment boundaries are conservative topographic estimates on the source
// anatomy series. Transition zones deliberately use combined terms.
const segmentNames = [
 'Ориентир хода', 'Обонятельная луковица', 'Обонятельный тракт',
 'Внутричерепный (цистернальный)', 'Каналикулярный', 'Внутриорбитальный',
 'Кавернозный', 'Верхняя глазничная щель / верхушка орбиты',
 'Кавернозный / цистернальный переход', 'Цистернальный корешок',
 'Тройничный узел в Меккелевой полости', 'Круглое отверстие',
 'Крылонёбная ямка / внечерепной', 'Овальное отверстие',
 'Подвисочная ямка / внечерепной', 'Скат / канал Дорелло',
 'Внутренний слуховой проход', 'Вход в канал лицевого нерва',
 'Яремное отверстие', 'Проксимальный внечерепной',
 'Канал подъязычного нерва', 'Зрительный перекрёст', 'Зрительный тракт',
 'Цистернальный / отверстие переход', 'Глазничный / кавернозный переход',
 'Область обонятельных нитей у решётчатой пластинки',
];
const compactSegments = [
 'Ориентир','Луковица','Тракт','Цистерна','Канал','Орбита',
 'Кавернозный','Верхушка орбиты','Кавернозный / цистерна','Корешок',
 'Гассеров узел','Круглое отверстие','Крылонёбная ямка','Овальное отверстие',
 'Подвисочная ямка','Канал Дорелло','Внутр. слуховой проход','Вход в лицевой канал',
 'Яремное отверстие','Внечерепной','Подъязычный канал','Хиазма','Зрительный тракт',
 'Цистерна / отверстие','Орбита / кавернозный','Решётчатая пластинка',
];
const mapSegments = {
 7022:{ax:[[99,25]],cor:[[99,25]],sag:[[99,25]]},
 7024:{ax:[[79,3],[82,4]],cor:[[36,5],[43,4],[99,3]],sag:[[13,3],[19,4],[99,5]]},
 7026:{ax:[[82,3],[85,8],[99,7]],cor:[[45,7],[60,6],[99,3]],sag:[[10,3],[14,8],[99,7]]},
 7032:{ax:[[99,3]],cor:[[46,7],[73,6],[99,3]],sag:[[99,3]]},
 7033:{ax:[[99,9]],cor:[[99,9]],sag:[[99,9]]},
 7035:{ax:[[99,10]],cor:[[99,10]],sag:[[99,10]]},
 7037:{ax:[[88,7],[99,6]],cor:[[45,7],[99,6]],sag:[[16,6],[99,7]]},
 7063:{ax:[[129,11]],cor:[[54,12],[99,11]],sag:[[16,11],[99,12]]},
 7094:{ax:[[102,13],[119,14]],cor:[[60,14],[99,13]],sag:[[18,13],[99,14]]},
 7131:{ax:[[89,7],[98,6],[104,15],[119,3]],cor:[[42,7],[60,6],[70,15],[99,3]],sag:[[11,3],[15,15],[19,6],[99,24]]},
 7135:{ax:[[100,17],[104,16],[119,9]],cor:[[81,17],[84,16],[99,9]],sag:[[21,9],[28,16],[99,17]]},
 7159:{ax:[[103,16],[119,9]],cor:[[85,16],[99,9]],sag:[[19,9],[99,16]]},
 7173:{ax:[[112,9],[117,18],[129,19]],cor:[[82,19],[86,18],[99,9]],sag:[[18,9],[22,18],[99,19]]},
 7193:{ax:[[113,9],[117,18],[129,19]],cor:[[82,19],[86,18],[99,9]],sag:[[18,9],[22,18],[99,19]]},
 7228:{ax:[[113,9],[117,18],[129,19]],cor:[[82,19],[86,18],[99,9]],sag:[[18,9],[22,18],[99,19]]},
 7235:{ax:[[118,20],[129,9]],cor:[[82,19],[86,20],[99,9]],sag:[[15,9],[20,20],[99,19]]},
 6342:{ax:[[99,22]],cor:[[99,22]],sag:[[99,22]]},
};
const segmentFor = (id,plane,index)=>mapSegments[id]?.[plane]?.find(([end])=>index<=end)?.[1]??0;
export const segmentStructure = (filter,segment,side)=>3000000+filter*100+segment*3+({R:0,L:1,M:2}[side]??2);
const chiasmGeometry={
 ax:{77:[[225,252],[239,252],[250,251],[264,250]],78:[[225,247],[238,247],[249,247],[265,246]]},
 cor:{51:[[218,331],[234,332],[250,333],[267,333]],52:[[218,330],[235,330],[251,331],[266,331]],53:[[219,329],[235,329],[250,330],[265,330]],54:[[219,328],[234,328],[250,329],[265,329]],55:[[219,326],[235,326],[250,327],[266,327]],56:[[219,326],[235,325],[250,326],[266,326]],57:[[220,324],[235,324],[250,325],[265,325]],58:[[222,322],[235,322],[250,323],[264,322]]},
 sag:{0:[[162,272],[171,270],[179,267]],1:[[161,272],[171,270],[180,267]],2:[[161,272],[171,269],[180,267]],3:[[161,272],[171,269],[180,267]],4:[[160,272],[170,270],[181,267]],5:[[160,272],[170,270],[182,267]],6:[[158,273],[170,270],[182,267]],7:[[156,275],[170,271],[183,266]]}
};
const sourceNote = 'Точка — исходный анатомический ориентир. Жёлтая пунктирная область показывает ожидаемое положение на исходном МР-кадре, а не доказанную границу нерва. Симметричный перенос на другую сторону также ориентировочный.';
const visualNote = 'Орбитальный участок зрительного нерва сопоставлен с видимым низкосигнальным тяжем на исходном T1. Цвет проходит вдоль его оси; контур остаётся приблизительным.';
const sourceRadius = id=>id===7024?3.5:id===7033||id===7159||id===7035?3:2;
const oppositeX = (series,index,frame,x,y,anatomyPoints=[]) => {
 // Coordinate mapping used by the existing field registration. Reflect only
 // as a tentative topographic counterpart, never as confirmed segmentation.
 const midIds=new Set([3835,6340,6660,6221,6007,5069,5689]);
 const known=anatomyPoints.filter(p=>midIds.has(p.structure)&&Math.abs(p.x-frame.width/2)<16&&Math.abs(p.y-y)<150);
 let midline=null;
 if(known.length){
  let sum=0,weight=0;
  for(const p of known){const w=1/(15+Math.abs(p.y-y));sum+=p.x*w;weight+=w;}
  midline=sum/weight;
 }
 if(midline!==null)return 2*midline-x;
 if(series==='ax')return frame.width-x;
 const b=.001784, c=.039949*index+15.4395, a=.918378;
 return 2*(frame.width/2-b*y-c)/a-x;
};

// Visually reviewed intraorbital optic course (source pixel coordinates).
// These are polylines along the candidate nerve axis, not invented 3D tracks.
// Axial 78–82: posterior globe to orbital apex. Both sides read independently.
const opticPaths = {
 ax:{
  78:{R:[[158,131],[163,143],[174,158]],L:[[316,126],[309,139]]},
  79:{R:[[162,133],[168,151],[171,165]],L:[[318,127],[309,145],[301,155]]},
  80:{R:[[161,133],[166,151],[175,169],[182,183]],L:[[317,130],[307,151],[300,169]]},
  81:{R:[[164,133],[169,151],[176,168],[185,181]],L:[[317,132],[306,150],[296,167],[287,180]]},
  82:{R:[[165,140],[173,158],[182,177]],L:[[312,134],[304,152],[296,169]]}
 },
 // Sagittal source only contains the half lateral to the midline.
 sag:{
  21:{L:[[100,290],[112,293],[125,295]]},
  23:{L:[[83,293],[95,293],[109,294]]},
  24:{L:[[80,292],[92,292],[107,291]]},
  25:{L:[[76,291],[87,292],[99,292]]},
  26:{L:[[66,291],[78,293],[90,293]]},
  27:{L:[[66,291],[76,292],[85,292]]},
  28:{L:[[66,291],[74,292],[82,292]]}
 },
};
// The coronal nerve is seen in cross-section. Add the visible anterior
// retrobulbar portion where the original labels begin too far posteriorly.
const opticCor = {
 18:{R:[154,331],L:[317,337]},
 19:{R:[156,333],L:[316,337]},
 20:{R:[157,334],L:[313,335]},
 21:{R:[160,335],L:[311,335]},
};

// The proximal trigeminal root is discernible on the matching T1 slices.
// Separate review of both axial sides; dashed axis where partial volume limits certainty.
const trigeminalPaths={
 ax:{
  94:{R:[[189,300],[189,310],[193,323]],L:[[296,297],[293,307],[290,317]]},
  95:{R:[[188,305],[189,317],[193,329]],L:[[296,302],[293,314],[290,326]]}
 },
 sag:{
  16:{L:[[226,316],[237,317],[247,316]]},
  17:{L:[[214,318],[227,318],[239,316]]},
  18:{L:[[211,319],[223,319],[234,318]]}
 }
};
export function withCranialNerves(data,seriesList){
 const notes={...data.structureNotes};
 const aliases={...data.searchAliases};
 const filters=nerveDefinitions.map(def=>({id:def[1],name:sourceName(def),parent:998,default:false,color:nerveColor}));
 const slices={...data.slices}, fields={};
 let nextId=1900000000;
 for(const series of seriesList.filter(s=>['ax','cor','sag'].includes(s.id))){
  for(const [index,frame] of series.frames.entries()){
   const old=slices[frame.annotation]??{points:[],masks:[]};
   const points=[],regions=[];
   const add=(def,side,x,y,approximate,originalId,geometry=null,segment=segmentFor(def[0],series.id,index))=>{
    const [id,filter,number,baseName,detail]=def;
    if(x<0||x>=frame.width||y<0||y>=frame.height)return;
    const structure=segmentStructure(filter,segment,side);
    const segmentName=segmentNames[segment];
    const name=(approximate?'≈ ':'')+[sourceName(def),[4917,4918].includes(filter)?null:segmentName,sideName(side)].filter(Boolean).join(' · ');
    const shortName=(approximate?'≈ ':'')+(filter===4917?'Хиазма':filter===4918?'Зрительный тракт '+(side==='L'?'Л':'П'):
      number+' · '+compactSegments[segment]+' '+(side==='L'?'Л':'П'));
    notes[structure]=detail+' '+(filter===4917?'Цветовая разметка видимой хиазмы, граница ориентировочная.':id===7024?sourceNote+' '+visualNote:sourceNote);
    aliases[structure]=[baseName,number+' пара',segmentName,filter===4917?'хиазма|зрительный перекрест':'',id===7037?'первая ветвь тройничного':id===7063?'вторая ветвь тройничного':id===7094?'третья ветвь тройничного':''].filter(Boolean).join('|');
    const point={id:originalId??nextId++,structure,filter,x,y,name,shortName,color:nerveColor,preserveColor:true,category:'nerves',approximate,nerveLandmark:true,nerveSegment:segment};
    points.push(point);
    regions.push({structure,filter,segment,center:[x,y],radius:sourceRadius(id),points:geometry,approximate});
   };
   for(const point of old.points){
    if(point.structure===6340){
     // Retain the existing diencephalic point while exposing the chiasm as
     // its own midline structure in the nerve menu.
     points.push(point);
     add(byStructure.get(6340),'M',point.x,point.y,false,null,chiasmGeometry[series.id]?.[index]??null,21);
     continue;
    }
    if([6811,6813,6342].includes(point.structure)){
     points.push(point);
     const def=byStructure.get(point.structure===6342?6342:7022);
     const segment=point.structure===6811?1:point.structure===6813?2:22;
     add(def,'L',point.x,point.y,true,null,null,segment);
     if(series.id!=='sag'){
      const x=Math.round(oppositeX(series.id,index,frame,point.x,point.y,old.points));
      if(Math.abs(x-point.x)>7)add(def,'R',x,point.y,true,null,null,segment);
     }
     continue;
    }
    const def=point.filter===999?byStructure.get(point.structure):null;
    if(!def){points.push(point);continue;}
    const side=series.id==='sag'?'L':'R';
    add(def,side,point.x,point.y,true,point.id);
    if(series.id!=='sag'){
     const x=oppositeX(series.id,index,frame,point.x,point.y,old.points);
     if(Math.abs(x-point.x)>7)add(def,'L',Math.round(x),point.y,true);
    }
   }
   const reviewed=opticPaths[series.id]?.[index];
   for(const [side,path] of Object.entries(reviewed??{})){
    // Draw the reviewed path and show small individual trajectory points in
    // points mode, retaining any separate original intracranial landmark.
    const def=byStructure.get(7024);
    const middle=path[Math.floor(path.length/2)];
    add(def,side,middle[0],middle[1],false,null,path,5);
    const template=points.at(-1);
    for(const [x,y] of path){
     if(x===middle[0]&&y===middle[1])continue;
     points.push({...template,id:nextId++,x,y,nerveTrajectory:true});
    }
   }
   for(const [side,path] of Object.entries(trigeminalPaths[series.id]?.[index]??{})){
    const middle=path[Math.floor(path.length/2)];
    add(byStructure.get(7033),side,middle[0],middle[1],true,null,path,9);
    const template=points.at(-1);
    for(const [x,y] of path)if(x!==middle[0]||y!==middle[1])points.push({...template,id:nextId++,x,y,nerveTrajectory:true});
   }
   if(series.id==='cor')for(const [side,[x,y]] of Object.entries(opticCor[index]??{}))add(byStructure.get(7024),side,x,y,false,null,null,5);
   if(regions.length){fields[frame.annotation]=regions;slices[frame.annotation]={...old,points};}
  }
 }
 return {...data,slices,cranialNerveFields:fields,nerveFilterIds,
  filters:{...data.filters,brain3dmri:[...data.filters.brain3dmri.map(f=>f.id===1000?{...f,parent:null}:f),...filters]},
  structureNotes:notes,searchAliases:aliases};
}

export function drawCranialNerveFields(layer,frame,view,w,h){
 const regions=layer.data.cranialNerveFields?.[frame.annotation];
 if(!regions||!layer.masks)return;
 const active=layer.active(),ns='http://www.w3.org/2000/svg';
 const sx=400/frame.width*Math.min(w/700,h/760)*view.zoom;
 for(const r of regions){
  if(!active.has(r.filter)||layer.hiddenStructures.has(r.structure)||!sellarDetailVisible(r.filter,r.center[0],r.center[1],frame,active))continue;
  const coords=(r.points??[r.center]).map(([x,y])=>projectPoint({x,y},frame,view,w,h));
  if(!coords.some(p=>p.sx>=0&&p.sx<=w&&p.sy>=0&&p.sy<=h))continue;
  const tag=r.points?'polyline':'circle';
  const el=document.createElementNS(ns,tag);
  el.classList.add('cranialNerveField');el.dataset.structure=String(r.structure);el.dataset.filter=String(r.filter);el.dataset.segment=String(r.segment);el.dataset.approximate=String(r.approximate);
  const attrs=r.points?{points:coords.map(p=>p.sx+','+p.sy).join(' '),fill:'none',stroke:nerveColor,'stroke-width':Math.max(3,(r.filter===4917?9:7)*sx),'stroke-opacity':r.approximate ? .68 : .8,'stroke-dasharray':r.approximate?'5 2':'none','stroke-linecap':'round','stroke-linejoin':'round'}:
   {cx:coords[0].sx,cy:coords[0].sy,r:Math.max(2,r.radius*sx),fill:nerveColor,'fill-opacity':r.approximate ? .33 : .7,stroke:nerveColor,'stroke-width':1.2,'stroke-dasharray':r.approximate?'2 2':'none'};
  for(const [key,value] of Object.entries(attrs))el.setAttribute(key,String(value));
  // The regular point marker is the selectable labelled target.
  el.setAttribute('pointer-events','none');
  layer.overlay.append(el);
 }
}
