import {categories as atlasColors} from './atlas-point-colors.js';
// 3D T1 sellar landmarks in the native 481x636 acquisitions.
// Local teaching fields, not a volumetric segmentation or dedicated pituitary MRI.
import {projectPoint} from './brain-screen-labels.js';
import {skullLateral} from './skull-base-spaces.js';
export const sellarGroups=[
 [6000,'Гипофиз и ножка',atlasColors.glands.color,[6010,6011,6012,6013]],
 [6001,'Турецкое седло и границы',atlasColors.bones.color,[4115,5721,4310,5722,5507,4303]],
 [6002,'Супраселлярная область и зрительный путь',atlasColors.organs.color,[4302,6030,4917,4902,4918]],
 [6003,'Кавернозные синусы и сосудисто-нервные ориентиры',atlasColors.veins.color,[4114,6041,6042,6043,4903,4904,4914,4915,4906,4111]]
];
export const sellarRoots=sellarGroups.map(g=>g[0]);
export const sellarGroupFor=id=>sellarGroups.find(g=>g[0]===id);
const groupOf=id=>sellarGroups.find(g=>g[3].includes(id));
export const sellarDefinitions=[
 [6010,'Гипофиз',atlasColors.glands.color,3829,'pituitary|hypophysis|гипофиз','Локальный учебный контур внутри видимой железы. Не измерение размеров и не полная сегментация.'],
 [6011,'Аденогипофиз (передняя доля)',atlasColors.glands.color,0,'adenohypophysis|anterior pituitary|передняя доля гипофиза','Локальные ориентиры в передней части железы. Переход к задней доле вариабелен; точная граница на обзорной T1 не подтверждена.'],
 [6012,'Нейрогипофиз (задняя доля)',atlasColors.glands.color,3834,'neurohypophysis|posterior pituitary|задняя доля гипофиза|bright spot','На срединных сагиттальных кадрах выделено небольшое поле яркого сигнала; в других плоскостях — точки. Яркий сигнал не равен всему нейрогипофизу.'],
 [6013,'Воронка (ножка гипофиза)',atlasColors.organs.color,3835,'infundibulum|pituitary stalk|ножка гипофиза|воронка','Положение воронки по исходным меткам и видимому ходу; тонкие границы на общей T1 не сегментированы.'],
 [6030,'Хиазмальная (супраселлярная) цистерна',atlasColors.csf.color,5644,'suprasellar cistern|chiasmatic cistern|цистерна перекреста|цистерна хиазмы','Переиспользуется исходная локальная маска цистерны перекреста. Не весь объём ликвора супраселлярной области.'],
 [6041,'ВСА C4 · кавернозный отдел',atlasColors.arteries.color,4291,'cavernous ICA|кавернозная внутренняя сонная артерия|C4','Исходные сосудистые точки и отдельно проверенные контралатеральные ориентиры. Не ангиографическая сегментация просвета.'],
 [6042,'ВСА C5 · клиноидный отдел',atlasColors.arteries.color,900005,'clinoid ICA|клиноидный сегмент|C5','Приблизительные исходные ориентиры короткого клиноидного сегмента; точные границы дуральных колец не видны.'],
 [6043,'ВСА C6 · офтальмический отдел',atlasColors.arteries.color,900006,'ophthalmic ICA|супраклиноидная ВСА|офтальмический сегмент|C6','Исходные приблизительные ориентиры; сегмент C6 не равен всему супраклиноидному отделу ВСА.']
];
export const newSellarIds=new Set([...sellarRoots,...sellarDefinitions.map(d=>d[0])]);
export const sellarIds=new Set([...newSellarIds,...sellarGroups.flatMap(g=>g[3])]);
export const sellarSharedIds=new Set([...sellarIds].filter(i=>!newSellarIds.has(i)));
// Independently chosen control frames; [frame,x,y,rx,ry] in source pixels.
const T=(plane,keys,side='M')=>({plane,keys,side});
export const sellarTracks={
 6010:[
 T('ax',[[88,241,251,10,5],[89,240,248,14,8],[90,240,248,13,7],[91,240,249,8,5]]),
 T('cor',[[51,245,367,7,3],[53,240,366,14,5],[55,239,364,16,7],[57,239,364,14,6],[59,239,362,9,5]]),
 T('sag',[[0,174,299,12,5],[1,173,299,12,5],[2,174,302,11,5],[3,174,302,11,5],[4,174,302,11,5],[5,173,301,10,5],[6,168,297,10,5],[7,168,296,7,4]],'M')],
 6011:[
 T('ax',[[88,240,247,6,3],[89,239,244,8,4],[90,239,244,8,4],[91,239,247,5,3]]),
 T('cor',[[51,244,367,5,2],[53,239,366,10,4],[55,238,364,12,5],[56,238,364,10,4]]),
 T('sag',[[0,170,299,8,4],[1,169,299,8,4],[2,172,303,7,3],[3,172,303,7,3],[4,172,303,7,3],[5,172,302,7,3],[6,168,300,6,3]],'M')],
 6012:[
 T('ax',[[88,244,261,0,0],[89,242,258,0,0],[90,241,255,0,0]]),
 T('cor',[[58,247,367,0,0],[59,247,363,0,0],[60,247,359,0,0]]),
 T('sag',[[0,186,293,3,3],[1,186,293,3,3],[2,186,293,3,3],[3,186,293,3,3],[4,185,293,3,3],[5,184,293,2,3]],'M')],
 6013:[
 T('ax',[[79,244,265,0,0],[81,244,262,0,0],[83,244,258,0,0],[85,243,254,0,0],[86,243,253,0,0]]),
 T('cor',[[54,244,354,0,0],[56,244,346,0,0],[58,244,338,0,0],[60,244,330,0,0]]),
 T('sag',[[0,182,280,0,0],[1,181,280,0,0],[2,178,285,0,0],[3,178,285,0,0]],'M')],
 // Source C4 is right on AX/COR and left on SAG. Complement only reviewed left levels.
 6041:[
 T('ax',[[87,273,236,0,0],[89,274,244,0,0],[91,275,256,0,0],[93,271,260,0,0],[95,273,261,0,0],[96,273,262,0,0]],'L'),
 T('cor',[[51,279,357,0,0],[53,279,360,0,0],[55,278,365,0,0],[57,278,370,0,0]],'L')],
 // Complement the existing 4114 right-sided field with left topographic points.
 4114:[
 T('ax',[[85,280,250,0,0],[87,282,252,0,0],[89,283,256,0,0],[91,283,261,0,0],[93,281,259,0,0]],'L'),
 T('cor',[[52,288,363,0,0],[54,289,366,0,0],[56,289,367,0,0],[58,287,370,0,0]],'L')]
};
export const sellarSearchReplaced=new Set([3829,3834,3835,4291,900005,900006]);
const sellarCT={"6010":[["ax-native",75,3829],["sag-native",118,3829],["cor-native",242,3829]],"6041":[["ax-native",77,9701],["sag-native",123,9701],["cor-native",242,9701]]};
const sourceFilters=new Map([[6030,5644],[6041,4291],[6042,900005],[6043,900006]]);
const sourceNames=new Map(sellarDefinitions.map(d=>[d[0],d[1]]));
const fieldsAllowed=new Set([6010,6011,6012]);
const at=(keys,index)=>{
 const exact=keys.find(k=>k[0]===index);if(exact)return exact.slice(1);
 const lo=keys.filter(k=>k[0]<index).at(-1),hi=keys.find(k=>k[0]>index);
 if(!lo||!hi||hi[0]-lo[0]>4)return null;
 const t=(index-lo[0])/(hi[0]-lo[0]);return lo.slice(1).map((v,i)=>v+(hi[i+1]-v)*t);
};
// Per-frame field QC (derived from the reviewed T1 pixels; no extrapolation).
const fieldQC={"13249":{"6010":1,"6011":1},"13250":{"6010":1,"6011":1},"13251":{"6010":1,"6011":1},"13252":{"6010":1,"6011":1},"13344":{"6010":1,"6011":1},"13345":{"6010":1,"6011":1},"13346":{"6010":1,"6011":1},"13347":{"6010":1,"6011":1},"13348":{"6010":1,"6011":1},"13349":{"6010":1,"6011":1},"13350":{"6010":1},"13351":{"6010":1},"13352":{"6010":1},"13450":{"6010":1,"6011":0.85,"6012":1},"13451":{"6010":0.7,"6011":0.4,"6012":1},"13452":{"6010":1,"6011":1,"6012":1},"13453":{"6010":1,"6011":1,"6012":1},"13454":{"6010":1,"6011":1,"6012":1},"13455":{"6010":1,"6011":1,"6012":1},"13456":{"6010":1,"6011":1},"13457":{"6010":1}};
export const sellarCisternId=6030;
export function sellarMaskChoices(active,choices){
 if(!active.has(sellarCisternId)||active.has(1001))return choices;
 const scoped=new Map(choices);scoped.set(5644,{filter:1001,structure:5644,name:'Цистерна перекреста'});return scoped;
}
export function suppressSellarRaster(active,raster){
 // Existing topographic fields remain individually selectable but cannot obscure
 // the dedicated gland and exact reused local cistern raster.
 if(active.has(6010)||active.has(6011)||active.has(6012))raster.delete(4115);
 if(active.has(6030))raster.delete(4302);
}
export function isSellarFrame(s,i){return s.id==='ax'?i>=72&&i<=102:s.id==='cor'?i>=44&&i<=68:s.id==='sag'?i<=20:false;}
export function withSellar(data){
 const slices={...data.slices},structureNotes={...data.structureNotes},searchAliases={...data.searchAliases},structureLinks={...data.structureLinks},sellarFields={};
 const filters=[...data.filters.brain3dmri];
 for(const [id,name,color]of sellarGroups)filters.push({id,name,color,default:false,sellarGroup:true});
 for(const [id,name,color,sourceId,aliases,note]of sellarDefinitions){
  filters.push({id,name,color,parent:groupOf(id)[0],default:false,sellar:true});
  const structure=880000+id;structureNotes[structure]=structureNotes[id]='≈ '+note;
  searchAliases[structure]=searchAliases[id]=name+'|'+aliases;
  structureLinks[structure]=[{title:'Гипофиз · отдельный МРТ-раздел',url:'sellar.html'},...(sourceId?data.structureLinks?.[sourceId]??[]:[]),...(sellarCT[id]??[]).map(([series,frame,structure])=>({title:'КТ · '+series.split('-')[0].toUpperCase()+' · исходная метка',url:'head-ct.html?series='+series+'&frame='+frame+'&structure='+structure}))];
 }
 structureNotes[4114]='Учебное поле кавернозного синуса справа на исходных AX/COR, слева отдельные приблизительные точки. SAG — имеющиеся левые ориентиры. Не точная сегментация венозного пространства.';
 let marker=1999000000;
 for(const series of data.searchSeries??[])for(const [i,f]of series.frames.entries()){
  const old=slices[f.annotation];if(!old||!isSellarFrame(series,i))continue;
  const points=[...old.points],fields=[];
  f.sellarOverviewRight=series.id!=='sag'&&old.masks?.some(m=>m.filter===4114);
  const add=(id,x,y,side,sourceId=null)=>{
   if(!Number.isFinite(x+y)||x<0||y<0||x>=f.width||y>=f.height)return;
   const name=sourceNames.get(id)??'Область кавернозного синуса',color=sellarDefinitions.find(d=>d[0]===id)?.[2]??atlasColors.veins.color;
   if(points.some(p=>p.sellar&&p.filter===id&&p.x===x&&p.y===y))return;
   points.push({id:marker++,structure:id===4114?4114:880000+id,filter:id,x,y,name:'≈ '+name,approximate:true,preserveColor:true,color,sellar:true,sellarSide:side,sourceStructure:sourceId});
  };
  for(const [id,sourceId]of sourceFilters){
   const seen=new Set();
   for(const p of old.points){
    if(p.structure!==sourceId||seen.has(p.x+','+p.y))continue;
    if(id===6030&&!old.masks?.some(m=>m.filter===1001&&m.structure===5644))continue;
    seen.add(p.x+','+p.y);
    add(id,p.x,p.y,series.id==='sag'?'L':id===6030?'M':p.x<f.width/2?'R':'L',sourceId);
   }
  }
  for(const [key,tracks]of Object.entries(sellarTracks))for(const tr of tracks){
   const id=+key;if(tr.plane!==series.id)continue;
   const v=at(tr.keys,i);if(!v)continue;
   let [x,y,rx,ry]=v;
   add(id,x,y,tr.side,sellarDefinitions.find(d=>d[0]===id)?.[3]||null);
   const scale=fieldQC[f.annotation]?.[id]??0;rx*=scale;ry*=scale;
   if(fieldsAllowed.has(id)&&rx>0&&ry>0&&x-rx>=0&&x+rx<f.width&&y-ry>=0&&y+ry<f.height)fields.push({filter:id,color:sellarDefinitions.find(d=>d[0]===id)[2],x,y,rx,ry});
  }
  // Existing, not a second raster: the source 4114 right field and new left
  // landmarks are sufficient; never paint guessed venous lumen over ICA.
  if(fields.length)sellarFields[f.annotation]=fields;
  if(points.length!==old.points.length)slices[f.annotation]={...old,points};
 }
 return {...data,slices,structureNotes,searchAliases,structureLinks,sellarFields,sellarIds:[...sellarIds],filters:{...data.filters,brain3dmri:filters}};
}
const cavernousDetails=new Set([6041,6042,6043,4903,4904,4914,4915,4906,4111]);
export function sellarDetailVisible(id,x,y,frame,active){
 return !active.has(6003)||!active.has(4114)||!frame?.sellarOverviewRight||!cavernousDetails.has(id)||skullLateral(frame,x,y)>=0;
}
export function sellarPointVisible(p,active,frame){
 if(!sellarDetailVisible(p.filter,p.x,p.y,frame,active))return false;
 // Suppress remapped source labels when exact prior source filter is also active.
 if(!p.sellar&&active.has(6030)&&p.structure===5644)return false;
 if(!p.sellar&&[6041,6042,6043].some(id=>active.has(id)&&sourceFilters.get(id)===p.structure))return false;
 if(!p.sellar&&active.has(6010)&&p.structure===3829)return false;
 if(!p.sellar&&active.has(6012)&&p.structure===3834)return false;
 if(!p.sellar&&active.has(6013)&&p.structure===3835)return false;
 return true;
}
export function sellarFrame(data,series,index,ids){
 const nearest=s=>s.frames.map((f,i)=>isSellarFrame(s,i)&&data.slices[f.annotation]?.points.some(p=>ids.includes(p.filter))?i:null).filter(i=>i!==null).sort((a,b)=>Math.abs(a-index)-Math.abs(b-index))[0];
 const i=nearest(series);if(i!==undefined)return {series,index:i};
 for(const s of data.searchSeries??[]){const i=nearest(s);if(i!==undefined)return {series:s,index:i};}
 return null;
}
export function drawSellarFields(layer,frame,view,w,h){
 if(!layer.masks)return;
 const active=layer.active();
 for(const f of layer.data.sellarFields?.[frame.annotation]??[]){
  if(!active.has(f.filter)||layer.hiddenStructures?.has(880000+f.filter))continue;
  const points=Array.from({length:36},(_,i)=>projectPoint({x:f.x+f.rx*Math.cos(i/36*Math.PI*2),y:f.y+f.ry*Math.sin(i/36*Math.PI*2)},frame,view,w,h));
  const el=document.createElementNS('http://www.w3.org/2000/svg','polygon');el.classList.add('sellarField');el.dataset.filter=String(f.filter);
  const outline=f.filter===6010&&(active.has(6011)||active.has(6012));
  for(const [k,v]of Object.entries({points:points.map(q=>q.sx+','+q.sy).join(' '),fill:outline?'none':f.color,'fill-opacity':.30,stroke:f.color,'stroke-width':1,'pointer-events':'none'}))el.setAttribute(k,String(v));
  layer.overlay.append(el);
 }
}
