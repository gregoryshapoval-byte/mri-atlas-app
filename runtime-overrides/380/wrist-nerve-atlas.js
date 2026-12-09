import {wristLandmarks} from './wrist-landmarks.js';
const {imgs,topics}=WRIST_NERVE_ATLAS, $=id=>document.getElementById(id), select=$('topic'),group=$('group');
for(const g of ['Все темы',...new Set(topics.map(t=>t.group))])group.add(new Option(g,g));
let topic=topics[0],index=0,full=false;
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+s+'</text>';
const circle=(x,y,r,fill,stroke='#b7c9db')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const path=(d,c='#60dac6',w=6)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
function draw(k){
 const rad=k==='radial', med=k.startsWith('median'),zone=k.startsWith('zone');
 let s='',legend='';
 if(['thenar-edema','thenar-fat','ulnar-denervation'].includes(k)){
 const ul=k==='ulnar-denervation',fat=k==='thenar-fat';
 s=text(160,15,'Условная карта мышц ладони')+'<path d="M80 170 V75 Q80 48 108 64 L112 25 Q123 10 135 25 L143 58 L155 22 Q168 9 181 22 L190 62 L205 34 Q220 23 230 37 L235 75 L250 58 Q264 52 270 70 L252 148 Q241 178 213 181 H105 Z" fill="#253948" stroke="#b7c9db" stroke-width="2"/>';
 s+='<ellipse cx="103" cy="121" rx="17" ry="37" fill="'+(ul?'#506477':fat?'#ddc69a':'#ff9b67')+'"/><ellipse cx="235" cy="120" rx="15" ry="37" fill="'+(ul?'#ff9b67':'#506477')+'"/>';
 for(let i=0;i<3;i++)s+='<ellipse cx="'+(148+i*23)+'" cy="105" rx="8" ry="31" fill="'+(ul?'#ff9b67':'#506477')+'"/>';
 s+=text(83,190,'Тенар')+text(168,151,'Межкостные')+text(248,190,'Гипотенар');
 legend=ul?'Условно выделены межкостные и гипотенар; гипотенар не обязательно вовлечён при дистальном поражении глубокой ветви. Приводящая мышца большого пальца также относится к локтевой иннервации.':fat?'Светлым показано условное жировое замещение мышц срединного бассейна тенара; оценивать T1 и объём.':'Оранжевым показан условный паттерн отёка мышц тенара в бассейне срединного нерва. Не вся мышечная масса тенара относится к одной иннервации.';
 }else if(rad){
 s=text(160,15,'Проксимально')+text(160,190,'Дистально')+path('M112 25 Q109 70 79 155','#60dac6',20)+path('M151 25 Q151 76 190 169','#60dac6',17)+path('M169 24 Q127 70 139 105 Q145 142 221 173','#ffcf64',5)+text(60,48,'Плечелучевая')+text(231,115,'I канал')+text(228,151,'Чувствительная ветвь');
 legend='Условный продольный вид: жёлтым — поверхностная ветвь лучевого нерва над I каналом. Точное положение индивидуально; схема не показывает доказанный дефект.';
 }else if(med){
 s=text(160,18,'Ладонно')+'<ellipse class="bone" cx="66" cy="121" rx="42" ry="37"/><ellipse class="bone" cx="256" cy="121" rx="41" ry="37"/>'+text(66,123,'Лучевой край')+text(256,123,'Локтевой край')+path('M64 74 Q159 48 255 74','#ba9af7',5);
 for(let i=0;i<9;i++)s+=circle(112+i%5*23,109+Math.floor(i/5)*24,8,'#60dac6');
 s+=k==='median-variant'?circle(143,78,9,'#ffcf64')+circle(177,78,9,'#ffcf64')+circle(160,78,5,'#ff7474'): '<ellipse cx="160" cy="77" rx="'+(k==='median-comp'?22:15)+'" ry="'+(k==='median-comp'?5:11)+'" fill="#ffcf64"/>';
 s+=text(160,50,'Удерживатель сгибателей')+text(160,174,'Сухожилия сгибателей');
 legend='Жёлтый — срединный нерв под удерживателем (фиолетовый), бирюзовые — сухожилия. '+(k==='median-comp'?'Условно показано уплощение; оценивать весь ход и калибр.':k==='median-variant'?'Два ствола и возможная артерия (красный) — условный вариант.':'Нормальная топография, не масштабный срез.');
 }else{
 s=text(160,15,'Проксимально')+text(160,194,'Дистально')+'<ellipse class="bone" cx="66" cy="61" rx="35" ry="23"/><ellipse class="bone" cx="75" cy="124" rx="30" ry="20"/>'+text(66,63,'Гороховидная')+text(75,126,'Крючок')+path('M154 28 V88',k==='zone1'?'#ff9b67':'#ffcf64',8)+path('M154 88 Q115 111 122 165',k==='zone2'?'#ff9b67':'#ffcf64',7)+path('M154 88 Q221 115 234 166',k==='zone3'?'#ff9b67':'#ffcf64',7)+path('M175 28 V86 Q204 107 253 159','#ff7474',4)+text(205,44,'Зона 1')+text(98,181,'Зона 2 · моторная')+text(239,181,'Зона 3 · чувствительная');
 legend='Условная карта деления локтевого нерва (жёлтый); артерия красным. '+(zone?'Оранжевым выделена выбранная зона.':'Три зоны: общий ствол, глубокая и поверхностная ветви.')+' Не масштабный МР-срез.';
 }
 if(rad||(!med&&!['thenar-edema','thenar-fat','ulnar-denervation'].includes(k)))s='<g class="wrist-distal-up" transform="translate(0 200) scale(1 -1)">'+s+'</g>';
 $('scheme').innerHTML=s;$('legend').textContent=legend;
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
 $('normal').href='wrist-mri.html?'+new URLSearchParams({series,frame,landmark:comparison.landmark,nerveTopic:topic.id,nerveFrame:String(index)});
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
