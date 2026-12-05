// Navigation-only catalogue. All numeric IDs refer to existing source filters,
// points or raster fields. No anatomy is generated, copied or deleted.
export const majorBrainSections=[
 {id:'deep',name:'Глубокие структуры',filters:[],subsections:['deep-basal','deep-diencephalon','deep-mesial'],aliases:'глубокие ядра|deep structures'},
 {id:'brainstem',name:'Ствол головного мозга',filters:[4215,4216,4217,1000,4222],show:[4215,4216,4217,995,996,997],showLabel:'Показать весь ствол',aliases:'ствол мозга|brainstem|ствол и мозжечок',note:'Цветные поля отделов и исходные точки. Ядра черепных нервов и верхний отдел спинного мозга доступны отдельно; цветовые границы ориентировочные.'},
 {id:'cerebellum',name:'Мозжечок',filters:[4219,4220,4221,4224,991,992,990,993,4450],show:[989,4219,4220,4221,4224,991,992,990,993,4450,4451,4452,4453],showLabel:'Показать весь мозжечок',aliases:'cerebellum|червь и полушария|ствол и мозжечок',note:'Справа — общее поле при сравнительном режиме, слева — доли и детали. Мозжечковые ножки используют те же маски, что раздел белого вещества.'},
 {id:'other',name:'Сосуды',filters:[1003,1006,1005,1004],show:[1003,1006,1005,1007,1008,1009,1010],showLabel:'Показать сосудистые точки',aliases:'сосуды мозга|артериальная и венозная анатомия|сосуды и основание черепа|vessels',note:'Артерии, синусы, вены — исходные точечные ориентиры. Цветные бассейны кровоснабжения открываются отдельно; это не МР-ангиография.'}
];
export const majorBrainSubsections=[
 {id:'deep-basal',parent:'deep',name:'Базальные ядра и ограда',filters:[4223,4208,4424,4476,986],show:[4223,4481,4482,4483,4208,4421,4422,4423,4424,4476,4407],showLabel:'Все базальные ядра подробно',aliases:'базальные ядра|базальные ганглии|basal ganglia',note:'Хвостатое и чечевицеобразное ядра раскрываются по частям. Ограда выделена отдельно от внутренней и наружной капсул; исходные точки сохранены.'},
 {id:'deep-diencephalon',parent:'deep',name:'Промежуточный мозг',filters:[4209,4210,4211,4212,4213,4214,988],show:[4209,4210,4211,4212,4213,4214,4431,4432],showLabel:'Весь промежуточный мозг подробно',aliases:'diencephalon|таламическая область|диэнцефалон',note:'Справа — общее поле, слева — отдельные структуры; при выборе отдельного компонента — доступные поля обеих сторон.'},
 {id:'deep-mesial',parent:'deep',name:'Гиппокамп и миндалевидное тело',filters:[4441,4442],show:[4441,4442],showLabel:'Показать обе структуры',aliases:'гиппокампальный комплекс|медиальные височные структуры|hippocampus and amygdala|лимбические структуры',note:'Те же ранее проверенные поля, что в височной доле; без повторной сегментации. Свод и связанные проводящие пути — отдельный переход в белое вещество.'}
];
export const majorBrainCategories=[...majorBrainSections,...majorBrainSubsections];
const sections=new Map(majorBrainCategories.map(x=>[x.id,x]));
export const majorBrainCategory=id=>sections.get(id);
export const majorBrainPath=path=>path.some(id=>sections.has(id));
const childMap=new Map([
 [4400,[4223,4208,4424,4476,986]],
 [4223,[4481,4482,4483]],
 [4208,[4421,4422,4423]],
 [4476,[4407]],
 [988,[]], // source points; the diencephalic fields are direct siblings
 [4212,[4431,4432]],
 [994,[4215,4216,4217]],
 [4215,[995]],[4216,[996]],[4217,[997]],
 [989,[4219,4220,4221,4224,991,992,990,993,4450]],
 [1005,[1007,1008,1009,1010]],
 [1004,[4336,4344,4347,4348,4349,4337,4338,4339,4342,4343,4345,4346,4340,4341]]
]);
export const majorBrainChildren=id=>childMap.get(id);
const names=new Map([
 [4400,'Базальные ядра и ограда'],[986,'Исходные точки базальных ядер и капсул'],
 [4407,'Ограда · исходная точка'],[988,'Исходные точки промежуточного мозга'],
 [995,'Исходные точки среднего мозга'],[996,'Исходные точки моста'],[997,'Исходные точки продолговатого мозга'],
 [991,'Полушария · дольки'],[992,'Червь · дольки'],[990,'Междольковые щели'],[993,'Внутренние структуры · белое вещество и зубчатое ядро'],
 [1005,'Вены']
]);
export const majorBrainLabel=(id,fallback)=>names.get(id)??fallback;
// Original filter 4401/2/3 use exactly the same source structure and coordinates
// as the preserved points under 4223. Hide redundant menu routes only.
export const duplicateCaudateMenuIds=new Set([4401,4402,4403]);
export const majorSourcePointFilters=new Set([986,988,995,996,997,990,991,992,993,1000,1003,1006,1007,1008,1009,1010,4223,4407]);
export function majorBrainFilterPath(id,filters){
 const prefix=category=>category.parent?[category.parent,category.id]:[category.id];
 // Older group IDs still resolve to the new menu, not a blank/retired page.
 const old=new Map([[4400,['deep','deep-basal']],[994,['brainstem']],[989,['cerebellum']],
  [4401,['deep','deep-basal',4223]],[4402,['deep','deep-basal',4223]],[4403,['deep','deep-basal',4223]]]);
 if(old.has(id))return old.get(id);
 const visit=(current,path,visited)=>{
  if(current===id)return path;
  if(visited.has(current))return null;
  const nextVisited=new Set([...visited,current]);
  const children=majorBrainChildren(current)??[...filters.values()].filter(f=>f.parent===current&&!f.gyrus).map(f=>f.id);
  for(const child of children){const found=visit(child,[...path,child],nextVisited);if(found)return found;}
  return null;
 };
 for(const category of majorBrainCategories)for(const filter of category.filters){
  const result=visit(filter,[...prefix(category),filter],new Set());
  if(result)return result;
 }
 return null;
}
export function majorBrainTarget(data,current,index,ids,structure=null){
 const wanted=new Set(ids);
 const matches=(s,i,fieldsOnly)=>{
  const f=s.frames[i],slice=data.slices[f.annotation];if(!slice)return false;
  if(structure!=null)return slice.points?.some(p=>wanted.has(p.filter)&&p.structure===structure);
  const coverage=data.brainMaskCoverage?.[f.annotation]??[];
  const arterial=data.arterialFields?.coverage?.[f.annotation]??{};
  if([...wanted].some(id=>coverage.includes(id)||id in arterial||id===1004&&Object.keys(arterial).length))return true;
  if(slice.masks?.some(m=>wanted.has(m.filter)||wanted.has(m.structure)))return true;
  return !fieldsOnly&&slice.points?.some(p=>wanted.has(p.filter));
 };
 const nearest=(s,fieldsOnly)=>{
  const candidates=s.frames.map((_,i)=>matches(s,i,fieldsOnly)?i:null).filter(i=>i!==null);
  if(!candidates.length)return null;
  const target=s===current?index:Math.floor(s.frames.length/2);
  return {series:s,index:candidates.reduce((a,b)=>Math.abs(a-target)<=Math.abs(b-target)?a:b)};
 };
 // Prefer the current plane; select the closest frame carrying a field when
 // the chosen filter has a raster, otherwise use the closest original point.
 const fieldSelection=structure==null&&[...wanted].some(id=>id>=4200&&id<=4499||id===1004||id===1000);
 const local=(fieldSelection?nearest(current,true):null)??nearest(current,false);
 if(local)return local;
 for(const s of data.searchSeries??[]){if(s===current)continue;const found=(fieldSelection?nearest(s,true):null)??nearest(s,false);if(found)return found;}
 return null;
}
const sourcePointCache=new WeakMap();
export function sourceStructureEntries(data,filter){
 let index=sourcePointCache.get(data);
 if(!index){index=new Map();sourcePointCache.set(data,index);}
 if(!index.has(filter)){
  const entries=new Map();
  for(const s of data.searchSeries??[])for(const f of s.frames)for(const p of data.slices[f.annotation]?.points??[]){
   if(p.filter===filter)entries.set(p.structure,p.name);
  }
  index.set(filter,entries);
 }
 return index.get(filter);
}
export function sourceStructureIds(data,filter){return new Set(sourceStructureEntries(data,filter).keys());}
// Source lists retain every structure; grouping is presentation only.
const pointGroups={
 1003:[
  ['Внутренняя сонная артерия (ВСА)',[4286,4288,900003,4291,900005,900006,900007]],
  ['Передняя циркуляция',[4370,4371,4381,4383,4384,4385,4392,4395,4396,4400,4401,4402,4300,4303]],
  ['Соединительные артерии',[4377,4302]],
  ['Задняя циркуляция',[4430,4431,4432,4437,4443,4447,4459,4463,4468,4469,4471,4478,4484]]
 ],
 1006:[
  ['Синусы свода и синусный сток',[5002,5004,5005,4996,4995,4998,5001,4997]],
  ['Кавернозный комплекс и каменистые синусы',[5012,5009,5010,5011,4999,5008,5006]],
  ['Переход в яремную вену',[4942]]
 ],
 1007:[
  ['Глубокие вены полушарий',[5055,5053,5052,5044,5045,5043]],
  ['Вены ствола и мозжечка',[5082,5084,5086,5065,5067,5064,5069,5070,5083,5087,5085,5079,5074,5075,5077,5078]]
 ]
};
export function groupMajorPoints(filter,entries){
 const groups=pointGroups[filter];
 if(!groups)return [{name:null,entries}];
 const byId=new Map(entries),used=new Set(),result=[];
 for(const [name,ids]of groups){const list=ids.filter(id=>byId.has(id)).map(id=>{used.add(id);return [id,byId.get(id)]});if(list.length)result.push({name,entries:list});}
 const other=entries.filter(([id])=>!used.has(id));if(other.length)result.push({name:'Другие исходные ориентиры',entries:other});
 return result;
}
