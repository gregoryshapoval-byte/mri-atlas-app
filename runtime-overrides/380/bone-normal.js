import {groups, sources} from './bone-normal-data.js';
import {regions} from './anatomy-regions.js';

const $ = id => document.getElementById(id);
const origin = new URLSearchParams(location.search).get('from');
const region = regions.find(r => r.id === origin && r.items.some(i=>i.url.startsWith('bone-marrow.html')));
if (region) {
  $('origin').href = 'region.html?area='+region.id;
  $('origin').textContent = '‹ '+region.name;
}

const src = (group, id) => group.source === 'ochi' ? 'stress269/knee-fig8-'+id.slice(-1)+'.png'
  : group.source === 'caranci' ? 'marrow-normal/caranci-1.png'
  : 'marrow-normal/yeom-'+id+(id==='2d'?'.jpeg':'.png');

// Clip only at the boundaries between published panels. Full view fits the entire selected panel.
function viewer(host, crop, img, fit) {
  let frame, full=false, zoom=1, dx=0, dy=0, width=0, height=0;
  function paint() {
    if (!frame || !img.naturalWidth) return;
    const [left,right] = frame[6] || [0,img.naturalWidth];
    const w=right-left, h=img.naturalHeight;
    const scale=Math.min(host.clientWidth/w,host.clientHeight/h)*(full ? 1 : zoom);
    width=w*scale;
    height=h*scale;
    const offset=(length,size,focus,delta) => length<=size ? (size-length)/2
      : Math.max(size-length,Math.min(0,size/2-length*focus+delta));
    const x=offset(width,host.clientWidth,frame[2],dx);
    const y=offset(height,host.clientHeight,frame[3],dy);
    Object.assign(crop.style,{width:width+'px',height:height+'px',left:x+'px',top:y+'px'});
    Object.assign(img.style,{left:-left*scale+'px',width:img.naturalWidth*scale+'px',height:height+'px'});
    host.classList.toggle('zoom',!full && (width>host.clientWidth+1 || height>host.clientHeight+1));
    fit.textContent=full?'Прицельно':'Весь кадр';
  }
  function reset() { dx=dy=0; zoom=frame[4]; paint(); }
  fit.onclick=()=>{full=!full;reset();};
  img.onload=paint;
  img.onerror=()=>{ $('error').hidden=false; };
  new ResizeObserver(paint).observe(host);
  let start;
  host.onpointerdown=e=>{
    if (!e.isPrimary || full) return;
    host.setPointerCapture(e.pointerId);
    start=[e.clientX-dx,e.clientY-dy];
  };
  host.onpointermove=e=>{
    if(!start || !host.hasPointerCapture(e.pointerId))return;
    dx=e.clientX-start[0];dy=e.clientY-start[1];paint();
  };
  host.onlostpointercapture=()=>{start=null;};
  return {
    load(group,f) {
      frame=f;full=false;
      img.alt=group.title+' · '+frame[1];
      img.src=src(group,f[0]);
      reset();
    },
    change(factor) {
      zoom=Math.max(1,Math.min(5,(full?1:zoom)*factor));
      full=zoom===1;dx=dy=0;paint();
    }
  };
}
const main=viewer($('screen'),$('crop'),$('scan'),$('fit'));
const pair=viewer($('second'),$('crop2'),$('scan2'),$('fit2'));
$('minus').onclick=()=>main.change(1/1.3);
$('plus').onclick=()=>main.change(1.3);

