import {palette} from './visual-links.js';
const start='<svg class="scheme" viewBox="0 0 360 230" role="img" aria-label="Оригинальная условная анатомическая схема" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="230" rx="10" fill="#101b28"/>';
const end='</svg>';
const text=(x,y,t,anchor='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+t+'</text>';
const line=(d,color='#80c5c5',width=6,dash='')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const bone=d=>'<path class="bone" d="'+d+'"/>';
const red=palette.defect, blue='#8ecdf6', teal=palette.main, gold=palette.secondary;
function ac(kind){
 const hurt=['sprain','ac-tear','attachment'].includes(kind), cc=kind.startsWith('cc');
 let s=bone('M22 50 H163 V79 H22Z')+bone('M183 50 H336 V79 H183Z')+bone('M188 165 Q217 137 264 153 L278 173 Q224 182 188 165Z');
 s+=text(22,34,'Акромион')+text(336,34,'Дистальная ключица','end')+text(234,197,'Клювовидный отросток','middle');
 const acColor=hurt?red:teal;
 s+=line('M151 46 L'+(kind==='attachment'?166:kind==='ac-tear'?166:194)+' 46',acColor,kind==='sprain'?9:5);
 if(kind==='ac-tear'||kind==='attachment')s+=line('M185 46 L196 46',red,5);
 else s+=line('M153 84 L193 84',acColor,5);
 s+=text(173,108,'АКС','middle');
 s+=line('M219 79 L231 151',kind==='cc-tear'||kind==='cc-partial'?red:teal,8,kind==='cc-tear'?'22 22':'');
 s+=line('M282 79 L251 154',kind==='cc-tear'?red:gold,8,kind==='cc-tear'?'23 24':'');
 if(kind==='cc-partial')s+=line('M225 104 L229 119',red,10,'3 6');
 s+=text(26,132,'Трапециевидная')+line('M135 129 L216 116',teal,1.4)+text(334,130,'Коническая','end')+line('M292 134 L264 120',gold,1.4);
 if(kind==='osteo')s+=line('M184 53 L185 75',red,8,'3 5')+text(175,217,'Резорбция дистальной ключицы','middle');
 else if(kind==='ac-inflammatory'||kind==='ac-septic'){
  s+='<ellipse cx="173" cy="64" rx="26" ry="30" fill="'+red+'" opacity=".35"/>'+line('M160 54 L161 72 M184 54 L185 72',red,7,'3 5');
  s+=line('M151 42 Q173 22 195 42',red,5)+text(173,120,'Синовит / эрозии','middle');
  if(kind==='ac-septic')s+='<ellipse cx="118" cy="88" rx="27" ry="11" fill="'+blue+'" stroke="'+red+'" stroke-width="3"/>'+text(180,217,'Коллекция / распространение','middle');
  else s+=text(180,217,'Паннус и краевые эрозии','middle');
 }
 else if(kind==='oa')s+='<path d="M183 76 L166 102 L203 79Z" fill="'+red+'"/>'+text(180,217,'Остеофит / ремоделирование','middle');
 else s+=text(180,217,cc?'КК-связки: раздельная оценка':'Капсульно-связочный комплекс','middle');
 return s;
}
function capsule(kind){
 const abnormal=kind==='axillary'||kind==='anterior'||kind==='hagl'||kind==='interval';
 let s=bone('M41 54 Q106 78 100 171 L41 191Z')+'<circle class="bone" cx="236" cy="124" r="68"/>'+bone('M142 27 Q189 17 211 33 L203 47 H143Z');
 s+=text(9,44,'Гленоид')+text(171,17,'Клювовидный','middle')+text(241,128,'Головка','middle');
 s+=line('M100 81 Q133 45 183 60',kind==='interval'?red:teal,kind==='interval'?11:5);
 s+=line('M100 151 Q129 209 193 186',kind==='axillary'||kind==='anterior'||kind==='hagl'?red:teal,kind==='axillary'?13:6,kind==='hagl'?'37 15':'');
 s+=text(16,209,'Аксиллярный карман')+line('M134 194 L146 181',teal,1.5);
 if(kind==='interval'||kind==='mimic'){
  s+='<path d="M157 46 L198 48 L177 77Z" fill="'+(kind==='interval'?red:gold)+'" opacity=".85"/>'+text(18,105,'Жир интервала')+line('M124 103 L171 66',gold,1.5);
  if(kind==='mimic')s+=line('M121 111 L146 111 M165 111 L184 111',red,9)+text(123,148,'Дефект подлопаточного');
 }else if(kind==='hagl')s+=text(207,209,'Отрыв HAGL');
 else s+=text(180,222,abnormal?'Утолщение / отёк капсулы':'Контроль капсулы','middle');
 return s;
}
function bursa(kind){
 let s=bone('M48 32 H300 V51 H48Z')+bone('M37 99 Q90 111 80 176 L37 189Z')+'<circle class="bone" cx="238" cy="142" r="58"/>'+bone('M108 74 L166 65 L174 85 L118 92Z');
 s+=line('M70 85 Q145 49 246 76',teal,11)+line('M89 132 Q142 115 188 123',gold,11);
 s+=text(48,24,'Акромион')+text(238,146,'Головка','middle')+text(12,200,'Гленоид')+text(9,61,'Манжета');
 const paths={sas:'M79 65 Q161 47 272 65',subcoracoid:'M122 96 Q150 90 174 108',subscap:'M91 144 Q139 150 167 132',recess:'M84 167 Q113 207 196 186 M291 98 L294 166'};
 s+=line(paths[kind],blue,10);
 const names={sas:'Между манжетой и дельтовидной',subcoracoid:'Кпереди от подлопаточного',subscap:'Позади подлопаточного · заворот',recess:'Заворот и влагалище бицепса'};
 s+=text(180,218,names[kind],'middle')+text(180,98,'Клювовидный','middle');
 if(kind==='subcoracoid'||kind==='subscap')s+=text(12,119,'Подлопаточное');
 return s;
}
export const rockwood=[
 ['I','Отёк связок АКС без смещения; КК-связки сохранены.','Обычное КК-расстояние.',0],
 ['II','Повреждение/разрыв АКС, КК-комплекс растянут, без полного разрыва.','Увеличение КК-расстояния до 25%.',7],
 ['III','Разрыв АКС и КК-связок, ключица выше акромиона.','Увеличение >25–100%.',20],
 ['IV','Заднее смещение дистальной ключицы.','КК-расстояние может быть нормальным; нужна оценка заднего смещения.',0],
 ['V','Выраженное краниальное смещение, повреждение фасции.','Увеличение >100–300%.',43],
 ['VI','Нижний вывих (подакромиальный или подклювовидный).','Ключица смещена книзу.',-75]
];
export function rockDiagram(i){
 const row=rockwood[i],dy=row[3], top=65-dy;
 let s=bone('M15 65 H159 V87 H15Z')+bone('M187 '+top+' H338 V'+(top+22)+' H187Z')+bone('M182 153 Q218 137 261 153 L269 173 H182Z');
 s+=text(15,55,'Акромион')+text(336,Math.max(14,top-8),'Ключица','end');
 s+=line('M153 62 L'+(i===0?190:163)+' '+(i===0?62:62),i===0?red:teal,5);
 if(i>0)s+=line('M185 '+(top-3)+' L195 '+(top-3),red,5);
 if(i===5)s+=line('M214 '+(top+22)+' L227 173',red,5,'8 12');
 else s+=line('M215 '+(top+22)+' L224 151',i<2?teal:red,6,i>1?'13 15':'')+line('M280 '+(top+22)+' L247 153',i<2?gold:red,6,i>1?'13 15':'');
 if(i===3)s+=text(180,113,'Заднее смещение · вне плоскости','middle')+line('M192 110 L228 88',red,3);
 s+=text(180,196,'Тип '+row[0]+' · условный вид','middle')+text(180,217,'Не измерять на схеме','middle');
 return start+s+end;
}
export function scheme(kind){
 if(kind==='capsule-base')return start+capsule(kind)+end;
 if(kind==='rockwood')return rockDiagram(0);
 if(['sas','subcoracoid','subscap','recess'].includes(kind))return start+bursa(kind)+end;
 if(['axillary','interval','anterior','mimic','hagl'].includes(kind))return start+capsule(kind)+end;
 return start+ac(kind)+end;
}
