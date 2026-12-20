export const stages=[
{id:'t12',name:'T1 / T2',short:'В пределах стенки',detail:'T1 — подслизистая, T2 — мышечная оболочка. На МРТ надёжно разделить их бывает трудно; для ранних опухолей полезно эндоректальное УЗИ.',depth:0},
{id:'t3a',name:'T3a',short:'Выход в мезоректум <1 мм',detail:'Измерять от наружного края мышечной оболочки до наиболее глубокой опухолевой ткани.',depth:0.5},
{id:'t3b',name:'T3b',short:'Выход в мезоректум 1–5 мм',detail:'Тонкие низкосигнальные тяжи могут быть десмоплазией; искать промежуточный опухолевый сигнал.',depth:3},
{id:'t3c',name:'T3c',short:'Выход в мезоректум >5–15 мм',detail:'Глубина экстрамуральной инвазии и расстояние до MRF — разные измерения.',depth:10},
{id:'t3d',name:'T3d',short:'Выход в мезоректум >15 мм',detail:'Не присваивать T4 только из-за большой глубины инвазии или контакта с MRF.',depth:18},
{id:'t4a',name:'T4a',short:'Инвазия висцеральной брюшины',detail:'Оценить перитонеальное отражение. Контакт с брюшиной без признаков её инвазии недостаточен.',depth:4},
{id:'t4b',name:'T4b',short:'Инвазия соседнего органа / структуры',detail:'Указать конкретную структуру и признаки инвазии. При низкой опухоли инвазия наружного сфинктера, puborectalis или levator ani — T4b.',depth:22}
];
export const protocol=[
['Sag T2 FSE HR','240 × 240','384 × 320','3 / 0','Сагиттально; весь мезоректум'],
['Ax T2 frFSE PELVIS','360 × 360','320 × 256','5 / 0','От бифуркации аорты до низа анального канала; паховые узлы'],
['Ax Obl T2 frFSE HR','200 × 200','320 × 320','3 / 0','Перпендикулярно оси кишки у опухоли'],
['Cor Obl T2 frFSE HR','200 × 200','320 × 320','3 / 0','Вдоль опухоли; низко — вдоль анального канала'],
['Ax Obl DWI + ADC','280 × 280','128 × 128','4 / 0','Как Ax Obl T2; b 50 и 900 с/мм²']
];
export function measurement(raw,{positive=false}={}){
 if(raw==null||String(raw).trim()==='')return null;
 const normalized=String(raw).trim().replace(',','.');
 if(!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(normalized))return null;
 const n=Number(normalized);return !Number.isFinite(n)||n<0||(positive&&n===0)?null:n;
}
export function mrfStatus(raw){const n=measurement(raw);return n===null?'не оценена':n<=1?'MRF+':'MRF−'}
export const mrfSources=['Опухоль','EMVI','Неровный депозит / узел с выходом за капсулу'];
export function mrfAssessment(raw,source){
 if(source==='Гладкий лимфоузел')return {status:'не оценена',reason:'Гладкий узел сам по себе не определяет MRF+. Измерьте расстояние от опухоли, EMVI или неровного депозита / узла.'};
 if(!mrfSources.includes(source))return {status:'не оценена',reason:'Укажите допустимый источник расстояния до MRF.'};
 const status=mrfStatus(raw);return {status,reason:status==='не оценена'?'Укажите корректное расстояние.':status};
}
export function t3Substage(raw){
 const n=measurement(raw,{positive:true});return n===null?null:n<1?'T3a':n<=5?'T3b':n<=15?'T3c':'T3d';
}
export function stagingConflict({ct,depth}){
 const measured=t3Substage(depth);
 if(!measured)return '';
 if(ct==='cT1–2'||ct==='cT2')return 'Для выбранной cT указана экстрамуральная инвазия. Проверьте стадию и глубину.';
 if(/^cT3[a-d]$/.test(ct)&&ct!=='c'+measured)
  return 'Выбрана '+ct+', но указанная глубина соответствует диапазону '+measured+'. Сверьте стадию и измерение.';
 return '';
}
export function report(v){
 if(stagingConflict(v))return null;
 const format=(raw,positive=false)=>{const n=measurement(raw,{positive});return n===null?'___':String(n).replace('.',',')};
 const validSource=mrfSources.includes(v.source),distance=validSource?measurement(v.mrf):null,{status}=mrfAssessment(v.mrf,v.source);
 const sourceText=validSource?v.source:v.source==='Гладкий лимфоузел'?'___ (гладкий лимфоузел не определяет MRF+)':'___';
 const emvi=['не выявлена','подозрение','выявлена'].includes(v.emvi)?v.emvi:'не оценена';
 return `МРТ прямой кишки · первичное стадирование
Нижний край от аноректального перехода: ${format(v.arj)} см; от анального края: ${format(v.height)} см (метод измерения указать). Длина: ${format(v.length,true)} мм.
Положение по окружности: ___; относительно sigmoid take-off: ${['ниже / на уровне STO','выше STO'].includes(v.sto)?v.sto:'___'}; перитонеального отражения: ___.
Глубина инвазии / cT: ${['cT1–2','cT2','cT3a','cT3b','cT3c','cT3d','cT4a','cT4b'].includes(v.ct)?v.ct:'___'}. Экстрамуральная инвазия: ${format(v.depth,true)} мм.
Минимум до MRF: ${format(distance)} мм; источник ближайшей ткани: ${sourceText}; ${status}.
EMVI: ${emvi}${/^[0-4]$/.test(String(v.emviGrade))?' (балл '+v.emviGrade+')':''}. Опухолевые депозиты: ___; связь с венами: ___.
Мезоректальные и латеральные узлы: ___; локализация, короткая ось и морфология: ___. cN / уверенность: ${({cN0:'cN0 — уверенно отрицательная',possible:'возможное cN+','cN+':'cN+ — уверенно положительная'})[v.cn]||'___'}. Нерегионарные узлы: ___ (станция, сторона, короткая ось, морфология).
Анальный канал: уровень и окружность ___. Внутренний сфинктер: ___. Межсфинктерное пространство: ___. Наружный сфинктер: ___. Лобково-прямокишечная мышца и леватор: ___. Соседние органы / структуры: ___.
Заключение: ${['cT1–2','cT2','cT3a','cT3b','cT3c','cT3d','cT4a','cT4b'].includes(v.ct)?v.ct:'cT___'}, ${({cN0:'cN0',possible:'возможное cN+','cN+':'cN+'})[v.cn]||'cN___'}, MRF: ${status}, EMVI: ${emvi}. Дистанционное стадирование — по соответствующим исследованиям.`;
}
