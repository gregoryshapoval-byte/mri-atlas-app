import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import {layouts as added} from './rectal-post-layouts338.js';
import {layouts as previous} from './case-panel-layouts.js';
import {addedLayouts,publishedPairs,initialFrames} from './rectal-post-stage7-data.js';

const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n};
const button=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b};
export function reviewedLayout(entry) {
 const layout=addedLayouts[entry.file]??added[entry.file]??previous[entry.file];
 if(!layout)throw Error('Missing reviewed layout '+entry.file);
 const selected=entry.panelIndices??layout.panels.map((_,i)=>i);
 const corrections=entry.id==='comp-04'?['A · МРТ T2 SAG','B · МРТ T1 SAG после контраста','C · DWI b800','D · ADC']:entry.id==='comp-05'?['A · МРТ T2 SAG · свищ','B · МРТ T2 AX · свищ']:null;
 return {...layout,panels:selected.map(i=>({...layout.panels[i],label:corrections?.[i]??layout.panels[i].label}))};
}
export const pairsFor=entry=>entry.pairs??publishedPairs[entry.id]??[];
export const defaultFrame=entry=>entry.initialFrame??initialFrames[entry.id]??0;
function crop(entry,panel,layout,stage=false){
 const [x,y,w,h]=panel.box,frame=el('span',undefined,'reviewFrame338'),image=el('img');
 frame.style.aspectRatio=w+'/'+h;frame.style.width=stage?'min(100%, calc('+ (stage==='pair'?'(var(--post7-height) - 56px)':'(var(--post7-height) - 2px)') +' * '+(w/h)+'))':'100%';
 image.src=entry.file;image.alt=panel.label;image.decoding='async';
 Object.assign(image.style,{position:'absolute',width:layout.width/w*100+'%',height:layout.height/h*100+'%',left:-x/w*100+'%',top:-y/h*100+'%',maxWidth:'none',maxHeight:'none',objectFit:'fill'});
 frame.append(image);return frame;
}
let zoomOpener;
function zoom(entry,panel,layout){
 const host=document.getElementById('zoomImage');zoomOpener=document.activeElement;
 host.replaceChildren(crop(entry,panel,layout));host.style.width='100%';
 document.getElementById('scale').value='1';document.getElementById('zoomTitle').textContent=entry.title+' · '+panel.label;document.getElementById('zoom').showModal();
}
export function restoreZoomFocus(){zoomOpener?.focus({preventScroll:true})}
function reviewedFigure(entry,panel,layout,caption=true){
 const figure=el('figure'),b=button('',()=>zoom(entry,panel,layout));b.className='imageButton';b.setAttribute('aria-label','Увеличить: '+panel.label);b.append(crop(entry,panel,layout));figure.append(b);if(caption)figure.append(el('figcaption',panel.label));return figure;
}
function focusedScheme(entry) {
 if(!['normal-local','normal-anastomosis','normal-flap','fat-necrosis','omental-flap','ww-node','ww-deposits'].includes(entry.id))return null;
 const svgBase='<svg viewBox="0 0 320 185" role="img" aria-label="Условная схема топографии"><path d="M205 18q22 53 10 146" stroke="#8d9ead" stroke-width="14" fill="none"/><text x="228" y="32">Крестец</text>';
 const rect='<path d="M155 16q-23 48-5 84l5 61" stroke="#c6aa87" stroke-width="27" fill="none"/><path d="M155 16q-23 48-5 84l5 61" stroke="#18313b" stroke-width="11" fill="none"/>';
 const marks={
 'normal-local':rect+'<path d="M138 67l-8 22" stroke="#b7c3d0" stroke-width="5"/><text x="20" y="77">Локальный рубец</text>',
 'normal-anastomosis':rect+'<ellipse cx="153" cy="111" rx="22" ry="5" fill="none" stroke="#b7c3d0" stroke-width="4"/><text x="23" y="115">Анастомоз</text>',
 'normal-flap':'<path d="M115 35Q130 65 155 160" stroke="#6ca9ba" stroke-width="30" fill="none"/><text x="20" y="90">Мышечный лоскут</text>',
 'fat-necrosis':rect+'<ellipse cx="186" cy="87" rx="15" ry="13" fill="#cbb56e"/><text x="16" y="46">Жировой узел</text>',
 'omental-flap':'<path d="M98 24q12 55 55 108" stroke="#cbb56e" stroke-width="30" fill="none"/><text x="15" y="142">Сальниковый лоскут</text>',
 'ww-node':rect+'<circle cx="187" cy="65" r="13" fill="#cf858c"/><circle cx="187" cy="65" r="5" fill="#8de0cf"/><text x="15" y="36">Уменьшение узла</text>',
 'ww-deposits':rect+'<path d="M174 47l14-4 11 12-8 12-14-3zM171 83l14-5 8 12-10 8-15-7z" fill="#e28890"/><text x="12" y="29">Два депозита</text>'
 };
 const host=el('figure',undefined,'post7-scheme');host.innerHTML=svgBase+marks[entry.id]+'</svg>';host.append(el('figcaption','Учебная схема · условная топография, не привязана к координатам пациента.'));return host;
}
export function mountReviewed(entry,old,{frame,paired,onChange}={}){
 const layout=reviewedLayout(entry),panels=layout.panels,pairs=pairsFor(entry);
 let i=Number.isInteger(frame)?Math.max(0,Math.min(frame,panels.length-1)):defaultFrame(entry);
 let pair=Number.isInteger(paired)&&paired>=0&&paired<pairs.length?paired:-1;
 const gallery=el('div',undefined,'reviewedPanels338 post7-gallery');
 const viewport=el('div',undefined,'post7-viewport'),count=el('span'),caption=el('p',undefined,'post7-caption'),strip=el('div',undefined,'post7-strip'),pairStrip=el('div',undefined,'post7-strip');
 count.setAttribute('aria-live','polite');
 const prev=button('‹',()=>move(-1)),next=button('›',()=>move(1));prev.setAttribute('aria-label','Предыдущая панель');next.setAttribute('aria-label','Следующая панель');
 const paging=el('div',undefined,'post7-paging');paging.append(prev,count,next);
 for(const [n,p] of panels.entries()){const b=button(p.label,()=>{i=n;pair=-1;render(true)});b.dataset.index=n;strip.append(b)}
 for(const [n,q] of pairs.entries()){const b=button(q[2],()=>{pair=n;render(true)});b.dataset.index=n;pairStrip.append(b)}
 function move(d){pair=-1;i=(i+d+panels.length)%panels.length;render(true)}
 function render(notify=false){
  viewport.replaceChildren();const q=pairs[pair];
  if(q){
   const box=el('div',undefined,'post7-pair');for(const k of q.slice(0,2)){const p=panels[k],b=button('',()=>zoom(entry,p,layout));b.className='post7-image';b.setAttribute('aria-label','Увеличить: '+p.label);b.append(crop(entry,p,layout,'pair'));const fig=el('figure');fig.append(b,el('figcaption',p.label));box.append(fig)}viewport.append(box);count.textContent='Сравнение';caption.textContent=q[2]+' · один пациент; кадры не совмещены, уровни и масштаб могут различаться.';
  }else{const p=panels[i],b=button('',()=>zoom(entry,p,layout));b.className='post7-image';b.setAttribute('aria-label','Увеличить текущую панель');b.append(crop(entry,p,layout,true));viewport.append(b);count.textContent=(i+1)+' / '+panels.length;caption.textContent=p.label}
  prev.disabled=next.disabled=panels.length<2;for(const b of strip.querySelectorAll('button'))b.setAttribute('aria-pressed',String(pair<0&&Number(b.dataset.index)===i));for(const b of pairStrip.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.index)===pair));if(notify)onChange?.(i,pair);
 }
 const original=el('details');original.append(el('summary','Исходная композиция целиком'),reviewedFigure(entry,{box:[0,0,layout.width,layout.height],label:'Исходная композиция'},layout,false));
 // The original and credit are folded beneath the clinical content.
 const credit=old.querySelector('figcaption').cloneNode(true);original.append(credit);
 gallery.append(viewport,paging,strip,pairStrip,caption);old.replaceWith(gallery);
 const scheme=el('div'),custom=focusedScheme(entry);let hasScheme=Boolean(custom);if(custom)scheme.append(custom);else hasScheme=appendPelvicDiagram(scheme,'rectal',entry.scheme||entry.id);
 if(hasScheme)gallery.after(scheme);render();return {gallery,scheme:hasScheme?scheme:null,original,frame:i,paired:pair};
}
export function comparisonPanel(entry,index){const layout=reviewedLayout(entry);return reviewedFigure(entry,layout.panels[index],layout)}
