// Practical individual descriptors, not a patient-level automated cancer diagnosis.
import {measurement} from './rectal-cancer-data.js';
export function t3Substage(raw){
 const n=measurement(raw,{positive:true});return n===null?null:n<1?'T3a':n<=5?'T3b':n<=15?'T3c':'T3d';
}
export const emviGrades=[
 ['0','Вне мышечного слоя нет признаков опухолевого распространения у вен.'],
 ['1','Небольшие тяжи / узелки вне стенки, без непосредственного отношения к венам.'],
 ['2','Ткань рядом с веной нормального калибра, без убедительного опухолевого сигнала в её просвете.'],
 ['3','Опухолевый сигнал внутри вены, умеренное расширение или изменение контура.'],
 ['4','Опухолевый сигнал с отчётливой деформацией / узловым расширением вены.'],
];
export function emviStatus(score){return /^[0-4]$/.test(String(score))?(+score>=3?'EMVI+':'EMVI−'):null}
export const stations=[
 ['mesorectal','Мезоректальные / верхние прямокишечные'],
 ['obturator','Запирательные (обтураторные)'],
 ['internal','Внутренние подвздошные'],
 ['external','Наружные подвздошные'],
 ['common','Общие подвздошные'],
 ['inguinal','Паховые'],
];
export function stationCategory(station,dentate){
 if(['mesorectal','obturator','internal'].includes(station))return 'N';
 if(['external','common'].includes(station))return 'M';
 if(station==='inguinal')return dentate==='below'?'N':dentate==='not-below'?'M':null;
 return null;
}
export function nodeAssessment({station,raw,round=false,irregular=false,heterogeneous=false,hilum=false,elongatedDorsal=false,dentate='unknown'}){
 const n=measurement(raw,{positive:true}),category=stationCategory(station,dentate);
 if(!stations.some(([id])=>id===station))return {category:null,status:'unknown',reason:'Выберите станцию.'};
 if(station==='external'&&elongatedDorsal)return {category,status:'benign-pattern',reason:'Удлинённый узел непосредственно дорсальнее наружной подвздошной вены — доброкачественный паттерн ESGAR.'};
 if(n===null)return {category,status:'unknown',reason:'Укажите измеренную короткую ось.'};
 const count=[round,irregular,heterogeneous].filter(Boolean).length;
 if(station==='mesorectal'){
  const suspicious=n>=9||(n>=5?count>=2:count===3);
  return {category,status:suspicious?'suspicious':'not-threshold',reason:suspicious?'Подозрителен по критериям отдельного мезоректального узла.':'Не достигает индивидуального порога; метастаз не исключён.'}
 }
 if(['internal','obturator'].includes(station)){
  if(n>=7)return {category,status:'suspicious',reason:'Короткая ось ≥7 мм — подозрительный латеральный узел.'};
  if(n>=5&&(count>0||hilum))return {category,status:'morphology',reason:'5–<7 мм и подозрительная морфология поддерживают подозрение; оцените контекст.'};
  return {category,status:'not-threshold',reason:'Не достигает порога ≥7 мм; метастаз не исключён.'};
 }
 return {category,status:'manual',reason:'Размерные критерии мезоректальных/обтураторных узлов сюда не переносить; оценить морфологию и клинический контекст.'};
}
export const cnOptions=[['','Не оценено'],['cN0','cN0 · уверенно отрицательная оценка'],['possible','Возможное cN+'],['cN+','cN+ · уверенно положительная оценка']];
export const cnLabel=v=>cnOptions.find(([id])=>id===v)?.[1]||'Не оценено';
