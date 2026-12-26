// Run after prepare_runtime.py. stdout is a Markdown snapshot for review.
import assert from 'node:assert/strict';
import {readFileSync, readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {regions} from '../build/runtime-assets/anatomy-regions.js';
import {data as marrow} from '../build/runtime-assets/bone-marrow-data.js';
import {figures} from '../build/runtime-assets/bone-marrow-figures.js';
import {data as lesions} from '../build/runtime-assets/bone-lesions-data.js';
import {boneCases, boneSources} from '../build/runtime-assets/bone282-data.js';
import {kneePages} from '../build/runtime-assets/knee272-data.js';
import {panelLayouts} from '../build/runtime-assets/knee273-panels.js';
import {comparisons, planes} from '../build/runtime-assets/knee-reference-pd-data.js';
import {searchEntries} from '../build/runtime-assets/search252-data.js';

const root = new URL('../build/runtime-assets/', import.meta.url);
const file = name => readFileSync(new URL(name, root));
const json = name => JSON.parse(file(name));
const hash = name => createHash('sha256').update(file(name)).digest('hex');
const pages = ['bone-marrow','bone-lesions'];
const areas = 'spine shoulder elbow wrist knee hip male-pelvis female-pelvis foot upper-limb lower-limb pelvis'.split(' ');
for (const area of areas) {
  const region = regions.find(r => r.id === area);
  assert.equal(Boolean(region.hiddenFromHome), area === 'pelvis');
  for (const page of pages) {
    const url = page+'.html?from='+(area.endsWith('-pelvis') ? 'pelvis' : area);
    assert.equal(region.items.filter(i => i.url === url).length, 1, area+' '+url);
  }
}
assert.deepEqual(Object.keys(figures).sort(), marrow.features.map(x => x.id).sort());
for (const svg of Object.values(figures)) assert.match(svg, /<svg\b/);
assert.equal(lesions.management.length, 4);
assert.equal(lesions.signal.length, 4);
for (const [i, groups] of [['features'], ['features','patterns','danger']].entries()) {
  const page = pages[i], data = [marrow, lesions][i];
  const urls = new Set(searchEntries.map(e => e.url));
  assert(urls.has(page+'.html'));
  const ids = groups.flatMap(group => data[group].map(({id}) => {
    if (i) assert.match(file('bone-lesions/'+id+'.svg').toString(), /<svg\b/);
    const url = page+'.html?focus252='+id+'&tab252='+group;
    assert(urls.has(url), url);
    return id;
  }));
  assert(new Set(ids).size >= [16,21][i]);
}
const originals = new Set(), panels = new Set(), ids = new Set();
const log = console.log;
log('# Снимки двух модулей · этап 1\n');
log('Данные из подготовленных ресурсов. Метод и лицензия приведены по локальным метаданным. Строка соответствует разбору, а не обязательно одному пациенту. Пути без каталога относятся к bone282/.\n');
log('| bcase282 | Блок | Оригинал | Панели | Источник и рисунок |');
log('|---|---|---|---|---|');
const short = path => path.replace(/^bone282\//, '');
for (const item of boneCases) {
  const {id,group,original,source,figure} = item;
  assert(!ids.has(id) && item.panels.length, id);
  ids.add(id);
  const {license,doi} = boneSources[source];
  assert(license && doi && figure, id);
  assert(file(original).length, original);
  originals.add(original);
  const list = item.panels.map(({src,modality,sequence,clue}) => {
    assert(file(src).length && modality && sequence && clue, src);
    panels.add(src);
    return modality+' '+short(src);
  });
  log('| '+[id, group, short(original), list.join('<br>'), '['+source+' · '+figure+'](https://doi.org/'+doi+') · '+license].join(' | ')+' |');
}
// Five duplicate source paths used to inflate the count of originals from 24 to 29.
assert(ids.size >= 31 && panels.size >= 72);
assert(new Set([...originals].map(hash)).size >= 24);
assert(new Set([...panels].map(hash)).size >= 72);
const used = new Set([...originals, ...panels]);
const distinct = files => new Set([...files].map(hash)).size;
log('');
log('Панели · путей '+panels.size+', '+distinct(panels)+' разных SHA-256. Оригиналы · путей '+originals.size+', '+distinct(originals)+' разных SHA-256. Всего · путей '+used.size+', '+distinct(used)+' разных SHA-256.');
const hashes = json('bone282/provenance.json').files;
for (const [name, digest] of Object.entries(hashes)) assert.equal(hash('bone282/'+name), digest, name);
const other = readdirSync(new URL('bone282/', root)).filter(n => /\.(jpg|png|webp|jpeg)$/i.test(n) && !used.has('bone282/'+n));
log('\nВ каталоге bone282/ вне полей original и panels текущей галереи остались файлы ('+other.length+'). Сохранены без изменений.\n');
log(other.join(', ')+'.');
log('\n## Дополнительные материалы колена · from=knee\n');
const series = json('knee-mri-data.json').series;
for (const page of pages) {
  const {photos,regional} = kneePages[page];
  assert(regional);
  log('### '+page+'.html\n');
  for (const photo of photos) {
    assert(file(photo.file).length, photo.file);
    log('- '+photo.id+' · '+photo.file+' · кадров '+(panelLayouts[photo.file]?.length || 1)+' · '+photo.title);
  }
  for (const {normal,image} of comparisons[page]) {
    assert(photos.some(p => p.file === image.file));
    const key = planes[normal.plane][1];
    const {frames} = series.find(s => s.id === key);
    for(let n=normal.first; n<=normal.last; n++) {
      const frame = frames.find(f => f.sourceFrame === n);
      assert.equal(hash(frame.src), frame.sha256, frame.src);
    }
    log('- Сравнение с нормой · '+key+' · '+normal.first+'–'+normal.last+' · '+image.file);
  }
  if (page !== pages.at(-1)) log('');
}
