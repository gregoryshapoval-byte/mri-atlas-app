import {wristTendonLandmarks} from './wrist-tendon-landmarks.js';
const {imgs,topics}=WRIST_TENDON_ATLAS, $=id=>document.getElementById(id), select=$('topic'),group=$('group');
for(const g of ['Все темы',...new Set(topics.map(t=>t.group))])group.add(new Option(g,g));
let topic=topics[0],index=0,full=false;
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+s+'</text>';
const circle=(x,y,r,fill,stroke='#b7c9db')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="2"/>';
const path=(d,c='#60dac6',w=6)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
const labels=['I','II','III','IV','V','VI'], positions=[[39,104],[92,148],[128,164],[184,168],[243,155],[283,112]], counts=[2,2,1,5,1,1];
const keys=['i','ii','iii','iv','v','vi'];
function draw(k){
 let s='',legend='';
 if(k==='prox'||k==='dist'){
  const prox=k==='prox';
  s=text(160,14,'Проксимально')+text(160,191,'Дистально')+path('M110 28 L110 175')+path('M134 28 L134 175')+path(prox?'M48 27 Q54 70 227 166':'M220 25 Q210 76 51 170','#ffbd72',9)+circle(122,prox?91:115,24,'none','#ff9b67')+text(217,37,prox?'I канал':'III канал')+text(124,180,'II канал');
  legend=prox?'Условный продольный вид: I канал проходит поверх II на дистальном предплечье, проксимальнее шиловидного отростка. Оранжевое кольцо — зона перекрёста.':'Условный продольный вид: длинный разгибатель большого пальца из III канала пересекает сухожилия II канала дистальнее бугорка Листера. Оранжевое кольцо — зона перекрёста.';
 }else if(k.startsWith('tear')||k==='flex-tear'){
  s=text(90,21,'Частичный дефект')+text(238,21,'Полный дефект')+path('M18 80 H146','#60dac6',19)+path('M73 74 H110','#ff9b67',6)+path('M174 80 H207 M264 80 H302','#60dac6',19)+path('M207 108 H264','#ff9b67',3)+text(235,125,'Диастаз')+text(83,110,'Часть волокон сохранена')+text(237,151,'Культи');
  legend='Условный продольный вид: частичный дефект не прерывает все волокна; полный разрыв разделяет культи. Диастаз измеряют на соответствующей продольной МР-серии, а не на этой схеме.';
 }else {
  let focus=keys.indexOf(k.split('-')[0]);const flex=k.startsWith('flex'), infl=k.includes('inflammatory'),displaced=k.includes('displaced');
  s=text(160,14,'Ладонно')+text(160,195,'Тыльно')+text(36,27,'Лучевая сторона')+text(270,27,'Локтевая сторона')+'<ellipse class="bone" cx="116" cy="107" rx="70" ry="43"/><ellipse class="bone" cx="240" cy="107" rx="40" ry="40"/>'+text(116,109,'Лучевая')+text(240,109,'Локтевая');
  for(let i=0;i<positions.length;i++){let [x,y]=positions[i];if(displaced&&i===5)x-=15;let sel=k==='overview'||i===focus;const fill=sel?'#ffbd72':'#60dac6';
   if(infl&&sel)s+=circle(x,y,counts[i]>2?22:17,'none','#ff9b67');
   for(let j=0;j<counts[i];j++){const dx=(j-(counts[i]-1)/2)*(counts[i]>2?7:10);s+=circle(x+dx,y,counts[i]>2?4:5,fill);}
   s+=text(x,y+(i===0||i===5?20:17),labels[i]);
  }
  s+='<path d="M78 53 Q159 32 223 53" fill="none" stroke="#b9a4e7" stroke-width="4"/>';
  if(flex&&infl)s+='<rect x="96" y="49" width="94" height="43" rx="15" fill="none" stroke="#ff9b67" stroke-width="3"/>';
  for(let j=0;j<9;j++){let x=108+(j%5)*19,y=61+Math.floor(j/5)*17;s+=circle(x,y,6,flex?'#ffbd72':'#60dac6');}
  s+=circle(74,58,8,k==='fcr'?'#ffbd72':'#60dac6')+circle(264,57,8,k==='fcu'?'#ffbd72':'#60dac6')+circle(145,35,6,k==='pl'?'#ffbd72':'#60dac6');
  legend=flex?'Ладонная группа: девять сухожилий карпального канала под удерживателем сгибателей. Лучевой сгибатель, локтевой сгибатель и сухожилие длинной ладонной мышцы вне канала.'+(infl?' Контур условно показывает расширенное влагалище.':''):k==='fcr'?'Оранжевым — лучевой сгибатель запястья в отдельном ладонно-лучевом канале.':k==='fcu'?'Оранжевым — локтевой сгибатель запястья на ладонно-локтевом крае.':k==='pl'?'Оранжевым — сухожилие длинной ладонной мышцы поверх удерживателя сгибателей.':displaced?'VI канал: оранжевый — локтевой разгибатель с условным смещением из борозды. Это схема топографии, не критерий патологического смещения.':'Условный аксиальный вид: I–VI каналы разгибателей, оранжевым выделена выбранная группа. Схема упрощена; анатомическое положение меняется с уровнем среза.'+(infl?' Контур вокруг группы условно показывает расширение влагалища.':'');
 }
 if(k==='prox'||k==='dist')s='<g class="wrist-distal-up" transform="translate(0 200) scale(1 -1)">'+s+'</g>';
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
 const {series,frame}=wristTendonLandmarks[comparison.landmark];
 $('normal').href='wrist-mri.html?'+new URLSearchParams({series,frame,landmark:comparison.landmark,tendonTopic:topic.id,tendonFrame:String(index)});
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
