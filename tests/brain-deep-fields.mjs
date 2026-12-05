import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const root = fileURLToPath(new URL('../build/runtime-assets/', import.meta.url));
const {fieldPointVisible, rasterFieldSelection} = await import(path.join(root, 'field-interaction.js'));
assert.deepEqual([...rasterFieldSelection(new Set([4209]), false)], [4209, 4431, 4432]);
assert(rasterFieldSelection(new Set([4209]), true).has(4210));
assert(!rasterFieldSelection(new Set([4210]), true).has(4209));
assert.deepEqual([...rasterFieldSelection(new Set([4344]), false)],[4344,1004]);

for (const [structure, originalFilter] of [[6760,984],[6784,987]]) {
 const point = {structure, filter:originalFilter, x:100, y:300};
 assert(fieldPointVisible(point, {width:481}, [], new Set([originalFilter])));
 assert(!fieldPointVisible(point, {width:481}, [], new Set([originalFilter,4204])));
}
if (!process.env.PLAYWRIGHT_IMPORT) process.exit(0);
const {chromium} = await import(process.env.PLAYWRIGHT_IMPORT);
const origin = 'https://appassets.androidplatform.net';
const types = {'.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
 '.json': 'application/json', '.jpg': 'image/jpeg', '.png': 'image/png'};
