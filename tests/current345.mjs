import assert from 'node:assert/strict';import fs from 'node:fs';import path from 'node:path';import {pathToFileURL,fileURLToPath} from 'node:url';import {execFileSync} from 'node:child_process';
const repo=path.dirname(path.dirname(fileURLToPath(import.meta.url))),root=path.join(repo,'build/runtime-assets');
const {searchEntries}=await import(pathToFileURL(path.join(root,'search252-data.js')));const {catalog}=await import(pathToFileURL(path.join(root,'search252-catalog.js')));const {prepare,search}=await import(pathToFileURL(path.join(root,'search252-core.js')));
const baseText=execFileSync('python3',[path.join(repo,'tools/runtime_current.py'),'--read-asset','search252-data.js'],{encoding:'utf8',maxBuffer:16*1024*1024});
const base=JSON.parse(baseText.replace(/^export const searchEntries\s*=/,'').trim().replace(/;$/,''));const byId=new Map(searchEntries.map(e=>[e.id,e]));
const routes=JSON.parse(fs.readFileSync(path.join(repo,'release-inputs/search-routes.json'),'utf8'));
assert.equal(searchEntries.length,base.length+routes.additions.length);assert.equal(byId.size,searchEntries.length);assert.deepEqual(catalog.map(e=>e.id),searchEntries.map(e=>e.id));
for (const old of base) {
 const next=byId.get(old.id);
 assert(next, 'Lost published destination '+old.id);
 const edit=routes.existing.find(row=>row.url===old.url);
 const expected={...old};
 for (const key of ['aliases','title','text']) {
  if (edit && Object.hasOwn(edit,key)) expected[key]=edit[key];
 }
 if (edit?.prependText) expected.text=edit.prependText+expected.text;
 assert.deepEqual(next,expected,'Changed published destination '+old.id);
}

