import {fieldProfile} from './field-strength.js';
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
 const detail=[offer?.sign,offer?.limit||offer?.axis].filter(v=>typeof v==='string'&&v).join(' · ');
 return detail||sectionProfile?.series||'';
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
 if(f.marks)out.marks=f.marks;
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
const route=(globalThis.location?.pathname||'').split('/').pop().replace(/\.html$/,'');
const sectionProfile=fieldProfile(route);
const generic={};
function fieldNotes(more,field,profile,offer){
 const {grade,sign,axis,limit,method}=offer;
 const details=make('details');details.append(make('summary','Дополнительные признаки'));
 const add=(label,value,to=more)=>{
  if(typeof value!=='string'||!value.trim())return;
  const line=make('p');line.append(make('b',label+' · '),value);to.append(line);
 };
 if(profile){
  const {level,target,series,pitfall,report,source}=profile;
  const rank=grade==='Ограничено'?2:grade==='Обычно видно'?0:grade?1:level;
  const tone=['#86e1b5','#ffd58a','#ffaaa2'][rank];
  const status=grade||['Обычно видно','Зависит от качества','Ограниченная оценка'][rank];
  field.style.setProperty('--tone',tone);more.style.borderColor=tone;
  field.title='МРТ 1,5 Тл · '+status;
  const heading=make('strong','1,5 Тл · '+status);heading.style.color=tone;
  more.append(heading);
  add(grade?'Случай':'Ориентир',grade&&sign?sign:target);
  if(!grade&&sign&&sign!==target&&sign!==limit)add('В этом примере',sign);
  add('Серия и плоскость',series);
  add('Ограничение',pitfall);
  add('В заключении',report);
  if(limit&&limit!==sign&&limit!==pitfall)add('Проверить',limit,details);
  if(axis&&axis!==limit&&axis!==sign)add('Сравнить',axis,details);
  if(details.childElementCount>1)more.append(details);
  if(method)add('Метод примера',method);
  more.append(make('small',(offer.caseId?'Подсказка к случаю':'Общие ориентиры раздела')+' · Поле исходного снимка может отличаться. Оценка учебная. Материал по теме — PMC'+source+'.'));
 }else{
  add('Ограничение',limit);add('Сравнить',axis);
  more.append(make('small','МРТ 1,5 Тл · Проверьте разрешение и артефакты. Поле исходного снимка может отличаться.'));
 }
}
const css=`
aside{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px;padding-block:2px;align-items:stretch}
aside button{min-width:0;font:600 13px/1.2 system-ui;min-height:42px;padding:4px 6px}
aside .ref{color:#a4f0e2;background:#11333b;border-color:#376361;white-space:normal;overflow-wrap:anywhere;text-wrap:balance}
aside .field{max-width:9em;overflow-wrap:anywhere;color:var(--tone,#ffd69a);background:#332b21;border-color:#695339}
aside .ref[hidden]+.field{grid-column:1/-1;max-width:none}
aside div{grid-column:1/-1;background:#122835;color:#e3eff6;font:14px/1.4 system-ui;text-align:left;border-left:3px solid #ffc677;padding:9px;border-radius:8px;overflow-wrap:anywhere}
aside p{margin:3px 0 6px}aside b{color:#abd9e9}aside summary{color:#86e1d1;cursor:pointer;padding:9px 0;font-weight:600}
aside strong{display:block;margin-bottom:5px}
aside .field[aria-expanded=true]{border-color:var(--tone,#ffd69a)}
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
// An explicit normal frame takes precedence. A title alone is not a teaching contrast.
export function comparisonMode(o){
 if(!o?.frame||!o.title||o.quiz||o.noPair)return '';
 if(o.currentNormal||o.normal||o.frame.normal||/(^|[ ·—(])норма([ ·—),]|$)/iu.test(o.title))return 'normal';
 const axis=typeof o.axis==='string'?o.axis.trim():'';
 if(!axis||axis.startsWith('Сопоставьте с темой')||(o.sign&&o.sign===o.peerSign))return '';
 const cue=v=>typeof v==='string'?v.trim().replace(/\s+/g,' ').toLowerCase():'';
 const left=cue(o.sign),right=cue(o.peerSign);
 return left&&right&&left!==right?'diff':'';
}
export function diagnosticBar(root,stage,take,compare,allowed){
 let previous,bar;
 return ()=>{
  const offer=lookup(stage)||(sectionProfile?generic:null);
  if(previous===offer)return;
  // Some pages supply the case after the first image is rendered.
  const expanded=bar?.querySelector('.field')?.getAttribute('aria-expanded')==='true'&&
   (previous===generic||previous?.caseId&&previous.caseId===offer?.caseId);
  previous=offer;bar?.remove();
  if(!offer)return;
  const {title,frame,axis,limit,grade,method}=offer;
  if(!frame&&!axis&&!limit&&!sectionProfile)return;
  bar=make('aside');
  const more=make('div'),ref=make('button'),field=make('button','1,5 Тл');
  more.hidden=!expanded;ref.className='ref';field.className='field';
  const mode=comparisonMode(offer);
  ref.hidden=!mode;
  if(!ref.hidden){
   ref.title=(mode==='normal'?'Норма / Патология':'С чем перепутать?')+' · '+title;
   ref.setAttribute('aria-label',ref.title);
   ref.textContent=mode==='normal'?'Норма / Патология':'С чем перепутать?';
  }
  ref.type=field.type='button';
  field.setAttribute('aria-expanded',String(!!expanded));
  // The regional fallback never reads hidden answers or the name of the suggested comparison.
  const profile=fieldProfile(route,offer.caseId);
  fieldNotes(more,field,profile,offer);
  more.dataset.profile=profile?.key||'';
  field.onclick=()=>{more.hidden=!more.hidden;field.setAttribute('aria-expanded',String(!more.hidden))};
  const error=make('small');error.setAttribute('role','status');
  ref.onclick=async()=>{
   const a=take();if(!a)return;
   ref.disabled=true;error.textContent='';
   try{
    const b=await prepare(frame,title,allowed);
    if(!ref.isConnected||lookup(stage)!==offer)return;
    if(a.src===b.src&&a.box.every((v,i)=>Math.abs(v-b.box[i])<.015)){
     error.textContent='Этот кадр уже открыт. Выберите другой срез.';return;
    }
    b.cue=[offer.peerSign,frame.method,frame.label||frame.caption].filter(v=>typeof v==='string'&&v).join(' · ')||b.title;
    a.role=mode==='normal'?(offer.currentNormal?'Норма':'Патология'):'Находка';
    b.role=mode==='normal'?(offer.currentNormal?'Патология':'Норма'):'Другой вариант';
    a.cue=offer.sign||a.cue;b.cue=offer.peerSign||b.cue;
    compare(mode==='normal'&&!offer.currentNormal?[b,a]:[a,b],axis||limit||'Сопоставьте одну и ту же структуру.');
   }catch{error.textContent='Второй кадр недоступен. Исходный снимок сохранён.'}
   finally{ref.disabled=false}
  };
  if(!root.querySelector('[data-diagnostic]')){
   const style=make('style',css);style.dataset.diagnostic='';root.append(style);
  }
  if(offer.nonMRI)bar.append(ref,error);
  else bar.append(ref,field,more,error);
  root.append(bar);
 };
}

// Use the same condition keys as the brain viewer. A mixed list has no fixed reference.
const brain={
 'brain-infections':{abscess:'glioblastoma/typical',cerebritis:'abscess',meningitis:'brain-metastases/lepto',hsv:'stroke/ischemia',tb:'abscess',toxo:'mimics',fungal:'abscess',pml:'demyelination/ms',ncc:'toxo',mimics:'toxo',pachy:'meningioma/Менингиома en plaque'},
 'brain-metastases':{single:'glioblastoma/typical',multiple:'glioblastoma/multiple',blood:'stroke/blood-acute',lepto:'brain-infections/meningitis',dural:'meningioma/Менингиома en plaque',ventricle:'meningioma/intraventricular'},
 glioblastoma:{typical:'brain-metastases/single',multiple:'brain-metastases/multiple',callosal:'demyelination/tdl',cerebellar:'brain-metastases/single'},
 stroke:{ischemia:'blood-acute','blood-super':'blood-acute','blood-acute':'ischemia','blood-early':'blood-late','blood-late':'blood-early','blood-chronic':'blood-late',transformation:'ischemia','blood-other':'blood-acute'},
 demyelination:{ms:'mimics',nmosd:'mogad',mogad:'nmosd',adem:'ms',tdl:'glioblastoma/typical',balo:'tdl',myelitis:'nmosd',mimics:'ms'},
 atrophy:{},
 meningioma:{intraventricular:'brain-metastases/ventricle','Имитатор: дуральный метастаз':'Менингиома en plaque'}
};
let last;
export function brainReference(){
 const select=document.getElementById('condition306');
 if(!select)return;
 const page=location.pathname.split('/').pop().replace(/\.html$/,''),id=select.value;
 if(!brain[page]||last===id)return;
 last=id;
 const target=brain[page][id]||'';
 const [group,key]=target.includes('/')?target.split('/'):[page,target];
 const axis=({
  'brain-infections':'Где находится очаг и какая часть ограничивает диффузию? Сверьте DWI и ИКД.',
  'brain-metastases':'Сопоставьте локализацию, границы очага и зону изменения сигнала вокруг него.',
  glioblastoma:'Сравните контур усиления и распространение изменений на FLAIR за его пределами.',
  demyelination:'Сравните форму очагов и их расположение относительно желудочков и коры.',
  meningioma:'Сопоставьте основание узла, прилежащую кость и распространение вдоль оболочек.'
 })[page];
 diagnostic(document,target?{...fromGallery(gallery[group]?.[key],axis),caseId:id,sign:gallery[page]?.[id]?.[0],differential:!!axis,peerSign:gallery[group]?.[key]?.[0]}:null);
}
