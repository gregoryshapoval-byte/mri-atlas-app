import {wristLandmarks} from './wrist-landmarks.js';
const {imgs,topics}=WRIST_BONE_ATLAS, $=id=>document.getElementById(id), select=$('topic'),group=$('group');
for(const g of ['Все темы',...new Set(topics.map(t=>t.group))])group.add(new Option(g,g));
let topic=topics[0],index=0,full=false;
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+s+'</text>';
const bone=(x,y,w,h,fill='#435467',angle=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+fill+'" stroke="#b7c9db" stroke-width="2" transform="rotate('+angle+' '+(x+w/2)+' '+(y+h/2)+')"/>';
const line=(d,c='#ffbc64')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"/>';
const edema=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#d58c55" opacity=".65"/>';
function draw(k){
 const collapse=['collapse','collapse-rotation','arthritis'].includes(k),lun=['kien','kien-early','kien-sclerosis','collapse','collapse-rotation','lunate-fracture','arthritis'].includes(k);
 let s=text(160,15,'Дистально')+bone(45,24,50,48)+bone(108,24,48,53)+bone(168,24,46,53)+bone(226,29,46,45)+text(70,45,'Трапеция')+text(132,48,'Трапециев.')+text(191,48,'Головчатая')+text(249,48,'Крючковид.');
 if(k==='hamate'){
 s=text(160,15,'Аксиальная схема · локтевой отдел')+bone(100,54,88,70)+bone(164,39,23,39)+line('M163 76 l25 0')+text(142,143,'Крючковидная кость')+text(217,53,'Крючок');
 }else if(k==='triquetral'){
 s=text(160,15,'Сагиттальная схема')+text(39,42,'Тыл')+text(279,42,'Ладонь')+bone(117,65,74,65)+bone(127,22,55,32)+bone(121,147,68,39)+bone(89,91,18,15,'#ffbc64',-17)+line('M112 87 l-12 6')+edema(115,97,18,23)+text(155,100,'Трёхгранная')+text(157,169,'Полулунная');
 }else {
 s+=bone(55,81,72,76,k==='preiser'?'#d58c55':'#435467',k==='collapse-rotation'?-40:-20)+bone(138,100+(collapse?13:0),63,collapse?28:52,k==='kien-sclerosis'?'#687485':lun?'#d58c55':'#435467')+bone(213,94,58,60)+text(93,111,'Ладьевидная')+text(170,126,'Полулунная')+text(242,119,'Трёхгранная')+bone(47,166,154,27)+bone(225,166,45,27)+text(120,184,'Лучевая')+text(247,184,'Локтевая');
 if(k==='scaphoid-fracture'||k==='gap')s+=edema(88,122,27,24)+line('M61 124 l54 -14',k==='gap'?'#101820':'#ffbc64');
 if(k==='proximal-fracture')s+=edema(100,142,18,13)+line('M80 142 l37 -12');
 if(k==='radius-fracture')s+=edema(116,179,36,11)+line('M103 167 l28 24');
 if(k==='contusion')s+=edema(91,121,25,28);
 if(['viable','partial','avascular'].includes(k))s+=line('M61 124 l54 -14')+'<ellipse cx="97" cy="141" rx="20" ry="11" fill="'+(k==='viable'?'#55c9a9':k==='partial'?'#d58c55':'#30343b')+'"/>';
 if(k==='other')s+=line('M173 53 l37 11')+edema(193,58,18,15);
 if(k==='lunate-fracture')s+=line('M151 102 l37 48','#101820');
 if(k==='arthritis')s+=line('M139 155 l61 0','#ffbc64')+line('M139 100 l61 0','#ffbc64');
 if(k==='impaction')s+=edema(194,143,9,9)+edema(220,152,10,8);
 if(k==='marrow')s+=edema(161,128,14,12)+'<circle cx="193" cy="139" r="6" fill="#9bcfea"/>';
 }
 const legends={'viable':'Зелёный — условное сохранённое усиление.','partial':'Оранжевый — условное частичное усиление.','avascular':'Тёмный — условное отсутствие усиления.','gap':'Тёмная линия — сохраняющаяся щель.','collapse':'Уплощение полулунной кости.','collapse-rotation':'Уплощение и ротация ладьевидной кости.','arthritis':'Коллапс и условные зоны хондропатии.','marrow':'Оранжевым отёк, голубым очерченный кистозный очаг.','contusion':'Оранжевым отёк без линии перелома.','impaction':'Оранжевым контактная локтевая зона.','kien-early':'Изменение сигнала без деформации; рентгенограмма может быть нормальной.','kien-sclerosis':'Серым обозначен склероз без снижения высоты.','kien':'Оранжевым диффузное изменение полулунной кости.','preiser':'Оранжевым изменение ладьевидной кости.'};
 $('scheme').innerHTML=s;$('legend').textContent=(legends[k]||'Оранжевым условная зона изменения; линия — предполагаемый дефект.')+' Схема не масштабный МР-срез и не самостоятельное подтверждение диагноза.';
}
function updateOptions(){
 const g=group.value;select.replaceChildren();
 for(const t of topics.filter(t=>g==='Все темы'||t.group===g))select.add(new Option(t.title,t.id));
}
function render(){
 const f=imgs[topic.frames[index]],whole=[0,0,f.w,f.h].join(' ');
 select.value=topic.id;$('title').textContent=topic.title;$('count').textContent=(index+1)+' / '+topic.frames.length;
 $('prev').disabled=index===0;$('next').disabled=index===topic.frames.length-1;
 $('full').disabled=f.crop.join(' ')===whole;$('full').textContent=full?'Прицельный вид':'Весь кадр';$('full').setAttribute('aria-pressed',String(full));
 $('viewer').setAttribute('viewBox',full?whole:f.crop.join(' '));
 for(const [key,value] of Object.entries({href:f.src,width:f.w,height:f.h}))$('image').setAttribute(key,value);
 for(const key of ['method','caption','credit'])$(key).textContent=f[key];
 for(const key of ['scope','sign','pitfall','limit','report'])$(key).textContent=topic[key];
 const comparison=f.normal?f:topic.frames.map(id=>imgs[id]).find(n=>n.normal);
 const {series,frame}=wristLandmarks[comparison.landmark];
 $('normal').href='wrist-mri.html?'+new URLSearchParams({series,frame,landmark:comparison.landmark,boneTopic:topic.id,boneFrame:String(index)});
 $('normal').textContent=f.normal?'Этот срез нормы с метками →':'Сравнить с нужным срезом нормы →';
 $('legacy').hidden=!topic.legacy;if(topic.legacy)$('legacy').href='wrist-clinical.html#'+topic.legacy;
 draw(topic.kind);
}
function route(){const [id,i]=location.hash.slice(1).split('/');topic=topics.find(t=>t.id===id)||topics[0];index=Math.max(0,Math.min(topic.frames.length-1,Number.isInteger(Number(i))?Number(i):0));full=false;group.value='Все темы';updateOptions();render();}
function save(){history.replaceState(null,'','#'+topic.id+'/'+index);render();}
group.onchange=()=>{updateOptions();topic=topics.find(t=>t.id===select.value)||topics.find(t=>group.value==='Все темы'||t.group===group.value);index=0;full=false;save();};
select.onchange=()=>{topic=topics.find(t=>t.id===select.value)||topics[0];index=0;full=false;save();};
$('prev').onclick=()=>{if(index>0){index--;full=false;save();}};
$('next').onclick=()=>{if(index<topic.frames.length-1){index++;full=false;save();}};
$('full').onclick=()=>{full=!full;render();};
window.addEventListener('hashchange',route);route();
