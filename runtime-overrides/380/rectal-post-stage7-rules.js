import {measurement} from './rectal-cancer-data.js';
export const responseNames={near:'Полный / почти полный МР-ответ',minor:'Небольшая остаточная опухоль',major:'Значительная остаточная опухоль'};
export function responsePlan({context,quality,response}){
 if(context!=='neo')return {valid:false,allowT:false,text:'Классификация ответа ESGAR применяется после неоадъювантного лечения, не к послеоперационному рецидиву.'};
 if(quality!=='adequate')return {valid:false,allowT:false,text:'Качество/полнота T2 и DWI/ADC недостаточны либо не оценены. Укажите ограничение; категорию не назначайте автоматически.'};
 if(!Object.hasOwn(responseNames,response))return {valid:false,allowT:false,text:'Выберите врачебную оценку ответа после сопоставления T2 и DWI/ADC.'};
 if(response==='near')return {valid:true,allowT:false,text:'Подробную ycT не присваивать. Описать исходное ложе, внестеночные находки и узлы/депозиты; сопоставить эндоскопию и пальцевое исследование. При сомнениях повторная оценка по решению консилиума.'};
 if(response==='minor')return {valid:true,allowT:true,text:'Описать малый остаток и оценить ycMRF/ycEMVI, узлы и депозиты. При необходимости оценить максимальную ycT с учётом всего фиброзного ложа. Не доказывает возможность органосохранения.'};
 return {valid:true,allowT:true,text:'Картировать максимальную ycT с учётом всего фиброзного ложа, ycMRF, ycEMVI, узлы/депозиты и структуры, меняющие хирургическую тактику.'};
}
export function restagingMRF({context,source,margin}){
 if(context!=='neo')return {status:null,text:'ycMRF не переносить на ложе после тотального удаления мезоректума.'};
 if(source==='stranding')return {status:null,text:'Тонкие остаточные тяжи к фасции — неоднозначный признак; описать уверенность и сопоставить DWI/ADC.'};
 if(source==='bulky')return {status:null,text:'Массивный фиброз до фасции повышает подозрение; учитывать всю зону бывшей опухоли, DWI и морфологию. Не считать автоматически жизнеспособной опухолью.'};
 if(source==='smooth')return {status:null,text:'Гладкий лимфоузел сам по себе не делает MRF положительной. Проверьте остальные источники.'};
 if(!['tumour','emvi','irregular'].includes(source))return {status:null,text:'Укажите допустимый ближайший источник.'};
 const n=measurement(margin);if(n===null)return {status:null,text:'Укажите кратчайшее расстояние в мм.'};
 return {status:n<=1?'ycMRF+':'ycMRF−',text:n<=1?'≤1 мм — ycMRF+ от выбранного источника.':'>1 мм от выбранного источника; убедитесь, что исключены другие ближайшие компоненты.'};
}
export function restagingNode({context,station,baseline,current,visibility}){
 if(context!=='neo')return {text:'Для послеоперационной находки описывайте станцию, морфологию и динамику; пороги рестадирования не применять.',delta:null};
 if(!['mesorectal','internal','obturator','other'].includes(station))return {text:'Выберите станцию.',delta:null};
 const lateral=['internal','obturator'].includes(station),b=measurement(baseline,{positive:true});
 if(visibility==='absent')return {text:'Узел не определяется на сопоставимых сериях; опишите исчезновение, но не утверждайте гистологическую стерилизацию или ycN0 по одному узлу.',delta:null};
 if(visibility!=='visible')return {text:'Видимость не оценена.',delta:null};
 const n=measurement(current,{positive:true});if(n===null)return {text:'Введите текущий размер короткой оси.',delta:null};
 const delta=b===null?null:n-b;
 let text=station==='mesorectal'?(n>=5?'≥5 мм — подозрителен по практическому ориентиру; пограничные узлы при хорошем ответе оценивать с осторожностью.':'<5 мм — ниже практического порога; метастаз не исключён.'):lateral?'Для латеральных узлов после лечения ESGAR 2026 не устанавливает размерного порога. Оценить морфологию и динамику.':'Не переносить мезоректальный порог на эту станцию.';
 if(delta!==null)text+=' Динамика короткой оси: '+(delta<0?'уменьшение':delta>0?'увеличение':'без изменения')+'; сопоставьте уровень и морфологию.';
 return {text,delta};
}
export function restagingEMVI(context,score){return context==='neo'&&/^[0-4]$/.test(String(score))?(+score>=3?'ycEMVI+':'ycEMVI−'):null}
export function makeRestagingReport(v){
 const plan=responsePlan(v);if(!plan.valid)return null;
 const mr=restagingMRF(v),emvi=restagingEMVI(v.context,v.emvi),ct=['ycT1–2','ycT3','ycT4a','ycT4b'].includes(v.ct)&&plan.allowT?v.ct:null;
 const nn=restagingNode(v),nodeText=['mesorectal','internal','obturator','other'].includes(v.station)?nn.text:'Не оценены в помощнике; описать все станции и депозиты.';
 const n=measurement(v.margin);
 return 'Рестадирование после неоадъювантной терапии.\nЛоже исходной опухоли (включая фиброз): локализация, высота, длина, T2 и DWI/ADC — заполнить по исследованию.\nМР-оценка ответа: '+responseNames[v.response]+'. '+(plan.allowT?'Максимальная ycT (весь фиброзный остаток): '+(ct||'не оценена')+'.':'Подробная ycT не присваивается.')+'\n'+(v.response==='near'?'Внепросветные находки (если подозрительны): ':'')+'ycMRF: '+(mr.status||'не определена')+(mr.status&&n!==null?' (расстояние '+n+' мм)':'')+'. '+mr.text+'\nycEMVI: '+(emvi||'не оценена')+'.\nЛимфоузлы/депозиты: '+nodeText+' Итоговый ycN и уверенность — по всем узлам и депозитам, не по одному измерению.\nЗаключение: '+responseNames[v.response]+'. '+plan.text+' Решение о тактике — профильный консилиум.';
}
