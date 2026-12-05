// The same layer selection is used by the viewer and the full-slice audit.
// No new masks are synthesized here.
import {rasterFieldSelection} from './field-interaction.js';
import {scopedRasterMasks} from './brain-layer-controls.js';
import {visibleRasterMasks} from './brain-mask-palette.js';
import {newBoneIds,boneIds} from './skull-bones-menu.js';
import {newOrbitalIds,orbitalTopographicIds} from './orbits-menu.js';
import {sellarMaskChoices,suppressSellarRaster} from './sellar-anatomy-menu.js';
export function brainRasterPlan(data,selection,{interactive,compare,showMasks,maskChoices=new Map(),hidden=new Set()}){
 const active=new Set(selection);
 const rasterActive=interactive?rasterFieldSelection(active,compare):active;
 if(data.skullBoneIds&&[...active].some(id=>newBoneIds.has(id)))for(const id of boneIds)if(!newBoneIds.has(id))rasterActive.delete(id);
 if(data.orbitalIds&&[...active].some(id=>newOrbitalIds.has(id)))for(const id of orbitalTopographicIds)rasterActive.delete(id);
 if(data.softTissueIds&&active.has(6103)&&active.has(6140)){rasterActive.delete(4306);rasterActive.delete(4311);}
 if(data.sellarIds)suppressSellarRaster(active,rasterActive);
 const choices=data.sellarIds?sellarMaskChoices(active,maskChoices):maskChoices;
 return {active,forSlice(slice){
  if(!showMasks)return [];
  const frameMasks=slice?.masks??[];
  const scoped=interactive?scopedRasterMasks(frameMasks,active,choices):frameMasks;
  const sources=scoped.some(mask=>mask.onlyStructures)?new Set(rasterActive):rasterActive;
  if(sources!==rasterActive)for(const mask of scoped)if(mask.onlyStructures)sources.add(mask.filter);
  const visible=scoped.filter(m=>(!m.structure||!hidden.has(m.structure))&&(!m.alternateFilter||!active.has(m.alternateFilter)));
  return visibleRasterMasks(visible,sources,data.maskParts,hidden);
 }};
}
export function brainRasterOpacity(mask,data){
 return mask.filter===976&&data.maskParts? .85:
  (mask.filter>=4111&&mask.filter<=4117||mask.filter>=4301&&mask.filter<=4318||mask.filter===4499||mask.structure&&[1001,1356].includes(mask.filter)) ? .70 :(data.maskOpacity??.4);
}

// Retain only four recent composited frames, including hit-test buffers.
export class BrainFieldCache {
 constructor(limit=4){this.limit=limit;this.items=new Map();}
 get(key){const value=this.items.get(key);if(value){this.items.delete(key);this.items.set(key,value);}return value;}
 set(key,value){if(!value)return;this.items.delete(key);this.items.set(key,value);while(this.items.size>this.limit)this.items.delete(this.items.keys().next().value);}
}
