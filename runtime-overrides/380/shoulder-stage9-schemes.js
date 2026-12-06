// Original simplified anatomical diagrams; not masks or annotations of clinical images.
const base='<svg class="scheme" viewBox="0 0 360 235" role="img" aria-label="Условная схема после операции" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="235" rx="10" fill="#101b28"/>';
const red='#ef9185',gold='#e5be70',blue='#8ecdf6',teal='#84cbc9',gray='#91a9ba';
const label=(x,y,t,a='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+t+'</text>';
const line=(d,c=teal,w=5,dash='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const bone=d=>'<path class="bone" d="'+d+'"/>';
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const finish=s=>base+s+'</svg>';
const cuffBase=()=>bone('M20 95 Q79 88 88 124 L79 186 L20 199Z')+bone('M179 93 Q228 58 270 97 Q316 138 273 182 L282 224 H233 L221 184 Q171 171 165 132 Q162 108 179 93Z')+bone('M98 40 Q208 17 309 43 L305 62 L99 62Z')+label(100,33,'Акромион')+label(19,83,'Гленоид')+label(244,158,'Головка','middle');
function anchor(x,y,c=gray){return line('M'+x+' '+y+' l-10 16',c,5)+line('M'+(x-4)+' '+(y+5)+' l8 4',c,2)}
const captions={'sugaya-i':'I · интактное сухожилие','sugaya-ii':'II · локальный высокий сигнал','sugaya-iii':'III · непрерывное истончение','sugaya-iv':'IV · малая сквозная щель','sugaya-v':'V · крупный сквозной дефект',intact:'Непрерывный шов',debridement:'Гладкая выемка после дебридмента',retear:'Дефект и ретракция культи',scar:'Рубец в зоне дефекта','arthro-cleft':'Тонкая щель после шва','arthro-retear':'Прерывание сухожилия',muscle:'Жировая инфильтрация и атрофия',artifact:'Артефакт вокруг анкера',hardware:'Смещение фиксатора / жидкость',infection:'Выпот и периартикулярная коллекция'};
function cuff(id){
 let s=cuffBase(),w=12,d='M63 93 Q137 49 196 75 Q235 77 267 99';
 s+=anchor(267,103)+anchor(248,103);
 if(id==='sugaya-iii')w=5;
 if(['sugaya-iv','arthro-cleft'].includes(id))d='M63 93 Q137 49 196 75 Q216 77 236 85 M245 89 L267 99';
 if(['sugaya-v','retear','scar','arthro-retear','muscle'].includes(id))d='M63 93 Q111 55 159 71 M255 94 L267 99';
 s+=line(d,gold,w);
 if(id==='sugaya-ii')s+=line('M203 78 L224 82',blue,4);
 if(id==='debridement')s+=line('M210 87 Q219 92 236 90','#101b28',4);
 if(['sugaya-iv','arthro-cleft'].includes(id))s+=line('M236 85 L245 89',blue,4);
 if(['sugaya-v','retear','arthro-retear','muscle'].includes(id))s+=line('M164 70 Q210 69 248 92',blue,7,'4 7');
 if(id==='scar')s+=line('M163 70 Q207 75 250 92','#c2a8a0',9,'3 5');
 if(id==='muscle')s+='<ellipse cx="91" cy="78" rx="38" ry="14" fill="#aa9280"/>'+[66,84,102].map(x=>line('M'+x+' 67 l10 19','#ffedc1',2)).join('');
 if(id==='artifact')s+=dot(260,102,20,'#0c1118')+line('M271 88 L276 58',gray,1.5)+label(276,53,'Артефакт','middle');
 if(id==='hardware')s+=dot(263,112,13,blue)+anchor(284,74,red)+label(321,64,'Миграция','end');
 if(id==='infection')s+=line('M90 164 Q126 218 209 189',red,11)+dot(314,137,13,blue)+label(314,115,'Коллекция','middle');
 s+=label(49,56,'Надостное')+label(180,228,captions[id],'middle');
 return finish(s);
}
const labTitles={'slap-intact':'Верхняя губа · шов и малая гладкая щель','slap-retear':'Верхняя губа · неровный отрыв','bankart-intact':'Передненижняя губа · восстановлена','bankart-retear':'Передненижняя губа · несостоятельность'};
function labrum(id){
 let sup=id.startsWith('slap'),failed=id.endsWith('retear');
 let s=bone('M31 48 Q114 63 109 117 Q114 167 31 182Z')+bone('M210 50 Q287 40 312 120 Q299 195 210 188 Q147 176 145 120 Q149 70 210 50Z')+line('M111 73 Q124 119 111 159',teal,4)+label(25,38,'Гленоид')+label(233,124,'Головка','middle');
 const pos=sup?72:158;
 if(failed){s+=line('M112 '+pos+' L137 '+(pos+(sup?12:-12)),blue,7)+bone('M140 '+(pos-10)+' L160 '+pos+' L140 '+(pos+11)+'Z')+line('M128 '+(pos-12)+' L138 '+(pos-4),red,3);}
 else{s+='<path d="M109 '+(pos-13)+' Q139 '+(pos-13)+' 135 '+pos+' Q128 '+(pos+15)+' 109 '+(pos+10)+'Z" fill="'+gold+'" stroke="#f4dab2" stroke-width="1.5"/>'+anchor(108,pos)+line('M104 '+(pos-6)+' L125 '+pos,gray,2);if(sup)s+=line('M108 '+(pos-8)+' L115 '+(pos-5),blue,2);}
 s+=label(14,213,sup?'Верхняя губа':'Передненижняя губа')+label(180,231,labTitles[id],'middle');
 return finish(s);
}
function biceps(id){
 let s=bone('M137 45 Q192 15 248 58 Q276 100 230 132 L240 214 H181 L177 135 Q136 114 131 82Z')+bone('M34 28 Q94 25 98 104 L35 118Z')+label(19,20,'Гленоид')+label(239,84,'Головка','middle')+line('M101 50 Q145 20 183 54',gray,3,'5 6');
 if(id==='tenotomy'){s+=line('M184 156 Q180 182 195 209',gold,8)+label(15,179,'Дистальная культя')+line('M124 176 L182 174',teal,1.5);}
 else {s+=line('M174 119 L185 177 L194 206',gold,8)+anchor(id==='tenodesis-failure'?149:182,150,id==='tenodesis-failure'?red:gray)+label(10,154,id==='tenodesis-failure'?'Винт смещён':'Новая фиксация')+line('M115 151 L'+(id==='tenodesis-failure'?148:182)+' 150',teal,1.5);}
 s+=label(180,227,'Длинная головка бицепса · условный вид','middle');return finish(s);
}
function lat(id){
 const failure=id==='latarjet-failure';
 let s=bone('M24 48 Q110 19 149 79 L148 160 Q99 208 24 184Z')+bone('M229 53 Q308 51 321 118 Q310 188 229 183 Q178 166 174 120 Q180 76 229 53Z')+label(35,34,'Гленоид')+label(254,126,'Головка','middle');
 s+='<path d="M111 145 L'+(failure?143:150)+' 143 L'+(failure?152:164)+' 185 L121 202Z" fill="'+(failure?'#526779':gold)+'" stroke="#e4d1b6" stroke-width="2" '+(failure?'stroke-dasharray="5 4"':'')+'/>';
 s+=line('M141 169 L83 131',gray,6)+line('M146 185 L90 152',gray,6);
 if(failure)s+=line('M106 153 L121 187',red,4,'4 4');
 s+=label(17,216,failure?'Остеолиз / щель':'Костный блок')+label(180,233,failure?'Несращение · оценка на КТ':'Latarjet · блок у передненижнего края','middle');
 return finish(s);
}
export function scheme(id){
 if(id in labTitles)return labrum(id);
 if(['tenodesis','tenotomy','tenodesis-failure'].includes(id))return biceps(id);
 if(['latarjet','latarjet-failure'].includes(id))return lat(id);
 return cuff(id);
}
