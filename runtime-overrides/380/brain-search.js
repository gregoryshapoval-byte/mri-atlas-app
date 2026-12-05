import {majorBrainCategories,majorBrainFilterPath,majorBrainLabel,duplicateCaudateMenuIds,majorSourcePointFilters} from './brain-major-menu.js';
import {newSoftTissueIds,softTissueGroupFor} from './head-soft-tissue-menu.js';
import {newSellarIds,sellarGroupFor,sellarSearchReplaced} from './sellar-anatomy-menu.js';
import {sinonasalIds,sinonasalGroupFor} from './sinonasal-menu.js';
import {newOrbitalIds,orbitalGroupFor} from './orbits-menu.js';
import {newBoneIds,boneGroupFor} from './skull-bones-menu.js';
import {meningesIds} from './meninges-menu.js';
import {whiteMatterIds} from './white-matter-menu.js';
import {skullSpaceIds} from './skull-base-spaces.js';
import {enableSearchMask,maskGroupParts,searchMaskSelected} from './brain-layer-controls.js';
import {corticalLobes,limbicCortex} from './gyrus-menu.js';

const indexes = new WeakMap();
const normalize = value => String(value ?? '').toLocaleLowerCase('ru')
 .replace(/ё/g,'е').replace(/[Ⅲⅲ]/g,'iii').replace(/[Ⅳⅳ]/g,'iv')
 .replace(/[іⅠ]/g,'i').replace(/[‐‑–—-]/g,' ').replace(/(^|\s)(ba|ба)\s*(?=\d)/g,'$1ba ').replace(/\s+/g,' ').trim();
const aliases = new Map([
 [limbicCortex,'лимбическая доля|лимбические извилины'],
 [4491,'3 желудочек|третий желудочек|3ж|iii ж|iiiж'],
 [4492,'4 желудочек|четвертый желудочек|4ж|iv ж|ivж'],
 [1011,'Бродман|Brodmann|BA|БА'],
 [4114,'кавернозный синус|кавернозная пазуха|cavernous sinus|КС'],
 [4336,'ПМА|ACA|передняя мозговая артерия'],
 [4344,'СМА|MCA|CMA|средняя мозговая артерия'],
 [4347,'ЗМА|PCA|задняя мозговая артерия'],
 [1012,'ассоциативные пучки|белое вещество'],
 [1000,'ядра ствола|ядра черепных нервов'],
 [6834,'головка хвостатого ядра|caudate head'],
 [6835,'тело хвостатого ядра|caudate body'],
 [6836,'хвост хвостатого ядра|caudate tail'],
 [5009,'кавернозный синус|пещеристый синус|cavernous sinus'],
 [4942,'ВЯВ|внутренняя яремная вена|IJV']
]);
const planes = {ax:'AX',cor:'COR',sag:'SAG'};

export function sectionPath(filter,filters,groups){
 const major=majorBrainFilterPath(filter,filters);if(major)return major;
 const path=[filter];
 let group=groups.find(entry=>entry.filters.includes(filter));
 while(!group && filters.get(path[0])?.parent){
  path.unshift(filters.get(path[0]).parent);
  group=groups.find(entry=>entry.filters.includes(path[0]));
 }
 return group?[group.id,...path]:null;
}

