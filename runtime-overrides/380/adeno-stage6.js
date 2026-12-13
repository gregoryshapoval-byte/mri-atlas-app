import {femalePanel} from './female-console.js';
import {cases} from './adeno-stage6-data.js';
const el=id=>document.getElementById(id),make=(tag,text)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;return n;};
const button=(text,fn)=>{const b=make('button',text);b.type='button';b.onclick=fn;return b;};
const q=new URLSearchParams(location.search),root=el('adenoClinical'),stage=el('adenoStage'),choice=el('adenoCase'),pager=el('adenoPager'),caption=el('adenoCaption'),frames=el('adenoFrames'),links=el('adenoNorm'),report=el('adenoReport');
let c=cases.find(x=>x.id===q.get('caseAdeno'))||cases[1],frame=Math.max(0,Math.min(c.panels.length-1,Math.trunc(+q.get('frame')||0))),full=false,sync=false,ro;
for(const x of cases){const o=make('option',x.title);o.value=x.id;choice.append(o);}
function persist(){const u=new URL(location.href);u.searchParams.set('caseAdeno',c.id);u.searchParams.set('frame',frame);history.replaceState(null,'',u);}
function select(x,f=0){c=x;frame=f;full=false;choice.value=c.id;sync=true;document.querySelector('[data-pattern="'+c.pattern+'"]').click();sync=false;render();}
choice.onchange=()=>select(cases.find(x=>x.id===choice.value));
for(const b of document.querySelectorAll('[data-pattern]'))b.addEventListener('click',()=>{if(!sync)select(cases.find(x=>x.pattern===+b.dataset.pattern)||cases[0]);});
function display(p){ro?.disconnect();const im=make('img');im.src=p.src;im.alt=p.label;const box=make('div');box.className='adenoCrop';stage.replaceChildren(box);box.append(im);
 let [x,y,w,h]=p.box;if(!full){const [cx,cy,f]=p.focus,ww=w*f,hh=h*f;x+=Math.max(0,Math.min(w-ww,cx*w-ww/2));y+=Math.max(0,Math.min(h-hh,cy*h-hh/2));w=ww;h=hh;}
 function fit(){if(!im.naturalWidth)return;const scale=Math.min(stage.clientWidth/w,stage.clientHeight/h);box.style.width=w*scale+'px';box.style.height=h*scale+'px';Object.assign(im.style,{width:im.naturalWidth/w*100+'%',height:im.naturalHeight/h*100+'%',left:-x/w*100+'%',top:-y/h*100+'%'});}
 im.onload=fit;if(im.complete)fit();ro=new ResizeObserver(fit);ro.observe(stage);
}
function step(f){frame=Math.max(0,Math.min(c.panels.length-1,f));full=false;renderFrame();}
function renderFrame(){const p=c.panels[frame];display(p);caption.textContent=p.label;const prev=button('‹',()=>step(frame-1)),next=button('›',()=>step(frame+1));prev.disabled=frame===0;next.disabled=frame===c.panels.length-1;pager.replaceChildren(prev,make('output',(frame+1)+' / '+c.panels.length),next,button(full?'Прицельно':'Весь кадр',()=>{full=!full;renderFrame();}),button('Оригинал',()=>{const dialog=el('adenoOriginal');const im=make('img');im.src=p.src;im.alt=p.label;el('adenoOriginalImage').replaceChildren(im);dialog.showModal();}));
 frames.replaceChildren(...c.panels.map((p,i)=>{const b=button(p.label,()=>step(i));b.setAttribute('aria-pressed',String(i===frame));return b;}));for(const a of links.querySelectorAll('a')){const u=new URL(a.href);u.searchParams.set('returnAdeno',c.id);u.searchParams.set('returnFrame',frame);a.href=u.href;}persist();}
const normalTargets=[['AX','629-contraste_',5],['SAG','630-contraste_',35],['COR','631-contraste_',54]];
function render(){femalePanel('adeno',c,stage,pager);el('adenoFinding').textContent=c.finding;el('adenoTrap').textContent=c.trap;report.value=c.report;el('adenoCount').textContent=(cases.indexOf(c)+1)+' / '+cases.length+' · '+c.title;el('adenoCredit').replaceChildren(make('span',c.credit));if(c.doi){const a=make('a',' · Рис. '+c.figure+' · источник');a.href='https://doi.org/'+c.doi;const l=make('a',' · '+c.license);l.href='https://creativecommons.org/licenses/by/4.0/';el('adenoCredit').append(a,l,' · Виртуальное окно, исходные стрелки сохранены.');}
 links.replaceChildren(...normalTargets.map(([label,series,f])=>{const a=make('a','Норма · '+label);a.href='female-pelvis-mri.html?'+new URLSearchParams({series,frame:f,profile:'uterus',structure:'8315',returnAdeno:c.id,returnFrame:frame,pelvisOrigin:'female'});return a;}));renderFrame();}
let before=null;el('adenoCompareNormal').onclick=()=>{if(c.id!=='normal')before={c,frame};select(cases[0]);};el('adenoCompareMyoma').onclick=()=>{if(c.id!=='myoma')before={c,frame};select(cases.find(x=>x.id==='myoma'));};el('adenoCompareBack').onclick=()=>{if(before){const {c,frame}=before;before=null;select(c,frame);}};
el('adenoCloseOriginal').onclick=()=>el('adenoOriginal').close();
el('adenoCopy').onclick=async()=>{try{await navigator.clipboard.writeText(report.value);el('adenoCopyStatus').textContent='Скопировано';}catch{report.focus();report.select();el('adenoCopyStatus').textContent='Выделено для ручного копирования';}};
function calculate(){const j=el('adenoJZ').valueAsNumber,m=el('adenoWall').valueAsNumber;el('adenoRatio').textContent=Number.isFinite(j)&&Number.isFinite(m)&&j>0&&m>=j?('JZ / миометрий = '+(100*j/m).toFixed(1)+'%. Это косвенный признак, не диагноз.'):'Введите измеренные толщины на одном участке; при неразличимой JZ оставьте поле пустым.';}
for(const id of ['adenoJZ','adenoWall'])el(id).addEventListener('input',calculate);calculate();
select(c,frame);
