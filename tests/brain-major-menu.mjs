import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import {resolve} from 'node:path';
const root=fileURLToPath(new URL('../build/runtime-assets/',import.meta.url));
const read=async n=>JSON.parse(await readFile(resolve(root,n)));
const local=n=>import(new URL(n,'file://'+root));
globalThis.location={search:''};globalThis.window={addEventListener(){}};
class Element{
 constructor(tag='div'){this.tagName=tag;this.children=[];this.style={};this.className='';this.attributes={};}
 set textContent(t){this.text=t;this.children=[];}get textContent(){return (this.text??'')+this.children.map(c=>c.textContent??c).join('');}
 get childElementCount(){return this.children.length;}
 append(...children){this.children.push(...children);}replaceChildren(...children){this.children=children;}setAttribute(k,v){this.attributes[k]=v;}
}
globalThis.document={body:{dataset:{}},createElement:t=>new Element(t),createElementNS:(ns,t)=>new Element(t),createTextNode:t=>({textContent:t})};
const {AnnotationLayer}=await local('brain-labels.js');
const {brainMenuIconSpec}=await local('brain-menu-icons.js');
const {BrainFieldCache}=await local('brain-raster-plan.js');
const {sectionPath,searchBrain}=await local('brain-search.js');
const {majorBrainSections,majorBrainCategories,majorBrainCategory,majorBrainChildren,majorBrainFilterPath,majorBrainTarget,sourceStructureEntries,duplicateCaudateMenuIds,groupMajorPoints}=await local('brain-major-menu.js');
const {withWhiteMatterMenu}=await local('white-matter-menu.js');
const {setFieldOrientation,rasterFieldSelection,fieldPointVisible}=await local('field-interaction.js');
const [original,regional,manifest,coverage,arterial,refinements,legend]=await Promise.all(['brain-labels.json','brain-regional-masks.json','brain-data.json','brain-mask-coverage.json','arterial-fields.json','brain-anatomy-refinements.json','brain-color-legend.json'].map(read));
const slices={...original.slices};
for(const [id,s]of Object.entries(regional.slices)){const old=slices[id]??{points:[],masks:[]};slices[id]={...old,points:[...old.points,...s.points],masks:[...old.masks,...s.masks]};}
manifest.series.forEach(setFieldOrientation);
const searchSeries=manifest.series.filter(s=>s.module==='brain3dmri');
const fs=[...original.filters.brain3dmri,...regional.filters.filter(f=>![4218,4404,4405,4406].includes(f.id)),...refinements.filters,...arterial.fields.map(f=>({id:f.id,name:f.name,parent:1004,maskOnly:true}))];
const data=withWhiteMatterMenu({...original,slices,searchSeries,filters:{...original.filters,brain3dmri:fs},interactiveFields:true,brainMaskCoverage:coverage,arterialFields:arterial,colorLegend:legend,maskParts:regional.maskParts,structureNotes:regional.structureNotes,searchAliases:regional.searchAliases,cisternCatalog:regional.cisternCatalog});
const filters=new Map(data.filters.brain3dmri.map(f=>[f.id,f]));
const originalPoints=Object.values(data.slices).reduce((n,s)=>n+s.points.length,0),originalMasks=Object.values(data.slices).reduce((n,s)=>n+s.masks.length,0);
assert.deepEqual(majorBrainSections.map(s=>s.id),['deep','brainstem','cerebellum','other']);
assert.deepEqual(majorBrainCategory('deep').subsections,['deep-basal','deep-diencephalon','deep-mesial']);
assert.deepEqual(majorBrainCategory('other').filters,[1003,1006,1005,1004]);
assert.deepEqual(majorBrainChildren(1005),[1007,1008,1009,1010]);assert.ok(!majorBrainChildren(1005).includes(1006));
assert.deepEqual(majorBrainChildren(1004).slice(0,3),[4336,4344,4347]);
assert.equal(majorBrainChildren(1004).length,14);
function descendants(id,chain=[]){assert.ok(!chain.includes(id),'cycle '+id);const children=majorBrainChildren(id)??data.filters.brain3dmri.filter(f=>f.parent===id&&!f.gyrus).map(f=>f.id);return [id,...children.flatMap(n=>descendants(n,[...chain,id]))];}
const reached=new Set();
for(const section of majorBrainCategories)for(const id of section.filters){
 assert.ok(filters.has(id),'filter exists '+id);
 for(const child of descendants(id))reached.add(child);
 assert.ok(majorBrainTarget(data,searchSeries[0],0,descendants(id)), 'reachable source/field '+id);
}
for(const id of [4223,4481,4482,4483,4208,4421,4422,4423,4424,4476,4407,986,988,4209,4210,4211,4212,4213,4214,4431,4432,4441,4442,4215,4216,4217,995,996,997,1000,4222,4219,4220,4221,4224,991,992,990,993,4450,4451,4452,4453,1003,1004,1005,1006,1007,1008,1009,1010,...arterial.fields.map(f=>f.id)])assert.ok(reached.has(id),'missing '+id);
for(const old of duplicateCaudateMenuIds){
 assert.ok(!reached.has(old));let duplicates=0;
 for(const slice of Object.values(data.slices))for(const p of slice.points.filter(p=>p.filter===old)){assert.ok(slice.points.some(q=>q.filter===4223&&q.structure===p.structure&&q.x===p.x&&q.y===p.y));duplicates++;}
 assert.ok(duplicates>50);
}
assert.deepEqual(majorBrainFilterPath(4441,filters),['deep','deep-mesial',4441]);
assert.deepEqual(majorBrainFilterPath(4431,filters),['deep','deep-diencephalon',4212,4431]);
assert.deepEqual(sectionPath(995,filters,majorBrainSections),['brainstem',4215,995]);
assert.deepEqual(sectionPath(1006,filters,majorBrainSections),['other',1006]);
assert.deepEqual(sectionPath(1007,filters,majorBrainSections),['other',1005,1007]);
assert.deepEqual(sectionPath(4344,filters,majorBrainSections),['other',1004,4344]);
assert.deepEqual(sectionPath(4224,filters,majorBrainSections),['cerebellum',4224]);
for(const id of [1003,1006,1007]){
 const entries=[...sourceStructureEntries(data,id)];
 const grouped=groupMajorPoints(id,entries);
 assert.deepEqual(new Set(grouped.flatMap(g=>g.entries.map(([i])=>i))),new Set(entries.map(([i])=>i)));
 assert.equal(grouped.flatMap(g=>g.entries).length,entries.length);
}
assert.ok([4481,4482,4483].every(id=>rasterFieldSelection(new Set([4223]),true).has(id)));
assert.ok(!rasterFieldSelection(new Set([4481]),true).has(4223));
assert.ok(!fieldPointVisible({filter:4481,structure:804481,x:100,y:300},{width:481},fs,new Set([4223])));
assert.ok(fieldPointVisible({filter:4481,structure:804481,x:100,y:300},{width:481},fs,new Set([4481])));
assert.ok(rasterFieldSelection(new Set([4344]),true).has(1004));assert.ok(!rasterFieldSelection(new Set([4344]),true).has(4336));
// Drive actual AnnotationLayer methods and menu construction using a small DOM
// substitute (not a claim of a physical Android or browser visual test).
const box=new Element(),searchBox=new Element(),query=new Element('input');query.value='';
const layer=Object.create(AnnotationLayer.prototype);
Object.assign(layer,{data,filterPath:[],hiddenStructures:new Set(),maskChoices:new Map(),enabled:new Map([['brain3dmri',new Set([976])]]),fieldComparison:true,
 controls:{querySelector(s){return s==='.filterList'?box:s==='.searchResults'?searchBox:query;},close(){this.closed=true;}},
 v:{series:searchSeries[0],index:0,select:{value:'ax',onchange(){layer.v.series=searchSeries.find(s=>s.id===this.value);layer.v.index=0;}},move(i){this.index=i;}},
 syncSwitches(){},render(){},search(){},
 slice(f){return data.slices[f.annotation];}});
