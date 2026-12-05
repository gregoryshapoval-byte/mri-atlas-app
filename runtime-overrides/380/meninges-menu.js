// Source e-Anatomy points on the actual brain3dmri series, not segmentations.
// Potential spaces and thin membranes must never acquire a filled mask.
import {projectPoint} from './brain-screen-labels.js';
export const meningealDefinitions=[
 [5500,5620,'Твёрдая оболочка','#F4B66C','dura mater|пахименинкс|пахименингеальная','На общей T1 отдельные листки не разрешаются; точка у внутренней поверхности черепа.'],
 [5501,5634,'Паутинная оболочка','#7ED5DC','arachnoid|арахноидальная оболочка','Тонкая оболочка; нормальная паутинная оболочка отдельно на этой серии не различима.'],
 [5502,5654,'Мягкая оболочка','#A5E28A','pia mater|пиальная оболочка','Прилежит к поверхности мозга, повторяя борозды; точка условная, не контур ткани.'],
 [5503,5621,'Серп большого мозга','#FFD56D','falx cerebri|серп мозга','Срединная складка твёрдой оболочки; пунктир показывает только проверенный участок на контрольных срезах.'],
 [5504,5622,'Намёт мозжечка','#FFAC79','tentorium cerebelli|намет мозжечка|тенториум','Складка между затылочными долями и мозжечком; пунктир — локальный ориентир, а не полная сегментация.'],
 [5505,5623,'Вырезка намёта','#73DED9','tentorial notch|incisura tentorii|вырезка намета','Ориентир свободного края намёта около среднего мозга.'],
 [5506,5624,'Серп мозжечка','#E5A7F1','falx cerebelli','Тонкая срединная складка в задней черепной ямке; точка условная.'],
 [5507,5625,'Диафрагма седла','#F7A3AF','diaphragma sellae|диафрагма турецкого седла','Крыша гипофизарной ямки; отдельно на общей T1 надёжно не оценивается.'],
 [5508,5630,'Эпидуральное пространство','#FFB0A0','epidural|экстрадуральное|эпидуральное','Потенциальное пространство между костью и твёрдой оболочкой; нормальной заполненной полости нет.'],
 [5509,5628,'Субдуральное пространство','#F78BC4','subdural|субдуральное','Потенциальный интерфейс твёрдой и паутинной оболочек; нормальной заполненной полости нет.'],
 [5510,5635,'Субарахноидальное пространство','#83CDFB','subarachnoid|подпаутинное|лептоменингеальное','Реальное ликворное пространство между паутинной и мягкой оболочками; отдельные цистерны — в разделе желудочков и цистерн.'],
 [5511,5638,'Паутинные грануляции','#E4D7B4','arachnoid granulations|пахионовы грануляции','Исходные атласные точки; не все грануляции отдельно различимы на обычной T1.']
];
export const meningesIds=new Set(meningealDefinitions.map(d=>d[0]));
export const meningesRoots=[...meningesIds];
// Manually inspected native-pixel paths on six reference and adjacent images.
// Deliberately no interpolation, mirroring, fill or whole-volume coverage claim.
const referenceLines={
 '13199':[[5503,[[239,84],[239,129],[233,157],[237,196]]]],
 '13200':[[5503,[[239,84],[240,127],[234,158],[238,196]]]],
 '13428':[[5504,[[100,380],[127,392],[157,391],[184,386]]],[5504,[[275,389],[301,394],[329,395],[353,391]]]],
 '13429':[[5504,[[100,381],[128,393],[156,392],[183,387]]],[5504,[[275,391],[301,397],[329,398],[353,393]]]],
 '13450':[[5504,[[315,219],[332,239],[352,262],[377,292],[393,314]]]],
 '13451':[[5504,[[315,219],[334,241],[354,263],[378,293],[391,316]]]]
};
export function withMeningesMenu(data){
 const slices={...data.slices},structureNotes={...data.structureNotes},searchAliases={...data.searchAliases},meningealLines={};
 const byStructure=new Map(meningealDefinitions.map(d=>[d[1],d]));
 const filters=data.filters.brain3dmri.filter(f=>f.id!==1002);
 for(const [id,structure,name,color,aliases,note] of meningealDefinitions){
  filters.push({id,name,color,default:false,meningeal:true});
  structureNotes[structure]=structureNotes[id]='≈ '+note+' Атласный ориентир, не индивидуальная сегментация.';
  searchAliases[id]=searchAliases[structure]=name+'|'+aliases+'|'+(searchAliases[structure]??'');
 }
 for(const s of data.searchSeries??[])for(const f of s.frames){
  const a=slices[f.annotation];if(!a)continue;
  let points=a.points.map(p=>{
   if(p.filter!==1002)return p;
   const d=byStructure.get(p.structure);
   // Preserve all other source labels under the existing fluid category.
   if(!d)return {...p,filter:1001};
   const [filter,,name,color]=d;
   return {...p,filter,name:'≈ '+name,approximate:true,preserveColor:true,color};
  });
  const lines=referenceLines[f.annotation];
  if(lines){
   meningealLines[f.annotation]=lines.map(([filter,path])=>({filter,path,color:meningealDefinitions.find(d=>d[0]===filter)[3]}));
   // The midline sagittal reference has no native tentorium point; mark the
   // midpoint of the inspected line, not an invented mirrored structure.
   if(f.annotation==='13450'&&!points.some(p=>p.filter===5504)){
    points.push({id:1995000000,structure:5622,filter:5504,name:'≈ Намёт мозжечка',x:352,y:262,color:'#FFAC79',approximate:true,preserveColor:true});
   }
  }
  slices[f.annotation]={...a,points};
 }
 return {...data,slices,structureNotes,searchAliases,meningealLines,meningesIds:[...meningesIds],filters:{...data.filters,brain3dmri:filters}};
}
export function nearestMeningealFrame(data,series,index,ids){
 const has=f=>data.slices[f.annotation]?.points.some(p=>ids.includes(p.filter))||data.meningealLines[f.annotation]?.some(p=>ids.includes(p.filter));
 const nearest=s=>s.frames.map((f,i)=>has(f)?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-index)-Math.abs(b-index))[0];
 const current=nearest(series);if(current!==undefined)return {series,index:current};
 for(const s of data.searchSeries){const i=nearest(s);if(i!==undefined)return {series:s,index:i};}
 return null;
}
export function drawMeningealLines(layer,frame,view,w,h){
 if(!layer.masks)return;
 for(const line of layer.data.meningealLines?.[frame.annotation]??[]){
  if(!layer.active().has(line.filter))continue;
  const el=document.createElementNS('http://www.w3.org/2000/svg','polyline');
  const points=line.path.map(([x,y])=>projectPoint({x,y},frame,view,w,h));
  el.classList.add('meningealLine');el.dataset.filter=String(line.filter);
  for(const [k,v] of Object.entries({points:points.map(p=>p.sx+','+p.sy).join(' '),fill:'none',stroke:line.color,'stroke-width':2,'stroke-dasharray':'5 3','stroke-linecap':'round','pointer-events':'none'}))el.setAttribute(k,String(v));
  layer.overlay.append(el);
 }
}
