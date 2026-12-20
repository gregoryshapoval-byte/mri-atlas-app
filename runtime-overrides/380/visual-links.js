import {linkStructures} from './structure-links.js';
// UI colours. The source rasters and anatomical overlays retain their original palettes.
export const palette={main:'#69e3cb',secondary:'#ffc677',other:'#bfadff',nerve:'#ffe258',defect:'#ff8e88'};
export function switcher(labels,start,paint){
 const host=document.createElement('atlas-switch');
 const root=host.attachShadow({mode:'open'}),style=document.createElement('style');
 style.textContent=`
 :host{display:block;width:100%;min-width:0;grid-column:1/-1;margin:6px 0}
 div{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(90px,45%),1fr));gap:4px;padding:4px;background:#081621;border-radius:12px}
 button{min-width:0;min-height:42px;border:1px solid transparent;border-radius:9px;color:#c9e2ec;background:#132a3b;font:600 13px/1.2 system-ui;padding:5px;overflow-wrap:anywhere;cursor:pointer}
 button[aria-pressed=true]{border-color:#69e3cb;color:#adf7ea;background:#214b4c}
 button[data-defect][aria-pressed=true]{border-color:#ff8e88;color:#ffcec9;background:#522f37}
 button:focus-visible{outline:2px solid white}`;
 const rail=document.createElement('div');rail.setAttribute('role','group');rail.setAttribute('aria-label','Вариант схемы');
 root.append(style,rail);
 const buttons=labels.map((label,i)=>{
  const b=document.createElement('button');b.type='button';b.textContent=label;
  if(label==='Патология')b.dataset.defect='';
  b.onclick=()=>{show(i);if(host.isConnected)matchPlates()};rail.append(b);return b;
 });
 function show(i){
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  paint(i);
 }
 show(start);return host;
}
export function deck(parent,panels,labels,start=0){
 if(panels.length<2)return;
 const bar=switcher(labels,start,i=>panels.forEach((p,j)=>{
  p.hidden=i!==j;
  p.style.setProperty('display',i===j?'block':'none','important');
  p.style.width='100%';
 }));
 parent.before(bar);
 parent.style.display='block';
}
// Attach handlers to the existing SVG nodes, so coordinates and orientation never change.
export function mark(node,title,fn){
 node.style.cursor='pointer';node.setAttribute('role','button');node.setAttribute('tabindex','0');
 node.setAttribute('aria-label',title);
 node.onclick=e=>{e.stopPropagation();fn()};
 node.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();e.stopPropagation();fn()}};
}
export function focusView(node,color=palette.main){
 if(!node?.isConnected)return;
 node.scrollIntoView({block:'center',behavior:'instant'});
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
  node.animate([{outline:'2px solid '+color,outlineOffset:'1px'},{outline:'2px solid transparent',outlineOffset:'3px'}],{duration:1400});
}

// Case-level navigation never implies pixel correspondence. Ignore quiz answers,
// hidden descriptions, diagrams from another card and other gallery entries.
const plates=[
 '.ka-art','.kPlate','#cs3-scheme','#ls4-scheme','.inst5-scheme','#diagram','#patternFigure','#patternfigure',
 '.wrist-comparison-diagrams','#scheme','#scheme274','.case-scheme','.breast-case-scheme',
 '.bCase [id$="-scheme"]','.abdominal-case-diagram','.post5-scheme','.ec-scheme','.f12-scheme',
 '.a11-scheme','.endoScheme','.whiteMatterScheme','.nerveTree','.tumorScheme','.b282diagram',
 'details'
].join(',');
export function matchPlates(){
 const stack=[],bindings=new Map();
 for(const node of document.querySelectorAll('atlas-ab,button.review13,'+plates)){
  if(node.localName==='details'&&!node.querySelector(':scope > figure > img[src^="data:image/svg"]'))continue;
  if(node.localName==='atlas-ab'){
   if(node.pairPlate&&node.offsetHeight){bindings.set(node,null);stack.push(node)}
  }else if(node.matches('button.review13'))stack.length=0;
  else if(stack.length&&!node.closest('dialog:not(#kReader),[data-compact13]')){
   const art=node.matches('svg,img')?node:Array.from(node.querySelectorAll('svg,img')).find(el=>!el.querySelector('image'));
   if(!art||!art.getClientRects().length)continue;
   for(const row of stack.splice(0)){
    const card=row.closest('.bCase,.clinicalExample,.a274-case,.f12-card,.b282case');
    if(!card||card.contains(node))bindings.set(row,node.getBoundingClientRect().height>35?node:art);
   }
  }
 }
 for(const [row,plate] of bindings)row.pairPlate(plate);
 linkStructures([...bindings.values()].filter(Boolean),matchPlates);
}

// Points mode retains coloured regions and nerve tracks, including their geometry.
const modeKey='atlas.nerve.labels';
export function labelModes(svg,key,reveal=false){
 let mode=0;
 try{mode=Number(localStorage.getItem(modeKey))}catch{}
 if(![0,1,2].includes(mode))mode=0;
 if(reveal&&mode===2)mode=1;
 const bar=switcher(['Подписи','Только точки','Без меток'],mode,i=>{
  for(const node of svg.querySelectorAll(':scope > :not(image), g > *')){
   const label=node.matches('text,path,circle[r="11"]');
   node.style.display=i===2||i===1&&label?'none':'';
  }
  key.style.display=i===0?'':'none';
  try{localStorage.setItem(modeKey,String(i))}catch{}
 });
 bar.shadowRoot.querySelector('div').setAttribute('aria-label','Разметка снимка');
 svg.labelBar?.remove();svg.labelBar=bar;svg.after(bar);
}
