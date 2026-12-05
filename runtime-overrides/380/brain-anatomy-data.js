import {withHeadSoftTissues} from './head-soft-tissue-menu.js';
import {withSellar} from './sellar-anatomy-menu.js';
import {withSinonasal} from './sinonasal-menu.js';
import {withOrbits} from './orbits-menu.js';
import {withSkullBones} from './skull-bones-menu.js';
import {withMeningesMenu} from './meninges-menu.js';
import {withWhiteMatterMenu} from './white-matter-menu.js';
import {withSkullBaseSpaces} from './skull-base-spaces.js';
import {withHeadMuscles} from './head-muscles.js';
import {withCranialNerves} from './cranial-nerves.js';
import {limbicCortex} from './gyrus-menu.js';

// Correct only atlas-generated points affected by the reviewed T1 contours.
const reviewedPointEdits = {
 201321807: [288, 288],
 1600132481: [264, 310],
 1600132491: [265, 310],
 1600132501: null,
 1600132520: [226, 380],
 1600132530: [228, 387],
 1600132531: [281, 357],
 1600132540: [227, 388],
 1600132550: [230, 398],
 1600132570: [225, 397],
 1600132580: [224, 401],
 1600133641: null,
 1600133651: null,
 1600133661: [270, 377],
 1600133671: null,
 1600133681: [208, 392],
 1600133691: [276, 399],
 1600133880: [225, 371],
 1600133890: [226, 373],
 1600133900: [226, 376],
 1600133930: [225, 387],
 1600134501: null,
 1600134502: null,
 1600134511: null,
 1600134521: null,
 1600134531: null,
 1600134541: null,
 1600134551: null,
 1600134561: null,
 1600134571: null,
 1600134581: [223, 294],
 1600134590: [270, 298],
 1600134591: [228, 308],
 1600134601: [265, 334],
 950132270: null,
 950132280: null,
 950132290: null,
 950132291: null,
 950133492: null,
 950133502: null,
 950133512: null,
 950133513: null,
 950133523: [177, 336],
 950133550: null,
 950133551: null,
 950133560: null,
 950133561: null,
 950133570: [169, 363],
 950133571: [319, 368],
 950133673: [317, 320],
 950134590: [298, 254],
 950134600: [299, 254],
 950134610: [296, 256],
 950134620: [295, 255],
 950134632: [206, 272],
 950134642: [203, 271],
 950134840: null,
};
const mesialFieldNote = 'Проекция Harvard–Oxford уточнена по исходной 3D T1. Видимый ликвор вдоль височного рога и цистерн исключён. Граница головки гиппокампа с миндалевидным телом ориентировочная.';

const peduncleFieldNote = 'Проекция JHU ICBM-DTI-81, уточнённая на исходной 3D T1. Цветное поле показывает видимую область ножки. Центральная поперечная часть моста и прилежащий видимый ликвор исключены.';

const retiredHindbrainField = 4218;
const deepWhiteMatter = 4455;
const deepWhiteColor = [184,174,230];
const deepWhiteName = 'Глубокое белое вещество полушарий';
const primaryAnatomyFilters = [976, 4471, 4472, 4473, 4474, 4475, 4476, 4477, 4478, 4450, 4451, 4452, 4453, 4460, 4461, 4462, 4463, 4464];
// Original landmarks for these three filters are already exposed by the detailed fields.
const duplicateBasalPointFilters = new Set([4401,4402,4403,4404,4405,4406]);
const cerebellarLobes = new Set([4219,4220,4221]);
const retiredRegionalLayers = new Set([
 'cerebellar-fields','cerebellar-opposite','cerebellum-coverage','basal-coverage'
]);
// Verified fully transparent PNGs; keep the original assets and point landmarks.
const emptyReviewedMasks = new Set([13364,13365,13366,13367,13368,13369,13370,13411,13450,13451,13452,13483].map(id=>'peduncle-fields/'+id+'.png'));
const cerebellarLobeNote = 'Учебное поле на исходной 3D T1 с ориентирами AAL. Границы долек I–V, VI–IX и X ориентировочные; в области X показаны видимые клочки и узелок.';

