// Conservative teaching helper: only unambiguous consensus combinations.
// It is not a replacement for assessing the source MRI or the full VI-RADS algorithm.
export function viRadsPattern({sc,dw,ce,context,adequate,sameLesion}){
 if(context!=='primary')return {category:null,reason:'Стандартная первичная VI-RADS здесь неприменима: уточните клинический контекст.'};
 if(!adequate||!sameLesion)return {category:null,reason:'Не подтверждены достаточное качество всех серий и оценка одного очага.'};
 const [s,d,c]=[sc,dw,ce].map(Number);
 if(![s,d,c].every(v=>Number.isInteger(v)&&v>=1&&v<=5))return {category:null,reason:'Укажите три отдельные категории; отсутствующую серию не заменяйте баллом.'};
 let category=null;
 if(s===1&&d===1&&c===1)category=1;
 else if([2,3].includes(s)&&d===2&&c===2)category=2;
 else if(s===3&&[2,3].includes(d)&&[2,3].includes(c)&&(d===3||c===3))category=3;
 else if(s===5&&[4,5].includes(d)&&[4,5].includes(c)&&(d===5||c===5))category=5;
 else if([3,4,5].includes(s)&&[3,4].includes(d)&&[3,4].includes(c)&&(d===4||c===4))category=4;
 return category?{category,reason:'Сочетание соответствует одному из однозначных учебных вариантов исходного консенсуса. Не равно гистологической стадии.'}:{category:null,reason:'Сочетание не входит в однозначные варианты помощника. Пересмотрите основание, сопоставление серий и качество; при диагностической ДВИ учитывайте её ведущую роль. Не усредняйте баллы.'};
}
