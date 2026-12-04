import {readFileSync} from 'node:fs';
import {regions} from '../runtime-overrides/380/anatomy-regions.js';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const manifest = JSON.parse(read('release-inputs/current.json'));
const record = read('review/module-standard-progress.md');
const page = url => url.split(/[?#]/)[0];

const brainExtras = read('runtime-overrides/380/regions.js')
  .match(/const menuExtras = \[([\s\S]*?)\n\]/)?.[1];
if (!brainExtras) throw new Error('Не найдены дополнительные пункты меню головного мозга.');

const clinicalAreas = regions.filter(area => !area.hiddenFromHome).map(area => ({
  name: area.name,
  links: area.items.map(item => item.url),
}));
const brain = clinicalAreas.find(area => area.name === 'Головной мозг');
brain.links.push(...Array.from(brainExtras.matchAll(/'([^']+\.html)'/g), match => match[1]));
clinicalAreas.push({
  name: 'Практика сканирования',
  links: ['sequence-tuning.html'],
});

const modulesByArea = clinicalAreas.map(({name, links}) => ({
  name,
  files: [...new Set(links.map(page).filter(file => file.endsWith('.html') && file !== 'region.html'))],
}));
const catalog = new Set(modulesByArea.flatMap(area => area.files));

function status(label, nextLabel) {
  const start = record.indexOf('## ' + label + '\n');
  const end = record.indexOf('## ' + nextLabel + '\n', start);
  if (start < 0 || end < 0) throw new Error('Не найден блок статуса ' + label);
  const items = Array.from(record.slice(start, end).matchAll(/`([a-z\d-]+\.html)`/g), match => match[1]);
  if (!items.length || new Set(items).size !== items.length) throw new Error('Ошибка списка ' + label);
  return new Set(items);
}

const accepted = status('Основной сценарий принят', 'Частично обновлено');
const partial = status('Частично обновлено', 'Как вести учёт');
for (const file of [...accepted, ...partial]) {
  if (!catalog.has(file)) throw new Error('Страница вне каталога: ' + file);
}
for (const file of accepted) {
  if (partial.has(file)) throw new Error('Два статуса у страницы: ' + file);
}

function counts(files) {
  const total = files.length;
  const done = files.filter(file => accepted.has(file)).length;
  const started = files.filter(file => partial.has(file)).length;
  return {total, accepted: done, partial: started, unaudited: total - done - started, remaining: total - done};
}

const summary = counts([...catalog]);
if (process.argv.includes('--json')) {
  console.log(JSON.stringify({
    version: manifest.version,
    ...summary,
    areas: modulesByArea.map(area => ({name: area.name, ...counts(area.files)})),
  }, null, 2));
} else {
  const percent = (summary.accepted / summary.total * 100).toLocaleString('ru-RU', {maximumFractionDigits: 1});
  console.log('Версия ' + manifest.version + ' · принято ' + summary.accepted + ' из ' + summary.total +
    ' (' + percent + '%) · осталось ' + summary.remaining);
  console.log();
  console.log('| Раздел | Страниц | Принято | Частично | Не сверено |');
  console.log('| --- | ---: | ---: | ---: | ---: |');
  for (const {name, files} of modulesByArea) {
    const c = counts(files);
    console.log('| ' + [name, c.total, c.accepted, c.partial, c.unaudited].join(' | ') + ' |');
  }
  console.log('| **Весь каталог без повторов** | ' +
    [summary.total, summary.accepted, summary.partial, summary.unaudited].map(value => '**' + value + '**').join(' | ') + ' |');
}
