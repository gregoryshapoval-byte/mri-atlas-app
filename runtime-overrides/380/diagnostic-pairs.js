import {gallery} from './comparison-frames.js';
// A suggested reference is independent of the two user-controlled comparison slots.
const offers=new WeakMap();
export function diagnostic(scope,options){
 if(!scope)return;
 offers.set(scope,options);
 // Some consoles are mounted after image load and have no further image mutations.
 if(scope.isConnected)document.dispatchEvent(new Event('atlas-reference'));
}
function lookup(stage){
 for(let n=stage;n;n=n.parentNode)if(offers.has(n))return offers.get(n);
}
export function frameCue(stage){
 const offer=lookup(stage);
 return [offer?.sign,offer?.limit||offer?.axis].filter(v=>typeof v==='string'&&v).join(' · ');
}
export function fromGallery(item,axis,limit){
 if(!item)return {axis,limit};
 const [title,file,ratio,box,matrix]=item;
 return {axis,limit,title,frame:{file,ratio,box,matrix}};
}
export function material(cases,id,leadingFrame){
 const c=cases.find(x=>x.id===id);
 return c?.frames[leadingFrame(c)]||c?.frames[0];
}
function absolute(f){return new URL(f.file||f.src,location.href).href}
async function prepare(f,title,allowed){
 const src=absolute(f);
 if(!allowed(src))throw Error('Missing local frame');
 const img=new Image();img.src=src;await img.decode();
 const W=img.naturalWidth,H=img.naturalHeight;
 const label=String(f.label||f.caption||'').replace(/^([A-ZА-Я]) · /,'панель $1 · ');
 const out={src,title:[title,f.method,label].filter(Boolean).join(' · '),ratio:W/H,box:[.5,.5,1,1],matrix:[1,0,0,1],x:0,y:0,z:1};
 if(Array.isArray(f.zoom)&&f.zoom.length===3&&f.zoom.every(Number.isFinite)&&
    f.zoom.slice(0,2).every(v=>v>=0&&v<=1))out.focus=f.zoom;
 if(f.ratio&&f.matrix)return {...out,ratio:f.ratio,box:f.box,matrix:f.matrix};
 // Navigator crops carry the original dimensions. Gallery boxes are source pixels.
 const rect=f.crop||f.box;
 if(rect){
  const [a,b,x,y,w,h]=rect.length===6?rect:[W,H,...rect];
  if(!(w>0&&h>0&&a>0&&b>0&&x>=-1&&y>=-1&&x+w<=a+2&&y+h<=b+2))throw Error('Invalid panel');
  out.ratio=w/h;
  out.box=[(a/2-x)/w,(b/2-y)/h,a/w,b/h];
 }
 return out;
}
// Acquisition checks only. These are not estimates of sensitivity or source field strength.
const checks=[
 [/^knee-|^ankle-|^talar-|^heel-|^elbow-|^wrist-|^shoulder-|^cuff|^biceps-/,'Проверьте ход структуры на соседних срезах и во второй плоскости. Учитывайте частичный объём.'],
 [/^bone-/,'Сопоставьте T1 и чувствительную к жидкости серию. Проверьте равномерность подавления жира.'],
 [/^orbit-|^optic-/,'Проверьте толщину среза, движения глаз и равномерность подавления жира в орбитах.'],
 [/^breast-|^liver-/,'При сравнении фаз проверьте время съёмки и совмещение срезов до и после контрастирования.'],
 [/^brain-|^meningioma|^glioblastoma|^stroke|^atrophy|^demyelination/,'Сверьте последовательность, толщину срезов и плоскость. При оценке динамики проверьте сопоставимость серий.'],
 [/^prostate-|^rectal-|^orads-|^female-|^cervical-|^endometrial-/,'Сверьте плоскость среза с осью органа. Для DWI и ИКД проверьте совмещение с T2 и геометрические искажения.']
];
function acquisition(){
 const page=location.pathname.split('/').pop();
 return checks.find(([pattern])=>pattern.test(page))?.[1]||'Проверьте разрешение, толщину срезов и артефакты на целевой серии.';
}
const css=`
aside{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px;padding-block:2px;align-items:stretch}
aside button{min-width:0;font:600 13px/1.2 system-ui;min-height:42px;padding:4px 6px}
aside .ref{color:#a4f0e2;background:#11333b;border-color:#376361;white-space:normal;overflow-wrap:anywhere;text-wrap:balance}
aside .field{max-width:9em;overflow-wrap:anywhere;color:#ffd69a;background:#332b21;border-color:#695339}
aside .ref[hidden]+.field{grid-column:1/-1;max-width:none}
aside div{grid-column:1/-1;background:#122835;color:#e3eff6;font:14px/1.4 system-ui;text-align:left;border-left:3px solid #ffc677;padding:9px;border-radius:8px;overflow-wrap:anywhere}
aside p{margin:2px 0 6px}
aside small{display:block}aside>small{grid-column:1/-1}aside>small:empty{display:none}
`;
const make=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n};
// Keep laterality and distinguishing qualifiers in the full accessible name and viewer.
export function pairCaption(title){
 const short=title.trim().replace(/^Для сравнения · /,'')
  .replace('Прогрессирующая мультифокальная лейкоэнцефалопатия (ПМЛ)','ПМЛ');
 if(short.length<=38)return short;
 const parts=short.split(' · ');
 if(parts.length===2&&/объёмного образования/.test(parts[0]))
  return parts[1].includes('(DCIS)')?'DCIS · сегментарное усиление':parts[1];
 return short;
}
export function diagnosticBar(root,stage,take,compare,allowed){
 let previous,bar;
 return ()=>{
  const offer=lookup(stage);
  if(previous===offer)return;
  previous=offer;bar?.remove();
  if(!offer)return;
  const {title,frame,axis,limit,grade,method}=offer;
  if(!frame&&!axis&&!limit)return;
  bar=make('aside');
  const more=make('div'),ref=make('button'),field=make('button','1,5 Тл'+(grade?' · '+grade:''));
  more.hidden=true;ref.className='ref';field.className='field';
  ref.hidden=!(frame&&title);
  if(!ref.hidden){
   ref.title='А/Б · '+title;
   ref.setAttribute('aria-label',ref.title);
   ref.textContent='А/Б · '+pairCaption(title);
  }
  ref.type=field.type='button';
  field.setAttribute('aria-expanded','false');
  if(limit)more.append(make('p',limit));
  if(axis&&axis!==limit)more.append(make('p',axis));
  if(method)more.append(make('small',method));
  more.append(make('small','МРТ 1,5 Тл · '+acquisition()+' Поле исходного снимка может отличаться.'));
  field.onclick=()=>{more.hidden=!more.hidden;field.setAttribute('aria-expanded',String(!more.hidden))};
  const error=make('small');error.setAttribute('role','status');
  ref.onclick=async()=>{
   const a=take();if(!a)return;
   ref.disabled=true;error.textContent='';
   try{
    const b=await prepare(frame,title,allowed);
    if(!ref.isConnected||lookup(stage)!==offer)return;
    if(a.src===b.src&&a.box.every((v,i)=>Math.abs(v-b.box[i])<.015)){
     error.textContent='Этот кадр уже открыт. Выберите другой срез А.';return;
    }
    b.cue=[offer.peerSign,frame.method,frame.label||frame.caption].filter(v=>typeof v==='string'&&v).join(' · ')||b.title;
    compare([a,b],axis||limit||'');
   }catch{error.textContent='Второй кадр недоступен. Откройте «Отличия» для текстового сравнения.'}
   finally{ref.disabled=false}
  };
  if(!root.querySelector('[data-diagnostic]')){
   const style=make('style',css);style.dataset.diagnostic='';root.append(style);
  }
  bar.append(ref,field,more,error);root.append(bar);
 };
}

