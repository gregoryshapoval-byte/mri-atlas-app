// 3D T1 skull atlas: native MR coordinates, cross-checked against the separately
// acquired head CT. Never copy CT coordinates into MRI or imply registration.
import {skullLateral} from './skull-base-spaces.js';
import {projectPoint} from './brain-screen-labels.js';
export const boneGroups=[
 [5600,'Свод черепа','#E8D6A0',[5700,5701,5702]],
 [5601,'Основание черепа','#E7B987',[5703,4303,4309,4310]],
 [5602,'Лобная кость','#F6BC73',[5710,5711,5311]],
 [5603,'Теменные кости','#78C8F4',[5712]],
 [5604,'Затылочная кость','#9BDBA3',[5713,5714,4313]],
 [5605,'Височные кости','#D9A6F8',[5715,5716,5717,5718,5719,4304]],
 [5606,'Клиновидная кость','#ECA0A3',[5720,5721,5722,5312,5313]],
 [5607,'Решётчатая кость','#77DCD3',[5723,5724,5725,5726,5310]],
 [5608,'Швы черепа','#F5E3A1',[5730,5731,5732,5733]],
 [5609,'Каналы и отверстия','#F4DC8A',[4308,4307,4312,4314,4315,4316,4317,5314,4318,5315,5740,5741,5742,5743]]
];
export const boneRoots=boneGroups.map(g=>g[0]);
const defs=[
 [5700,'Диплоэ · костный мозг свода',[397],'diploe|губчатое вещество'],
 [5701,'Наружная пластинка свода',[],'tabula externa|наружная кортикальная пластинка'],
 [5702,'Внутренняя пластинка свода',[],'tabula interna|внутренняя кортикальная пластинка'],
 [5703,'Костная часть основания',[406],'basis cranii|основание черепа'],
 [5710,'Лобная чешуя',[482],'os frontale|лобная кость'],
 [5711,'Надглазничный край / надбровная дуга',[485],'надглазничный край'],
 [5712,'Теменная кость',[462],'os parietale|теменные кости'],
 [5713,'Затылочная чешуя',[522],'os occipitale|затылочная кость'],
 [5714,'Базилярная часть затылочной кости',[517],'pars basilaris|нижний скат'],
 [5715,'Чешуйчатая часть височной кости',[9683],'os temporale|височная кость'],
 [5716,'Пирамида височной кости',[9707],'каменистая часть|pars petrosa'],
 [5717,'Сосцевидный отросток',[611],'processus mastoideus'],
 [5718,'Шиловидный отросток',[657],'processus styloideus'],
 [5719,'Барабанная часть',[662],'pars tympanica'],
 [5720,'Тело клиновидной кости',[552],'os sphenoidale|клиновидная кость'],
 [5721,'Турецкое седло',[556],'sella turcica'],
 [5722,'Спинка седла',[560],'dorsum sellae'],
 [5723,'Петушиный гребень',[692],'crista galli'],
 [5724,'Перпендикулярная пластинка',[694],'lamina perpendicularis'],
 [5725,'Решётчатый лабиринт',[695],'os ethmoidale|решетчатая кость'],
 [5726,'Глазничная пластинка решётчатой кости',[699],'lamina papyracea|бумажная пластинка'],
 [5730,'Сагиттальный шов',[],'sutura sagittalis'],
 [5731,'Венечный шов',[],'sutura coronalis'],
 [5732,'Ламбдовидный шов',[],'sutura lambdoidea'],
 [5733,'Чешуйчатый шов',[],'sutura squamosa'],
 [5740,'Рваное отверстие',[418],'foramen lacerum'],
 [5741,'Шилососцевидное отверстие',[658],'foramen stylomastoideum'],
 [5742,'Крыловидный канал',[606],'видиев канал|vidian'],
 [5743,'Наружный слуховой проход',[665],'meatus acusticus externus']
];
const ctReferences={"5700":[["ax-bone",41,397],["sag-bone",142,397],["cor-bone",260,397]],"5703":[["ax-bone",88,406],["sag-bone",138,406],["cor-bone",260,406]],"5710":[["ax-bone",29,482],["sag-bone",138,482],["cor-bone",216,482]],"5711":[["ax-bone",59,485],["sag-bone",138,485],["cor-bone",194,485]],"5712":[["ax-bone",42,462],["sag-bone",143,462],["cor-bone",273,462]],"5713":[["ax-bone",79,522],["sag-bone",141,522],["cor-bone",308,522]],"5714":[["ax-bone",95,517],["sag-bone",119,517],["cor-bone",254,517]],"5715":[["ax-bone",75,9683],["sag-bone",156,9683],["cor-bone",250,9683]],"5716":[["ax-bone",93,9707],["sag-bone",146,9707],["cor-bone",264,9707]],"5717":[["ax-bone",98,611],["sag-bone",157,611],["cor-bone",269,611]],"5718":[["ax-bone",105,657],["sag-bone",144,657],["cor-bone",257,657]],"5719":[["ax-bone",91,662],["sag-bone",149,662],["cor-bone",258,662]],"5720":[["ax-bone",80,552],["sag-bone",126,552],["cor-bone",237,552]],"5721":[["ax-bone",77,556],["sag-bone",118,556],["cor-bone",242,556]],"5722":[["ax-bone",75,560],["sag-bone",118,560],["cor-bone",246,560]],"5723":[["ax-bone",67,692],["sag-bone",116,692],["cor-bone",210,692]],"5724":[["ax-bone",80,694],["cor-bone",205,694]],"5725":[["ax-bone",71,695],["sag-bone",123,695],["cor-bone",210,695]],"5726":[["ax-bone",75,699],["sag-bone",125,699],["cor-bone",211,699]],"5740":[["ax-bone",88,418],["sag-bone",127,418],["cor-bone",248,418]],"5741":[["ax-bone",98,658],["sag-bone",148,658],["cor-bone",265,658]],"5742":[["ax-bone",87,606],["sag-bone",128,606],["cor-bone",237,606]],"5743":[["ax-bone",89,665],["sag-bone",152,665],["cor-bone",258,665]]};