function buildIndex(layer,groups){
 const {data}=layer;
 const filters=new Map(layer.filters().map(filter=>[filter.id,filter]));
 const entries=new Map();
 function add(kind,id,name,filter,location,extraAliases=''){
  if(!name)return;
  const key=kind+'|'+id;
  if(!entries.has(key)){
   const terms=[name,aliases.get(id),extraAliases,data.searchAliases?.[id]].flatMap(value=>
    String(value??'').split('|').map(normalize).filter(Boolean));
   entries.set(key,{kind,id,name,filter,terms,locations:[]});
  }
  if(location)entries.get(key).locations.push(location);
 }
 const brodmannAlias=name=>{
  const number=name?.match(/^Поле (\d+(?:[a-zа-я]|[-–]\d+)*)/i)?.[1];
  return number?'BA '+number+'|поле Бродмана '+number:'';
 };
 const seriesById=new Map(data.searchSeries.map(series=>[series.id,series]));
 for(const section of majorBrainCategories)add('раздел',section.id,section.name,section.id,{path:section.parent?[section.parent,section.id]:[section.id]},section.aliases);
 for(const filter of filters.values()){
  const major=majorBrainFilterPath(filter.id,filters);
  const path=sectionPath(filter.id,filters,groups);
  if(duplicateCaudateMenuIds.has(filter.id)||major&&typeof major.at(-1)==='string')continue;
  if(path && !filter.gyrus && !meningesIds.has(filter.id) && (!newBoneIds.has(filter.id)||boneGroupFor(filter.id)) && (!newOrbitalIds.has(filter.id)||orbitalGroupFor(filter.id)) && (!sinonasalIds.has(filter.id)||sinonasalGroupFor(filter.id)) && (!newSellarIds.has(filter.id)||sellarGroupFor(filter.id)) && (!newSoftTissueIds.has(filter.id)||softTissueGroupFor(filter.id)) && (path.length===2 || filter.maskOnly || major)){
   add('раздел',filter.id,major?majorBrainLabel(filter.id,filter.name):filter.name,filter.id,{path:corticalLobes.includes(filter.id)?path.slice(0,1):path});
  }
 }
 for(const field of data.ventricularFields??[]){
  const [plane,index]=field.reference;
  const series=seriesById.get(plane);
  if(series?.frames[index])add('маска',field.id,field.name,field.id,{series,index,preferred:true});
 }
 for(const item of data.cisternCatalog??[]){
  for(const [plane,index] of Object.entries(item.frames)){
   const series=seriesById.get(plane);
   const frame=series?.frames[index];
   const masks=frame?layer.slice(frame,series)?.masks:[];
   if(masks?.some(mask=>mask.filter===1001 && mask.structure===item.structure)){
    add('маска',item.structure,item.name,1001,
     {series,index,structure:item.structure,preferred:plane===item.referencePlane});
   }
  }
 }
 for(const series of data.searchSeries)series.frames.forEach((frame,index)=>{
  const slice=layer.slice(frame,series);
  for(const mask of slice?.masks??[]){
   const id=mask.structure??mask.filter;
   add('маска',id,data.fieldNames?.[id]??filters.get(id)?.name,mask.filter,
    {series,index,structure:mask.structure,filter:mask.filter});
  }
  const colored=data.colorLegend?.coverage[frame.annotation];
  if(colored)for(const [family,parts] of Object.entries(colored)){
   for(const id of parts){
    const name=data.fieldNames?.[id];
    add('маска',id,name,Number(family),{series,index,structure:id},
     family==='1011'?brodmannAlias(name):'');
   }
  }
  const composite=data.brainMaskCoverage?.[frame.annotation]??[];
  for(const id of composite){
   add('маска',id,filters.get(id)?.name,id,{series,index});
  }
  for(const [id,parts] of maskGroupParts){
   const available=parts.some(part=>composite.includes(part)) ||
    (id===4490 && slice?.masks?.some(mask=>mask.filter===4499));
   if(available)add('маска',id,filters.get(id)?.name,id,{series,index});
  }
  const vascular=data.arterialFields?.coverage[frame.annotation];
  if(vascular)for(const id of Object.keys(vascular).map(Number)){
   add('маска',id,filters.get(id)?.name,id,{series,index});
  }
  for(const point of slice?.points??[]){
   if(data.sellarIds&&!point.sellar&&sellarSearchReplaced.has(point.structure))continue;
   if((duplicateCaudateMenuIds.has(point.filter)||point.filter===986&&[6834,6835,6836].includes(point.structure))&&slice.points.some(p=>p.filter===4223&&p.structure===point.structure&&p.x===point.x&&p.y===point.y))continue;
   if(point.filter===987&&point.structure===6803&&slice.points.some(p=>p.filter===4407&&p.structure===point.structure&&p.x===point.x&&p.y===point.y))continue;
   add('точка',point.structure,point.name,point.filter,
    {series,index,structure:point.structure,filter:point.filter,atlasLabel:point.atlasLabel},
    point.filter===1011?brodmannAlias(point.name):'');
  }
  for(const region of slice?.regions??[]){
   add('область',region.structure,region.name,region.filter,{series,index,structure:region.structure,marker:region.lineMarker});
  }
 });
 return [...entries.values()];
}

function bestLocation(locations,viewer){
 const samePlane=locations.filter(location=>location.series===viewer.series);
 const preferred=samePlane.find(location=>location.preferred);
 if(preferred)return preferred;
 if(samePlane.length)return samePlane.reduce((best,next)=>
  Math.abs(viewer.index-next.index)<Math.abs(viewer.index-best.index)?next:best);
 return locations.find(location=>location.preferred)??locations[Math.floor(locations.length/2)];
}

