import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve(process.argv[2]||'build/runtime-assets');
const asset=n=>import(pathToFileURL(resolve(root,n)));
const {faceCategory,ctColor,paintPoint}=await asset('atlas-point-colors.js');
const {categories}=await asset('anatomy-colors.js');
const {labels}=await asset('ct-face-private.js');
const groups=new Set();
let count=0,temporal=0;
for(const row of labels.frames.flat()){
 const [,,name,g,color]=row;
 const category=faceCategory(g,name);
 const p=paintPoint({name,category,color,preserveColor:true},[]);
 assert.equal(p.color,ctColor(name,g));
 assert.equal(p.color,categories[category].color);
 if([11,12,13].includes(g)||g!==18&&/мышца|констриктор/i.test(name))assert.equal(category,'muscles',name);
 if(g===15||g===16||g===17)assert.equal(category,['nerves','arteries','veins'][g-15]);
 groups.add(g);count++;
}
assert.equal(groups.size,21);
assert.equal(labels.groups.length,21);
for(const series of ['ct','t1','ciss','fiesta']){
 const data=JSON.parse(readFileSync(resolve(root,'temporal-bone-'+series+'-labels.json')));
 for(const p of Object.values(data.slices).flatMap(s=>s.points||[])){
  if(!p.preserveColor)continue;
  const out=paintPoint(p,[]);
  assert.equal(out.color,categories[out.category].color);
  if(/лицевой нерв|улитковый нерв|сегмент VII /i.test(p.name))assert.equal(out.category,'nerves');
  if(/сегмент лицевого канала/i.test(p.name))assert.equal(out.category,'bones');
  temporal++;
 }
}
for(const [n,k] of [['Левый желудочек','organs'],['Дуга аорты','arteries'],['Акромион','bones'],['Верхняя полая вена','veins']])assert.equal(ctColor(n),categories[k].color);
const {marker,normalizeRegion,extraCategories}=await asset('atlas-point-colors.js');
assert.equal(Object.keys(extraCategories).length,8);
for(const [name,key] of [
 ['Шейный лимфоузел','lymph'],['Парафарингеальное пространство','spaces'],
 ['Передняя почечная фасция','fascia'],['Слёзная железа','glands'],
 ['Лобная пазуха','air'],['Клык','teeth'],['Двуглаволучевая сумка','bursae'],
 ['Неидентифицированная сосудистая метка','unknown']
]){
 const p={name,category:'organs',preserveColor:true,color:'#123456'};
 assert.equal(paintPoint(p,[]).color,categories[key].color,name);
 assert.equal(normalizeRegion(p).color,categories[key].color,name);
}
for(const [g,name,key] of [[6,'Альвеолярный отросток','bones'],[6,'Резец центральный','teeth'],
 [2,'Верхняя прямая мышца','muscles'],[18,'Яремный ствол','lymph'],[19,'Заглоточное пространство','spaces'],
 [20,'Неидентифицированная сосудистая метка','unknown'],[3,'Нижняя носовая раковина','bones']])
 assert.equal(faceCategory(g,name),key);
for(const approximate of [true,false]){
 const list=marker((tag,a)=>a,{sx:4,sy:6,color:'#FFE56B',approximate},true);
 assert.equal(list.at(-1).fill,approximate?'none':'#FFE56B');
 assert.equal(list.at(-2).stroke,'#fff');
 assert.ok(list.every(c=>c.cx===4&&c.cy===6));
}
console.log({count,temporal,groups:groups.size});
