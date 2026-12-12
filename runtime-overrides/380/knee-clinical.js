import {pairs} from './knee-pair.js';
import {kneePages} from './knee272-data.js';
import {panelLayouts} from './knee273-panels.js';

export function landmark(n,id,title){
 const series=n<51?652:n<83?653:654;
 return `<a href="knee-mri.html?series=${series}-contraste_dp&frame=${n}&structure=${id}">${title} · № ${n}</a>`;
}
export function ready(fn){
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fn,{once:true});else fn();
}
export function panels(page,key,profiles){
 const c=kneePages[page].photos.find(f=>f.id===key);
 const boxes=panelLayouts[c.file]||[null];
 if(boxes.length!==profiles.length)throw Error('Missing focus '+key);
 return profiles.map(([n,focus,zoom,label,note,space],i)=>({
  n,focus,zoom,label,note,space,file:c.file,box:boxes[i],
  source:({cysts:'Perdikakis и Skiadas',chien:'Chien и соавт.',synovitis:'Hindsø и соавт.'})[c.source]+', рис. '+c.figure+(boxes.length>1?String.fromCharCode(65+i):'')+'.'
 }));
}
export function mount(page,items,links,onChange){
 const gallery=document.querySelector('#photos272');
 if(!gallery)return;
 const root=document.createElement('section');
 root.className='kp';root.id='clinicalPair';
 root.innerHTML='<div class="clinicalCases"></div><div class="kpLinks">'+links+'</div><small>Норма и пример из разных исследований. Поле опубликованных снимков не приравнивается к 1,5 Т. Источники и полные иллюстрации ниже.</small>';
 gallery.before(root);
 const selector=root.firstElementChild;
 const cases=items.map(([title,panels,normal,diagram,diff,tip,report,conclusion,space])=>({title,panels,normal,diagram,diff,tip,report,conclusion,space}));
 const images=cases.flatMap(c=>c.panels);
 for(const c of kneePages[page].photos){
  const card=document.getElementById('case272-'+c.id);
  card.querySelectorAll('.k272-image').forEach((btn,i)=>{
   const p=images.find(f=>f.file===c.file&&JSON.stringify(f.box)===JSON.stringify(panelLayouts[c.file]?.[i]||null));
   if(!p)throw Error('Missing panel '+c.id+' '+i);
   const [x,y,z]=p.zoom,panel=btn.firstElementChild;
   btn.style.overflow='hidden';panel.style.transformOrigin=x*100+'% '+y*100+'%';
   const toggle=document.createElement('button');toggle.type='button';
   let full=true;
   toggle.onclick=()=>{full=!full;panel.style.transform=full?'none':'scale('+z+')';toggle.textContent=full?'Приблизить':'Весь кадр'};
   toggle.click();btn.after(toggle);
  });
 }
 pairs(selector,cases,onChange);
 return root;
}