function schematic(id,index) {
  const yellow='#ffda8b',red='#b96769';
  const dot=(x,y,r,fill)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'"/>';
  const label=(x,y,t)=>'<text x="'+x+'" y="'+y+'">'+t+'</text>';
  let drawing='';
  if (id==='femur') {
    ['Эпифизы','Диафиз','Дистальный','Проксимальный'].forEach((t,i)=>{
      const x=42+i*84;
      drawing+='<g transform="translate('+x+' 0)"><path fill="'+red+'" d="M-17 19Q-20 1 0 6Q20 1 17 19L10 34V81L18 95Q20 110 0 106Q-20 110-18 95L-10 81V34Z"/>';
      drawing+=dot(0,15,8,yellow)+dot(0,97,8,yellow);
      if(i>0)drawing+='<rect x="-7" y="39" width="14" height="38" rx="5" fill="'+yellow+'"/>';
      if(i>1)drawing+=dot(0,81,8,yellow);
      if(i>2)drawing+=dot(0,32,8,yellow);
      drawing+='</g>'+label(x,125,t)+(i>1?label(x,138,'метафиз'):'');
    });
  } else if (id==='child-spine') {
    ['3 дня','7 мес.','3 года','11 лет'].forEach((age,i)=>{
      let y=6+i*33;
      drawing+='<rect x="104" y="'+y+'" width="91" height="22" rx="6" fill="'+['#525860','#868b91','#abaeb4','#dadbde'][i]+'"/><rect x="221" y="'+y+'" width="42" height="22" rx="4" fill="#868b91"/>';
      drawing+=label(58,y+16,age)+label(210,y+16,['&lt;','≈','&gt;','&gt;'][i]);
    });
    drawing+=label(149,148,'Тело')+label(242,148,'Диск');
  } else if (id==='spine') {
    ['Вены','Периферия','Мелкие','Крупные'].forEach((t,i)=>{
      const x=42+84*i;
      drawing+='<g transform="translate('+x+' 0)"><rect x="-34" y="28" width="68" height="70" rx="8" fill="#715b5f" stroke="'+(i===index?'#84e9d8':'#826e76')+'" stroke-width="2"/>';
      if(!i)drawing+='<path d="M30 58L-8 64L30 68" fill="none" stroke="'+yellow+'" stroke-width="4"/>';
      else if(i===1)drawing+='<path d="M-30 34h58l-58 10Zm0 58h58l-58-10Z" fill="'+yellow+'"/>';
      else for(let j=0;j<(i===2?21:6);j++)drawing+=dot(-22+(j*17)%47,40+(j*31)%45,i===2?2:6,yellow);
      drawing+='</g>'+label(x,119,t);
    });
  } else if(id==='foot') {
    drawing='<path fill="#f3d09a" d="M60 26Q123 0 159 32L206 55Q214 77 176 71L112 55Q69 63 60 26ZM20 94L104 64L180 86Q199 110 160 114L38 133Q13 129 20 94Z"/>';
    for(const [x,y] of [[85,29],[104,42],[141,33],[46,104],[99,79],[125,101]])drawing+=dot(x,y,5,red);
    drawing+=label(264,43,'Таранная')+label(264,108,'Пяточная');
  } else {
    drawing='<path fill="'+red+'" d="M94 14Q159 20 144 80L116 109L98 84Q66 90 61 54Z"/><path fill="'+yellow+'" d="M61 79L26 95V139H53V112L90 91Z"/>'+dot(84,84,17,yellow)+dot(45,99,10,red);
    drawing+=label(235,44,'Таз · больше красного')+label(235,88,'Головка · больше жира')+label(235,128,'Диафиз · больше жира');
  }
  $('diagram').innerHTML='<svg viewBox="0 0 336 156" role="img" aria-label="Условная схема, не разметка снимка" text-anchor="middle" fill="#e1edf4" font-size="11">'+drawing+'</svg>';
}

let group;
function showPair() {
  const f=group.frames[$('other').selectedIndex];
  pair.load(group,f);$('note2').textContent=f[1]+' · '+f[0].toUpperCase()+'. '+f[5];
}
function draw() {
  const i=$('frame').selectedIndex, f=group.frames[i];
  $('error').hidden=true;
  main.load(group,f);
  $('series').textContent=(i+1)+' / '+group.frames.length+' · '+group.series+' · рис. '+f[0].toUpperCase();
  $('note').textContent=f[5];
  schematic(group.id,i);
  $('other').selectedIndex=i===0?1:0;
  if(!$('pair').hidden)showPair();
  const url = new URL(location.href);
  url.hash=group.id+'/'+f[0];
  history.replaceState(history.state,'',url);
}
function selectGroup(start) {
  group=groups[$('topic').selectedIndex];
  for(const id of ['frame','other']) {
    $(id).replaceChildren(...group.frames.map(f=>new Option(f[1],f[0])));
  }
  if(group.frames.some(f=>f[0]===start))$('frame').value=start;
  for(const key of ['pattern','pitfall','description','conclusion','legend','context','limit'])$(key).textContent=group[key];
  const [authors,doi,license]=sources[group.source];
  const paper=document.createElement('a'), rights=document.createElement('a');
  paper.textContent=authors;paper.href='https://doi.org/'+doi;
  rights.href='https://creativecommons.org/licenses/'+license+'/4.0/';
  rights.textContent='CC '+license.toUpperCase()+' 4.0';
  $('credit').replaceChildren(paper,' · ',rights);
  draw();
}
$('compare').onclick=()=>{
  $('pair').hidden=!$('pair').hidden;
  $('compare').setAttribute('aria-pressed',String(!$('pair').hidden));
  if(!$('pair').hidden)showPair();
};
$('other').onchange=showPair;
$('frame').onchange=draw;
for(const [id,delta] of [['prev',-1],['next',1]])$(id).onclick=()=>{
  const n=group.frames.length;
  $('frame').selectedIndex=($('frame').selectedIndex+delta+n)%n;
  draw();
};
$('topic').replaceChildren(...groups.map(g=>new Option(g.title,g.id)));
$('topic').onchange=()=>selectGroup();
const [initial,frame]=location.hash.slice(1).split('/');
if(groups.some(g=>g.id===initial))$('topic').value=initial;
selectGroup(frame);