function walk(el){return [el,...(el.children??[]).flatMap(walk)];}
const button=(label,container=box)=>walk(container).find(e=>e.tagName==='button'&&(e.textContent.replace(/›$/,'')===label||e.attributes?.['aria-label']===label));
layer.filtersUI();
const icons=walk(box).filter(e=>e.tagName==='svg'&&e.attributes['data-icon']);
assert.equal(icons.length,18);assert.equal(new Set(icons.map(e=>e.attributes['data-icon'])).size,18);
for(const icon of icons){assert.equal(icon.attributes['aria-hidden'],'true');assert.ok(icon.children.length>=3);}
for(const id of [4202,4203,4204,4205,4206,4207,5300,5301,5302,5303,6000,6001,6002,6003,4901])assert.ok(brainMenuIconSpec(id));
const cache=new BrainFieldCache(4);
for(let i=0;i<4;i++)cache.set(i,{i});
assert.equal(cache.get(0).i,0);cache.set(4,{i:4});assert.equal(cache.get(1),undefined);assert.equal(cache.get(0).i,0);assert.equal(cache.items.size,4);
for(const name of ['Глубокие структуры','Ствол головного мозга','Мозжечок','Сосуды'])assert.ok(button(name),name);
assert.ok(!button('Ствол и мозжечок'));
button('Глубокие структуры').onclick();assert.ok(button('Базальные ядра и ограда'));assert.ok(button('Промежуточный мозг'));assert.ok(button('Гиппокамп и миндалевидное тело'));
button('Базальные ядра и ограда').onclick();assert.ok(button('Хвостатое ядро'));assert.ok(button('Чечевицеобразное ядро'));assert.ok(button('Капсулы · белое вещество'));
button('Хвостатое ядро').onclick();assert.ok(button('Головка хвостатого ядра'));assert.ok(button('Тело хвостатого ядра'));assert.ok(button('Хвост хвостатого ядра'));assert.equal(walk(box).filter(e=>e.tagName==='button'&&e.textContent.replace(/›$/,'')==='Головка хвостатого ядра').length,1);
button('Показать выбранную группу').onclick();assert.ok(layer.active().has(4223)&&layer.active().has(4481)&&!layer.active().has(976));assert.ok(layer.v.index>0);
layer.filterPath=['deep','deep-diencephalon'];layer.filtersUI();button('Весь промежуточный мозг подробно').onclick();assert.ok(layer.active().has(4209)&&layer.active().has(4214)&&!layer.active().has(4223));
layer.filterPath=['brainstem'];layer.filtersUI();button('Средний мозг').onclick();assert.ok(button('Исходные точки среднего мозга'));button('Показать выбранную группу').onclick();assert.deepEqual([...layer.active()].sort((a,b)=>a-b),[995,4215]);
layer.filterPath=['cerebellum'];layer.filtersUI();assert.ok(button('Долька IX мозжечка'));button('Только цветные поля долей').onclick();assert.ok(layer.active().has(4224)&&!layer.active().has(994));
layer.filterPath=['other'];layer.filtersUI();assert.ok(button('Венозные синусы'));assert.ok(button('Вены'));assert.ok(button('Артерии'));assert.ok(button('Бассейны кровоснабжения'));
button('Вены').onclick();assert.ok(button('Глубокие мозговые вены'));assert.ok(!button('Венозные синусы'));button('Внутренняя яремная вена · исходная точка').onclick();assert.deepEqual([...layer.active()],[1006]);assert.equal(layer.selected,4942);assert.ok(layer.hiddenStructures.has(5002));assert.ok(!layer.masks);
assert.ok(layer.slice(layer.v.series.frames[layer.v.index]).points.some(p=>p.structure===4942&&p.filter===1006));
// Search sections resolve to the new paths even with a legacy spelling.
for(const [q,expected]of [['ствол и мозжечок',['brainstem']],['сосуды и основание черепа',['other']],['базальные ядра',['deep','deep-basal']],['гиппокампальный комплекс',['deep','deep-mesial']]]){
 searchBox.replaceChildren();searchBrain(layer,q,searchBox,majorBrainSections);
 const first=searchBox.children[0]?.children[0];assert.ok(first,q);first.onclick();
 assert.deepEqual(layer.filterPath,expected,q);
}
searchBox.replaceChildren();searchBrain(layer,'Синусный сток',searchBox,majorBrainSections);
const pointResult=searchBox.children[0]?.children[0];assert.ok(pointResult);pointResult.onclick();
assert.equal(layer.selected,4996);assert.deepEqual([...layer.active()],[1006]);assert.ok(layer.hiddenStructures.has(5002));assert.equal(layer.masks,false);
searchBox.replaceChildren();searchBrain(layer,'Головка хвостатого ядра',searchBox,majorBrainSections);
assert.ok(walk(searchBox).some(e=>e.tagName==='button'&&e.attributes?.['aria-label']?.includes('Головка хвостатого ядра · маска')));
assert.ok(walk(searchBox).some(e=>e.tagName==='button'&&e.attributes?.['aria-label']?.includes('исходная точка')));
searchBox.replaceChildren();searchBrain(layer,'Бассейн СМА',searchBox,majorBrainSections);
assert.ok(walk(searchBox).some(e=>e.tagName==='button'&&e.attributes?.['aria-label']?.includes('Бассейн СМА · маска')));
assert.equal(Object.values(data.slices).reduce((n,s)=>n+s.points.length,0),originalPoints);
assert.equal(Object.values(data.slices).reduce((n,s)=>n+s.masks.length,0),originalMasks);
console.log('Major anatomy menu: 4 root categories, 3 deep subsections,',reached.size,'existing filters, complete vessel source lists, routes/search/nearest frame and unchanged point/raster data.');