const indexed=prepare(searchEntries);
assert(search(indexed,'SLIL').some(e=>e.url==='wrist-clinical.html#sl-tear'),'Legacy SLIL tear remains searchable');
for (const [query,target] of [
 ['ТФХК','wrist-clinical.html'],
 ['TFCC','wrist-clinical.html'],
 ['Palmer 1B','wrist-clinical.html#ulnar-attachment'],
 ['фовеальное прикрепление','wrist-clinical.html#fovea'],
 ['SLIL','wrist-interosseous.html#sl-normal'],
 ['тыльный пучок ладьевидно-полулунной связки','wrist-clinical.html#sl-dorsal'],
 ['Палмер 2С','wrist-clinical.html?pattern252=7'],
 ['Geissler','wrist-clinical.html#geissler'],
 ['EWAS','wrist-clinical.html#ewas'],
 ['де Кервен','wrist-clinical.html?pattern252=12'],
 ['канал Гийона','wrist-nerves.html#topic271-guyon'],
 ['компрессия срединного нерва','wrist-clinical.html#carpal-tunnel'],
 ['дистальный синдром перекреста','wrist-clinical.html#intersection-distal'],
 ['внутрикостный ганглион','wrist-clinical.html#intraosseous-ganglion'],
 ['скрытый перелом ладьевидной','wrist-clinical.html#scaphoid-occult'],
 ['перелом трехгранной кости','wrist-clinical.html#triquetral-fracture'],
 ['перелом крючка','wrist-clinical.html#hamate-hook-fracture'],
 ['Kienböck','wrist-clinical.html#kienbock'],
 ['локтезапястная импакция','wrist-clinical.html#ulnocarpal-impaction'],
 ['SLAC','wrist-clinical.html#wrist-slac'],
 ['SNAC','wrist-clinical.html#wrist-snac'],
 ['синовит запястья','wrist-clinical.html#wrist-synovitis'],
 ['субхондральная киста запястья','wrist-clinical.html#wrist-erosions'],
]) assert.equal(search(indexed,query)[0]?.url,target,query);
for (const [query,target] of [
 ['подковообразный свищ','perianal-cases.html?case252=maps-26#cases'],
 ['супралеваторный свищ','perianal-mri.html?fistula=james-5&variant=pham-1#fistulaExamples'],
 ['транслеваторный свищ','perianal-mri.html?fistula=james-5&variant=aly-5#fistulaExamples'],
 ['Parks IV','perianal-mri.html?fistula=parks-4&variant=zhao-2f#fistulaExamples'],
 ['ановагинальный свищ','perianal-cases.html?variant=anovaginal&pelvisOrigin=female#vaginal'],
 ['ректовагинальный свищ','perianal-cases.html?variant=rectovaginal&pelvisOrigin=female#vaginal'],
 ['до и после лечения свища','perianal-cases.html#followup'],
]) assert.equal(search(indexed,query)[0]?.url,target,query);
for(const [query,target]of [['PI-RR','prostate-recurrence.html'],['pirr','prostate-recurrence.html'],['пи рр','prostate-recurrence.html'],['SMART','perianal-cases.html#smart2024'],['смарт','perianal-cases.html#smart2024'],['SMART 2024','perianal-cases.html#smart2024'],['RIFIL','perianal-cases.html#smart-rifil'],['рифил','perianal-cases.html#smart-rifil'],['HOPE','perianal-cases.html#smart-hope'],['хоуп','perianal-cases.html#smart-hope'],['высота пересечения наружного сфинктера','perianal-cases.html#smart-hope']]){
 assert.equal(search(indexed,query)[0]?.url,target,query);assert.equal(search(indexed,query,'module')[0]?.url,target,'Module filter '+query);
}
assert(search(indexed,'PI-RR').some(e=>e.url.includes('case338=')),'Published PI-RR examples remain searchable');assert(search(indexed,'PI-RR','case').every(e=>['Клинический пример','Учебная схема','Реальные МРТ','МР-сравнение','case','Клинический разбор','Клиническое сравнение','Реальные снимки','Реальные примеры / критерии'].includes(e.kind)));
for(const n of [1,2,3])assert(search(indexed,'PI-RR '+n,'case','Малый таз').some(e=>e.url.includes('case338=rp-low-'+n)));
for(const [q,target]of [['Patte','cuff.html'],['Bosniak','renal-bosniak.html'],['Fazekas','small-vessel.html'],['warthin','salivary-glands.html'],['MRF','rectal-cancer.html']])assert(search(indexed,q).slice(0,3).some(e=>e.url.startsWith(target)),q);
for (const [query,target] of [
 ['Insall Salvati','patella-atlas.html#insall-salvati'],
 ['NF2 шванноматозная','neurofibromatosis.html#nf2'],
 ['ишиофеморальный импинджмент','hip-impingement.html'],
]) {
 assert(search(indexed,query).slice(0,5).some(e=>e.url===target),query);
}
for (const [q, target] of [
 ['ПИ РАДС 3','prostate-cancer.html?case338=PZ-3#real338'],
 ['пи квал','prostate-comparisons.html#quality'],
 ['эмви','rectal-cancer.html?case252=emvi&tab252=cases'],
 ['Банкарт','shoulder-instability.html?pattern252=0'],
 ['о радс 4','orads-mri.html?cat252=4#score'],
 ['о радс 3','orads-mri.html?cat252=3#ov-guide'],
 ['о радс 5','orads-mri.html?cat252=5#ov-guide'],
 ['о радс 4 или 5','orads-mri.html?cat252=3&oradsCase252=solidLow#ov-borderline'],
 ['лр 5','liver.html#lr-5'],
 ['Босняк 3','renal-bosniak.html?focus252=rn-iii&tab252=local'],
 ['Zabramski II','vascular-malformations.html?condition306=cavernoma&zabramski=II#zabramski-photos'],
 ['Забрамски 2','vascular-malformations.html?condition306=cavernoma&zabramski=II#zabramski-photos'],
 ['подвздошно-гребешковая сумка','hip-mri.html?series=632-contraste_dpfs&frame=22&structure=2423'],
 ['подвздошно-гребешковая сумка коронально','hip-mri.html?series=633-contraste_dpfs&frame=60&structure=2423'],
 ['высокий транссфинктерный свищ','perianal-mri.html?fistula=parks-2&variant=vo-high'],
 ['Гарг','perianal-cases.html#smart-garg'],
 ['СИФК','knee-sif.html'],
 ['бпе','breast-bpe.html'],
 ['радиальные складки','breast-implants.html#implant-folds'],
 ['после низкой передней резекции','rectal-post-treatment.html?scenario=postoperative#cases'],
 ['фиброз или остаточная опухоль','rectal-post-treatment.html?scenario=neoadjuvant&postCase=complete&postCompare=1#cases'],
 ['фиброз или рецидив прямой кишки','rectal-post-treatment.html?scenario=postoperative&postCase=rec-02&postCompare=1#cases'],
 ['несостоятельность анастомоза или свищ','rectal-post-treatment.html?scenario=postoperative&postCase=comp-04&postCompare=1#cases'],
]) assert.equal(search(indexed,q)[0]?.url,target,q);
assert(search(indexed,'рецидив после лучевой','all','Малый таз').length > 0);
assert(search(indexed,'рецидив после лучевой','all','Малый таз').every(entry => entry.scopes.includes('Малый таз')));
assert(search(indexed,'высокий транссфинктерный свищ').some(entry => entry.url === 'perianal-cases.html?case252=vo-high#cases'));
assert.deepEqual(search(indexed,'ПИ РАДС 3').slice(0,2).map(entry => entry.url),
 ['prostate-cancer.html?case338=PZ-3#real338', 'prostate-cancer.html?case338=TZ-3#real338']);