export function searchBrain(layer,rawQuery,box,groups){
 const query=normalize(rawQuery);
 if(query.length<2)return;
 let index=indexes.get(layer.data);
 if(!index){
  index=buildIndex(layer,groups);
  indexes.set(layer.data,index);
 }
 const filters=new Map(layer.filters().map(filter=>[filter.id,filter]));
 const kinds=['маска','точка','область','раздел'];
 const rank=entry=>entry.kind==='раздел'&&typeof entry.id==='string'?-2:entry.id===1011&&entry.kind==='раздел'?-1:kinds.indexOf(entry.kind);
 const results=index.flatMap(entry=>{
  const score=Math.min(...entry.terms.map(term=>term===query?0:term.startsWith(query)?1:term.includes(query)?2:Infinity));
  return Number.isFinite(score)?[{entry,score}]:[];
 }).sort((a,b)=>a.score-b.score || rank(a.entry)-rank(b.entry));
 for(const {entry} of results.slice(0,40)){
  const location=bestLocation(entry.locations,layer.v);
  const button=document.createElement('button');
  button.type='button';
  const label=entry.name+' · '+entry.kind+(location.series?' · '+planes[location.series.id]+' '+(location.index+1):'');
  button.setAttribute('aria-label',label);
  const title=document.createElement('span');
  title.textContent=entry.name;
  const detail=document.createElement('small');
  detail.textContent=entry.kind+(location.series?' · '+planes[location.series.id]+' '+(location.index+1):'');
  button.append(title,detail);
  const sourceFilter=location.filter??entry.filter;
  const filter=sourceFilter===1012&&whiteMatterIds.has(location.structure)?location.structure:sourceFilter;
  const definition=filters.get(filter);
  const gyrus=definition?.gyrus;
  const lobe=filters.get(gyrus?definition.parent:filter);
  const corticalLobe=lobe && corticalLobes.includes(lobe.id);
  button.onclick=()=>{
   if(location.path){
    layer.filterPath=location.path.slice();
    layer.controls.querySelector('.search').value='';
    box.replaceChildren();
    layer.filtersUI();
    return;
   }
   if(entry.kind==='точка'&&location.structure!=null&&majorSourcePointFilters.has(filter)&&layer.selectMajorPoint(filter,location.structure,location)){
    layer.controls.querySelector('.search').value='';box.replaceChildren();return;
   }
   const viewer=layer.v;
   if(viewer.series!==location.series){
    viewer.select.value=location.series.id;
    viewer.select.onchange();
   }
   if(whiteMatterIds.has(filter))layer.setFilterEnabled(definition,true,true,true);
   else if(skullSpaceIds.has(filter)||meningesIds.has(filter)||newBoneIds.has(filter)||newOrbitalIds.has(filter)||sinonasalIds.has(filter)||newSellarIds.has(filter)||newSoftTissueIds.has(filter))layer.setFilterEnabled(definition,true,true);
   else if(corticalLobe)layer.setFilterEnabled(lobe,true,true);
   else if(entry.kind==='маска')enableSearchMask(layer,filter,location.structure,entry.name);
   else layer.active().add(filter);
   if(location.structure!=null)layer.hiddenStructures.delete(location.structure);
   layer.on=true;
   if(entry.kind==='маска' || entry.kind==='область' || location.atlasLabel)layer.masks=true;
   if(entry.kind==='точка' || location.marker)layer.markers=true;
   if(entry.kind==='область' && !location.marker)layer.names=true;
   layer.selected=location.structure??null;
   layer.fieldSelection=null;
   layer.syncSwitches();
   viewer.move(location.index);
   layer.render();
   layer.controls.querySelector('.search').value='';
   box.replaceChildren();
   layer.controls.close();
  };
  const row=document.createElement('div');
  row.className='brainSearchRow';
  row.append(button);
  if(entry.kind==='маска' && !gyrus){
   const add=document.createElement('button');
   add.type='button';
   add.className='brainSearchAdd';
   const selected=corticalLobe
    ? layer.fieldComparison && [lobe,...layer.filterDescendants(lobe.id,true)].every(f=>layer.active().has(f.id))
    : searchMaskSelected(layer,filter,location.structure);
   const enabled=layer.on && layer.masks && selected;
   add.textContent=enabled?'✓':'+';
   add.setAttribute('aria-label',(enabled?'Включено «':'Добавить «')+entry.name+'» на текущем срезе');
   add.disabled=enabled;
   add.onclick=()=>{
    if(whiteMatterIds.has(filter)||skullSpaceIds.has(filter)){layer.setFilterEnabled(definition,true,true,whiteMatterIds.has(filter));return}
    if(corticalLobe){layer.setFilterEnabled(lobe,true,true);return}
    enableSearchMask(layer,filter,location.structure,entry.name);
    layer.syncSwitches();
    layer.filtersUI();
    layer.render();
    layer.search();
   };
   row.append(add);
  }
  box.append(row);
 }
 if(!box.childElementCount)box.textContent='В 3D T1 не найдено.';
}