// Use the same condition keys as the brain viewer. A mixed list has no fixed reference.
const brain={
 'brain-infections':{abscess:'glioblastoma/typical',cerebritis:'abscess',empyema:'abscess',ventriculitis:'meningitis',meningitis:'brain-metastases/lepto',hsv:'stroke/ischemia',tb:'abscess',toxo:'mimics',fungal:'abscess',pml:'demyelination/ms',ncc:'toxo',mimics:'toxo',pachy:'meningioma/Менингиома en plaque'},
 'brain-metastases':{single:'glioblastoma/typical',multiple:'glioblastoma/multiple',blood:'stroke/blood-acute',lepto:'brain-infections/meningitis',dural:'meningioma/Менингиома en plaque',ventricle:'meningioma/intraventricular'},
 glioblastoma:{typical:'brain-metastases/single',multiple:'brain-metastases/multiple',callosal:'demyelination/tdl',cerebellar:'brain-metastases/single'},
 stroke:{ischemia:'blood-acute','blood-super':'blood-acute','blood-acute':'ischemia','blood-early':'blood-late','blood-late':'blood-early','blood-chronic':'blood-late',transformation:'ischemia','blood-other':'blood-acute'},
 demyelination:{ms:'mimics',nmosd:'mogad',mogad:'nmosd',adem:'ms',tdl:'glioblastoma/typical',balo:'tdl',myelitis:'nmosd',mimics:'ms'},
 atrophy:{mta:'gca',gca:'mta',pa:'gca',parkinson:'gca'},
 meningioma:{intraventricular:'brain-metastases/ventricle','Имитатор: дуральный метастаз':'Менингиома en plaque'}
};
let last;
export function brainReference(){
 const select=document.getElementById('condition306');
 if(!select)return;
 const page=location.pathname.split('/').pop().replace(/\.html$/,''),id=select.value;
 if(!brain[page]||last===id)return;
 last=id;
 const target=brain[page][id]||(page==='meningioma'&&gallery[page][id]?'Имитатор: дуральный метастаз':'');
 const [group,key]=target.includes('/')?target.split('/'):[page,target];
 const axis=page==='atrophy'?'Сопоставьте распределение атрофии. Примеры относятся к разным шкалам.':'Сопоставьте локализацию и характер сигнала с учётом последовательности.';
 diagnostic(document,target?{...fromGallery(gallery[group]?.[key],axis),caseId:id,sign:gallery[page]?.[id]?.[0]}:null);
}
