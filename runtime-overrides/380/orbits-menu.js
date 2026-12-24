import {categories as atlasColors} from './atlas-point-colors.js';
// MRI-based orbit teaching atlas. Coordinates refer to the original 481x636
// brain3dmri images, not the independent CT/face-neck acquisitions.
import {projectPoint} from './brain-screen-labels.js';
import {skullLateral} from './skull-base-spaces.js';
export const orbitalGroups=[
 [5800,'Глазное яблоко',atlasColors.organs.color,[5810,5811,5812,5813,5814,5815]],
 [5801,'Клетчатка и мышечный конус',atlasColors.spaces.color,[5820,5821,5822,5823]],
 [5802,'Глазодвигательные мышцы',atlasColors.muscles.color,[5014,5015,5016,5017,5018,5019,5020]],
 [5803,'Нервы и верхушка орбиты',atlasColors.nerves.color,[4902,4917,4903,4904,4906,4914,4305,4314,4315]],
 [5804,'Слёзный аппарат',atlasColors.organs.color,[5830,5831,5832]],
 [5805,'Стенки и каналы орбит',atlasColors.bones.color,[5840,5841,5842,5843,5844,5845,5311,5726,4314,4315]]
];
export const orbitalRoots=orbitalGroups.map(g=>g[0]);
export const orbitalGroupFor=id=>orbitalGroups.find(g=>g[0]===id);
const groupOf=id=>orbitalGroups.find(g=>g[3].includes(id));
export const orbitalDefinitions=[
 [5810,'Глазное яблоко',atlasColors.organs.color,7606,'bulbus oculi|глаз','Учебный контур видимой части яблока. Не сегментация всех оболочек.'],
 [5811,'Стекловидное тело',atlasColors.organs.color,7760,'vitreous|corpus vitreum|стекловидная камера','Локальное поле внутри низкосигнального на T1 стекловидного тела; не включает хрусталик и стенку.'],
 [5812,'Хрусталик',atlasColors.organs.color,7738,'lens|crystalline lens','Точка у передней части яблока; отдельный контур хрусталика на обзорной T1 не подтверждён.'],
 [5813,'Передняя камера глаза',atlasColors.organs.color,7757,'anterior chamber','Условный ориентир между роговицей и радужкой; размеры камеры на обзорной T1 не измерять.'],
 [5814,'Склера',atlasColors.organs.color,7618,'sclera','Ориентир наружной оболочки; не отдельный слой сетчатки или сосудистой оболочки.'],
 [5815,'Роговица',atlasColors.organs.color,7628,'cornea','Точка на переднем контуре яблока; тонкая роговица на обзорной T1 отдельно не сегментируется.'],
 [5820,'Орбитальная жировая клетчатка',atlasColors.spaces.color,7775,'orbital fat|жировое тело глазницы','Локальные участки высокого T1-сигнала; не маска всей орбиты.'],
 [5821,'Интракональная клетчатка',atlasColors.spaces.color,0,'intraconal fat|внутрикональная','Участки жира внутри мышечного конуса, не включать зрительный нерв и сосуды.'],
 [5822,'Экстракональная клетчатка',atlasColors.spaces.color,0,'extraconal fat|внекональная','Участки между мышечным конусом и стенками орбиты; тонкие границы приблизительны.'],
 [5823,'Мышечный конус',atlasColors.muscles.color,0,'muscle cone|конус прямых мышц','Пунктирный топографический контур по четырём прямым мышцам на контрольных COR; не заполненная ткань.'],
 [5830,'Слёзная железа',atlasColors.glands.color,7828,'lacrimal gland|слезная железа','Верхнелатеральная область орбиты. На обзорной T1 только приблизительный ориентир, без сегментации железы.'],
 [5831,'Слёзный мешок',atlasColors.organs.color,7839,'lacrimal sac|слезный мешок','Переднемедиальная орбита, область слёзной ямки. Точка, не граница просвета.'],
 [5832,'Носослёзный проток',atlasColors.organs.color,7841,'nasolacrimal duct|носослезный канал','Ориентир ниже слёзного мешка в костном канале; просвет на общей T1 не подтверждён.'],
 [5840,'Верхняя стенка орбиты',atlasColors.bones.color,9706,'roof of orbit|крыша орбиты','Костная граница между орбитой и передней черепной ямкой; точка.'],
 [5841,'Нижняя стенка орбиты',atlasColors.bones.color,9708,'orbital floor|дно орбиты','Костная граница над верхнечелюстной пазухой; точка.'],
 [5842,'Медиальная стенка орбиты',atlasColors.bones.color,9681,'medial orbital wall','Тонкая костная граница в области решётчатых ячеек.'],
 [5843,'Латеральная стенка орбиты',atlasColors.bones.color,9710,'lateral orbital wall','Костная граница у скуловой кости и большого крыла клиновидной кости.'],
 [5844,'Нижняя глазничная щель',atlasColors.bones.color,447,'inferior orbital fissure','Топографический ориентир нижнелатерального отдела орбиты.'],
 [5845,'Подглазничный канал',atlasColors.bones.color,726,'infraorbital canal|инфраорбитальный канал','Ориентир в дне орбиты; точные границы канала оценивать на КТ.']
];
export const newOrbitalIds=new Set([...orbitalRoots,...orbitalDefinitions.map(d=>d[0])]);
export const orbitalIds=new Set([...newOrbitalIds,...orbitalGroups.flatMap(g=>g[3])]);
export const orbitalSharedIds=new Set([...orbitalIds].filter(id=>!newOrbitalIds.has(id)));
export const orbitalTopographicIds=new Set([4305,4314,4315,5311,5726]);
// Key frames are independently reviewed in each native plane. B rows:
// [frame, right x,y,rx,ry, left x,y,rx,ry]; S rows: [frame,x,y,rx,ry].
// Zero radii mean point only. We do not mirror the absent right SAG hemisphere.
const B=(plane,rows)=>[
 {plane,side:'R',keys:rows.map(([n,x,y,rx,ry])=>[n,x,y,rx??0,ry??0])},
 {plane,side:'L',keys:rows.map(([n,x,y,rx,ry,lx,ly,lrx,lry])=>[n,lx,ly,lrx??0,lry??0])}
];
const S=keys=>[{plane:'sag',side:'L',keys}];
const tracks={
 5810:[
 ...B('ax',[[72,141,99,22,21,330,98,21,20],[76,143,94,31,30,330,91,30,28],[80,143,94,35,33,330,90,34,32],[84,144,94,34,32,330,92,33,31],[88,144,94,29,28,329,93,29,27],[92,146,91,17,15,328,89,20,17]]),
 ...B('cor',[[0,137,334,36,33,337,335,36,34],[4,138,334,39,37,336,338,39,37],[8,138,336,39,38,334,341,39,38],[12,140,337,36,34,333,344,36,35],[16,145,337,25,25,331,344,24,24]]),
 ...S([[20,31,283,19,25],[24,39,283,24,32],[28,41,283,28,34],[32,44,285,27,33],[36,41,289,24,30],[40,36,288,17,23]])],
 5811:[
 ...B('ax',[[72,140,99,15,15,329,99,12,13],[76,143,97,24,23,330,94,23,22],[80,143,99,28,26,330,95,27,25],[84,144,99,27,25,330,97,27,24],[88,144,99,21,21,329,98,22,20],[92,146,92,11,10,328,91,13,11]]),
 ...B('cor',[[4,138,335,32,30,336,338,32,30],[8,138,336,32,32,334,341,32,31],[12,140,337,29,28,333,344,29,29],[16,145,337,17,18,331,344,16,17]]),
 ...S([[24,42,284,16,23],[28,44,286,20,27],[32,46,287,20,25],[36,43,291,17,23]])],
 5812:[...B('ax',[[80,143,65,0,0,330,62,0,0],[84,143,69,0,0,330,66,0,0],[88,143,71,0,0,330,70,0,0]]),...S([[27,18,282,0,0],[30,19,283,0,0],[33,20,285,0,0]])],
 5813:[...B('ax',[[80,143,59,0,0,330,57,0,0],[84,143,61,0,0,330,60,0,0],[88,143,64,0,0,330,62,0,0]]),...S([[27,9,282,0,0],[30,10,283,0,0],[33,11,285,0,0]])],
 5814:[...B('ax',[[76,143,125,0,0,330,120,0,0],[80,143,128,0,0,330,123,0,0],[84,143,125,0,0,330,123,0,0],[88,143,121,0,0,330,120,0,0]]),...B('cor',[[8,139,300,0,0,334,305,0,0],[12,140,303,0,0,333,309,0,0]]),...S([[24,61,286,0,0],[28,69,286,0,0],[32,70,287,0,0],[36,65,289,0,0]])],
 5815:[...B('ax',[[76,143,63,0,0,330,61,0,0],[80,143,58,0,0,330,56,0,0],[84,143,60,0,0,330,59,0,0],[88,143,65,0,0,330,64,0,0]]),...S([[27,9,283,0,0],[30,10,284,0,0],[33,11,285,0,0]])],
 5820:[...B('ax',[[68,139,120,7,7,330,117,7,7],[72,153,131,8,9,318,129,8,9],[76,159,148,8,9,312,143,8,9],[80,163,151,8,10,314,146,8,10],[84,166,143,7,9,308,144,7,9],[88,166,137,6,8,310,136,6,8],[92,152,126,6,5,324,123,6,5],[96,151,116,5,5,327,114,5,5]]),
 ...B('cor',[[16,169,345,6,9,309,350,6,9],[20,155,343,8,9,321,346,8,9],[24,160,344,7,8,317,347,7,8],[28,164,342,6,7,314,345,6,7],[32,173,341,5,6,306,344,5,6],[36,187,343,3,4,294,345,3,4]]),
 ...S([[16,67,281,8,5],[20,72,277,8,6],[24,85,278,7,5],[28,86,274,7,5],[32,84,271,6,5],[36,76,278,5,5],[40,70,283,4,4]])],
 5821:[...B('ax',[[76,161,146,5,6,311,143,5,6],[80,162,146,6,7,313,145,6,7],[84,165,144,5,6,309,144,5,6],[88,163,136,4,5,312,135,4,5]]),...B('cor',[[20,148,349,5,5,329,351,5,5],[24,151,350,5,5,328,350,5,5],[28,156,350,4,4,321,351,4,4]]),...S([[23,83,276,4,3],[26,83,276,5,4],[29,82,276,5,4],[32,82,274,4,3]])],
 5822:[...B('ax',[[76,112,129,3,4,365,130,3,4],[80,119,135,3,5,357,134,3,5],[84,126,141,3,4,350,140,3,4],[88,124,132,3,3,354,132,3,3]]),...B('cor',[[20,123,321,4,4,355,322,4,4],[24,127,322,4,4,351,323,4,4],[28,137,322,3,3,341,323,3,3]]),...S([[23,75,258,3,2],[26,74,258,3,2],[29,70,258,3,2]])],
 5823:[...B('cor',[[20,154,341,0,0,322,343,0,0],[24,159,341,0,0,320,343,0,0],[28,165,340,0,0,314,343,0,0]])],
 5830:[...B('ax',[[68,103,95,0,0,370,94,0,0],[72,105,94,0,0,370,94,0,0],[76,105,91,0,0,370,92,0,0]]),...B('cor',[[8,101,313,0,0,372,316,0,0],[12,104,311,0,0,370,315,0,0],[16,106,308,0,0,368,311,0,0]]),...S([[39,52,256,0,0],[42,52,263,0,0]])],
 5831:[...B('ax',[[76,190,86,0,0,287,83,0,0],[80,191,88,0,0,286,86,0,0],[84,190,89,0,0,286,88,0,0]]),...B('cor',[[4,195,347,0,0,282,349,0,0],[8,193,351,0,0,284,353,0,0]])],
 5832:[...B('ax',[[92,186,107,0,0,289,107,0,0],[96,185,108,0,0,290,108,0,0],[100,184,111,0,0,291,111,0,0]]),...B('cor',[[8,193,389,0,0,285,391,0,0],[12,194,400,0,0,284,401,0,0],[16,194,406,0,0,284,408,0,0]])],
 5840:[...B('cor',[[8,143,293,0,0,334,298,0,0],[16,148,296,0,0,331,300,0,0],[24,158,304,0,0,321,306,0,0],[32,170,312,0,0,308,316,0,0]]),...S([[20,69,248,0,0],[24,72,247,0,0],[28,70,249,0,0],[32,72,252,0,0],[36,65,257,0,0]])],
 5841:[...B('cor',[[8,144,383,0,0,335,386,0,0],[16,150,390,0,0,330,392,0,0],[24,159,385,0,0,320,385,0,0],[32,172,372,0,0,310,374,0,0]]),...S([[20,66,318,0,0],[24,71,326,0,0],[28,70,331,0,0],[32,72,333,0,0],[36,65,331,0,0]])],
 5842:[...B('ax',[[76,192,124,0,0,286,124,0,0],[80,195,139,0,0,285,139,0,0],[84,195,148,0,0,283,148,0,0],[88,194,141,0,0,285,141,0,0]]),...B('cor',[[16,197,342,0,0,280,343,0,0],[24,198,344,0,0,280,346,0,0],[32,203,340,0,0,277,343,0,0]])],
 5843:[...B('ax',[[76,102,129,0,0,378,130,0,0],[80,108,136,0,0,370,135,0,0],[84,112,141,0,0,367,140,0,0],[88,114,130,0,0,365,130,0,0]]),...B('cor',[[16,103,345,0,0,377,345,0,0],[24,112,342,0,0,367,345,0,0],[32,137,341,0,0,343,343,0,0]])],
 5844:[...B('ax',[[88,145,176,0,0,333,175,0,0],[92,147,176,0,0,330,175,0,0],[96,150,166,0,0,328,164,0,0]]),...B('cor',[[28,141,376,0,0,337,377,0,0],[32,152,373,0,0,327,373,0,0]])],
 5845:[...B('cor',[[12,153,390,0,0,327,392,0,0],[16,156,393,0,0,324,394,0,0],[20,159,394,0,0,321,395,0,0]]),...S([[25,63,330,0,0],[29,66,332,0,0]])]
};
// Topographic muscle cone outline; drawn on reviewed coronal frames only.
// Exact tissue is already handled by the original muscle and nerve layers.
const coneContours={
 20:[[[120,343],[153,307],[190,343],[155,377]],[[359,343],[323,307],[287,343],[322,377]]],
 24:[[[129,344],[159,307],[192,344],[159,376]],[[351,345],[320,309],[288,345],[320,377]]],
 28:[[[139,345],[167,314],[194,345],[166,372]],[[340,346],[313,316],[285,346],[313,373]]]
};
const ctReferences={"5810":[["ax-native",72,7606],["sag-native",141,7606],["cor-native",204,7606]],"5811":[["ax-native",72,7760],["sag-native",141,7760],["cor-native",204,7760]],"5812":[["ax-native",72,7738],["sag-native",141,7738],["cor-native",198,7738]],"5813":[["ax-native",72,7757],["sag-native",141,7757],["cor-native",195,7757]],"5814":[["ax-native",72,7618],["sag-native",141,7618],["cor-native",203,7618]],"5815":[["ax-native",72,7628],["sag-native",142,7628],["cor-native",194,7628]],"5820":[["ax-native",76,7775],["sag-native",139,7775],["cor-native",211,7775]],"5830":[["ax-native",67,7828],["sag-native",151,7828],["cor-native",206,7828]],"5831":[["ax-native",76,7839],["sag-native",126,7839],["cor-native",199,7839]],"5832":[["ax-native",84,7841],["sag-native",125,7841],["cor-native",201,7841]],"5840":[["ax-bone",64,9706],["sag-bone",136,9706],["cor-bone",211,9706]],"5841":[["ax-bone",84,9708],["sag-bone",137,9708],["cor-bone",209,9708]],"5842":[["ax-bone",72,9681],["sag-bone",125,9681],["cor-bone",213,9681]],"5843":[["ax-bone",75,9710],["sag-bone",146,9710],["cor-bone",218,9710]],"5844":[["ax-bone",82,447],["sag-bone",137,447],["cor-bone",222,447]],"5845":[["ax-bone",87,726],["sag-bone",135,726],["cor-bone",200,726]]};
const fatQC={"13229":{"5820R":0,"5820L":0.5},"13230":{"5820R":0,"5820L":0},"13231":{"5820R":0,"5820L":0},"13232":{"5820L":0},"13233":{"5820L":0},"13234":{"5820L":0},"13235":{"5820L":0},"13239":{"5820R":0,"5820L":0,"5821R":0,"5821L":0},"13240":{"5820R":0,"5820L":0,"5821R":0,"5821L":0},"13241":{"5820R":0,"5820L":0,"5821R":0,"5821L":0,"5822R":0.5},"13242":{"5820R":0,"5820L":0,"5821R":0,"5821L":0,"5822R":0,"5822L":0},"13243":{"5820R":0,"5820L":0,"5821R":0,"5821L":0,"5822R":0,"5822L":0},"13244":{"5820L":0,"5821L":0,"5822R":0,"5822L":0},"13245":{"5822R":0,"5822L":0},"13246":{"5822R":0,"5822L":0},"13247":{"5822R":0,"5822L":0},"13248":{"5822L":0},"13249":{"5821R":0.75,"5822L":0},"13253":{"5820R":0},"13254":{"5820R":0},"13255":{"5820R":0,"5820L":0},"13256":{"5820R":0,"5820L":0},"13257":{"5820L":0},"13311":{"5820L":0.75},"13312":{"5820R":0.75,"5820L":0},"13313":{"5820R":0,"5820L":0.75},"13314":{"5820R":0.5},"13315":{"5820R":0.75,"5820L":0.75},"13316":{"5820R":0.75,"5820L":0.75},"13317":{"5820R":0.75},"13318":{"5820R":0,"5820L":0.75},"13319":{"5820R":0,"5820L":0},"13320":{"5820R":0,"5820L":0},"13321":{"5820R":0,"5820L":0},"13322":{"5820R":0,"5820L":0.5},"13323":{"5820R":0,"5820L":0},"13324":{"5820R":0,"5820L":0},"13325":{"5820R":0,"5820L":0},"13326":{"5820R":0,"5820L":0},"13327":{"5820R":0,"5820L":0},"13328":{"5820R":0,"5820L":0.5},"13329":{"5820R":0,"5820L":0.75},"13468":{"5820L":0},"13473":{"5822L":0},"13474":{"5822L":0},"13475":{"5822L":0},"13476":{"5822L":0},"13477":{"5820L":0,"5822L":0},"13478":{"5820L":0,"5822L":0},"13479":{"5820L":0.75,"5822L":0},"13490":{"5820L":0}};
function interpolate(keys,index){
 const exact=keys.find(k=>k[0]===index);if(exact)return exact.slice(1);
 const lo=keys.filter(k=>k[0]<index).at(-1),hi=keys.find(k=>k[0]>index);
 if(!lo||!hi||hi[0]-lo[0]>8||Math.hypot(lo[1]-hi[1],lo[2]-hi[2])>28)return null;
 const t=(index-lo[0])/(hi[0]-lo[0]);return lo.slice(1).map((v,i)=>v+(hi[i+1]-v)*t);
}
export function isOrbitalFrame(series,index){
 return series.id==='ax'?index>=66&&index<=103:series.id==='cor'?index<=42:series.id==='sag'?index>=14&&index<=44:false;
}
export function orbitPointVisible(p,frame,active){
 if(!p.orbital)return true;
 if(frame.src.includes('/sag-'))return !(p.filter===5820&&active.has(5801)&&frame.orbitFatDetails?.includes('L'));
 const parent=groupOf(p.filter)?.[0],right=skullLateral(frame,p.x,p.y)<-20;
 if(!right)return !(p.filter===5820&&active.has(5801)&&frame.orbitFatDetails?.includes('L'));
 if(parent===5800&&p.filter!==5810&&active.has(5800)&&frame.orbitGlobeSides?.includes('R'))return false;
 if(parent===5801&&[5821,5822].includes(p.filter)&&active.has(5801)&&frame.orbitFatSides?.includes('R'))return false;
 return true;
}
// In group overview retain different contours, but avoid superimposed marker
// targets where the source cannot separate nearby points. Individual filters
// still expose every original marker, and fields remain independent.
export function orbitMarkerVisible(p,frame,active,points,hidden){
 if(!orbitPointVisible(p,frame,active))return false;
 if(!p.orbital||!active.has(5800))return true;
 const preferred={5810:5811,5813:5815}[p.filter];
 if(!preferred||!active.has(preferred))return true;
 return !points.some(q=>q.orbital&&!hidden?.has(q.structure)&&q.filter===preferred&&q.orbitalSide===p.orbitalSide&&orbitPointVisible(q,frame,active)&&Math.hypot(q.x-p.x,q.y-p.y)<5);
}
export function withOrbits(data){
 const slices={...data.slices},structureNotes={...data.structureNotes},searchAliases={...data.searchAliases},structureLinks={...data.structureLinks},orbitalFields={};
 const filters=[...data.filters.brain3dmri];
 for(const [id,name,color] of orbitalGroups)filters.push({id,name,color,default:false,orbitalGroup:true});
 for(const [id,name,color,ctId,aliases,note] of orbitalDefinitions){
  filters.push({id,name,color,parent:groupOf(id)[0],default:false,orbital:true});
  const structure=860000+id;structureNotes[structure]=structureNotes[id]='≈ '+note+' На обзорной 3D T1 1,5 Т границы мелких структур ограничены.';
  searchAliases[structure]=searchAliases[id]=name+'|'+aliases;
  structureLinks[structure]=(ctReferences[id]??[]).map(([series,frame,ctStructure])=>({title:'КТ · '+series.split('-')[0].toUpperCase()+' · исходная метка',url:'head-ct.html?series='+series+'&frame='+frame+'&structure='+ctStructure}));
  if(!structureLinks[structure].length)structureLinks[structure]=[{title:'КТ головы · сопоставление анатомии',url:'head-ct.html'}];
 }
 let marker=1997000000;
 for(const series of data.searchSeries??[])for(const [index,f] of series.frames.entries()){
  const old=slices[f.annotation];if(!old)continue;
  const points=[...old.points],fields=[];
  f.orbitGlobeSides=[];f.orbitFatSides=[];f.orbitFatDetails=[];
  for(const [id,name,color] of orbitalDefinitions)for(const track of tracks[id]??[]){
   if(track.plane!==series.id)continue;
   const v=interpolate(track.keys,index);if(!v)continue;
   let [x,y,rx,ry]=v;
   if([5820,5821,5822].includes(id)){const scale=fatQC[f.annotation]?.[String(id)+track.side]??1;if(scale===0)continue;rx*=scale;ry*=scale;}
   if(!Number.isFinite(x+y+rx+ry)||x<0||x>=f.width||y<0||y>=f.height)continue;
   const structure=860000+id;
   points.push({id:marker++,structure,filter:id,x,y,name:'≈ '+name,approximate:true,preserveColor:true,color,orbital:true,orbitalSide:track.side});
   if(id===5810)f.orbitGlobeSides.push(track.side);
   if(id===5820)f.orbitFatSides.push(track.side);
   if([5821,5822].includes(id))f.orbitFatDetails.push(track.side);
   if(rx>0&&ry>0&&x-rx>=0&&x+rx<f.width&&y-ry>=0&&y+ry<f.height)fields.push({filter:id,color,side:track.side,shape:'ellipse',x,y,rx,ry});
  }
  if(series.id==='cor'&&coneContours[index])for(const [i,polygon] of coneContours[index].entries())fields.push({filter:5823,color:atlasColors.muscles.color,side:i?'L':'R',shape:'cone',polygon});
  if(fields.length)orbitalFields[f.annotation]=fields;
  if(points.length!==old.points.length)slices[f.annotation]={...old,points};
 }
 return {...data,slices,structureNotes,searchAliases,structureLinks,orbitalFields,orbitalIds:[...orbitalIds],filters:{...data.filters,brain3dmri:filters}};
}
// Direct-entry profiles use only real source points on the requested plane.
export function orbitSelection(value){
 if(value==='all')return [...orbitalIds];
 if(!/^\d+$/.test(String(value??'')))return null;
 const id=Number(value),group=orbitalGroupFor(id);
 return orbitalIds.has(id)?group?[id,...group[3]]:[id]:null;
}
export const orbitalReferenceFrames={ax:80,cor:24,sag:28};
export function orbitalPlaneFrame(data,series,ids,index=orbitalReferenceFrames[series.id]){
 const matches=series.frames.flatMap((f,i)=>{
  if(!isOrbitalFrame(series,i))return [];
  const points=data.slices[f.annotation]?.points??[];
  const count=new Set(points.filter(p=>ids.includes(p.filter)).map(p=>p.filter)).size;
  return count?[{series,index:i,count}]:[];
 });
 return matches.sort((a,b)=>b.count-a.count||Math.abs(a.index-index)-Math.abs(b.index-index))[0]??null;
}
export function orbitFrame(data,series,index,ids){
 const has=(s,f,i)=>isOrbitalFrame(s,i)&&data.slices[f.annotation]?.points.some(p=>ids.includes(p.filter));
 const nearest=s=>s.frames.map((f,i)=>has(s,f,i)?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-index)-Math.abs(b-index))[0];
 const i=nearest(series);if(i!==undefined)return {series,index:i};
 for(const s of data.searchSeries??[]){const i=nearest(s);if(i!==undefined)return {series:s,index:i};}
 // The reused cranial nerves may only have nonorbital source landmarks.
 return null;
}
export function drawOrbitalFields(layer,frame,view,w,h){
 if(!layer.masks)return;
 const active=layer.active();
 for(const f of layer.data.orbitalFields?.[frame.annotation]??[]){
  if(!active.has(f.filter)||layer.hiddenStructures?.has(860000+f.filter)||!orbitPointVisible({orbital:true,filter:f.filter,x:f.x??f.polygon[0][0],y:f.y??f.polygon[0][1]},frame,active))continue;
  const polygon=f.shape==='cone'?f.polygon:Array.from({length:36},(_,i)=>[f.x+f.rx*Math.cos(i/36*Math.PI*2),f.y+f.ry*Math.sin(i/36*Math.PI*2)]);
  const p=polygon.map(([x,y])=>projectPoint({x,y},frame,view,w,h)),el=document.createElementNS('http://www.w3.org/2000/svg','polygon');
  el.classList.add('orbitalField');el.dataset.filter=String(f.filter);
  const outerGlobe=f.filter===5810&&active.has(5811)&&(f.side==='L'||!active.has(5800));
  for(const [k,v] of Object.entries({points:p.map(q=>q.sx+','+q.sy).join(' '),fill:f.shape==='cone'||outerGlobe?'none':f.color,'fill-opacity':f.filter===5810?.19:.30,stroke:f.color,'stroke-width':f.shape==='cone'?1.2:1,'stroke-dasharray':f.shape==='cone'?'4 3':'none','pointer-events':'none'}))el.setAttribute(k,String(v));
  layer.overlay.append(el);
 }
}
