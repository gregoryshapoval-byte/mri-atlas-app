import assert from 'node:assert/strict';
import {searchEntries} from '../build/runtime-assets/search252-data.js';
import {prepare, search} from '../build/runtime-assets/search252-core.js';

const entries = prepare(searchEntries);
assert(entries.every(entry=>entry.scopes.length>0), 'Every published search record needs an area');
for(const [file,scope] of [['cuff-model.html','Плечо'],['multiple-sclerosis.html','Головной мозг'],['perianal-cases.html','Малый таз']]) {
  const group=entries.filter(entry=>entry.url.split(/[?#]/)[0]===file);
  assert(group.length && group.every(entry=>entry.scopes.includes(scope)),file);
}
const failures = [];
function check(ok, label) { if (!ok) failures.push(label); }
const checks = [
 ['Позвоночник','schizas.html','Шизас','Schizas','стеноз позвоночного канала'],
 ['Позвоночник','disc-nerve.html','грыжа диска','секвестр','секвестрация диска'],
 ['Позвоночник','spinal-infection.html?focus252=modic&tab252=features','Модик','Modic'],
 ['Брюшная полость','biliary-mrcp.html','MRCP','МРХПГ'],
 ['Малый таз','rectal-cancer.html?case252=emvi&tab252=cases','mrEMVI','EMVI','mr-EMVI'],
 ['Голеностоп и стопа','foot-nerves.html#topic271-tarsal','тарзальный канал','канал предплюсны'],
 ['Голеностоп и стопа','foot-nerves.html#topic271-baxter','нерв Бакстера','Baxter'],
 ['Голеностоп и стопа','foot-nerves.html#topic271-deep-fibular','передний тарзальный канал'],
 ['Тазобедренный сустав','hip-nerves.html#topic271-meralgia','мералгия','парестетическая мералгия'],
 ['Локтевой сустав','elbow-nerves.html#topic271-pin','задний межкостный нерв'],
 ['Локтевой сустав','elbow-nerves.html#topic271-cubital','кубитальный канал'],
 ['Локтевой сустав','elbow-nerves.html#topic271-pronator','синдром круглого пронатора'],
 ['Коленный сустав','knee-bursae.html?space=baker#clinicalPair','киста Бейкера','Baker cyst'],
];
for (const [area,url,...terms] of checks) for (const q of terms) {
 for(const scope of ['',area]){
  const h=search(entries,q,'all',scope);
  check(h[0]?.url===url, [q,scope,h[0]?.url].join(' / '));
  check(!scope || h.every(x=>x.scopes.includes(scope)), 'filter '+q);
 }
}
for(const q of ['PI-RADS','ПИРАДС','PI-RR','Parks','RIFIL','IPMN','Босняк','TFCC','SIFK','протокол колена'])
 check(search(entries,q).length>0,q);
for(const q of ['вазоневральные конфликты','нейроваскулярный контакт','V VII']){
 const results=search(entries,q);
 check(results.filter(e=>e.url==='nvc310.html').length===1,q);
}
check(!search(entries,'киста Бейкера','all','Позвоночник').length,'wrong scope');
check(search(entries,'секвестр').some(x=>x.url.startsWith('spinal-infection.html')), 'alternative context');
assert.deepEqual(failures,[]);
console.log('PASS technical search, aliases, ranking, filters and unique results');