const ventricularGroup = 4490;
const ventricularRaster = 4499;

export async function withRegionalMasks(original, series, readResource=async path=>{const response=await fetch(path);if(!response.ok)throw Error(path);return response.json();}) {
 const [added, cerebellarSlices, ventricular, arterial, colorLegend, brainMaskCoverage, whiteMatterSlices, refinements, frontalBoundaries, temporalBoundaries, parietalBoundaries, occipitalBoundaries, hindbrainBoundaries, deepWhiteBoundaries] = await Promise.all([
  'brain-regional-masks.json', 'cerebellar-lobes.json', 'ventricular-fields.json', 'arterial-fields.json', 'brain-color-legend.json', 'brain-mask-coverage.json', 'deep-white-matter.json', 'brain-anatomy-refinements.json', 'frontal-boundaries.json', 'temporal-boundaries.json', 'parietal-boundaries.json', 'occipital-boundaries.json', 'hindbrain-boundaries.json', 'deep-white-matter-boundaries.json'
 ].map(readResource));
 added.filters.push(...refinements.filters);
 added.maskParts[4479].push(...refinements.capsuleParts);
 Object.assign(added.structureNotes,refinements.structureNotes);
 Object.assign(added.searchAliases,refinements.searchAliases);
 for(const [id,{masks=[],points=[],pointEdits={}}] of Object.entries(refinements.slices)){
  const slice=added.slices[id];
  slice.masks.push(...masks);
  slice.points=slice.points.flatMap(point=>Object.hasOwn(pointEdits,point.id)?pointEdits[point.id]??[]:point);
  slice.points.push(...points);
 }
 // Keep the retired color in the palette so the general layer masks it out
 // even when displaying the rest of the original composite.
 const ventricularParts = ventricular.fields.map(({id, color}) => ({filter:id, colors:[color]}));
 const maskParts = {...added.maskParts, [ventricularRaster]:ventricularParts, 976:[
  ...added.maskParts[976].map(part=>[retiredHindbrainField,limbicCortex].includes(part.filter)
   ? {...part,suppressed:true} : part),
  {filter:deepWhiteMatter, colors:[deepWhiteColor], displayColor:deepWhiteColor}
 ]};
 const limbicGroup=added.filters.find(filter=>filter.id===limbicCortex);
 limbicGroup.name='Лимбическая кора';
 for(const coverage of Object.values(brainMaskCoverage)){
  const old=coverage.indexOf(limbicCortex);
  if(old!==-1)coverage.splice(old,1);
 }
 const lobeNames = new Map(added.filters.filter(f => cerebellarLobes.has(f.id)).map(f => [f.id,f.name]));
 const slices={...original.slices};
 let aliasPointId=2005000000;
 for(const [id,patch] of Object.entries(added.slices)){
  const old=slices[id]??{points:[],masks:[]};
  const regionalPoints=patch.points.flatMap(point=>{
   if(point.filter===4201 || point.filter===retiredHindbrainField || point.filter===limbicCortex || duplicateBasalPointFilters.has(point.filter)) return [];
   if(cerebellarLobes.has(point.filter) && point.structure===800000+point.filter) return [];
   const edit=reviewedPointEdits[point.id];
   if(edit===null)return [];
   const reviewed=edit?{...point,x:edit[0],y:edit[1]}:point;
   // Preserve alternate filter access to shared landmarks without duplicate
   // runtime marker identities. The source ID remains available for provenance.
   const shared=old.points.some(q=>q.id===reviewed.id);
   return [shared?{...reviewed,sourcePointId:reviewed.id,id:aliasPointId++}:reviewed];
  });
  slices[id]={...old,points:[...old.points.filter(q=>q.structure!==6628&&q.filter!==4201).map(q=>q.filter===1011 && added.brodmannColors?.[q.structure]?{...q,color:added.brodmannColors[q.structure],preserveColor:true}:q),...regionalPoints],masks:[...old.masks,...patch.masks.filter(mask=>!retiredRegionalLayers.has(mask.src.split('/')[0])&&!emptyReviewedMasks.has(mask.src))]};
  if(Object.hasOwn(cerebellarSlices,id)){
   slices[id].masks.push({filter:976,src:`cerebellar-lobes/${id}.png`});
   cerebellarSlices[id].forEach(([filter,x,y],index)=>{
    slices[id].points.push({id:1700000000+Number(id)*10+index,structure:800000+filter,
     filter,x,y,name:lobeNames.get(filter),approximate:true});
   });
  }
 }
 for(const id of whiteMatterSlices){
  slices[id].masks.push({filter:deepWhiteMatter,src:`deep-white-matter/${id}.png`,lobeFallback:true});
 }
 for(const id of ventricular.slices){
  const old=slices[id]??{points:[],masks:[]};
  slices[id]={...old,masks:[...old.masks,{filter:ventricularRaster,src:`ventricular-fields/${id}.png`}]};
 }
 for(const id of arterial.rasters){
  const old=slices[id]??{points:[],masks:[]};
  const src=`arterial-fields/${id}.png`;
  const masks=old.masks.filter(mask=>mask.filter!==1004);
  const position=old.masks.findIndex(mask=>mask.filter===1004);
  masks.splice(position<0?masks.length:position,0,{filter:1004,src});
  slices[id]={...old,masks};
 }
 const arterialFilters=arterial.fields.map(({id,name,color}) => ({
  id,name,color:'rgb('+color.join(',')+')',parent:1004,maskOnly:true
 }));
 const ventricularFilters=ventricular.fields.map(({id,name,color}) => ({
  id,name,color:'rgb('+color.join(',')+')',parent:ventricularGroup,maskOnly:true
 }));
 const fieldNames={...added.fieldNames};
 for(const parts of Object.values(colorLegend.palettes))for(const part of parts)fieldNames[part.filter]=part.name;
 return withHeadSoftTissues(withSellar(withSinonasal(withOrbits(withSkullBones(withMeningesMenu(withWhiteMatterMenu(withSkullBaseSpaces(withHeadMuscles(withCranialNerves({
  ...original,slices,colorLegend,brainMaskCoverage,hindbrainBoundaries,deepWhiteBoundaries,lobeBoundaries:{4202:frontalBoundaries,4203:parietalBoundaries,4204:temporalBoundaries,4205:occipitalBoundaries},primaryAnatomyFilters,retiredBrainFilters:[4201,retiredHindbrainField,...duplicateBasalPointFilters],searchSeries:series.filter(series=>series.module==='brain3dmri'),arterialFields:arterial,ventricularFields:ventricular.fields,interactiveFields:true,defaultFieldComparison:true,atlasDefaultFilters:[4450,4451,4452,4453,4460,4461,4462,4463,4464],namedCompositeColors:{...added.namedCompositeColors,...colorLegend.palettes},fieldNames,brodmannNote:added.brodmannNote,cisternCatalog:added.cisternCatalog,structureLinks:added.structureLinks,masksInPoints:true,maskParts,
  filters:{...original.filters,brain3dmri:[...original.filters.brain3dmri.map(filter=>filter.id===1001?{...filter,name:'Цистерны и ликворные ориентиры'}:
    filter.id===1000?{...filter,name:'Ядра черепных нервов'}:filter),
   {id:deepWhiteMatter,name:deepWhiteName,maskOnly:true},
   {id:ventricularGroup,name:'Желудочки · цветные поля'},...ventricularFilters,...arterialFilters,...added.filters.filter(filter=>filter.id!==4201 && filter.id!==retiredHindbrainField && !duplicateBasalPointFilters.has(filter.id))]},
  structureNotes:{...original.structureNotes,...added.structureNotes,4455:'Учебное поле глубокого белого вещества на исходной T1. Различимые ядра, капсулы и размеченный ликвор исключены. Граница покрытия ориентировочная.',804441:mesialFieldNote,804442:mesialFieldNote,804451:peduncleFieldNote,804452:peduncleFieldNote,804453:peduncleFieldNote,804219:cerebellarLobeNote,804220:cerebellarLobeNote,804221:cerebellarLobeNote},
  searchAliases:{...original.searchAliases,...added.searchAliases}
 },series),series),series))))))));
}