assert.equal(search(indexed,'___несуществующийтермин9876').length,0);assert.equal(search(indexed,'').length,0);
for(const e of catalog){assert.equal(typeof e.id,'string');assert(e.id);assert(!/^(?:https?:|\/)/.test(e.url));assert(fs.existsSync(path.join(root,e.url.split(/[?#]/)[0])),e.url);}
for(const id of ['smart2024','smart-rifil','smart-hope'])assert(fs.readFileSync(path.join(root,'perianal-cases.html'),'utf8').includes('id="'+id+'"'));
console.log('PASS current search: published destinations preserved, exact primary routes/aliases, filters, empty states and existing clinical queries.');

// Console shortcuts must keep their scope and open real atlas pages.
{
 const {routesForQuery}=await import(pathToFileURL(path.join(root,'search252-core.js')));
 const targets=(q,scope='')=>routesForQuery(q,scope).map(({url})=>{
  const [file]=url.split(/[?#]/);
  assert(fs.existsSync(path.join(root,file)),q+' → '+url);
  return url;
 });
 const [female,male]=targets('фасции таза');
 assert.match(female,/^female-pelvis-mri\.html\?layers=spaces&/);
 assert.match(male,/^male-pelvis-mri\.html\?layers=spaces&/);
 for(const [scope,dest] of [['male',male],['female',female]]){
  assert.deepEqual(targets('пространства малого таза',scope+'-pelvis'),[dest]);
  assert.match(targets('мезоректум',scope+'-pelvis')[0],/space262=mesorectum/);
 }
 assert.equal(targets('мезоректальная фасция').filter(x=>x.includes('space262=mrf')).length,2);
 assert(targets('MRF').some(x=>x.startsWith('rectal-cancer.html')));
 assert.deepEqual(targets('фасции таза','knee'),[]);
 assert.deepEqual(targets('компартменты','male-pelvis'),[]);
 assert.match(targets('компартменты','female-pelvis')[0],/female-pelvis-mri\.html\?layers=esur/);
 assert.match(targets('фасция Герота')[0],/abdomen-mri\.html\?layers=spaces&space262=renal-fascia/);
 for(const [term,alias,dest] of [
  ['пульпозное ядро','nucleus pulposus','spine-mri.html'],
  ['наружный мениск','латеральный мениск','knee-mri.html'],
  ['бурсы локтя','сумки локтя','elbow-mri.html'],
  ['бурсы ТБС','сумки ТБС','hip-mri.html'],
  ['невринома','контрастирование шванномы','vestibular.html'],
  ['анатомия голеностопа','голеностоп норма','foot-mri.html']
 ]){
  assert.deepEqual(targets(term),targets(alias),term);
  assert.equal(targets(term)[0]?.split(/[?#]/)[0],dest,term);
 }
}

await import('./technical-search.mjs');
await import('./stage2-loading.mjs');
