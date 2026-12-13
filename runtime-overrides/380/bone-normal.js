import {groups, sources} from './bone-normal-data.js';
import {mountMarrow} from './marrow-viewer.js';

const src = (group, id) => group.source === 'ochi' ? 'stress269/knee-fig8-'+id.slice(-1)+'.png'
  : group.source === 'caranci' ? 'marrow-normal/caranci-1.png'
  : 'marrow-normal/yeom-'+id+(id==='2d'?'.jpeg':'.png');

function schematic(id,index,$) {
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

export const cases = {groups,sources,src,schematic};
if (document.getElementById('topic')) {
  mountMarrow(cases);
}
