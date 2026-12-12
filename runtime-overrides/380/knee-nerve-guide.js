import {photo} from './knee-ligament-guide.js';
import {tracks,levels,field} from './knee-nerve-levels.js';

const landmarks={
 26:[101,334,'Двуглавая мышца бедра'],32:[79,309,'Сухожилие двуглавой мышцы бедра'],
 36:[73,309,'Сухожилие двуглавой мышцы бедра'],39:[87,316,'Верхушка головки малоберцовой кости'],
 42:[99,305,'Головка малоберцовой кости'],43:[99,305,'Головка малоберцовой кости'],
 46:[113,322,'Шейка малоберцовой кости'],49:[68,294,'Длинная малоберцовая мышца']
};
const arteries={26:[208,315],32:[198,321],36:[191,321],39:[185,317],42:[180,313],43:[178,312],46:[176,311]};
const muscles={42:[[109,194],[74,271]],43:[[113,196],[73,275]],46:[[122,201],[70,287]],49:[[132,207],[68,294]]};
const names={26:'Ямка',32:'Щель',36:'Ниже щели',39:'Верхушка',42:'Головка',43:'Головка',46:'Шейка',49:'Голень'};
export function nerveGuide(q,series,c){
 const {nerve:id}=c,button=q('#kpNorm'),panel=button.firstElementChild,fit=q('#kpNormFit');
 const prev=q('#kpPrev'),next=q('#kpNext'),link=prev.nextElementSibling;
 const controls=document.createElement('div'),legend=document.createElement('small');
 controls.className='kpRow';controls.innerHTML='<button>К T1</button><button>Без меток</button><button>Уровни</button>';
 const [seq,mask,jump]=controls.children;
 const list=document.createElement('div');list.hidden=true;
 for(const n of levels){
  const b=document.createElement('button');b.textContent=n+' · '+names[n];
  b.onclick=()=>{num=n;list.hidden=true;draw()};list.append(b);
 }
 jump.onclick=()=>{list.hidden=!list.hidden};
 prev.parentNode.after(controls,list,legend);
 const overlay=document.createElementNS('http://www.w3.org/2000/svg','svg');
 overlay.setAttribute('viewBox','0 0 467 519');
 overlay.style.cssText='position:absolute;inset:0;width:100%;height:100%;background:none;margin:0;pointer-events:none';
 panel.append(overlay);
 let num=c.n,t1=c.label?.startsWith('T1')||false,show=true,clear;
 function draw(){
  clear?.();
  const cor=num>50,seriesId=(cor?'654':'652')+'-contraste_'+(t1?'':'dp');
  const f=series.find(s=>s.id===seriesId).frames.find(f=>f.sourceFrame===num);
  const i=levels.indexOf(num);
  prev.disabled=i===0;next.disabled=i===levels.length-1;
  prev.onclick=()=>{num=cor?43:levels[i-1];draw()};
  next.onclick=()=>{num=cor?46:levels[i+1];draw()};
  link.href='knee-mri.html?series='+seriesId+'&frame='+num+'&structure='+(cor?1316:id);
  link.textContent=(t1?'T1':'PD-SPIR')+' · '+num+' · '+(cor?'Головка':names[num])+' ↗';
  q('.kpNorm').textContent=cor?'Норма · коронально':'Норма · аксиально';
  seq.textContent=t1?'К PD-SPIR':'К T1';
  const lines=[];
  let svg='';
  function mark(x,y,a,b,title,color){
   const k=lines.push('<b style="color:'+color+'">'+(lines.length+1)+'</b> '+title);
   svg+='<path d="M'+x+' '+y+' L'+a+' '+b+'" stroke="'+color+'" stroke-width="1.5"/><circle cx="'+x+'" cy="'+y+'" r="3.6" stroke="#142539" fill="'+color+'"/><circle cx="'+a+'" cy="'+b+'" r="10" stroke="#142539" fill="'+color+'"/><text x="'+a+'" y="'+(b+4.5)+'" text-anchor="middle" style="fill:#08161e;font:bold 13px sans-serif">'+k+'</text>';
  }
  let focus=c.focus;
  if(cor){
   mark(num===102?130:128,num===102?442:436,80,393,'Головка малоберцовой кости','#c5dcf5');
  }else{
   const {x,y,vertices}=field(num,id),[color,name]=tracks[id];
   svg='<polygon points="'+vertices.map(p=>p.join(',')).join(' ')+'" stroke="'+color+'" stroke-width="2" fill="'+color+'" fill-opacity=".29"/>';
   mark(x,y,x+(id===7424?-38:34),y+36,name,color);
   if(id===7450){
    const [u,v,label]=landmarks[num];
    mark(u,v,u+44,v-27,label,'#dfeafa');
    if(muscles[num]){
     const [[r,s],[t,w]]=muscles[num];
     mark(r,s,r+42,s-10,'Передняя большеберцовая мышца','#FFE26B');
     if(num!==49)mark(t,w,39,w-28,'Длинная малоберцовая мышца','#ffb3cb');
    }
    focus=muscles[num]?[.235,.54,2.1]:[.275,.66,2.3];
   }else if(id===7461){
    if(arteries[num])mark(...arteries[num],148,273,'Артерия','#ff9991');
    if(num===46||num===49)mark(...(num===46?[150,361]:[183,364]),135,390,'Камбаловидная мышца','#dfeafa');
    if(num===26||num===32)mark(...(num===26?[249,361]:[280,390]),308,340,'Медиальная головка икроножной мышцы','#dfeafa');
    focus=[.46,.65,2.15];
   }else{
    const sart={26:[363,329],32:[358,301],36:[351,281],39:[344,263],42:[330,236]};
    if(sart[num])mark(...sart[num],302,sart[num][1]-22,'Портняжная мышца или её сухожилие','#dfeafa');
    focus=[.74,(y-16)/519,2.35];
   }
  }
  overlay.innerHTML=svg;
  legend.innerHTML=lines.join('<br>')+'<br>'+(cor?'Кнопки − и + возвращают к аксиальным срезам.': 'Цветное поле — область поиска. Точка — проекция нерва, размер поля не отражает его калибр.');
  fit.textContent='Весь кадр';
  clear=photo(button,{file:f.src,note:lines.map(t=>t.split('</b> ')[1]).join(', ')},focus,fit);
 }
 mask.onclick=()=>{show=!show;overlay.style.display=show?'block':'none';mask.textContent=show?'Без меток':'С метками'};
 seq.onclick=()=>{t1=!t1;draw()};
 draw();
 return ()=>clear();
}
