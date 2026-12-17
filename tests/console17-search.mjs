import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const source=name=>readFileSync(new URL('../runtime-overrides/380/'+name+'.js',import.meta.url),'utf8').replace(/^import .*$/gm,'').replace(/export /g,'');
const {prepare,search,clinicalQueries}=Function(source('search252-core')+'\nreturn {prepare,search,clinicalQueries}')();
const pairs=[
 ['PI‑RADS 4','пирадс4'],['BI-RADS 3','би радс3'],['Рак шейки матки','РШМ'],['PI-RR','пирр'],
 ['Рак прямой кишки','РПК'],['плотность ПСА','PSAD'],['Мезоректальная фасция','MRF'],
 ['Пальмер','Palmer'],['ДЛЛС','DRUJ'],['Hepple III','Хеппл III'],['FIGO 2023','фиго2023'],
 ['SIFK','сифк'],['NME','немассовое усиление'],['ADC','ИКД'],['DWI','ДВИ'],
 ['Частичный разрыв ПКС','частичного разрыва передней крестообразной связки'],
 ['Отёк костного мозга','BME'],['Ограничение диффузии','с ограничением диффузии'],
 ['Нормотензивная гидроцефалия','НТГ'],['Передняя таранно-малоберцовая связка','ATFL']
];
const entries=prepare(pairs.map(([title],i)=>({title,url:i+'.html',kind:'Модуль',area:'Тест'})));
for(const [i,pair] of pairs.entries())for(const query of pair){
 assert.equal(search(entries,query)[0]?.url,i+'.html',query);
 assert.equal(search(entries,query,'all','Иная область').length,0);
}
assert.equal(search(entries,'шейки матки')[0].title,'Рак шейки матки');
for(const q of ['','неизвестное слово','PI-RADS 5','SIF-ON','отрицательный ADC','без ограничения диффузии'])assert.equal(search(entries,q).length,0,q);
const trials=[
 ['knee','полный разрыв передней крестообразной связки','acl-complete'],
 ['brain','с ограничением диффузии','stroke.html'],
 ['wrist','дистального лучелоктевого сустава','druj.html'],
 ['shoulder','артроз акромиально-ключичного сустава','shoulder'],
 ['pelvis','плотность PSA','primaryVolume'],
 ['pelvis','пирадс4','esur-pz4']
];
for(const [name,q,part] of trials){
 const hits=Function('location',source(name+'-quick')+'\nreturn '+(name==='pelvis'?'pelvic':name)+'Hits')({href:'https://atlas.test/region.html'});
 assert.ok(clinicalQueries(q).flatMap(v=>hits(v,'male-pelvis')).some(r=>r.url.includes(part)),q);
}
console.log(pairs.length,'pairs and',trials.length,'direct cases');