export const boneDefinitions=defs;
export const newBoneIds=new Set([...boneRoots,...defs.map(d=>d[0])]);
export const boneIds=new Set([...newBoneIds,...boneGroups.flatMap(g=>g[3])]);
export const boneGroupFor=id=>boneGroups.find(g=>g[0]===id);
const ownGroupFor=id=>boneGroups.find(g=>g[3].includes(id));
const comparisonGroups=new Set([5602,5603,5604,5605,5606,5607]);
export function boneDetailVisible(p,frame,active){
 if(!p.skullBone||p.boneOverview||frame.src.includes('/sag-'))return true;
 const group=ownGroupFor(p.filter)?.[0];
 return !comparisonGroups.has(group)||!active.has(group)||!frame.boneOverviewGroups?.includes(group)||skullLateral(frame,p.x,p.y)>=-25;
}
// Coordinates on native images downscaled 2:1 for visual audit. Each record is
// [frame index, landmark id, x, y, optional contralateral x, y]. No mirroring.
const anchors={
ax:[
 [0,5700,94,126,145,126],[3,5700,86,133,154,133],[6,5700,80,141,160,141],[9,5700,76,146,166,146],[11,5700,70,145,174,145],
 [12,5700,120,50,122,253],[12,5701,120,47],[12,5702,120,54],[12,5710,120,50],[12,5712,47,137,194,137],[12,5730,120,50],
 [25,5700,120,33,120,271],[25,5701,120,30],[25,5702,120,37],[25,5710,120,33],[25,5712,27,149,211,149],[25,5713,120,271],[25,5731,39,83,201,82],[25,5732,52,239,188,239],
 [40,5700,119,20,120,281],[40,5701,119,17],[40,5702,119,25],[40,5710,119,24],[40,5712,20,150,222,151],[40,5713,120,280],[40,5731,30,70,209,70],[40,5732,46,251,196,250],
 [55,5700,120,18,120,282],[55,5701,120,15],[55,5702,120,23],[55,5710,83,28,158,28],[55,5712,21,156,222,155],[55,5713,120,281],[55,5733,20,125,221,125],
 [68,5700,119,290],[68,5710,59,41,181,40],[68,5711,62,38,180,38],[68,5713,120,290],[68,5715,20,141,221,139],[68,5723,120,63],
 [79,5703,63,92,178,92],[79,5713,120,288],[79,5715,20,138,223,138],[79,5720,120,137],[79,5725,106,85,134,85],[79,5726,95,83,147,83],
 [89,5722,120,135],[90,5721,120,131],[90,5703,63,92,178,92],[90,5713,120,298],[90,5715,21,130,220,130],[90,5720,120,139],[90,5725,104,84,135,84],[90,5726,94,86,146,86],
 [100,5703,80,146,160,145],[100,5713,120,300],[100,5716,76,151,166,151],[100,5717,30,209,212,208],[100,5720,120,141],[100,5740,94,147,146,147],[100,5742,102,118,137,118],
 [110,5703,120,141],[110,5713,120,269],[110,5714,120,141],[110,5717,33,204,210,204],[110,5719,31,180,210,180],[110,5743,24,196,217,196],[110,5741,45,214,195,214],
 [120,5713,120,259],[120,5717,30,205,212,205],[120,5718,51,161,190,161],[120,5741,43,211,200,211],
 [124,5717,35,184,207,184],
],
cor:[
 [0,5710,119,59],[0,5700,119,59],[0,5711,59,140,183,140],
 [5,5710,119,53],[5,5700,119,53],[5,5711,57,140,182,140],
 [20,5710,119,33],[20,5700,119,33],[20,5701,119,30],[20,5702,119,38],[20,5711,65,143,175,143],[20,5724,120,204],
 [35,5710,119,27],[35,5700,119,26],[35,5701,119,22],[35,5702,119,31],[35,5723,120,162],[35,5724,120,205],[35,5725,103,192,138,192],[35,5726,96,190,145,190],
 [50,5700,119,20],[50,5710,62,39,178,39],[50,5712,35,73,205,73],[50,5703,75,207,166,207],[50,5720,120,212],[50,5731,48,58,193,58],
 [52,5721,121,187],[55,5721,120,189],[58,5721,119,187],[60,5722,120,183],[65,5700,119,21],[65,5712,42,55,199,55],[65,5715,15,175,226,175],[65,5703,87,212,155,212],[65,5720,120,211],[65,5733,23,139,218,139],
 [80,5700,119,16],[80,5712,49,37,191,37],[80,5715,9,165,232,165],[80,5716,62,212,180,212],[80,5740,88,217,153,217],
 [95,5700,119,18],[95,5712,35,54,207,54],[95,5715,7,156,233,156],[95,5716,62,220,181,220],[95,5717,35,218,205,218],[95,5718,56,238,185,238],[95,5719,41,200,199,200],[95,5743,25,196,215,196],
 [110,5700,119,21],[110,5712,38,57,202,57],[110,5717,29,216,211,216],[110,5713,119,256],[110,5732,40,207,201,207],
 [125,5700,119,37],[125,5713,119,37],[125,5712,51,65,190,65],[125,5732,119,39],
 [140,5700,119,76],[140,5713,119,80],[140,5701,119,72],[140,5702,119,85],
 [150,5700,119,98],[150,5713,119,98],[153,5700,119,102],[153,5713,119,102],[156,5700,119,108],[156,5713,119,108],
],
sag:[
 [0,5700,125,25],[0,5701,125,22],[0,5702,125,30],[0,5710,50,33],[0,5712,133,26],[0,5713,217,124],[0,5714,101,166],[0,5720,91,150],[0,5721,87,154],[0,5722,97,149],[0,5723,46,128],[0,5724,44,160],[0,5730,126,25],[0,5731,85,30],[0,5732,195,50],
 [4,5721,87,154],[4,5722,97,148],[6,5721,85,152],[8,5700,130,26],[8,5710,50,33],[8,5712,135,28],[8,5713,216,133],[8,5714,101,165],[8,5720,94,151],[8,5724,46,166],[8,5725,49,142],[8,5731,85,31],[8,5732,195,51],
 [16,5700,133,28],[16,5710,50,40],[16,5712,132,29],[16,5713,217,137],[16,5716,110,158],[16,5720,98,151],[16,5725,48,144],[16,5726,48,145],[16,5731,87,33],[16,5732,193,54],
 [24,5700,130,34],[24,5710,50,45],[24,5712,132,35],[24,5713,215,142],[24,5716,103,165],[24,5703,103,165],[24,5731,85,40],[24,5732,192,61],
 [32,5700,129,40],[32,5710,50,51],[32,5712,132,42],[32,5713,216,151],[32,5716,111,168],[32,5703,103,168],
 [40,5700,131,45],[40,5710,50,52],[40,5712,132,46],[40,5713,214,155],[40,5717,155,195],[40,5716,109,183],
 [48,5700,126,51],[48,5710,50,66],[48,5712,126,52],[48,5713,200,154],[48,5717,146,198],[48,5719,120,181],[48,5743,121,177],
 [56,5700,120,68],[56,5712,120,70],[56,5715,176,127],[56,5717,139,203],[56,5719,113,191],[56,5743,113,184],
 [59,5712,120,76],[61,5712,120,83],
]
};
// Local narrow marrow ribbons, only where the reference slice has visible
// T1-bright diploic marrow. They are NOT whole-bone or cortical masks.
const ribbons={
 ax:{25:[[5710,[[90,37],[105,33],[120,32],[136,33],[151,37]]],[5713,[[91,266],[105,270],[120,272],[135,270],[150,266]]]],40:[[5710,[[90,25],[105,20],[120,19],[135,21],[151,26]]],[5713,[[92,276],[106,280],[120,281],[134,280],[149,276]]]]},
 cor:{20:[[5710,[[88,43],[103,36],[119,33],[135,36],[151,43]]]],95:[[5712,[[89,23],[104,19],[119,18],[134,20],[149,24]]]],140:[[5713,[[91,80],[105,77],[119,76],[133,77],[147,81]]]]},
 sag:{8:[[5712,[[100,25],[115,25],[130,26],[145,29]]]],24:[[5712,[[105,32],[120,34],[135,35],[150,39]]]],32:[[5712,[[103,38],[118,39],[133,42],[149,46]]]]}
};
// Points interpolate only between two reviewed anchors with unchanged laterality
// and short intervals. Do not extend beyond anchors, or interpolate canal/shunt,
// suture or thin cortical structures. All positions retain the ≈ qualifier.
function pointsOnPlane(plane,index){
 const rows=anchors[plane]??[],result=[];
 for(const [id] of defs){
  const track=rows.filter(r=>r[1]===id);
  const exact=track.filter(r=>r[0]===index);
  if(exact.length){result.push(...exact);continue;}
  if(id>=5730||id===5701||id===5702||id===5718||id===5719||id===5723||id===5726)continue;
  const lo=track.filter(r=>r[0]<index).at(-1),hi=track.find(r=>r[0]>index);
  if(!lo||!hi||hi[0]-lo[0]>15||lo.length!==hi.length)continue;
  if(lo.slice(2).some((v,i)=>i%2===0&&Math.hypot(v-hi[i+2],lo[i+3]-hi[i+3])>40))continue;
  const t=(index-lo[0])/(hi[0]-lo[0]);
  result.push([index,id,...lo.slice(2).map((v,i)=>Math.round(v+(hi[i+2]-v)*t))]);
 }
 return result;
}
export function withSkullBones(data){
 const slices={...data.slices},structureNotes={...data.structureNotes},searchAliases={...data.searchAliases},structureLinks={...data.structureLinks},boneFields={};
 const filters=[...data.filters.brain3dmri];
 for(const [id,name,color] of boneGroups){filters.push({id,name,color,default:false,skullBoneGroup:true});structureNotes[850000+id]='≈ Общий костный ориентир справа у пациента; слева показаны отдельные части, где они размечены.';searchAliases[850000+id]=name;}
 for(const [id,name,ctIds,aliases] of defs){
  const [parent,,color]=ownGroupFor(id);
  filters.push({id,name,color,parent,default:false,skullBone:true});
  const structure=850000+id;
  structureNotes[structure]=structureNotes[id]='≈ Учебный ориентир на исходной 3D T1. Костный мозг может быть видим; кортикальные пластинки, швы и мелкие каналы не сегментированы. Для костных границ использовать КТ в костном окне. '+(id>=5730&&id<=5733?'Положение шва ориентировочное, не подтверждение его проходимости.':'');
  searchAliases[structure]=searchAliases[id]=name+'|'+aliases;
  structureLinks[structure]=(ctReferences[id]??[]).map(([series,frame,ctStructure])=>({title:'КТ · '+series.split('-')[0].toUpperCase()+' · исходная метка',url:'head-ct.html?series='+series+'&frame='+frame+'&structure='+ctStructure}));
  if(!structureLinks[structure].length)structureLinks[structure]=[{title:'КТ · костное окно (без метки этой структуры)',url:'head-ct.html'}];

 }
 let marker=1996000000;
 for(const series of data.searchSeries??[])for(const [index,f] of series.frames.entries()){
  const old=slices[f.annotation];if(!old)continue;
  const points=[...old.points];
  for(const [,id,...xy] of pointsOnPlane(series.id,index)){
   const [,name]=defs.find(d=>d[0]===id),color=ownGroupFor(id)[2];
   for(let i=0;i<xy.length;i+=2){
    const x=Math.round(xy[i]*2),y=Math.round(xy[i+1]*2);
    if(x<0||y<0||x>=f.width||y>=f.height)continue;
    points.push({id:marker++,structure:850000+id,filter:id,x,y,name:'≈ '+name,approximate:true,preserveColor:true,color,skullBone:true});
   }
  }
  f.boneOverviewGroups=[];
  if(series.id!=='sag')for(const [id,name,color,parts] of boneGroups){
   if(!comparisonGroups.has(id))continue;
   const right=points.find(p=>p.skullBone&&parts.includes(p.filter)&&skullLateral(f,p.x,p.y)<-25);
   if(right){f.boneOverviewGroups.push(id);points.push({...right,id:marker++,structure:850000+id,filter:id,name:'≈ '+name,boneOverview:true,color});}
  }
  if(ribbons[series.id]?.[index])boneFields[f.annotation]=ribbons[series.id][index].map(([filter,coordinates])=>({filter,coordinates:coordinates.map(([x,y])=>[x*2,y*2]),color:ownGroupFor(filter)[2]}));
  if(points.length!==old.points.length)slices[f.annotation]={...old,points};
 }
 return {...data,slices,boneFields,structureLinks,skullBoneIds:[...boneIds],structureNotes,searchAliases,filters:{...data.filters,brain3dmri:filters}};
}
export function boneFrame(data,series,index,ids){
 const nearest=s=>s.frames.map((f,i)=>data.slices[f.annotation]?.points.some(p=>ids.includes(p.filter))?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-index)-Math.abs(b-index))[0];
 const i=nearest(series);if(i!==undefined)return {series,index:i};
 for(const s of data.searchSeries??[]){const i=nearest(s);if(i!==undefined)return {series:s,index:i};}
 return null;
}
export function drawBoneFields(layer,frame,view,w,h){
 if(!layer.masks)return;
 for(const field of layer.data.boneFields?.[frame.annotation]??[]){
  if(!layer.active().has(field.filter))continue;
  const p=field.coordinates.map(([x,y])=>projectPoint({x,y},frame,view,w,h));
  const el=document.createElementNS('http://www.w3.org/2000/svg','polyline');el.classList.add('skullBoneField');el.dataset.filter=String(field.filter);
  for(const [k,v] of Object.entries({points:p.map(q=>q.sx+','+q.sy).join(' '),fill:'none',stroke:field.color,'stroke-opacity':.7,'stroke-width':Math.max(1,3*Math.min(w/700,h/760)*view.zoom),'stroke-linecap':'round','pointer-events':'none'}))el.setAttribute(k,String(v));
  layer.overlay.append(el);
 }
}
