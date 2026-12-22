import {panels,panelPicker,enlarge} from './clinical-frames.js';
import {tfccMethod,tfccCrop,tfccFocus} from './wrist-tfcc-injuries.js';
// A direct preview takes precedence once. Later visits inside this viewer use the saved selection.
let preview=new URLSearchParams(location.search).get('quickPhoto');
const ns='http://www.w3.org/2000/svg';
const el=(tag,text)=>{const v=document.createElement(tag);if(text)v.textContent=text;return v};
export function mountTfccGallery(host,articles,photoIds,caseId,scope,legacy=false) {
 host.classList.add('tfcc-gallery');
 const items=articles.map((card,i)=>({card,id:photoIds[i],...tfccMethod(photoIds[i])}));
 // Verified 1.5 T first in the dedicated clinical comparison, other published cases remain in order.
 if(caseId==='peripheral-markers'||caseId==='ulnar-attachment') items.sort((a,b)=>Number(b.field===1.5)-Number(a.field===1.5));
 const modes=[['native','Нативная МРТ'],['1.5','Подтверждённые 1,5 Т'],['all','Все МР-материалы (включая МРА)']];
 const selector=el('select');selector.hidden=legacy;selector.setAttribute('aria-label','Метод МР-визуализации');for(const [value,label] of modes)selector.add(new Option(label,value));
 const previous=el('button','‹'),next=el('button','›'),fullBtn=el('button','Весь кадр'),counter=el('span'),status=el('p'),hint=el('p');
 previous.type=next.type=fullBtn.type='button';previous.setAttribute('aria-label','Предыдущий кадр');next.setAttribute('aria-label','Следующий кадр');
 counter.setAttribute('aria-live','polite');status.className='tfcc-method-note';hint.className='tfcc-scope';hint.textContent=scope||'';
 const bar=el('div');bar.className='tfcc-gallery-bar';bar.append(previous,counter,next,fullBtn);
 const empty=el('p','В этой подборке нет МР-примера с подтверждённым полем 1,5 Т/выбранным методом. Выберите другой фильтр.');empty.hidden=true;
 host.append(selector,bar,status,empty,...items.map(x=>x.card),hint);
 const key='tfccStage4:'+caseId;
 let choice;try{choice=JSON.parse(sessionStorage.getItem(key)||'null')}catch{}
 if(preview&&location.hash==='#'+caseId&&items.some(x=>x.id===preview)){
  choice={id:preview,mode:items.find(x=>x.id===preview).kind==='native'?'native':'all'};
  preview=null;
 }
 let mode=legacy?'all':modes.some(x=>x[0]===choice?.mode)?choice.mode:'native';selector.value=mode;
 let current=choice?.id||'',full=!!choice?.full;
 const allowed=()=>items.filter(x=>mode==='all'||(x.kind==='native'&&(mode!=='1.5'||x.field===1.5)));
 for(const item of items){
  const image=item.card.querySelector('img'),button=image.closest('button');
  const file=image.getAttribute('src'),name=file.split('/').pop();
  item.list=panels(file);
  item.index=choice?.id===item.id&&item.list[choice?.panel]?choice.panel:0;
  if(item.list.length){
   const memory=new Map();
   const change=j=>{item.index=j;full=false;render()};
   const bar=item.picker=panelPicker(item.list,item.index,change);
   bar.style.order='-2';bar.style.margin='4px 0';
   button.before(bar);
   const whole=button.onclick;
   button.openPlate426=button.onclick=()=>{
    if(full)return whole();
    enlarge(image,item.list,item.index,j=>bar.choosePanel(j),memory,document.getElementById('wrist-image-zoom'));
   };
  }
  item.focus=tfccFocus[name];
  const w=Number(image.getAttribute('width')),h=Number(image.getAttribute('height'));
  const svg=document.createElementNS(ns,'svg'),source=document.createElementNS(ns,'image');
  svg.setAttribute('class','tfcc-frame');svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('role','img');svg.setAttribute('aria-label',image.alt);
  source.setAttribute('href',image.getAttribute('src'));source.setAttribute('width',String(w));source.setAttribute('height',String(h));svg.append(source);
  // Keep the focused viewport stable when the full source is fitted into it.
  const [, , cropWidth, cropHeight]=tfccCrop(w,h,item.focus||null);
  const first=item.list[0];
  svg.style.aspectRatio=first?first.w+'/'+first.h:cropWidth+' / '+cropHeight;
  svg.style.height='auto';
  button.replaceChildren(svg);item.svg=svg;item.w=w;item.h=h;
  // Existing zoom callback still references the unchanged original img.
 }
 function save(){try{sessionStorage.setItem(key,JSON.stringify({mode,id:current,full,panel:items.find(x=>x.id===current)?.index}))}catch{}}
 function render(){
   const enabled=allowed();let index=enabled.findIndex(x=>x.id===current);if(index<0)index=0;
   const item=enabled[index];current=item?.id||'';
   host.dataset.activePhoto221=current;
   for(const x of items)x.card.hidden=x!==item;
   empty.hidden=!!item;previous.disabled=!item||index===0;next.disabled=!item||index===enabled.length-1;
   const panel=item?.list[item.index];
   fullBtn.disabled=!item||!(item.focus||panel);fullBtn.textContent=item?.focus?(full?'Прицельно':'Весь кадр'):'Весь кадр';fullBtn.setAttribute('aria-pressed',String(full||!item?.focus));
   if(panel){
    fullBtn.textContent=full?'К кадру':'Обзор';
    fullBtn.setAttribute('aria-pressed',String(full));
    fullBtn.setAttribute('aria-label',full?'К отдельному кадру':'Показать всю иллюстрацию');
   }else fullBtn.removeAttribute('aria-label');
   counter.textContent=item?(index+1)+' / '+enabled.length:'0 / 0';
   status.textContent=legacy?(item?'Метод и источник — в подписи снимка.':''):item?(item.kind==='native'?'Нативная МРТ':item.kind==='mixed'?'Сравнение МРТ и МР-артрографии':'МР-артрография · после внутрисуставного контраста')+' · '+(item.field===1.5?'1,5 Т (подтверждено)':item.field===3?'3 Т (пример морфологии)':'поле не указано')+(item.focus?'':' · полная композиция / непроверенный фокус'):'';
   if(panel){
    counter.textContent='Рис. '+counter.textContent;
    status.textContent=status.textContent.replace(' · полная композиция / непроверенный фокус','');
    item.svg.setAttribute('viewBox',full?[0,0,item.w,item.h].join(' '):[panel.x,panel.y,panel.w,panel.h].join(' '));
   }else if(item)item.svg.setAttribute('viewBox',tfccCrop(item.w,item.h,full?null:item.focus).join(' '));
   save();
 }
 selector.onchange=()=>{mode=legacy?'all':selector.value;current='';full=false;render()};
 const step=delta=>{const a=allowed(),i=a.findIndex(x=>x.id===current);if(a[i+delta]){current=a[i+delta].id;full=false;render()}};
 previous.onclick=()=>step(-1);next.onclick=()=>step(1);fullBtn.onclick=()=>{full=!full;render()};render();
}
