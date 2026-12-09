import {wristLandmarks} from './wrist-landmarks.js';
const {imgs,pages}=WRIST_LIGAMENTS;
const stage=Number(document.body.dataset.stage);
const topics=pages[stage],page=stage===6?'wrist-interosseous.html':'wrist-instability.html';
const $=id=>document.getElementById(id);
const select=$('topic');
for(const t of topics)select.add(new Option(t.title,t.id));
let topic=topics[0],index=0,full=false;
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+s+'</text>';
const bone=(x,y,w,h,rot=0)=>'<rect class="bone" x="'+(x-w/2)+'" y="'+(y-h/2)+'" width="'+w+'" height="'+h+'" rx="12" transform="rotate('+rot+' '+x+' '+y+')"/>';
const band=(d,active=false)=>'<path class="band'+(active?' highlight':'')+'" d="'+d+'"/>';
function draw(k){
 let s='',legend='';
 if(['disi','visi','angles','peri'].includes(k)){
   const rot=k==='disi'?35:k==='visi'?-35:0, dx=k==='peri'?45:0;
   s=text(45,15,'Ладонно')+text(270,15,'Тыльно')+bone(160,153,85,65)+bone(160,98,68,32,rot)+bone(160+dx,44,67,63)+text(160,167,'Лучевая')+text(160,102,'Полулунная')+text(160+dx,46,'Головчатая')+'<path class="axis" d="M160 185 V120 M'+(160+dx)+' 12 V75"/><g transform="rotate('+rot+' 160 98)"><path class="axis" d="M160 78 V118"/></g>';
   if(k==='peri')s+='<path class="axis" d="M160 44 H205" stroke-width="4"/>';
   legend='Сагиттальная условная схема: оси и направление наклона, не измерительный шаблон. '+(k==='peri'?'Головчатая смещена относительно полулунной; вывих полулунной — другой паттерн.':'Ладьевидная не показана; ладьевидно-полулунный угол измеряется отдельно.');
 }else if(stage===6){
   const lt=k.startsWith('lt'),active=k.includes('dorsal')?'dorsal':k.includes('volar')?'volar':k.includes('membrane')?'membrane':k.includes('tear')?'tear':'all';
   const xs=[65,160,255];
   s=text(160,14,'Ладонно')+text(160,193,'Тыльно')+xs.map((x,i)=>bone(x,100,78,120)+text(x,104,['Ладьевидная','Полулунная','Трёхгранная'][i])).join('');
   for(let i=0;i<2;i++){
    const x=xs[i]+39, target=i===(lt?1:0);
    for(const [p,y] of [['volar',52],['membrane',100],['dorsal',148]]){
      const selected=target&&(active==='all'||active===p||active==='tear');
      if(target&&active==='tear'){s+=band('M'+x+' '+y+' h5',true)+band('M'+(x+12)+' '+y+' h5',true);}
      else s+=band('M'+x+' '+y+' h17',selected);
    }
   }
   legend='Развёрнутая топологическая схема: краевые пучки сверху и снизу, проксимальный мембранозный компонент условно между ними (в реальности проксимальнее). Оранжевым выделена обсуждаемая порция; при разрыве — прерывистая перемычка.';
 }else{
   s=text(160,13,k==='drc'||k==='dic'||k==='combined'?'Тыльная поверхность':'Ладонная поверхность')+bone(82,58,112,40)+bone(230,58,62,40)+bone(60,108,55,37)+bone(144,108,55,37)+bone(230,108,55,37)+bone(145,161,62,40)+bone(230,161,55,40)+text(82,61,'Лучевая')+text(230,61,'Локтевая')+text(60,112,'Ладьевидная')+text(144,112,'Полулунная')+text(230,112,'Трёхгранная')+text(145,165,'Головчатая')+text(230,165,'Крючковидная');
   if(k==='drc'||k==='dic'||k==='combined'){s+=band('M108 78 L215 91',k!=='dic')+band('M205 92 Q145 76 78 91',k!=='drc');legend='Тыльная лучезапястная связка от лучевой к трёхгранной; тыльная межзапястная от трёхгранной к лучевому отделу.';}
   else if(k==='piso'){s+=bone(285,105,42,36)+text(285,108,'Горохов.')+band('M251 92 L264 92',true)+band('M251 118 L264 118',true);legend='Гороховидная расположена ладонно от трёхгранной; для разборчивости показана сбоку, а не в истинной проекции.';}
   else if(k==='mid'){s+=band('M80 124 L120 146',true)+band('M210 126 L170 143',true)+band('M230 127 L230 139',true);legend='Среднезапястные связки: ладьевидно-головчатая, трёхгранно-головчатая и трёхгранно-крючковидная.';}
   else if(k==='ulno'){s+=band('M225 78 L150 88',true)+band('M230 78 L230 88',true)+band('M212 78 L163 141',true);legend='Локтево-полулунная, локтево-трёхгранная и локтево-головчатая; условные линии хода от локтевого комплекса.';}
   else{s+=band('M45 78 L55 89 L132 141',true)+band('M88 78 L131 89',true)+band('M120 78 L153 89',true);legend='Лучеладьевидно-головчатая, длинная и короткая лучеполулунные связки. Условная схема направлений, не анатомический масштаб.';}
 }
 if(stage===7&&!['disi','visi','angles','peri'].includes(k)){
   const heading=s.match(/^<text[^>]*>.*?<\/text>/)[0];
   s=heading+'<g class="wrist-distal-up" transform="translate(0 214) scale(1 -1)">'+s.slice(heading.length)+'</g>';
 }
 $('scheme').innerHTML=s;$('legend').textContent=legend;
}
function render(){
 const f=imgs[topic.frames[index]];
 select.value=topic.id;$('title').textContent=topic.title;$('count').textContent=(index+1)+' / '+topic.frames.length;
 $('prev').disabled=index===0;$('next').disabled=index===topic.frames.length-1;
 const whole=[0,0,f.w,f.h].join(' ');$('full').disabled=f.crop.join(' ')===whole;$('full').textContent=full?'Прицельный вид':'Весь кадр';$('full').setAttribute('aria-pressed',String(full));
 $('viewer').setAttribute('viewBox',full?whole:f.crop.join(' '));
 for(const [key,value] of Object.entries({href:f.src,width:f.w,height:f.h}))$('image').setAttribute(key,value);
 for(const key of ['method','caption','credit'])$(key).textContent=f[key];
 for(const key of ['scope','sign','pitfall','limit','report'])$(key).textContent=topic[key];
 const {series,frame}=wristLandmarks[topic.landmark];
 $('normal').href='wrist-mri.html?'+new URLSearchParams({series,frame,landmark:topic.landmark,ligamentStage:String(stage),ligamentTopic:topic.id,ligamentFrame:String(index)});
 $('legacy').hidden=!topic.legacy;if(topic.legacy)$('legacy').href='wrist-clinical.html#'+topic.legacy;
 draw(topic.kind);
}
function route(){const [id,i]=location.hash.slice(1).split('/');topic=topics.find(t=>t.id===id)||topics[0];index=Math.max(0,Math.min(topic.frames.length-1,Number.isInteger(Number(i))?Number(i):0));full=false;render();}
function save(){history.replaceState(null,'','#'+topic.id+'/'+index);render();}
select.onchange=()=>{topic=topics.find(t=>t.id===select.value)||topics[0];index=0;full=false;save();};
$('prev').onclick=()=>{if(index>0){index--;full=false;save();}};
$('next').onclick=()=>{if(index<topic.frames.length-1){index++;full=false;save();}};
$('full').onclick=()=>{full=!full;render();};
window.addEventListener('hashchange',route);route();
