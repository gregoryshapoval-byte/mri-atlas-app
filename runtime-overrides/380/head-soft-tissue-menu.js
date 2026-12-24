import {categories as atlasColors} from './atlas-point-colors.js';
// Soft tissues visible within the native head 3D T1 acquisition.
// Local colour samples and approximate points, not volumetric compartment masks.
import {headSoftTissueData} from './head-soft-tissue-data.js';
import {projectPoint} from './brain-screen-labels.js';
import {skullLateral} from './skull-base-spaces.js';
export const softTissueGroups=[
 [6100,'Покровы свода черепа',atlasColors.organs.color,[6110,6111,6112,6113,6114]],
 [6101,'Поверхностные ткани лица и орбит',atlasColors.organs.color,[6120,6121,6122,6123,6124,6125,5820,5830]],
 [6102,'Околоушная область',atlasColors.organs.color,[6130,6131]],
 [6103,'Глубокие пространства лица и основания',atlasColors.spaces.color,[6140,6141,6142,6143,6144,4306,4311,5010,5011,5012,5013]],
 [6104,'Носоглотка и верхний отдел шеи',atlasColors.organs.color,[6150,6151,6152,6153,6155]]
];
export const softTissueRoots=softTissueGroups.map(g=>g[0]);
export const softTissueGroupFor=id=>softTissueGroups.find(g=>g[0]===id);
const parent=id=>softTissueGroups.find(g=>g[3].includes(id));
export const softTissueDefinitions=[
 // id, label, color, MR-source IDs, CT-source IDs, aliases, limitation
 [6110,'Кожа свода черепа',atlasColors.organs.color,[],[],'scalp skin|кожа головы|кожный покров','Точки на переходе наружного контура тканей; эпидермис и дерма отдельно не сегментированы.'],
 [6111,'Подкожная клетчатка лобной области',atlasColors.spaces.color,[],[148],'frontal subcutaneous fat|лобный жир','Локальные участки яркого T1-сигнала сразу под наружным контуром.'],
 [6112,'Подкожная клетчатка теменно-височных областей',atlasColors.spaces.color,[],[149,151],'parietal temporal fat|подкожный жир свода','Наружный жировой слой; отдельные мышцы и диплоэ не включены намеренно.'],
 [6113,'Подкожная клетчатка затылочной области',atlasColors.spaces.color,[],[150],'occipital fat|затылочный жир','Локальные участки подкожного жира затылка.'],
 [6114,'Надчерепной апоневроз (сухожильный шлем)',atlasColors.ligaments.color,[],[1852],'galea aponeurotica|апоневроз головы|сухожильный шлем','Приблизительный ориентир глубже подкожного жира; отдельный слой и подапоневротическое потенциальное пространство не сегментированы.'],
 [6120,'Подкожная клетчатка лица и скуловой области',atlasColors.spaces.color,[],[161,159],'facial subcutaneous fat|malar fat|скуловая клетчатка|клетчатка щеки','Видимые поверхностные жировые участки; не деление на эстетические жировые пакеты.'],
 [6121,'Жировое тело щеки (верхняя видимая часть)',atlasColors.spaces.color,[],[2481],'buccal fat pad|комок Биша|щечный жир','Локальные ориентиры и единичные участки верхнего щёчного жира, не весь объём тела.'],
 [6122,'Ушная раковина',atlasColors.organs.color,[],[7845],'auricle|pinna|наружное ухо','Топографические точки в пределах видимого хрящевого контура; часть раковины может быть обрезана.'],
 [6123,'Верхнее веко',atlasColors.organs.color,[],[155],'upper eyelid|верхнее веко','Ориентир переднего покрова орбиты, тонкие слои века отдельно не видны.'],
 [6124,'Нижнее веко',atlasColors.organs.color,[],[157],'lower eyelid|нижнее веко','Ориентир переднего покрова орбиты; не сегментация века.'],
 [6125,'Кожа лица',atlasColors.organs.color,[],[],'facial skin|кожные покровы лица','Точки на наружном контуре видимых мягких тканей; слои кожи не сегментированы.'],
 [6130,'Околоушная железа (верхний отдел)',atlasColors.glands.color,[2499],[2499],'parotid gland|паротидная железа|околоушная слюнная железа','Показана только попавшая в зону сканирования верхняя часть; глубокая/поверхностная доли и проток отдельно не определены.'],
 [6131,'Околоушное пространство и фасция',atlasColors.spaces.color,[8838,1894],[8838],'parotid space|околоушная фасция','Ориентир границы пространства; тонкая фасция не сегментирована.'],
 [6140,'Жевательное пространство',atlasColors.spaces.color,[8465],[8465],'masticator space|жевательный аппарат','Общий ориентир между жевательными мышцами; точный фасциальный объём не залит. Мышцы выбираются в исходных общих слоях.'],
 [6141,'Парафарингеальная клетчатка (окологлоточное пространство)',atlasColors.spaces.color,[2701],[2701],'parapharyngeal fat|парафарингеальное пространство|окологлоточный жир','Локальные яркие жировые участки престилоидной зоны, без сегментации всей фасциальной области.'],
 [6142,'Заглоточное пространство',atlasColors.spaces.color,[2700],[2700],'retropharyngeal space|ретрофарингеальное пространство','Условная точка ожидаемого пространства позади глотки; не заполненная полость.'],
 [6143,'Каротидное пространство (верхняя часть)',atlasColors.spaces.color,[8252],[8252],'carotid space|сонное пространство|сосудистое влагалище','Приблизительный ориентир верхнего сосудистого пространства; не маска сосудов.'],
 [6144,'Предпозвоночное пространство',atlasColors.spaces.color,[8842],[8842],'prevertebral space|предвертебральное пространство','Ориентир перед позвоночником, отдельная фасциальная граница не доказана.'],
 [6150,'Носоглотка · слизистая и стенки',atlasColors.organs.color,[2652,8825],[8825],'nasopharynx|носоглоточная слизистая','Условные точки на уровне видимых стенок, не толщина слизистой и не оценка аденоидов.'],
 [6151,'Глоточный карман (ямка Розенмюллера)',atlasColors.organs.color,[2667],[2667],'fossa of Rosenmuller|розенмюллерова ямка|латеральный глоточный карман','Приблизительный ориентир боковой стенки носоглотки, границ кармана на данной серии не устанавливаем.'],
 [6152,'Мягкое нёбо (видимый отдел)',atlasColors.organs.color,[2487],[2487],'soft palate|небная занавеска','Видимый участок мягкого нёба; мышцы нёба отдельно в прежней вкладке.'],
 [6153,'Язык (попавшая в кадр часть)',atlasColors.organs.color,[2594],[2593],'tongue|тело языка','Точка в видимой части языка; основание и полость рта охвачены неполно, мышцы остаются в исходном слое.'],
 [6155,'Подкожная клетчатка задней поверхности верхней шеи',atlasColors.spaces.color,[],[179],'nuchal subcutaneous fat|выйная клетчатка|задняя шея','Видимые подкожные участки верхней шеи; не глубокое заднее шейное пространство.']
];
export const newSoftTissueIds=new Set([...softTissueRoots,...softTissueDefinitions.map(d=>d[0])]);
export const softTissueIds=new Set([...newSoftTissueIds,...softTissueGroups.flatMap(g=>g[3])]);
export const softTissueSharedIds=new Set([...softTissueIds].filter(x=>!newSoftTissueIds.has(x)));
const definitions=new Map(softTissueDefinitions.map(d=>[d[0],d]));
const sideNumbers={R:0,L:1,M:2},sideText={R:'справа',L:'слева',M:'по средней линии'};
export const softTissueStructure=(id,side)=>970000+id*10+sideNumbers[side];
const references={"6110":[],"6111":[["ct","ax-native",30,148],["ct","sag-native",140,148],["ct","cor-native",210,148]],"6112":[["ct","ax-native",47,149],["ct","sag-native",152,149],["ct","cor-native",265,151]],"6113":[["ct","ax-native",70,150],["ct","sag-native",137,150],["ct","cor-native",314,150]],"6114":[["ct","ax-native",46,1852],["ct","sag-native",143,1852],["ct","cor-native",259,1852]],"6120":[["ct","ax-native",97,161],["ct","sag-native",153,159],["ct","cor-native",220,161]],"6121":[["ct","ax-native",101,2481],["ct","sag-native",143,2481],["ct","cor-native",214,2481]],"6122":[["ct","ax-native",94,7845],["ct","sag-native",172,7845],["ct","cor-native",267,7845]],"6123":[["ct","ax-native",70,155],["ct","sag-native",128,155],["ct","cor-native",194,155]],"6124":[["ct","ax-native",79,157],["ct","sag-native",126,157],["ct","cor-native",194,157]],"6130":[["mr","156-contraste_",67,2499],["mr","157-contraste_",268,2499],["mr","158-contraste_",409,2499],["ct","ax-native",105,2499],["ct","sag-native",161,2499],["ct","cor-native",251,2499]],"6131":[["mr","156-contraste_",71,8838],["mr","157-contraste_",266,1894],["mr","158-contraste_",405,8838],["ct","ax-native",108,8838],["ct","sag-native",159,8838],["ct","cor-native",252,8838]],"6140":[["mr","156-contraste_",46,8465],["mr","157-contraste_",253,8465],["mr","158-contraste_",394,8465],["ct","ax-native",91,8465],["ct","sag-native",149,8465],["ct","cor-native",231,8465]],"6141":[["mr","156-contraste_",53,2701],["mr","157-contraste_",267,2701],["mr","158-contraste_",387,2701],["ct","ax-native",104,2701],["ct","sag-native",133,2701],["ct","cor-native",242,2701]],"6142":[["mr","156-contraste_",114,2700],["mr","158-contraste_",364,2700],["ct","ax-native",104,2700],["ct","sag-native",119,2700],["ct","cor-native",249,2700]],"6143":[["mr","156-contraste_",117,8252],["mr","157-contraste_",269,8252],["mr","158-contraste_",383,8252],["ct","ax-native",107,8252],["ct","sag-native",137,8252],["ct","cor-native",253,8252]],"6144":[["mr","156-contraste_",117,8842],["mr","157-contraste_",276,8842],["mr","158-contraste_",381,8842],["ct","ax-native",105,8842],["ct","sag-native",125,8842],["ct","cor-native",253,8842]],"6150":[["mr","156-contraste_",63,8825],["mr","157-contraste_",260,8825],["mr","158-contraste_",363,8825],["ct","ax-native",104,8825],["ct","sag-native",121,8825],["ct","cor-native",241,8825]],"6151":[["mr","156-contraste_",53,2667],["mr","157-contraste_",264,2667],["mr","158-contraste_",372,2667],["ct","ax-native",102,2667],["ct","sag-native",126,2667],["ct","cor-native",245,2667]],"6152":[["mr","156-contraste_",53,2487],["mr","157-contraste_",253,2487],["mr","158-contraste_",357,2487],["ct","ax-native",111,2487],["ct","sag-native",119,2487],["ct","cor-native",234,2487]],"6153":[["mr","156-contraste_",65,2594],["mr","157-contraste_",228,2594],["mr","158-contraste_",361,2594],["ct","ax-native",113,2593],["ct","sag-native",121,2593],["ct","cor-native",217,2593]],"6155":[["ct","ax-native",106,179],["ct","sag-native",136,179],["ct","cor-native",291,179]]};
export const softTissueReferences=references;
export function withHeadSoftTissues(data){
 const slices={...data.slices},structureNotes={...data.structureNotes},searchAliases={...data.searchAliases},structureLinks={...data.structureLinks},headSoftTissueFields={};
 const filters=[...data.filters.brain3dmri];
 for(const [id,name,color]of softTissueGroups)filters.push({id,name,color,default:false,softTissueGroup:true});
 for(const [id,name,color,,,aliases,note]of softTissueDefinitions){
  filters.push({id,name,color,parent:parent(id)[0],default:false,softTissue:true});
  searchAliases[id]=name+'|'+aliases;
  for(const side of ['R','L','M']){
   const s=softTissueStructure(id,side);
   structureNotes[s]='≈ '+note+' Исходная обзорная 3D T1; локальные поля не являются полной сегментацией.';
   searchAliases[s]=name+'|'+aliases;
   structureLinks[s]=[
    ...(references[id]??[]).map(([kind,series,frame,structure])=>({title:(kind==='mr'?'МРТ лица и шеи':'КТ головы')+' · исходная метка '+(series.startsWith('ax')||series.startsWith('156')?'AX':series.startsWith('cor')||series.startsWith('157')?'COR':'SAG'),url:(kind==='mr'?'face-neck-mri.html':'head-ct.html')+'?series='+encodeURIComponent(series)+'&frame='+frame+'&structure='+structure})),
    {title:'Лицо и шея · отдельная МРТ-анатомия',url:'face-neck-mri.html'}
   ];
  }
 }
 let marker=2000000000;
 for(const series of data.searchSeries??[])for(const f of series.frames){
  const old=slices[f.annotation],items=headSoftTissueData[f.annotation];if(!old||!items?.length)continue;
  const points=[...old.points],fields=[];
  f.softTissueScalpRight=items.some(([id,side])=>[6111,6112,6113].includes(id)&&side==='R');
  f.softTissueFaceRight=items.some(([id,side])=>id===6120&&side==='R');
  f.softTissueMasticatorRight=items.some(([id,side])=>id===6140&&side==='R');
  for(const [id,side,x,y,rx,ry]of items){
   const [,name,color]=definitions.get(id),structure=softTissueStructure(id,side);
   points.push({id:marker++,structure,filter:id,x,y,name:'≈ '+name+' · '+sideText[side],approximate:true,preserveColor:true,color,softTissue:true,softTissueSide:side});
   if(rx>0&&ry>0)fields.push({filter:id,structure,color,side,x,y,rx,ry});
  }
  if(fields.length)headSoftTissueFields[f.annotation]=fields;
  slices[f.annotation]={...old,points};
 }
 return {...data,slices,structureNotes,searchAliases,structureLinks,headSoftTissueFields,softTissueIds:[...softTissueIds],filters:{...data.filters,brain3dmri:filters}};
}
export function softTissueDetailVisible(id,x,y,frame,active){
 if(!frame||frame.src.includes('/sag-')||skullLateral(frame,x,y)>=0)return true;
 if(active.has(6100)&&frame.softTissueScalpRight&&[6110,6114].includes(id))return false;
 if(active.has(6101)&&frame.softTissueFaceRight&&id===6125)return false;
 if(active.has(6103)&&active.has(6140)&&frame.softTissueMasticatorRight&&[5010,5011,5012,5013].includes(id))return false;
 return true;
}
export function softTissueFrame(data,series,index,ids){
 const nearest=s=>s.frames.map((f,i)=>data.slices[f.annotation]?.points.some(p=>ids.includes(p.filter))?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-index)-Math.abs(b-index))[0];
 const i=nearest(series);if(i!==undefined)return {series,index:i};
 for(const s of data.searchSeries??[]){const i=nearest(s);if(i!==undefined)return {series:s,index:i};}
 return null;
}
export function drawHeadSoftTissueFields(layer,frame,view,w,h){
 if(!layer.masks)return;
 const active=layer.active();
 for(const f of layer.data.headSoftTissueFields?.[frame.annotation]??[]){
  if(!active.has(f.filter)||layer.hiddenStructures?.has(f.structure))continue;
  const polygon=Array.from({length:24},(_,i)=>projectPoint({x:f.x+f.rx*Math.cos(i/24*Math.PI*2),y:f.y+f.ry*Math.sin(i/24*Math.PI*2)},frame,view,w,h));
  const el=document.createElementNS('http://www.w3.org/2000/svg','polygon');el.classList.add('headSoftTissueField');el.dataset.filter=String(f.filter);
  for(const [k,v]of Object.entries({points:polygon.map(p=>p.sx+','+p.sy).join(' '),fill:f.color,'fill-opacity':.3,stroke:f.color,'stroke-width':1,'pointer-events':'none'}))el.setAttribute(k,String(v));
  layer.overlay.append(el);
 }
}
