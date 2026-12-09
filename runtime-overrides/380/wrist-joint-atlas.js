import {wristLandmarks} from './wrist-landmarks.js';
const page=document.body.dataset.jointPage, {imgs}=WRIST_JOINT_ATLAS,topics=WRIST_JOINT_ATLAS[page], $=id=>document.getElementById(id), select=$('topic'),group=$('group');
for(const g of ['Все темы',...new Set(topics.map(t=>t.group))])group.add(new Option(g,g));
let topic=topics[0],index=0,full=false;
const text=(x,y,s)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+s+'</text>';
const bone=(x,y,w,h,fill='#435467',angle=0)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="12" fill="'+fill+'" stroke="#b7c9db" stroke-width="2" transform="rotate('+angle+' '+(x+w/2)+' '+(y+h/2)+')"/>';
const line=(d,c='#ffbc64')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="3.5" stroke-linecap="round"/>';
const edema=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#d58c55" opacity=".65"/>';
function draw(k){
 const compare=k==='compare'||k==='kien';
 if(compare){
  const panel=(x,name,mark)=>'<g transform="translate('+x+' 0)">'+text(75,18,name)+bone(24,42,42,42)+bone(84,42,42,42)+bone(28,105,39,36)+bone(84,105,40,36)+bone(15,155,112,32)+mark+'</g>';
  const gap=line('M69 114 L81 138','#d895f5'),fracture=line('M30 124 L63 116','#d895f5');
  let a,b,legend;
  if(k==='kien'){a=panel(0,'Импакция',edema(112,133,9,8)+line('M115 148 L133 145','#d895f5'));b=panel(165,'Кинбек',edema(102,124,18,15));legend='Слева локтевой контактный отёк и диск; справа диффузное изменение полулунной. Альтернативные паттерны.';}
  else if(page==='cartilage'){a=panel(0,'SLAC',gap+line('M26 145 L65 145'));b=panel(165,'SNAC',fracture+line('M26 145 L65 145'));legend='Фиолетовым интервал при связочном повреждении или щель несращения; оранжевым контактная хондропатия.';}
  else{a=panel(0,'Артрит',line('M17 147 L124 147')+edema(97,132,15,9));b=panel(165,'Артроз',line('M27 145 L65 145')+'<circle cx="45" cy="134" r="7" fill="#9bcfea"/>');legend='Слева распространённая синовиальная реакция, справа локальная хондропатия и киста. Паттерны могут перекрываться.';}
  $('scheme').innerHTML=a+b;$('legend').textContent=legend+' Схема учебная, не МР-срез.';return;
 }
 let s=text(160,14,'Условная корональная проекция')+bone(53,24,53,45)+bone(139,24,60,45)+bone(220,24,54,45)+text(80,49,'Трапеция')+text(168,49,'Головчатая')+text(247,49,'Крючковид.')+bone(54,80,74,70,'#435467',-15)+bone(139,98,61,52)+bone(218,91,57,59)+text(91,111,'Ладьевидная')+text(169,127,'Полулунная')+text(247,118,'Трёхгранная')+bone(48,163,157,29)+bone(224,163,52,29)+text(126,182,'Лучевая')+text(250,182,'Локтевая');
 let l='Оранжевым условная зона поражения.';
 if(['cart','radio','slac','snac','compare','radial','cppd'].includes(k)){s+=line('M58 152 Q92 147 126 155');l='Оранжевым контактная потеря хряща; не измерение глубины.'}
 if(k==='slac'){s+=line('M130 89 L139 102','#d895f5')+line('M145 77 L195 77');l+=' Фиолетовым ладьевидно-полулунный интервал.'}
 if(k==='snac'){s+=line('M64 119 L120 112','#d895f5')+line('M145 77 L195 77');l+=' Фиолетовым щель несращения.'}
 if(k==='stt'){s+=line('M55 75 L104 76');l='Контакт дистального полюса ладьевидной с трапециальным комплексом.'}
 if(k==='piso'){s=text(160,15,'Условная аксиальная проекция')+bone(92,94,92,63)+bone(117,36,48,48)+text(138,129,'Трёхгранная')+text(141,61,'Гороховид.')+line('M117 90 L164 90');l='Оранжевым контакт гороховидной и трёхгранной костей.'}
 if(['imp','styloid','kien','cyst'].includes(k)){s+=edema(193,139,9,9)+edema(223,147,10,8)+line('M199 153 Q229 140 257 156','#d895f5');l='Оранжевым контактная костномозговая реакция, фиолетовым диск ТФХК.'}
 if(k==='styloid'){s+=line('M261 163 L261 143');l='Оранжевым контакт шиловидного отростка с трёхгранной костью.'}
 if(k==='kien'){s+=edema(169,120,24,18);l+=' Диффузно выделенная полулунная — альтернативный паттерн Кинбека, не сочетанное поражение.'}
 if(k==='cyst'){s+='<circle cx="190" cy="143" r="7" fill="#9bcfea"/>';l+=' Голубым кистозная полость.'}
 if(['effusion','syn','ra','infection','psa','osteitis','erosion','gout','osteo'].includes(k)){s+=line('M55 155 Q100 147 137 157 T204 157',k==='effusion'?'#8ac9f0':'#ff9b67');l=k==='effusion'?'Голубым жидкость.':'Оранжевым синовиальная/периартикулярная реакция.'}
 if(['ra','erosion','gout'].includes(k)){s+='<circle cx="128" cy="137" r="8" fill="#101820" stroke="#ff9b67" stroke-width="2"/><circle cx="220" cy="116" r="7" fill="#101820" stroke="#ff9b67" stroke-width="2"/>';l+=' Тёмные участки — условные краевые дефекты.'}
 if(['osteitis','osteo','ra'].includes(k)){s+=edema(169,132,18,12)+edema(123,178,20,9);l+=' Зоны костномозговой реакции.'}
 if(['tendon','tendoninf'].includes(k)){s=text(160,16,'Условная аксиальная проекция')+bone(78,83,165,83)+text(160,125,'Кости запястья');for(let i=0;i<4;i++)s+='<ellipse cx="'+(100+i*40)+'" cy="52" rx="16" ry="20" fill="#da9465"/><ellipse cx="'+(100+i*40)+'" cy="52" rx="9" ry="12" fill="#233445"/>';l='Оранжевым жидкость/синовиальная ткань влагалища; тёмным сухожилия.'}
 if(k==='infection'||k==='osteo'||k==='tendoninf')l+=' Схема не доказывает инфекционную этиологию.';
 if(k==='psa')s+=edema(54,96,12,24);
 if(k==='gout')s+=edema(219,84,14,11);
 if(k==='cppd')s+=line('M207 155 L261 152','#e4d395');
 $('scheme').innerHTML=s;$('legend').textContent=l+' Схема учебная, не МР-срез.';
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
 $('normal').href='wrist-mri.html?'+new URLSearchParams({series,frame,landmark:comparison.landmark,jointPage:page,jointTopic:topic.id,jointFrame:String(index)});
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