const browser = await chromium.launch({executablePath: process.env.CHROMIUM_PATH});
try {
 const page = await browser.newPage();
 page.setDefaultTimeout(8000);
 let mode;
 const errors = [];
 page.on('pageerror', error => errors.push(error.message));
 await page.route(origin + '/**', async route => {
  const filename = path.join(root, new URL(route.request().url()).pathname);
  let body = await fs.readFile(filename).catch(() => null);
  // Observe the viewer's resolved fields after the normal page has drawn them.
  if (filename === path.join(root, 'brain.js')) {
   body = `import {AnnotationLayer as ObservedLayer} from './brain-labels.js';
    const {series, index, filters, compare} = ${JSON.stringify(mode)};
    localStorage.setItem('brain-view-v1', JSON.stringify({group:'multiplanar', ids:[series], indices:[index]}));
    if (filters === null) localStorage.removeItem('brain-anatomy-v2');
    else localStorage.setItem('brain-anatomy-v2', JSON.stringify({
     groups: {brain3dmri:filters}, fieldComparisonOverride:compare, atlasDefaultsApplied:true
    }));
    const draw = ObservedLayer.prototype.transform;
    window.observedBrainLayers = new WeakMap();
    ObservedLayer.prototype.transform = function () {
     window.observedBrainLayer = this;
     window.observedBrainLayers.set(this.v.el,this);
     return draw.call(this);
    };
    ${body}`;
  }
  await route.fulfill({status: body === null ? 404 : 200, body: body ?? '',
   contentType: types[path.extname(filename)] ?? 'application/octet-stream'});
 });
 async function fields(series, index, filters, compare) {
  mode = {series, index, filters, compare};
  await page.goto(origin + '/brain.html', {waitUntil:'domcontentloaded'});
  await page.waitForFunction(({series, index}) => {
   const ann = window.observedBrainLayer;
   return ann?.displayedSeries?.id === series &&
    ann.fieldHits?.frame.src === ann.v.series.frames[index].src;
  }, mode);
  return readFields();
 }
 function readFields(samples = []) {
  return page.evaluate(samples => {
   const {frame, labels, metadata} = window.observedBrainLayer.fieldHits;
   const result = {right:{}, left:{}};
   for (let pixel = 0; pixel < labels.length; pixel++) {
    const info = metadata[labels[pixel]];
    if (!info) continue;
    const x = pixel % frame.width, y = Math.floor(pixel / frame.width);
    const m = frame.fieldLR;
    const lateral = m ? m[0]*x + m[1]*y + m[2] : x;
    const side = lateral < (frame.fieldMidline ?? frame.width/2) ? result.right : result.left;
    side[info.structure] = (side[info.structure] ?? 0) + 1;
   }
   result.samples = samples.map(([x,y]) => metadata[labels[y*frame.width+x]]?.structure ?? null);
   return result;
  }, samples);
 }

 // Clear CSF in the interhemispheric fissure and sulci in both frontal layers.
 const frontal = [4202,4601,4603,4605,4607,4609,4611,4613,4615,4619,4621,4623,4625,4627];
 for (const [series,index,csf,detail] of [
  ['ax',59,[[239,100],[241,118],[111,239]],804627],
  ['cor',84,[[247,100],[245,139],[358,121]],804601],
  ['sag',31,[[252,96],[245,120]],804601],
 ]) {
  const overview=await fields(series,index,[4202],false);
  assert(overview.left[804202]>1000);
  assert.deepEqual((await readFields(csf)).samples,csf.map(()=>null),series+' frontal overview');
  const gyri=await fields(series,index,frontal,true);
  assert(gyri.left[detail]>100);
  if(series!=='sag'){
   assert(gyri.right[804202]>1000);
   assert(!gyri.right[detail]);
  }
  assert.deepEqual((await readFields(csf)).samples,csf.map(()=>null),series+' frontal detail');
 }

 const parietal = [4203,4657,4659,4661,4663,4665,4667,4669];
 const occipital = [4205,4643,4645,4647,4649,4651,4653,4755];
 for(const [ids,series,index,csf,kept] of [
  [parietal,'ax',38,[[283,431],[247,487],[231,523]],804667],
  [parietal,'cor',93,[[375,131],[399,141],[407,167]],804657],
  [parietal,'sag',31,[[319,105],[361,135],[323,145]],804659],
  [occipital,'ax',81,[[267,456],[234,470],[238,545]],804647],
  [occipital,'cor',118,[[228,309],[252,311]],804643],
  [occipital,'sag',9,[[375,232],[356,248],[448,315]],804645],
 ]){
  const overview=await fields(series,index,[ids[0]],false);
  assert(overview.left[800000+ids[0]]>1000);
  assert.deepEqual((await readFields(csf)).samples,csf.map(()=>null),series+' posterior overview');
  const split=await fields(series,index,ids,true);
  assert(split.left[kept]>100);
  if(series!=='sag'){
   assert(split.right[800000+ids[0]]>1000);
   assert(!split.right[kept]);
  }
  assert.deepEqual((await readFields(csf)).samples,csf.map(()=>null),series+' posterior detail');
 }
 const anteriorFusiform=[[294,285],[270,298],[262,303],[165,320]];
 await fields('sag',27,[4205,4755],false);
 assert.deepEqual((await readFields(anteriorFusiform)).samples,[null,null,null,null]);
 await fields('sag',27,[4204,4655],false);
 assert.deepEqual((await readFields(anteriorFusiform)).samples,[804655,804655,804655,804655]);

 for (const [index, sample] of [[64,[165,354]],[68,[162,346]]]) {
  await fields('ax',index,[4205],false);
  const result = await readFields([sample]);
  assert.deepEqual(result.samples,[null], 'no anterior occipital island');
  assert(result.left[804205]>1000 && result.right[804205]>1000, 'posterior field retained');
 }
 const externalCapsules = await fields('ax',64,[4474],false);
 assert(externalCapsules.right[804474]>750 && externalCapsules.left[804474]>750);
 assert.deepEqual((await readFields([[148,247]])).samples,[804474]);
 await fields('ax',64,[4202,4206],false);
 assert.deepEqual((await readFields([[148,247],[153,246]])).samples,[null,null],
  'the new right capsule is free of frontal and insular color with the capsule off');

 for(const index of [64,68,73]) {
  const deepWhite = await fields('ax',index,[4455],false);
  assert(deepWhite.right[4455]>750 && deepWhite.left[4455]>750);
  assert.deepEqual((await readFields([[240,325]])).samples,[null], 'midline CSF excluded from white matter');
 }
 // White matter fills supported tissue on both sides without swallowing the
 // adjacent capsule fields. The posterior and inferior extensions have separate IDs.
 for (const [series,index,targets,capsules] of [
  ['ax',64,[[150,417],[324,423]],[4471,4472,4473,4474,4475,4476,4477]],
  ['ax',71,[[125,415],[354,415]],[4473,4474,4477,4478]],
  ['cor',82,[[128,308],[335,315]],[4473,4474,4477,4478]],
 ]) {
  const white = await fields(series,index,[4455],true);
  assert(white.right[4455]>750 && white.left[4455]>750);
  assert.deepEqual((await readFields(targets)).samples,[4455,4455]);
  const isolated = await fields(series,index,capsules,true);
  const together = await fields(series,index,[4455,...capsules],true);
  for (const id of capsules.map(id=>800000+id)) {
   assert(isolated.right[id]>0 && isolated.left[id]>0, series+' bilateral capsule '+id);
   assert.equal(together.right[id],isolated.right[id]);
   assert.equal(together.left[id],isolated.left[id]);
  }
 }
 await fields('sag',24,[4455,4474,4477],true);
 assert.deepEqual((await readFields([[230,255],[285,246]])).samples,[4455,4455]);

 await fields('ax',83,[976,4201,4218],true);
 const updated = await page.evaluate(()=>{
  const ann=window.observedBrainLayer;
  return {filters:[...ann.active()], legacy:[...ann.fieldHits.labels].some(label=>
   ann.fieldHits.metadata[label]?.structure===804207)};
 });
 assert(!updated.legacy, 'old mesial color removed on axial 84');
 assert(!updated.filters.includes(4201) && !updated.filters.includes(4218));

 const limbicGyri = [804631,804633,804635,804639];
 for(const [series,index,expected] of [
  ['ax',42,[804631,804633]], ['ax',55,[804631,804635]],
  ['cor',68,[804633,804639]], ['sag',2,[804631,804633]]
 ]){
  const limbic=await fields(series,index,[4207],true);
  assert(expected.every(id=>limbic.left[id]>100 && limbic.right[id]>100),series+' bilateral limbic cortex');
  assert(!limbic.left[804207] && !limbic.right[804207]);
 }
 const mesialWithLimbic=await fields('cor',68,[4204,4207,4441,4442],true);
 assert(mesialWithLimbic.left[804441]>100 && mesialWithLimbic.left[804442]>100);
 assert(mesialWithLimbic.left[804639]>100 && mesialWithLimbic.right[804639]>100);

 await fields('cor',68,[976],false);
 await page.getByRole('button',{name:'☰ Анатомия'}).click();
 const limbicMenu=page.locator('dialog.anatomyDrawer');
 await limbicMenu.getByRole('button',{name:'Доли и кора'}).click();
 const limbicToggle=limbicMenu.getByRole('switch',{name:'Лимбическая кора'});
 await limbicToggle.click();
 await page.waitForFunction(()=>window.observedBrainLayer.fieldHits?.metadata.some(info=>info?.structure===804639));
 const combinedLimbic=await readFields();
 assert(combinedLimbic.left[804639]>100 && combinedLimbic.right[804639]>100);
 assert(!combinedLimbic.left[804207] && !combinedLimbic.right[804207]);
 assert(await page.evaluate(()=>{
  const layer=window.observedBrainLayer;
  return layer.active().has(976) && !layer.fieldComparison;
 }));
 await limbicToggle.click();
 await page.waitForFunction(()=>!window.observedBrainLayer.fieldHits?.metadata.some(info=>info?.structure===804639));
 assert(await page.evaluate(()=>window.observedBrainLayer.active().has(976)));

 const capsuleExtensions=[4477,4478];
 for (const [series,index] of [['ax',71],['cor',82],['sag',25]]) {
  for (const id of capsuleExtensions) {
   const isolated=await fields(series,index,[id],true);
   assert(isolated.left[800000+id]>15);
   if(series!=='sag')assert(isolated.right[800000+id]>15);
   const other=capsuleExtensions.find(candidate=>candidate!==id);
   assert(!isolated.left[800000+other] && !isolated.right[800000+other]);
  }
  const combined=await fields(series,index,[...capsuleExtensions,4473,4455],true);
  assert(capsuleExtensions.every(id=>combined.left[800000+id]>15));
 }
 for (const [series,index] of [['ax',111],['cor',99],['sag',7]]) {
  const ix=await fields(series,index,[4224],true);
  assert(ix.left[804224]>100);
  if(series!=='sag')assert(ix.right[804224]>100);
  const together=await fields(series,index,[989,4220,4224],true);
  assert(together.left[804224]>100 && !together.right[804224]);
 }

 for (const [series, indices] of [['ax',[67,68,69]], ['cor',[67,68,69]]]) {
  for (const index of indices) {
   const {left, right} = await fields(series, index, [4209,4208], true);
   assert(right[804209] > 100, `${series} ${index+1} right overview`);
   assert(right[804208] > 100, `${series} ${index+1} right lentiform`);
   assert(left[804210] > 100 && left[804423] > 0, `${series} ${index+1} left detail`);
   const alone = await fields(series, index, [4209], true);
   assert.equal(right[804209], alone.right[804209], 'lentiform must not cover the diencephalon overview');
   assert.equal(left[804210], alone.left[804210], 'lentiform must not cover the thalamus');
  }
  const {left, right} = await fields(series, indices[1], [4210,4422,4423], true);
  assert(left[804210] > 100 && right[804210] > 100);
  assert(!left[804209] && !right[804209]);
  assert((left[804422] ?? 0) + (left[804423] ?? 0) > 0);
  assert((right[804422] ?? 0) + (right[804423] ?? 0) > 0);
 }
 for (const [series, index] of [['ax',77], ['cor',82]]) {
  const {left, right} = await fields(series, index, [4209], true);
  assert(left[804431] > 0 && right[804209] > 100);
  assert(!right[804431] && !right[804432]);
  const plain = await fields(series, index, [4209], false);
  assert(plain.left[804209] > 100 && plain.right[804209] > 100);
  assert(!plain.left[804431] && !plain.right[804431]);
 }
 for (const [series,index,nuclei,capsules] of [
  ['ax',61,[4421],[4474]],
  ['cor',68,[4422,4423],[4471,4472,4473]],
  ['sag',12,[4422,4423],[4471,4472,4473]],
 ]) {
  const nucleus = await fields(series,index,nuclei,false);
  const capsule = await fields(series,index,capsules,false);
  const combined = await fields(series,index,[...nuclei,...capsules],false);
  assert(Object.keys(nucleus.left).length && Object.keys(capsule.left).length);
  assert.deepEqual(combined.left,{...nucleus.left,...capsule.left});
  assert.deepEqual(combined.right,{...nucleus.right,...capsule.right});
 }
 await fields('cor',68,[4421,4422,4423],false);
 assert(await page.evaluate(() => {
  const ann = window.observedBrainLayer;
  const slice = ann.slice(ann.displayedFrame);
  return !slice.masks.some(mask => mask.src.startsWith('basal-coverage/')) &&
   !ann.filters().some(f => [4404,4405,4406].includes(f.id)) &&
   [[6838,4421],[6840,4422],[6842,4423]].every(([structure,filter]) =>
    slice.points.some(p => p.structure===structure && p.filter===filter));
 }), 'current fields retain the source landmarks');
 // Previously these points acquired temporal color with the neighboring masks off.
 for (const [series, index, point] of [['ax',67,[275,304]], ['cor',70,[274,286]], ['sag',33,[220,260]]]) {
  await fields(series, index, [4204], false);
  assert.deepEqual((await readFields([point])).samples, [null], `${series} ${index+1} temporal in isolation`);
  await fields(series, index, [4204,4208,4472,4473,4474], true);
  const [resolved] = (await readFields([point])).samples;
  assert([804472,804473,804474].includes(resolved), `${series} ${index+1} capsule in combination`);
 }
 const alone = await fields('cor', 70, [4204], true);
 const together = await fields('cor', 70, [4204,4208], true);
 assert.equal(alone.left[804204], together.left[804204]);
 assert.equal(alone.right[804204], together.right[804204]);

 const gyri = [4679,4681,4683,4685,4687,4689,4655];
 for(const [series,index,csf] of [
  ['ax',67,[[106,256],[117,318],[406,281]]],
  ['cor',71,[[102,278],[425,284],[430,330]]],
  ['sag',36,[[159,268],[259,318]]],
 ]){
  const overview=await fields(series,index,[4204],false);
  assert(overview.left[804204]>1000);
  assert.deepEqual((await readFields(csf)).samples,csf.map(()=>null),series+' temporal overview');
  const split=await fields(series,index,[4204,...gyri],true);
  assert(split.left[804681]>100);
  if(series!=='sag'){
   assert(split.right[804204]>1000);
   assert(!split.right[804681]);
  }
  assert.deepEqual((await readFields(csf)).samples,csf.map(()=>null),series+' temporal detail');
 }
 const posteriorFusiform=[[326,291],[355,306],[330,311]];
 await fields('sag',36,[4204,4655],false);
 assert.deepEqual((await readFields(posteriorFusiform)).samples,[null,null,null]);
 await fields('sag',36,[4205,4755],false);
 assert.deepEqual((await readFields(posteriorFusiform)).samples,[804755,804755,804755]);

 const hasGyrus = side => gyri.some(id => side[800000 + id] > 0);
 await fields('cor', 85, [4208], false);
 await page.getByRole('button', {name:'☰ Анатомия'}).click();
 const drawer = page.locator('dialog.anatomyDrawer');
 await drawer.getByRole('button', {name:'Доли и кора'}).click();
 await drawer.locator('.filterList').getByRole('button', {name:'Височная доля'}).click();
 await page.waitForFunction(() => window.observedBrainLayer.fieldHits?.metadata.some(info => info?.structure === 804681));
 const comparedTemporal = await readFields();
 assert(hasGyrus(comparedTemporal.left) && !hasGyrus(comparedTemporal.right));
 assert(comparedTemporal.left[804204] > 0 && comparedTemporal.right[804204] > 0);
 assert.equal(await drawer.getByText('Извилины и области коры', {exact:true}).count(), 0);
 assert.equal(await drawer.locator('.filterList').getByRole('switch', {name:'Височная доля'}).isChecked(), true);

 const corticalLobes = [
  [4202,'Лобная доля'], [4203,'Теменная доля'], [4204,'Височная доля'],
  [4205,'Затылочная доля'], [4206,'Островковая доля'], [4207,'Лимбическая кора'],
 ];
 for (const [id,name] of corticalLobes) {
  const toggle=drawer.locator('.filterList').getByRole('switch', {name,exact:true});
  if (!await toggle.isChecked())await toggle.click();
  const enabled = await page.evaluate(id => {
   const layer=window.observedBrainLayer;
   const details=layer.filters().filter(f=>f.parent===id && (f.gyrus || [4441,4442].includes(f.id)));
   return {all:[id,...details.map(f=>f.id)].every(id=>layer.active().has(id)),compare:layer.fieldComparison};
  }, id);
  assert.deepEqual(enabled,{all:true,compare:true},name);
  await toggle.click();
  const disabled = await page.evaluate(id => {
   const layer=window.observedBrainLayer;
   const details=layer.filters().filter(f=>f.parent===id && (f.gyrus || [4441,4442].includes(f.id)));
   return ![id,...details.map(f=>f.id)].some(id=>layer.active().has(id)) && layer.active().has(4208);
  }, id);
  assert(disabled,name);
 }

 const individually = await fields('cor', 85, [4681], true);
 assert(individually.left[804681] > 0 && individually.right[804681] > 0);
 assert(!individually.left[804204] && !individually.right[804204]);
 // Check the hippocampal head, body and tail on the native coronal series.
 const mesial = [4441,4442];
 for (const index of [67,68,69,81,82,83,99,100,101]) {
  const separate = await fields('cor', index, [4441], true);
  assert(separate.right[804441] > 30 && separate.left[804441] > 30, `hippocampus cor ${index+1}`);
  assert(!separate.left[804442] && !separate.right[804442]);
 }
 for (const index of [63,64,65]) {
  const separate = await fields('cor', index, [4442], true);
  assert(separate.right[804442] > 100 && separate.left[804442] > 100, `amygdala cor ${index+1}`);
  assert(!separate.left[804441] && !separate.right[804441]);
 }
 const split = await fields('cor', 68, [4204,...mesial], true);
 assert(split.left[804441] > 100 && split.left[804442] > 100 && split.right[804204] > 100);
 assert(!split.right[804441] && !split.right[804442]);

 for (const [series,index,samples] of [
  ['ax',84,[[279,307],[328,286]]],
  ['cor',67,[[338,343]]],
  ['sag',30,[[208,286]]]
 ]) {
  await fields(series, index, mesial, false);
  assert.deepEqual((await readFields(samples)).samples,samples.map(() => null));
  await fields(series, index, [4204,4207,...mesial], true);
  const withOverview = (await readFields(samples)).samples;
  assert.deepEqual(withOverview, samples.map(() => null), `${series} ${index+1} clear CSF with lobe overview`);
 }
 await fields('cor', 74, mesial, false);
 const [relocated] = await page.evaluate(() => {
  const ann = window.observedBrainLayer;
  return ann.slice(ann.displayedFrame).points.filter(point => point.id === 950133673);
 });
 assert.deepEqual([relocated.x,relocated.y],[317,320]);
 assert.deepEqual((await readFields([[317,320]])).samples,[804442]);
 // Start with comparison and masks disabled and keep the unrelated fields and view.
 await fields('cor', 85, [4208,4209,4204], false);
 await page.locator('.labelModes button[data-mode="points"]').click();
 const beforePreset = await page.evaluate(() => {
  const ann = window.observedBrainLayer;
  ann.v.zoom *= 1.25;
  ann.v.transform();
  ann.masks = false;
  return [ann.v.index, ann.v.zoom, ann.v.x, ann.v.y];
 });
 const hemispheres = async () => {
  await page.getByRole('button', {name:'☰ Анатомия'}).click();
  const dialog = page.locator('dialog.anatomyDrawer');
  await dialog.getByRole('button', {name:'Доли и кора'}).click();
  return dialog;
 };
 const preset = async () => {
  const dialog = await hemispheres();
  await dialog.getByRole('button', {name:'Все доли подробно'}).click();
  await page.waitForFunction(() => {
   const ann=window.observedBrainLayer;
   return ann.rasterKey?.includes('compare|') &&
    ann.fieldHits?.metadata.some(info => info?.structure >= 804600 && info?.structure < 804800);
  });
 };
 await preset();
 const selection = await page.evaluate(before => {
  const ann = window.observedBrainLayer;
  const filters = ann.filters();
  const active = [...ann.active()];
  const lobes = [4202,4203,4204,4205,4206,4207];
  const expected = filters.filter(f => lobes.includes(f.id) ||
   lobes.includes(f.parent) && (f.gyrus || [4441,4442].includes(f.id)));
  return {
   active, all: expected.length > 20 && expected.every(f => active.includes(f.id)),
   view: JSON.stringify(before) === JSON.stringify([ann.v.index,ann.v.zoom,ann.v.x,ann.v.y]),
   modes: ann.fieldComparison && ann.masks && ann.on && !ann.names,
  };
 }, beforePreset);
 assert(selection.all && selection.view && selection.modes);
 assert(selection.active.includes(4208) && selection.active.includes(4209));
 await preset();
 assert.deepEqual(await page.evaluate(() => [...window.observedBrainLayer.active()]), selection.active);

 const splitLobes = await readFields();
 const hasDetailedCortex = side => Object.keys(side).some(id => +id >= 804600 && +id < 804800 && !limbicGyri.includes(+id));
 assert(splitLobes.left[804639]>100 && splitLobes.right[804639]>100);
 assert(hasDetailedCortex(splitLobes.left) && !hasDetailedCortex(splitLobes.right));
 assert(splitLobes.left[804204] > 0 && splitLobes.right[804204] > 0);
 const menu = await hemispheres();
 await menu.getByRole('checkbox', {name:/Справа общая маска/}).uncheck();
 await page.waitForFunction(() => window.observedBrainLayer.rasterKey && !window.observedBrainLayer.rasterKey.includes('compare|'));
 await menu.getByRole('button', {name:'Закрыть меню'}).click();
 const bilateral = await readFields();
 assert(hasDetailedCortex(bilateral.left) && hasDetailedCortex(bilateral.right));
 await preset();

 const latencies = [];
 for (const [series, index] of [['ax',76],['cor',86],['sag',27]]) {
  await page.locator('.panelHead select').first().selectOption(series);
  const duration = await page.evaluate(async index => {
   const ann = window.observedBrainLayer;
   const start = performance.now();
   for (let offset = -1; offset <= 1; offset++) ann.v.move(index+offset);
   await new Promise((resolve,reject) => {
    const observe = () => {
     const target = ann.v.series.frames[index+1];
     if (ann.displayedFrame === target && ann.fieldHits?.frame === target) return resolve();
     if (performance.now()-start > 3000) return reject(Error('Displayed frame did not match scroll target'));
     requestAnimationFrame(observe);
    };
    observe();
   });
   return Math.round(performance.now()-start);
  }, index);
  latencies.push([series,duration]);
  const hit = await page.evaluate(async () => {
   const ann = window.observedBrainLayer;
   const {frame,labels,metadata} = ann.fieldHits;
   const rect = ann.v.stage.getBoundingClientRect();
   const seen = new Set();
   const result = {};
   for (let i=0; i<labels.length; i++) {
    const info=metadata[labels[i]];
    if(!info || seen.has(info.structure))continue;
    const kind=info.structure>=804600 && info.structure<804800?'gyrus':
     info.structure>=804202 && info.structure<=804207?'lobe':null;
    if(!kind || result[kind])continue;
    const x=i%frame.width, y=Math.floor(i/frame.width);
    const scale = Math.min(rect.width/700,rect.height/760)*ann.v.zoom;
    const clientX=rect.left+rect.width/2+ann.v.x+(x+.5-frame.width/2)*400/frame.width*scale;
    const clientY=rect.top+rect.height/2+ann.v.y+(y+.5-frame.height/2)*400/frame.width*scale;
    const opts={clientX,clientY,bubbles:true};
    ann.down=null;
    ann.scene.dispatchEvent(new MouseEvent('click',opts));
    if (ann.fieldSelection?.structure===info.structure && ann.fieldSelection?.name===info.name)result[kind]=true;
    seen.add(info.structure);
    if (result.lobe && result.gyrus)break;
   }
   return result;
  });
  assert(hit.lobe && hit.gyrus, `label hits on ${series}`);
 }
 console.log('Three-plane scroll frame delay in Chromium (ms):',latencies);
 let priorOccipital;
 for (const index of [105,106,107,108]) {
  const overview = await fields('cor',index,[4205],false);
  const area = [overview.right[804205],overview.left[804205]];
  assert(area.every(count => count>1500), `bilateral occipital mask on cor ${index+1}`);
  if (priorOccipital) assert(area.every((count,i) => Math.abs(count-priorOccipital[i])/priorOccipital[i]<.32),
   `occipital mask continuity at cor ${index+1}`);
  priorOccipital = area;
 }
 const lingual = await fields('cor',107,[4647],true);
 assert(lingual.right[804647] > 100 && lingual.left[804647] > 100);
 const isolatedGyrusKey = await page.evaluate(() => window.observedBrainLayer.rasterKey);
 await preset();
 await page.waitForFunction(key => window.observedBrainLayer.rasterKey !== key,isolatedGyrusKey);
 const occipitalSplit = await readFields();
 assert(occipitalSplit.right[804205] > 1000 && occipitalSplit.left[804205] > 1000);
 assert(occipitalSplit.left[804647] > 100 && !occipitalSplit.right[804647]);

 // Measure residual CSF in the all-lobes preset and the reviewed peduncle fields.
 await fields('ax', 84, [4204], false);
 await preset();
 assert.deepEqual((await readFields([[279,307],[328,286]])).samples,[null,null]);
 for (const [series, index] of [['ax',96],['cor',95]]) {
  for (const id of [4451,4452,4453]) {
   const own = await fields(series, index, [id], true);
   assert(own.left[800000+id] > 10 && own.right[800000+id] > 10, `peduncle ${id} on ${series}`);
   assert(!own.right[804450]);
  }
  const all = await fields(series, index, [4450,4451,4452,4453], true);
  assert(all.right[804450] > 100 && [4451,4452,4453].every(id => all.left[800000+id] > 10));
 }
 for (const [series,index,other,samples] of [
  ['ax',91,[4216],[[229,377],[236,310]]],
  ['cor',95,[4216],[[225,388],[221,398]]],
  ['sag',7,[4216],[[279,291],[224,305]]],
 ]) {
  await fields(series, index, [4451,4452,4453], false);
  assert.deepEqual((await readFields(samples)).samples,[null,null], `peduncle boundary on ${series}`);
  await fields(series,index,[4451,4452,4453,...other],false);
  const together = (await readFields(samples)).samples;
  assert(together.every(id => ![804451,804452,804453].includes(id)), `peduncle with pons on ${series}`);
 }
 for (const [series,index] of [['ax',99],['cor',98]]) {
  const general = await fields(series,index,[976,4218],false);
  assert(!general.left[804218] && !general.right[804218], 'retired mask in the general layer');
  assert(await page.evaluate(() => {
   const ann = window.observedBrainLayer;
   return !ann.filters().some(filter => filter.id === 4218) &&
    !ann.slice(ann.displayedFrame).points.some(point => point.filter === 4218);
  }), 'retired mask filter and generated label');
 }
 for (const [id,series,index] of [[4216,'ax',99],[4217,'cor',84]]) {
  const stem = await fields(series,index,[id],false);
  assert((stem.right[800000+id] ?? 0) + (stem.left[800000+id] ?? 0) > 100,
   `standalone brainstem field ${id}`);
 }
 const posteriorFossa = [4215,4216,4217,4219,4220,4221,4224,4451,4452,4453];
 for(const [series,index,csf] of [
  ['cor',95,[[254,316],[224,340],[229,349]]],
  ['sag',0,[[308,262],[227,285]]],
  ['ax',96,[[252,301],[311,349],[230,497]]],
 ]){
  await fields(series,index,posteriorFossa,false);
  assert.deepEqual((await readFields(csf)).samples,csf.map(()=>null),series+' posterior fossa CSF');
 }
 const pontineSeam=[[239,369],[239,378],[240,384],[238,389]];
 for(const filters of [[4216],posteriorFossa,[976]]){
  await fields('cor',85,filters,true);
  assert.deepEqual((await readFields(pontineSeam)).samples,pontineSeam.map(()=>804216));
 }
 const withoutPons=await fields('cor',85,[4215,4217,4452],false);
 assert(!withoutPons.left[804216] && !withoutPons.right[804216]);

 const cerebellarLobes = [4219,4220,4221];
 for (const [series,index] of [['ax',108],['cor',98]]) {
  const posterior = await fields(series,index,[4220],true);
  assert(posterior.right[804220] > 4000 && posterior.left[804220] > 4000,
   `bilateral posterior lobe on ${series} ${index+1}`);
  assert.deepEqual(Object.keys(posterior.right),['804220']);
  assert.deepEqual(Object.keys(posterior.left),['804220']);
  const comparison = await fields(series,index,[989],true);
  assert(comparison.right[800989] > 4000 && comparison.left[804220] > 4000, JSON.stringify(comparison));
 }
 for (const [series,index] of [['ax',107],['cor',88],['cor',89],['sag',0]]) {
  const isolated = await fields(series,index,[4221],true);
  assert((isolated.right[804221] ?? 0) + (isolated.left[804221] ?? 0) > 15,
   `lobule X on ${series} ${index+1}`);
  const together = await fields(series,index,[...cerebellarLobes,4451,4452,4453],false);
  assert.deepEqual([together.right[804221],together.left[804221]],
   [isolated.right[804221],isolated.left[804221]], `lobule X with neighbors on ${series}`);
 }
 const callosum = [4461,4462,4463,4464];
 const totalFor = (draw,id) => (draw.left[800000+id] ?? 0)+(draw.right[800000+id] ?? 0);
 const defaultsOn = await fields('sag',0,null,true);
 assert(callosum.every(id => totalFor(defaultsOn,id)>0));
 for (const index of [0,1,2,4]) {
  const withComparison = await fields('sag',index,callosum,true);
  const withoutComparison = await fields('sag',index,callosum,false);
  assert(callosum.every(id => totalFor(withComparison,id)>0));
  assert.deepEqual(withComparison,withoutComparison);
 }
 for (const id of callosum) {
  const alone = await fields('sag',0,[id],true);
  assert(totalFor(alone,id)>0 && callosum.filter(part=>part!==id).every(part=>!totalFor(alone,part)));
 }
 for (const [series,index,samples] of [
  ['sag',0,[[268,191]]],
  ['sag',7,[[166,239]]],
  ['cor',53,[[259,292],[233,203]]],
  ['ax',61,[[270,379],[259,375]]],
 ]) {
  await fields(series,index,callosum,true);
  assert.deepEqual((await readFields(samples)).samples,samples.map(()=>null), `callosal edge on ${series} ${index+1}`);
 }
 await fields('sag',0,[4463],true);
 await page.getByRole('button',{name:'☰ Анатомия'}).click();
 const callosumMenu=page.locator('dialog.anatomyDrawer');
 await callosumMenu.getByRole('button',{name:'Белое вещество и проводящие пути'}).click();
 await callosumMenu.locator('.filterList').getByRole('button',{name:'Комиссуральные волокна'}).click();
 await callosumMenu.locator('.filterList').getByRole('button',{name:'Мозолистое тело'}).click();
 await callosumMenu.getByRole('button',{name:'Показать все четыре части'}).click();
 await page.waitForFunction(() => window.observedBrainLayer.fieldHits?.metadata.some(info=>info?.structure===804461));
 const fourNamed = await page.evaluate(() => {
  const ann=window.observedBrainLayer;
  const rect=ann.v.stage.getBoundingClientRect();
  const {frame, labels, metadata}=ann.fieldHits;
  return [804461,804462,804463,804464].map(structure => {
   const chosen = metadata.findIndex(info=>info?.structure===structure);
   if (chosen<0) return null;
   const i=labels.findIndex((value,pixel) => value===chosen &&
    labels[pixel-2]===chosen && labels[pixel+2]===chosen &&
    labels[pixel-frame.width*2]===chosen && labels[pixel+frame.width*2]===chosen);
   if (i<0) return null;
   const scale=Math.min(rect.width/700,rect.height/760)*ann.v.zoom*400/frame.width;
   const clientX=rect.left+rect.width/2+ann.v.x+(i%frame.width+.5-frame.width/2)*scale;
   const clientY=rect.top+rect.height/2+ann.v.y+(Math.floor(i/frame.width)+.5-frame.height/2)*scale;
   ann.down=null;
   ann.scene.dispatchEvent(new MouseEvent('click',{clientX,clientY,bubbles:true}));
   return ann.fieldSelection?.name;
  });
 });
 assert.deepEqual(fourNamed,['Клюв мозолистого тела','Колено мозолистого тела','Тело мозолистого тела','Валик мозолистого тела']);
 const ventricular = JSON.parse(await fs.readFile(path.join(root,'ventricular-fields.json'),'utf8'));
 const ventricleIds = ventricular.fields.map(({id})=>id);
 for (const {id,name,reference:[series,index]} of ventricular.fields) {
  const isolated = await fields(series,index,[id],false);
  assert(totalFor(isolated,id)>20, `isolated ventricular field ${id}`);
  const info=await page.evaluate(id=>window.observedBrainLayer.fieldHits.metadata.find(x=>x?.structure===800000+id),id);
  assert.equal(info?.name,name);
  const filters=await page.evaluate(id=>window.observedBrainLayer.filters().filter(f=>f.id===id).length,id);
  assert.equal(filters,1,`unique ventricular filter ${id}`);
  assert(ventricleIds.filter(other=>other!==id).every(other=>!totalFor(isolated,other)));
  const combined = await fields(series,index,[...ventricleIds,1001,4441,4442,4451,4452,4453,...callosum],true);
  assert.equal(totalFor(combined,id),totalFor(isolated,id),`ventricular field ${id} beside its neighbors`);
  if(id>=4493) assert(isolated.left[800000+id]>0 && isolated.right[800000+id]>0);
 }

 async function openFluidMenu() {
  await page.getByRole('button',{name:'☰ Анатомия'}).click();
  const menu=page.locator('dialog.anatomyDrawer');
  await menu.getByRole('button',{name:/^Желудочки и цистерны/}).click();
  return menu;
 }
 function waitForField(series,index,structure) {
  return page.waitForFunction(({series,index,structure})=>{
   const ann=window.observedBrainLayer;
   const hits=ann?.fieldHits;
   return ann?.displayedSeries?.id===series && hits?.frame===ann.v.series.frames[index] &&
    hits.labels.includes(hits.metadata.findIndex(info=>info?.structure===structure));
  },{series,index,structure});
 }
 await fields('cor',73,[4441],false);
 const fluidMenu=await openFluidMenu();
 await fluidMenu.locator('.filterList').getByRole('button',{name:'Желудочки · цветные поля'}).click();
 await fluidMenu.getByRole('button',{name:/^III желудочек(?:\s*›)?$/}).click();
 await fluidMenu.getByRole('button',{name:'Перейти к срезу'}).click();
 await waitForField('sag',0,804491);

 const regional=JSON.parse(await fs.readFile(path.join(root,'brain-regional-masks.json'),'utf8'));
 assert.equal(regional.cisternCatalog.length,17);
 const cisternArea=draw=>(draw.left[5647]??0)+(draw.right[5647]??0);
 for(const index of [68,70,73,77,78,80,81]) {
  const separate=await fields('cor',index,[1001],false);
  const together=await fields('cor',index,[1001,...callosum],false);
  assert(cisternArea(separate)>0 && cisternArea(together)===cisternArea(separate));
  const alone=await fields('cor',index,callosum,false);
  assert(callosum.every(id=>totalFor(together,id)===totalFor(alone,id)));
 }
 for(const item of regional.cisternCatalog) {
  const menu=await openFluidMenu();
  await menu.locator('.filterList').getByRole('button',{name:'Цистерны и ликворные ориентиры'}).click();
  await menu.locator('details[open]').getByRole('button',{name:item.name,exact:true}).click();
  await waitForField(item.referencePlane,item.frames[item.referencePlane],item.structure);
 }
 console.log('PASS ventricular overlays and all 17 cistern destinations');
 const mca=4344;
 for(const [series,indices] of [['ax',[68,69,70]],['cor',[77,78,79]]]){
  for(const index of indices){
   const alone=await fields(series,index,[mca],false);
   assert(alone.right[mca]>20000 && alone.left[mca]>20000,`bilateral MCA on ${series} ${index+1}`);
   const all=await fields(series,index,[1004,976,4491,4492,4495],true);
   assert.equal(all.right[mca],alone.right[mca]);
   assert.equal(all.left[mca],alone.left[mca]);
  }
 }
 const sagTransition=[];
 for(const index of [19,20,21,22]){
  const area=await fields('sag',index,[mca],false);
  assert(!area.right[mca] && area.left[mca]>1000);
  sagTransition.push(area.left[mca]);
 }
 assert(sagTransition.every((value,i)=>i===0 || value/sagTransition[i-1]<1.9),
  'the left MCA transition advances across sagittal frames');

 await fields('ax',69,[1004],true);
 const arteryHits=await page.evaluate(mca=>{
  const ann=window.observedBrainLayer;
  const {frame,labels,metadata}=ann.fieldHits;
  const rect=ann.v.stage.getBoundingClientRect();
  const scale=Math.min(rect.width/700,rect.height/760)*ann.v.zoom*400/frame.width;
  return metadata.flatMap((info,index)=>{
   if(info?.structure!==mca || !info.name.includes(' · '))return [];
   const i=labels.findIndex((value,pixel)=>value===index &&
    labels[pixel-2]===index && labels[pixel+2]===index &&
    labels[pixel-frame.width*2]===index && labels[pixel+frame.width*2]===index);
   if(i<0)return [];
   const clientX=rect.left+rect.width/2+ann.v.x+(i%frame.width+.5-frame.width/2)*scale;
   const clientY=rect.top+rect.height/2+ann.v.y+(Math.floor(i/frame.width)+.5-frame.height/2)*scale;
   ann.down=null;
   ann.scene.dispatchEvent(new MouseEvent('click',{clientX,clientY,bubbles:true}));
   return [ann.fieldSelection?.name];
  });
 },mca);
 assert.deepEqual(arteryHits.sort(),['Бассейн СМА · слева','Бассейн СМА · справа']);

 await page.getByRole('button',{name:'☰ Анатомия'}).click();
 const arteryMenu=page.locator('dialog.anatomyDrawer');
 await arteryMenu.getByRole('button',{name:'Сосуды'}).click();
 await arteryMenu.locator('.filterList').getByRole('button',{name:'Бассейны кровоснабжения'}).click();
 await arteryMenu.getByRole('button',{name:/Корковая пограничная зона.*справа/}).waitFor();
 await arteryMenu.getByRole('switch',{name:'Бассейн ПМА',exact:true}).uncheck();
 await page.waitForFunction(()=>{
  const ann=window.observedBrainLayer;
  return ann.rasterKey && !ann.rasterKey.split('|')[0].split(',').some(id=>id==='1004'||id==='4336');
 });
 const remaining=await readFields();
 assert(!remaining.left[4336] && !remaining.right[4336]);
 assert(remaining.left[mca]>20000 && remaining.right[mca]>20000);
 await arteryMenu.getByRole('button',{name:'Закрыть меню'}).click();
 await page.evaluate(()=>{
  const ann=window.observedBrainLayer;
  ann.names=false;
  ann.render();
 });
 const pointsMode=await readFields();
 assert.equal(pointsMode.left[mca],remaining.left[mca]);
 assert.equal(pointsMode.right[mca],remaining.right[mca]);
 console.log('PASS bilateral vascular fields, side labels and territory switches');
 async function searchMenu(query){
  await page.getByRole('button',{name:'☰ Анатомия'}).click();
  const menu=page.locator('dialog.anatomyDrawer');
  await menu.getByRole('searchbox').fill(query);
  return menu;
 }
 async function waitForDisplayedStructure(id){
  return page.waitForFunction(id=>{
   const ann=window.observedBrainLayer;
   const hits=ann?.fieldHits;
   return hits?.frame===ann.v.series.frames[ann.v.index] &&
    hits.labels.includes(hits.metadata.findIndex(info=>info?.structure===id));
  },id);
 }
 await fields('cor',73,[4441],false);
 let search=await searchMenu('Ⅲ желудочек');
 await search.getByRole('button',{name:'III желудочек · маска · SAG 1',exact:true}).click();
 await waitForField('sag',0,804491);
 search=await searchMenu('3Ж');
 await search.getByRole('button',{name:'III желудочек · маска · SAG 1',exact:true}).click();
 await waitForField('sag',0,804491);

 search=await searchMenu('кавернозный синус');
 await search.getByRole('button',{name:/^Область кавернозного синуса · маска/}).click();
 await waitForDisplayedStructure(4114);

 search=await searchMenu('БА');
 await search.getByRole('button',{name:'Поля Бродмана · раздел',exact:true}).click();
 await search.getByRole('button',{name:/^‹ Поля Бродмана/}).waitFor();
 await search.getByRole('button',{name:'Закрыть меню'}).click();
 search=await searchMenu('BA44');
 await search.getByRole('button',{name:/^Поле 44 · маска/}).click();
 await waitForDisplayedStructure(6726);

 search=await searchMenu('MCA');
 await search.getByRole('button',{name:/^Бассейн СМА · маска/}).click();
 await waitForDisplayedStructure(4344);

 await fields('cor',99,[976],false);
 search=await searchMenu('четверохолмная цистерна');
 await search.getByRole('button',{name:/Четверохолмная цистерна.* · маска · COR 101/}).click();
 await waitForField('cor',100,5650);

 await fields('ax',103,[1000],false);
 await waitForField('ax',103,840001);
 await waitForField('ax',103,840003);
 search=await searchMenu('ядра ствола');
 await search.getByRole('button',{name:'Ядра черепных нервов · раздел',exact:true}).click();
 await search.locator('.colorLegend').getByText('Чувствительные ядра V и VIII нервов',{exact:true}).waitFor();
 await search.getByRole('button',{name:'Закрыть меню'}).click();
 search=await searchMenu('ядро лицевого нерва');
 await search.getByRole('button',{name:/^Ядро лицевого нерва · точка/}).click();
 await page.locator('.screenLabels [data-structure="6050"]').first().waitFor();

 await fields('sag',30,[1012],false);
 await waitForField('sag',30,840005);
 await waitForField('sag',30,840006);
 search=await searchMenu('горизонтальные затылочные волокна');
 await search.getByRole('button',{name:/^Горизонтальные затылочные волокна .* · маска/}).click();
 await waitForDisplayedStructure(840006);
 console.log('PASS 3D T1 search destinations and visual color groups');
 await fields('ax',69,[4344],false);
 await page.evaluate(()=>{
  const viewer=window.observedBrainLayer.v;
  viewer.scale(viewer.zoom*1.35);
  viewer.x=15;
  viewer.y=-12;
  viewer.transform();
 });
 const layerState=()=>page.evaluate(()=>{
  const ann=window.observedBrainLayer;
  return {plane:ann.v.series.id,index:ann.v.index,zoom:ann.v.zoom,x:ann.v.x,y:ann.v.y};
 });
 const initialView=await layerState();
 search=await searchMenu('гиппокамп');
 await search.getByRole('button',{name:'Добавить «Гиппокамп» на текущем срезе',exact:true}).click();
 await waitForField('ax',69,804441);
 assert.deepEqual(await layerState(),initialView);
 const activeLayers=search.getByRole('list',{name:'Включённые слои'});
 await activeLayers.getByRole('button',{name:'Убрать «Бассейн СМА»',exact:true}).click();
 await page.waitForFunction(()=>{
  const ann=window.observedBrainLayer;
  return !ann.active().has(4344) && ann.fieldHits?.availableLayers.has(4441) && !ann.fieldHits.availableLayers.has(4344);
 });
 assert.deepEqual(await layerState(),initialView);
 await activeLayers.getByRole('button',{name:'Убрать «Гиппокамп»',exact:true}).waitFor();
 await search.getByRole('button',{name:'Закрыть меню'}).click();

 await fields('sag',0,[4491],false);
 search=await searchMenu('мозолистое тело');
 await search.getByRole('button',{name:'Добавить «Мозолистое тело» на текущем срезе',exact:true}).click();
 await waitForField('sag',0,804463);
 await search.getByRole('button',{name:'Убрать «Мозолистое тело»',exact:true}).click();
 await page.waitForFunction(()=>!window.observedBrainLayer.fieldHits?.availableLayers.has(4463));
 await search.getByRole('button',{name:'Закрыть меню'}).click();

 await fields('cor',15,[976],false);
 const anteriorView=await layerState();
 search=await searchMenu('3Ж');
 await search.getByRole('button',{name:'Добавить «III желудочек» на текущем срезе',exact:true}).click();
 const ventChip=search.getByRole('listitem').filter({hasText:'III желудочек'});
 await ventChip.getByText('На этом срезе нет',{exact:true}).waitFor();
 assert.deepEqual(await layerState(),anteriorView);
 await search.getByRole('button',{name:'III желудочек · маска · SAG 1',exact:true}).click();
 await waitForField('sag',0,804491);

 await fields('sag',30,[1012],false);
 const corticalView=await layerState();
 search=await searchMenu('BA44');
 await search.getByRole('button',{name:'Добавить «Поле 44» на текущем срезе',exact:true}).click();
 await waitForField('sag',30,6726);
 const chosenField=await page.evaluate(()=>{
  const ann=window.observedBrainLayer;
  return {
   saved:JSON.parse(localStorage.getItem('brain-anatomy-v2')).maskChoices,
   otherField:ann.fieldHits.availableLayers.has(6722)
  };
 });
 assert.deepEqual(chosenField.saved,[{filter:1011,structure:6726,name:'Поле 44'}]);
 assert(!chosenField.otherField);
 assert.deepEqual(await layerState(),corticalView);
 await search.getByRole('button',{name:'Убрать «Поле 44»',exact:true}).click();
 await page.waitForFunction(()=>!window.observedBrainLayer.fieldHits?.availableLayers.has(6726));
 assert.deepEqual(await layerState(),corticalView);
 await search.getByRole('button',{name:'Закрыть меню'}).click();
 console.log('PASS active-layer controls and in-place search additions');
 await fields('sag',0,[4344,4441,4491],false);
 const comparison=page.locator('#compare');
 await comparison.check();
 const secondaryPane=page.locator('#viewers .panel').nth(1);
 await secondaryPane.getByRole('button',{name:'☰ Анатомия'}).click();
 const secondaryMenu=secondaryPane.locator('.anatomyDrawer');
 await secondaryMenu.getByRole('button',{name:'Убрать «Бассейн СМА»',exact:true}).click();
 await secondaryMenu.getByRole('button',{name:'Закрыть меню'}).click();
 await comparison.uncheck();
 const panelFilters=()=>page.evaluate(()=>Array.from(document.querySelectorAll('#viewers .panel'),el=>
  [...window.observedBrainLayers.get(el).active()].sort((a,b)=>a-b)));
 assert.deepEqual(await panelFilters(),[[4344,4441,4491]]);
 await comparison.check();
 assert.deepEqual(await panelFilters(),[[4344,4441,4491],[4441,4491]]);
 await comparison.uncheck();
 await waitForField('sag',0,804491);
 const smallField=await page.evaluate(()=>{
  const ann=window.observedBrainLayer;
  const {frame,labels,metadata}=ann.fieldHits;
  const target=metadata.findIndex(entry=>entry?.structure===804491);
  const position=labels.findIndex((value,i)=>value===target &&
   labels[i-1]===target && labels[i+1]===target &&
   labels[i-frame.width]===target && labels[i+frame.width]===target);
  if(target<1 || position<0)return null;
  const rect=ann.v.stage.getBoundingClientRect();
  const scale=Math.min(rect.width/700,rect.height/760)*ann.v.zoom*400/frame.width;
  ann.down=null;
  ann.scene.dispatchEvent(new MouseEvent('click',{
   clientX:rect.left+rect.width/2+ann.v.x+(position%frame.width+.5-frame.width/2)*scale,
   clientY:rect.top+rect.height/2+ann.v.y+(Math.floor(position/frame.width)+.5-frame.height/2)*scale,
   bubbles:true
  }));
  return ann.fieldSelection?.name;
 });
 assert.equal(smallField,'III желудочек');
 console.log('PASS independent layer choices after layout changes and small ventricular hit');
 assert.deepEqual(errors, []);
 console.log('PASS 3D T1 deep and temporal fields in the atlas viewer');
} finally {
 await browser.close();
}
