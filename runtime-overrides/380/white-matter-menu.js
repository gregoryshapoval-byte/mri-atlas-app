// Native source atlas labels and previously reviewed raster fields only.
// T1 does not resolve tractography; all intrawhite-matter pathways are atlas
// projections, not evidence that an individual patient's fibres are delineated.
export const whiteMatterRoots=[4455,1012,5400,5401,5402,4450];
export const whiteMatterGroups=[
 {id:5400,name:'Комиссуральные волокна',parts:[4460,5410,5411,5412,5413,5414,5415]},
 {id:5401,name:'Проекционные волокна и капсулы',parts:[4470,5420,5421,5422,5423,5424,5425]},
 {id:5402,name:'Свод и лимбические пути',parts:[5430,5431,5432,5433]},
];
const tracts=[
 [6886,'Поясной пучок (cingulum)',[[253,0,0]]],
 [6888,'Верхний продольный и дугообразный пучки',[[48,48,253],[48,0,253]]],
 [6887,'Нижний продольный пучок',[[146,95,105],[99,48,150],[99,48,202]]],
 [6892,'Нижний лобно-затылочный пучок',[[253,202,0]]],
 [6891,'Крючковидный пучок',[[0,253,0]]],
 [6893,'Верхний лобно-затылочный / подмозолистый пучок (название источника)',[[253,99,253],[235,149,235],[178,103,241],[105,150,70]]],
 [6897,'Горизонтальные затылочные волокна',[[253,237,69]]],
 [6894,'Вертикальные затылочные волокна',[]],
 [6895,'Латеральные волокна (термин атласа)',[]],
 [6896,'Каудальные волокна (термин атласа)',[]],
 [6898,'Клиновидные волокна (термин атласа)',[]],
 [6899,'Язычные волокна (термин атласа)',[]],
];
const sourceParts=[
 [5410,5400,6359,'Передняя спайка'],
 [5411,5400,6354,'Задняя спайка'],
 [5412,5400,6352,'Спайка поводков'],
 [5413,5400,6658,'Спайка свода'],
 [5414,5400,6648,'Малые щипцы (лобные)'],
 [5415,5400,6649,'Большие щипцы (затылочные)'],
 [5420,5401,6881,'Лучистый венец'],
 [5421,5401,6128,'Ножка мозга · ориентир нисходящих путей'],
 [5422,5401,5822,'Пирамида продолговатого мозга · ориентир кортикоспинального пути'],
 [5430,5402,6358,'Столб свода'],
 [5431,5402,6656,'Тело свода'],
 [5432,5402,6657,'Ножка свода'],
 [5433,5402,6659,'Лента свода (термин атласа)'],
];
const projectionLandmarks=[
 [5423,'Кортикоспинальный путь · ориентиры',[[4473,'задняя ножка внутренней капсулы'],[6128,'ножка мозга'],[5822,'пирамида продолговатого мозга']]],
 [5424,'Зрительная лучистость · ретролентикулярный ориентир',[[4477,'зачечевицеобразная часть внутренней капсулы']]],
 [5425,'Слуховая лучистость · сублентикулярный ориентир',[[4478,'подчечевицеобразная часть внутренней капсулы']]]
];
export const associationIds=tracts.map(t=>t[0]);
export const associationPalette=tracts.filter(t=>t[2].length).map(([filter,,colors])=>({filter,colors}));
export const whiteMatterIds=new Set([...whiteMatterRoots,...associationIds,...sourceParts.map(p=>p[0]),...projectionLandmarks.map(p=>p[0]),4460,4461,4462,4463,4464,4470,4471,4472,4473,4474,4475,4477,4478,4451,4452,4453]);
export const whiteMatterMenuOnly=new Set([1012,...associationIds,...whiteMatterGroups.map(g=>g.id),...sourceParts.map(p=>p[0]),...projectionLandmarks.map(p=>p[0])]);
export const isWhiteMatterRoot=id=>whiteMatterRoots.includes(id);
export function whiteMatterHasMask(id){return associationPalette.some(p=>p.filter===id)||[4455,4460,4461,4462,4463,4464,4470,4471,4472,4473,4474,4475,4477,4478,4450,4451,4452,4453,1012].includes(id)}
const note='Атласный ориентир на исходной T1, не индивидуальная трактография. Для раздельной оценки хода волокон нужна диффузионная МРТ.';
export function withWhiteMatterMenu(data){
 const sourceMap=new Map(sourceParts.map(p=>[p[2],p]));
 const tractMap=new Map(tracts.map(t=>[t[0],t]));
 const slices={...data.slices},structureNotes={...data.structureNotes},searchAliases={...data.searchAliases},fieldNames={...data.fieldNames};
 const sourceModules=new Set([985,986,988,995,997]);
 let marker=1990000000;
 for(const s of data.searchSeries??[])for(const f of s.frames){
  const old=slices[f.annotation];if(!old)continue;
  const points=old.points.flatMap(p=>{
   const tract=p.filter===1012&&tractMap.get(p.structure);
   if(tract){
    const [id,name]=tract;
    return [{...p,filter:id,name:'≈ '+name,approximate:true,preserveColor:true,color:p.color||'#E5D6A5'}];
   }
   const part=sourceModules.has(p.filter)&&sourceMap.get(p.structure);
   if(part){
    const [id,,,name]=part;
    const structure=900000+id;
    return [p,{...p,id:marker++,structure,filter:id,name:'≈ '+name,approximate:true,preserveColor:true,color:'#E5D6A5'}];
   }
   return [p];
  });
  for(const [filter,name,anchors] of projectionLandmarks)for(const [anchor,label] of anchors)for(const p of old.points.filter(p=>p.filter===anchor||p.structure===anchor)){
   const structure=910000+filter*10+anchors.findIndex(x=>x[0]===anchor);
   structureNotes[structure]=note+' Показан только анатомический ориентир: '+label+'. Не предполагаемый точный контур волокон.';
   searchAliases[structure]=name;
   points.push({...p,id:marker++,structure,filter,name:'≈ '+label,fullName:name,approximate:true,preserveColor:true,color:'#E5D6A5',coveredBy:filter===5423&&anchor===6128?[905421]:filter===5423&&anchor===5822?[905422]:anchor>=4473&&anchor<=4478?[p.structure]:undefined});
  }
  slices[f.annotation]={...old,points};
 }
 const fs=data.filters.brain3dmri.map(f=>{
  if(f.id===1012)return {...f,name:'Ассоциативные волокна',parent:undefined};
  if(f.id===4460)return {...f,parent:5400};
  if(f.id===4470)return {...f,parent:5401};
  return f;
 });
 for(const [id,name,colors]of tracts){
  fieldNames[id]='≈ '+name;
  structureNotes[id]=note+(colors.length?' Цвет — существующее поле источника, сопоставленное с его метками.':' Только точечный ориентир: цвет не верифицирован.');
  searchAliases[id]=name+'|'+(id===6888?'SLF|лучистый дугообразный|arcuate':id===6892?'IFOF':id===6887?'ILF':id===6886?'cingulum':id===6891?'uncinate':'');
  fs.push({id,parent:1012,name,default:false,whiteTract:true,maskOnly:!!colors.length});
 }
 for(const [id,parent,,name]of sourceParts){
  structureNotes[900000+id]=note;
  searchAliases[900000+id]=name;
  fs.push({id,parent,name,default:false,whiteTract:true});
 }
 for(const [id,name] of projectionLandmarks){fs.push({id,name,parent:5401,default:false,whiteTract:true});searchAliases[id]=name;structureNotes[id]=note;}
 for(const {id,name}of whiteMatterGroups)fs.push({id,name,default:false});
 // Leave the original raster intact for overview. Individual selection only
 // exposes colour classes that were verified against source point labels.
 const parts={...data.maskParts,1012:associationPalette};
 return {...data,slices,structureNotes,searchAliases,fieldNames,maskParts:parts,whiteMatterIds:[...whiteMatterIds],filters:{...data.filters,brain3dmri:fs}};
}
