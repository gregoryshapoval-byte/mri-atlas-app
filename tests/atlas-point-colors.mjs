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
console.log({count,temporal,groups:groups.size});
