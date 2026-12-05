import {majorBrainLabel} from './brain-major-menu.js';
export const maskGroupParts = new Map([
 [4450,[4451,4452,4453]],
 [4460,[4461,4462,4463,4464]],
 [4490,[4491,4492,4493,4494,4495,4496,4497]]
]);

export function restoreMaskChoices(saved) {
 const choices=new Map();
 if(!Array.isArray(saved))return choices;
 for(const entry of saved){
  if(Number.isInteger(entry?.filter) && Number.isInteger(entry?.structure) && typeof entry.name==='string'){
   choices.set(entry.structure,entry);
  }
 }
 return choices;
}

export function searchMaskSelected(layer,filter,structure){
 const active=layer.active();
 if(structure==null){
  const children=maskGroupParts.get(filter);
  return children?children.every(id=>active.has(id)):active.has(filter) ||
   (filter>=4336 && filter<=4349 && active.has(1004));
 }
 return layer.maskChoices.has(structure) || (active.has(filter) && !layer.hiddenStructures.has(structure));
}

export function enableSearchMask(layer,filter,structure,name){
 if(!searchMaskSelected(layer,filter,structure)){
  if(structure==null){
   const active=layer.active();
   active.add(filter);
   for(const id of maskGroupParts.get(filter)??[])active.add(id);
  }else if(!layer.active().has(filter)){
   layer.maskChoices.set(structure,{filter,structure,name});
  }
 }
 if(structure!=null)layer.hiddenStructures.delete(structure);
 layer.on=layer.masks=true;
 layer.fieldSelection=null;
}

export function scopedRasterMasks(masks,active,choices){
 if(!choices?.size)return masks;
 const byFilter=new Map();
 for(const {filter,structure} of choices.values()){
  if(active.has(filter))continue;
  if(!byFilter.has(filter))byFilter.set(filter,new Set());
  byFilter.get(filter).add(structure);
 }
 return masks.flatMap(mask=>{
  const selected=byFilter.get(mask.filter);
  if(!selected)return [mask];
  if(mask.structure!=null && !selected.has(mask.structure))return [];
  return [{...mask,onlyStructures:selected}];
 });
}

export function mountBrainLayerControls(layer,anatomy){
 anatomy.classList.add('brainLayerMenu');
 const section=document.createElement('section');
 section.className='brainActiveLayers';
 const heading=document.createElement('h3');
 heading.textContent='На экране';
 const list=document.createElement('ul');
 list.setAttribute('aria-label','Включённые слои');
 const empty=document.createElement('p');
 empty.className='brainActiveEmpty';
 empty.textContent='Слои выключены';
 section.append(heading,list,empty);
 anatomy.querySelector('.searchResults').after(section);
 layer.activeLayerList=list;
 layer.activeLayerEmpty=empty;
}

export function refreshBrainLayerControls(layer){
 const list=layer.activeLayerList;
 if(!list || layer.v.series.module!=='brain3dmri' || !layer.controls.open)return;
 const active=layer.active(),filters=layer.filters();
 const covered=new Set();
 const families=new Map();
 for(const filter of filters){
  if(!active.has(filter.id))continue;
  const descendants=layer.filterDescendants(filter.id,true).map(f=>f.id).filter(id=>active.has(id));
  families.set(filter.id,[filter.id,...descendants]);
  for(const id of descendants)covered.add(id);
 }
 const entries=filters.filter(f=>active.has(f.id) && !covered.has(f.id)).map(f=>({
  key:'filter-'+f.id,name:f.id===976?'Общий цветной слой':majorBrainLabel(f.id,f.name),ids:families.get(f.id),
  remove:()=>layer.setFilterEnabled(f,false,true)
 }));
 for(const choice of layer.maskChoices.values()){
  if(active.has(choice.filter) && !layer.hiddenStructures.has(choice.structure))continue;
  entries.push({key:'mask-'+choice.structure,name:choice.name,ids:[choice.structure],remove:()=>{
   layer.maskChoices.delete(choice.structure);
   layer.filtersUI();
   layer.render();
   layer.search();
  }});
 }
 const key=entries.map(e=>e.key+':'+e.ids.join(',')).join('|');
 if(key!==layer.layerChipsKey){
  layer.layerChipsKey=key;
  list.replaceChildren();
  for(const {name,remove,ids} of entries){
   const item=document.createElement('li');
   const button=document.createElement('button');
   button.type='button';
   button.setAttribute('aria-label','Убрать «'+name+'»');
   const label=document.createElement('span');
   label.textContent=name;
   const state=document.createElement('small');
   const cross=document.createElement('span');
   cross.textContent='×';
   cross.setAttribute('aria-hidden','true');
   button.append(label,cross);
   button.onclick=remove;
   item.append(button,state);
   item.layerIds=ids;
   list.append(item);
  }
 }
 layer.activeLayerEmpty.hidden=entries.length>0;
 const viewer=layer.v;
 const frame=viewer.series.frames[viewer.index];
 const ready=layer.displayedSeries===viewer.series && layer.displayedFrame===frame;
 const status=!layer.on?'Разметка скрыта':'';
 const present=new Set(ready && layer.masks ? layer.fieldHits?.availableLayers : []);
 if(ready && layer.on){
  const slice=layer.slice(frame);
  if(layer.markers || layer.names)for(const point of slice?.points??[]){
   if(!layer.hiddenStructures.has(point.structure))present.add(point.filter);
  }
  if(layer.masks)for(const region of slice?.regions??[]){
   if(!layer.hiddenStructures.has(region.structure))present.add(region.filter);
  }
 }
 for(const item of list.children){
  const visible=item.layerIds.some(id=>present.has(id));
  const text=status || (ready && layer.masks && !visible?'На этом срезе нет':'');
  if(item.lastElementChild.textContent!==text)item.lastElementChild.textContent=text;
 }
}
