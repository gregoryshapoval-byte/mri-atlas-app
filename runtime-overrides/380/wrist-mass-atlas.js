import {wristLandmarks} from './wrist-landmarks.js';
const page=document.body.dataset.jointPage, {imgs}=WRIST_MASS_ATLAS,topics=WRIST_MASS_ATLAS.topics, $=id=>document.getElementById(id), select=$('topic'),group=$('group');
for(const g of ['Все темы',...new Set(topics.map(t=>t.group))])group.add(new Option(g,g));
let topic=topics[0],index=0,full=false;
function draw(k){
 const base='<rect x="55" y="85" width="98" height="75" rx="18" fill="#52677b"/><rect x="165" y="85" width="98" height="75" rx="18" fill="#52677b"/><text x="104" y="129" text-anchor="middle">Кость</text><text x="214" y="129" text-anchor="middle">Кость</text>';
 const label=(x,y,v)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+v+'</text>';
 const cyst=(x,y,rx,ry)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="#78c5ee" stroke="#d7f2ff" stroke-width="2"/>';
 const nerve='<path d="M55 52 H263" stroke="#e6d289" stroke-width="8" stroke-linecap="round"/>';
 const tendon='<path d="M55 62 H263" stroke="#acc9c6" stroke-width="12" stroke-linecap="round"/>';
 let s=label(160,18,'Условная топография')+base,l='';
 if(k==='dorsal'){s+=cyst(158,65,35,18)+'<path d="M158 84v19" stroke="#78c5ee" stroke-width="5"/>'+label(160,47,'Тыльная киста');l='Голубым ганглий и возможная шейка между костями.'}
 if(k==='volar'){s+=cyst(110,55,30,18)+'<circle cx="155" cy="55" r="10" fill="#df776f"/>'+label(160,33,'Ладонная сторона');l='Голубым ганглий, красным лучевая артерия.'}
 if(k==='bone'){s+=cyst(210,120,23,17);l='Голубым внутрикостный кистозный очаг.'}
 if(k==='nerve'){s+=nerve+'<ellipse cx="170" cy="52" rx="31" ry="18" fill="#c49add" stroke="#e6d289" stroke-width="2"/>';l='Жёлтым нерв, сиреневым условный узел или компримирующее образование; топография, не тип сигнала.'}
 if(k==='tgct'||k==='fat'){s+=tendon+'<ellipse cx="160" cy="62" rx="42" ry="24" fill="'+(k==='fat'?'#d8bf76':'#9d73ae')+'"/>';l=k==='fat'?'Жёлтым условный жиросодержащий узел.':'Сиреневым солидный узел у влагалища, не подтверждение TGCT.'}
 if(k==='vessel'){s+='<path d="M60 55 Q90 20 130 55 T210 55 T260 55" fill="none" stroke="#db787c" stroke-width="11"/>';l='Красным условные сосудистые каналы.'}
 if(k==='tfcc'){s=label(160,18,'Корональный ориентир')+'<rect x="35" y="115" width="165" height="65" rx="12" fill="#52677b"/><rect x="230" y="120" width="62" height="60" rx="12" fill="#52677b"/><rect x="205" y="44" width="70" height="55" rx="12" fill="#52677b"/>'+label(115,150,'Лучевая')+label(260,150,'Локтевая')+label(240,72,'Трёхгранная')+'<path d="M185 108 Q220 98 260 115" stroke="#bd9ee3" stroke-width="9" fill="none"/><path d="M242 111l8 12m0-12l-8 12" stroke="#f5d88b" stroke-width="3"/>';l='Сиреневым условный диск ТФХК, жёлтым пример зоны локтевого шва; не сегментация.'}
 if(k==='sl'){s+='<path d="M130 82 L190 82" stroke="#bd9ee3" stroke-width="8"/><path d="M145 76l10 12m10-12 10 12" stroke="#f5d88b" stroke-width="3"/>';l='Сиреневым восстановленная межкостная связка, жёлтым шов/фиксация.'}
 if(k==='release'){s+=nerve+'<path d="M70 38h75m30 0h75" stroke="#b7c9db" stroke-width="6"/><ellipse cx="160" cy="56" rx="24" ry="12" fill="#d98d66" opacity=".65"/>';l='Серым разделённый удерживатель, жёлтым нерв, оранжевым условная зона рубца.'}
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
 $('normal').href='wrist-mri.html?'+new URLSearchParams({series,frame,landmark:comparison.landmark,massTopic:topic.id,massFrame:String(index)});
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
