import {labelModes,mark as bindShape,focusView,switcher,palette} from './visual-links.js';
import {wristLandmarks} from './wrist-landmarks.js';
import {levels,sites} from './wrist-nerve-levels.js';
const {imgs,topics}=WRIST_NERVE_ATLAS, $=id=>document.getElementById(id), select=$('topic'),group=$('group');
for(const g of ['Все темы',...new Set(topics.map(t=>t.group))])group.add(new Option(g,g));
let topic=topics[0],index=0,full=false;
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+s+'</text>';
const circle=(x,y,r,fill,stroke='#b7c9db')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const path=(d,c='#60dac6',w=6)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const routes={trunk:12,deep:16,surface:16,median:11,radial:4};
let picked;
function jump(key){
 if(!levels[n].some(line=>line[0]===key))n=routes[key];
 picked=key;reference(true);focusView($('reference'),sites[key][0]);
}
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
 const scheme=$('scheme');
 scheme.innerHTML=s;$('legend').textContent=legend;
 const pair=(node,key)=>{
  if(!node)return;
  node.dataset.zone=key;
  bindShape(node,sites[key][1]+' · открыть срез нормы',()=>jump(key));
 };
 if(zone||k==='guyon'){
  const paths=scheme.querySelectorAll('path');
  ['trunk','deep','surface'].forEach((key,i)=>{
   const line=paths[i],color=sites[key][0];
   line.setAttribute('stroke',color);pair(line,key);
   const name=scheme.querySelectorAll('text')[4+i];
   if(name){name.style.fill=color;pair(name,key)}
  });
  $('legend').textContent='Выберите зону на схеме для перехода к срезу нормы. Цвета зон соответствуют полям на срезе. Красным показана артерия.';
 }else if(med||rad){
  const key=med?'median':'radial';
  for(const node of scheme.querySelectorAll('[fill="#ffcf64"],[stroke="#ffcf64"]')){
   node.setAttribute(node.getAttribute('fill')==='#ffcf64'?'fill':'stroke',palette.nerve);pair(node,key);
  }
 }

}
function updateOptions(){
 const g=group.value;select.replaceChildren();
 for(const t of topics.filter(t=>g==='Все темы'||t.group===g))select.add(new Option(t.title,t.id));
}
const patterns={
 median:'Киста под удерживателем сгибателей может сдавить срединный нерв. Сравните его калибр у входа и у крючка. На кисти проверьте короткую мышцу, отводящую большой палец, и мышцу, противопоставляющую большой палец. Межкостные обычно сохранны.',
 trunk:'Киста у гороховидной кости до деления нерва может затронуть обе ветви. Ищите изменения гипотенара, межкостных и приводящей мышцы большого пальца. Возможны парестезии мизинца и локтевой половины IV пальца со стороны ладони.',
 deep:'Киста у крючка, вдоль глубокой ветви, может вызвать денервацию межкостных и приводящей мышцы большого пальца при сохранной чувствительности. Дистальнее отхождения ветвей к гипотенару его мышцы могут быть сохранны.',
 surface:'Киста в поверхностной части канала после деления может затронуть чувствительную ветвь. Ожидаются ладонные парестезии V и локтевой половины IV пальца. Денервация межкостных и приводящей мышцы большого пальца требует поиска другого уровня.',
 radial:'Проследите подкожную клетчатку у лучевого края над I каналом разгибателей. Парестезии на тыльно-лучевой поверхности кисти без мышечной денервации соответствуют чувствительной ветви. Саму ветвь здесь уверенно не выделить.'
};
const bone={11:[271,367,'Ладьевидная кость',477,302,'Гороховидная кость'],12:[256,355,'Ладьевидная кость',473,293,'Гороховидная кость'],16:[215,300,'Кость-трапеция',427,281,'Крючок крючковидной кости']};
const names={4:'Предплечье',9:'Запястье',11:'Вход',12:'Гороховидная',16:'Крючок'};
const landmarks={4:'nerve-radial-4',9:'nerve-radial-9',11:'median-inlet',12:'nerves',16:'guyon-outlet'};
let current,n,t1=false,expanded=false;
function reference(reveal=false){
 const k=topic.kind,rad=k==='radial',med=k.startsWith('median')||k.startsWith('thenar');
 const site=rad?'radial':med?'median':k==='zone3'?'surface':k==='zone1'||k==='guyon'?'trunk':'deep';
 const frames=rad?[4,9]:[11,12,16];
 if(current!==topic.id){picked=null;current=topic.id;n=rad?4:med?11:site==='trunk'?12:16;expanded=false}
 $('levels').innerHTML=frames.map(i=>'<button data-n="'+i+'" aria-pressed="'+(i===n)+'">'+names[i]+'</button>').join('');
 $('levels').onclick=e=>{if(e.target.dataset.n){n=Number(e.target.dataset.n);reference()}};
 const v=$('reference'),box=expanded?'0 0 640 670':rad?(n===4?'60 228 252 189':'50 210 244 183'):n===16?'173 142 336 252':'195 158 340 255';
 v.setAttribute('viewBox',box);
 const src='wrist-images/'+(t1?'t1':'pd')+'-ax-'+String(n).padStart(3,'0')+'.jpg';
 let svg='<image href="'+src+'" width="640" height="670"/>',legend='';
 function mark(x,y,a,b,num,color,label){
  svg+=path('M'+x+' '+y+' L'+a+' '+b,color,1.8)+circle(a,b,11,color,'#071d25')+'<text x="'+a+'" y="'+(b+5)+'" text-anchor="middle" style="fill:#071d25;font:bold 14px sans-serif">'+num+'</text>';
  legend+='<div><b style="background:'+color+'">'+num+'</b> '+label+'</div>';
 }
 {
  levels[n].forEach(([key,id,x,y,shape],i)=>{
   const [c,title,note]=sites[key];
   svg+='<g data-site="'+key+'"><polygon points="'+shape+'" fill="'+c+'" fill-opacity=".22" stroke="'+c+'" stroke-width="'+(site===key?3:1.6)+'"/>';
   const [a,b]=rad?[x+56,y-48]:key==='median'?[x-26,y-52]:key==='deep'?[484,288]:[x+20,y-52];
   mark(x,y,a,b,i+1,c,title+' · '+note);
   svg+=circle(x,y,6,'none',palette.nerve)+'</g>';
  });
  if(rad){
   mark(n===4?184:179,n===4?348:311,265,330,2,'#e1ebff','Сухожилие длинной мышцы, отводящей большой палец');
   mark(n===4?184:169,n===4?371:327,245,371,3,'#e1ebff','Сухожилие короткого разгибателя большого пальца');
  }
  if(bone[n]){
   const [x,y,l,u,w,r]=bone[n],i=levels[n].length;
   mark(x,y,x-13,y+24,i+1,'#e1ebff',l);mark(u,w,u-4,w+51,i+2,'#e1ebff',r);
  }
 }
 v.innerHTML=svg;$('key').innerHTML=legend;
 labelModes(v,$('key'),reveal===true);
 if(!levels[n].some(r=>r[0]===picked))picked=null;
 const highlight=picked&&$('scheme').querySelector('[data-zone="'+picked+'"]')?picked:null;
 for(const g of v.querySelectorAll('[data-site]')){
  const key=g.dataset.site;
  g.style.opacity=highlight&&highlight!==key?'.33':'1';
  bindShape(g,sites[key][1],()=>{
   picked=picked===key?null:key;reference();
   const target=$('scheme').querySelector('[data-zone="'+key+'"]');
   if(target&&picked)focusView($('scheme'),sites[key][0]);
  });
 }
 for(const g of $('scheme').querySelectorAll('[data-zone]'))g.style.opacity=highlight&&highlight!==g.dataset.zone?'.38':'1';

 $('sliceName').textContent=(t1?'T1':'PD с подавлением жира')+' · срез '+n+' · '+names[n];
 $('sequence').textContent=t1?'К PD FS':'К T1';$('expand').textContent=expanded?'Прицельно':'Весь кадр';
 const landmark=med&&n===16?'median-outlet':landmarks[n];
 $('atlas').href='wrist-mri.html?'+new URLSearchParams({series:'667-contraste_'+(t1?'':'dpfs'),frame:n,landmark:landmark+(t1?'-t1':''),nerveTopic:topic.id,nerveFrame:index});
 $('atlas').textContent='Открыть срез '+n+' в анатомии →';
 const active=highlight||(med||rad?site:n===16?(site==='surface'?'surface':'deep'):'trunk');
 $('decision').textContent=sites[active][1]+'. '+patterns[active]+(active===site?'':' Для выбранной темы вернитесь к уровню «'+names[site==='trunk'?12:16]+'».');
 const dest=med?'carpal-tunnel':site==='deep'?'guyon-zone3':'guyon-zone2';
 $('zones').hidden=rad||med;
 $('compare').hidden=rad||topic.id===dest;
 $('compare').href='#'+dest;
 $('compare').textContent=med?'Сравнить с компрессией срединного нерва →':site==='deep'?'Сравнить с чувствительной зоной 3 →':'Сравнить с реальным ганглием зоны 2 →';
}
$('sequence').onclick=()=>{t1=!t1;reference()};
$('mask').remove();
$('expand').onclick=()=>{expanded=!expanded;reference()};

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
 reference();
 const example=topic.frames.some(id=>!imgs[id].normal);
 $('cases').hidden=!example;
 $('missing').hidden=example;
 $('missing').textContent=topic.scope;
 $('caseName').textContent=f.normal?'2 · Срез нормы для сравнения':'2 · Клинический пример';
 $('scheme').parentElement.querySelector('atlas-switch')?.remove();
 if(topic.kind==='median-comp')$('scheme').before(switcher(['Норма','Патология'],1,i=>draw(i?topic.kind:'median')));
 else draw(topic.kind);
}
function route(){const [id,i]=location.hash.slice(1).split('/');topic=topics.find(t=>t.id===id)||topics[0];index=Math.max(0,Math.min(topic.frames.length-1,Number.isInteger(Number(i))?Number(i):0));full=false;group.value='Все темы';updateOptions();render();}
function save(){history.replaceState(null,'','#'+topic.id+'/'+index);render();}
group.onchange=()=>{updateOptions();topic=topics.find(t=>t.id===select.value)||topics.find(t=>group.value==='Все темы'||t.group===group.value);index=0;full=false;save();};
select.onchange=()=>{topic=topics.find(t=>t.id===select.value)||topics[0];index=0;full=false;save();};
$('prev').onclick=()=>{if(index>0){index--;full=false;save();}};
$('next').onclick=()=>{if(index<topic.frames.length-1){index++;full=false;save();}};
$('full').onclick=()=>{full=!full;render();};
window.addEventListener('hashchange',route);route();
