// Original teaching schematics. Not patient-specific segmentations.
const base='<svg class="scheme" viewBox="0 0 360 240" role="img" aria-label="Условная схема" xmlns="http://www.w3.org/2000/svg"><rect width="360" height="240" rx="10" fill="#101b28"/>';
const label=(x,y,t,anchor='start')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+anchor+'">'+t+'</text>';
const line=(d,c='#84cbc9',w=5,dash='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" '+(dash?'stroke-dasharray="'+dash+'"':'')+'/>';
const red='#ef9185',gold='#e5be70',blue='#8ecdf6',teal='#84cbc9';
const bone=d=>'<path class="bone" d="'+d+'"/>';
const joint=()=>bone('M34 53 Q106 60 104 116 Q108 163 34 180Z')+bone('M202 45 Q270 40 289 101 Q306 157 245 181 L260 220 H205 L205 181 Q147 159 143 112 Q140 66 202 45Z')+line('M105 65 Q123 112 104 163',teal,6)+line('M181 56 Q132 80 142 126 Q147 151 181 169',teal,6)+label(18,44,'Гленоид')+label(248,108,'Головка','middle');
const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
const titles={oa:'Диффузное истончение хряща · остеофиты',cartilage:'Локальный дефект хряща и губы',osteochondral:'Хрящ и субхондральная пластинка',fracture:'Линия перелома большого бугорка',on:'Субхондральный сегмент',loose:'Свободные тела в завороте',effusion:'Жидкость в нижнем завороте',ra:'Синовия и краевые эрозии',septic:'Синовит и периартикулярный отёк',cppd:'Кальцинаты · реактивный бурсит',tgct:'Узловая синовиальная пролиферация',bicepsfluid:'Жидкость во влагалище бицепса',bony:'Костный дефект края гленоида'};
export const cruess=[
 ['I','Изменения на МРТ при нормальной рентгенограмме.'],
 ['II','Склероз/кистозная перестройка без коллапса.'],
 ['III','Субхондральный перелом, начальная деформация.'],
 ['IV','Выраженный коллапс головки.'],
 ['V','Вторичные артрозные изменения с вовлечением гленоида.']
];
export function cruessScheme(i){
 const outline=i<2?'M130 130 Q128 53 221 49 Q300 60 296 135 L259 176 H180Z':i===2?'M130 130 Q130 76 171 62 L209 73 Q278 44 296 135 L259 176 H180Z':'M130 130 Q138 90 174 92 L209 103 Q275 66 296 135 L259 176 H180Z';
 let s=bone('M29 47 Q104 65 105 116 Q100 162 29 180Z')+bone(outline)+line('M147 119 Q142 77 191 75 Q246 64 268 109',gold,3,'7 3');
 if(i>=2)s+=line('M155 92 Q194 106 241 86',red,4);
 if(i===4)s+=line('M101 76 Q118 119 96 158',red,9,'10 9')+bone('M100 160 L132 182 L98 174Z');
 return base+s+label(20,29,'Cruess '+cruess[i][0])+label(180,216,'Схема стадии · не МР-срез','middle')+'</svg>';
}
const nerveNames={proximal:'Надлопаточная вырезка',distal:'Спиногленоидальная вырезка',axillary:'Подмышечный нерв',mrn:'Ход подмышечного нерва',plexus:'Разные нервные территории'};
const muscleNames=['Надостная','Подостная','Малая круглая','Дельтовидная'];
function nerve(id){
 const map={proximal:[0,1],distal:[1],axillary:[2,3],mrn:[],plexus:[0,3]};
 let s=bone('M40 35 L185 64 L145 190 L40 162Z')+bone('M258 57 Q310 67 304 114 L281 184 H257 L242 112Z');
 const shapes=['M49 43 Q107 22 175 60 L152 79 H49Z','M48 85 L156 76 L139 131 L51 149Z','M62 157 L137 137 L151 155 L74 180Z','M222 62 Q269 34 305 67 L331 148 L308 182 L284 113Z'];
 shapes.forEach((d,i)=>{s+='<path d="'+d+'" fill="'+(map[id].includes(i)?red:'#446477')+'" stroke="#b8ced9" stroke-width="1.5"/>';});
 s+=line('M166 30 L181 63 L162 83 L153 120',gold,4)+line('M235 91 Q229 128 269 144',gold,4);
 if(id==='proximal')s+=dot(181,63,7,red);if(id==='distal')s+=dot(162,83,7,red);if(id==='axillary'||id==='mrn')s+=dot(239,121,7,id==='axillary'?red:gold);
 s+=label(56,62,muscleNames[0])+label(54,113,muscleNames[1])+label(64,168,muscleNames[2])+label(312,92,'Дельта','middle')+label(180,208,nerveNames[id],'middle')+label(180,227,id==='mrn'?'Жёлтый — ход нерва':'Красный — возможная зона денервации','middle');
 return s;
}
export function scheme(id){
 if(id in nerveNames)return base+nerve(id)+'</svg>';
 if(id==='on')return cruessScheme(0);
 let s=joint();
 switch(id){
 case 'oa':s+=line('M109 91 Q115 119 107 145',red,6,'5 7')+line('M143 93 Q139 119 150 144',red,6,'5 7')+bone('M180 167 L163 194 L205 181Z')+dot(167,122,7,blue);break;
 case 'cartilage':s+=line('M112 110 Q115 122 110 135',red,8)+bone('M104 148 L128 167 L101 168Z');break;
 case 'osteochondral':s+=line('M148 81 Q139 96 142 111',red,8)+line('M159 83 Q150 95 153 109',gold,3)+dot(166,101,8,blue);break;
 case 'fracture':s+=line('M277 71 L260 96 L284 120',red,5)+line('M274 62 L248 98',gold,2,'4 5');break;
 case 'loose':s+=line('M104 170 Q150 199 201 184',blue,5)+dot(130,179,7,gold)+dot(151,183,6,gold)+dot(175,178,8,gold);break;
 case 'effusion':s+=line('M106 170 Q151 211 201 183',blue,12);break;
 case 'ra':s+=line('M104 170 Q151 204 201 182',red,12)+dot(167,159,9,red);break;
 case 'septic':s+=line('M106 170 Q151 211 201 183',red,14)+line('M99 181 Q147 221 210 194',blue,8,'5 8');break;
 case 'cppd':s+=line('M163 46 Q208 18 250 36',blue,9)+dot(208,39,8,gold);break;
 case 'tgct':s+=line('M106 170 Q151 203 201 183',blue,7)+[125,148,175].map(x=>dot(x,180,10,'#a28b70')).join('');break;
 case 'bicepsfluid':s+=line('M293 91 L298 171',blue,15)+line('M293 91 L298 171',gold,5);break;
 case 'bony':s+=line('M102 141 L97 166',red,7)+bone('M108 176 L122 169 L124 185Z');break;
 }
 return base+s+label(180,233,titles[id],'middle')+'</svg>';
}
