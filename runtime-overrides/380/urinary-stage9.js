import {pelvicCase} from './pelvis-console.js';
import {viRadsPattern} from './urinary-stage9-rules.js';
import {bladderCases,urethraCases,mimics,urethraTopics,normalLink} from './urinary-stage9-data.js';
import {appendCaseScheme} from './case-schemes341.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';
const $=id=>document.getElementById(id);
const n=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const add=(p,tag,text,cls)=>p.appendChild(n(tag,text,cls));
const button=(text,fn)=>{const b=n('button',text);b.type='button';b.onclick=fn;return b};
const link=(text,href)=>{const a=n('a',text);a.href=href;return a};
const q=()=>new URL(location.href);
const page=document.body.dataset.urinaryPage;
const isBladder=page==='bladder';
const origin=q().searchParams.get('pelvisOrigin');
if(isBladder&&['male','female'].includes(origin)){
 const header=document.querySelector('header');
 header.prepend(link(origin==='male'?'‹ Мужской таз':'‹ Женский таз','region.html?area='+origin+'-pelvis'));
 header.style.flexWrap='wrap';
}
const mainCases=isBladder?bladderCases:urethraCases;
const topics=isBladder?mimics:urethraTopics;
const pageFile=isBladder?'virads.html':'male-urethra.html';
const all=[...mainCases,...topics];
const picker=$('categoryPicker'),view=$('caseView');
let selected=mainCases[0],frame=0,opener,scale=1;
const dlg=$('imageDialog');
function zoom(src,title,caption,b){opener=b; $('zoomTitle').textContent=title;$('zoomCaption').textContent=caption;$('zoomImage').src=src;$('zoomImage').alt=title;setScale(1);dlg.showModal()}
function setScale(x){scale=Math.max(1,Math.min(4,x));$('zoomImage').style.width=(scale*100)+'%';$('zoomLevel').textContent=scale+'×';$('zoomOut').disabled=scale===1;$('zoomIn').disabled=scale===4;}
$('closeZoom').onclick=()=>dlg.close();$('zoomIn').onclick=()=>setScale(scale+1);$('zoomOut').onclick=()=>setScale(scale-1);$('zoomReset').onclick=()=>setScale(1);dlg.addEventListener('close',()=>opener?.focus({preventScroll:true}));
const select=n('select',null,'u9pick');select.setAttribute('aria-label','Клинический пример или тема');
for(const c of all){const o=n('option',c.title+(c.panels?'':' · схема'));o.value=c.id;select.append(o)}
picker.append(select);select.onchange=()=>choose(select.value,0);
if(isBladder){const row=n('div',null,'u9grid');for(const c of bladderCases.filter(c=>c.category)){const b=button('VI-RADS '+c.category,()=>choose(c.id,0));b.dataset.case=c.id;row.append(b)}picker.append(row)}
function save(){const u=q();u.searchParams.set('urinaryCase',selected.id);u.searchParams.set('frame',String(frame));if(selected.category)u.searchParams.set('category',selected.category);else u.searchParams.delete('category');history.replaceState(null,'',u)}
function normalFamily(c){return isBladder?'bladder':(['stricture','fistula-abscess','urethral-fistula'].includes(c.id)?'bulbar':'urethra')}
function normals(parent,c){const box=add(parent,'div',null,'u9normal');for(const [p,label] of [['ax','AX · аксиальная'],['sag','SAG · сагиттальная'],['cor','COR · корональная']])box.append(link(label+(normalFamily(c)==='bulbar'&&p==='sag'?' · проксимальный ориентир':''),normalLink(page,c.id,frame,p,normalFamily(c))));return box}
function report(parent,c){add(parent,'h3','Условный пример описания и заключения');add(parent,'p','Не протокол пациента на опубликованном снимке. При работе укажите фактические размеры, локализацию, доступность серий и ограничения.','u9notice');add(parent,'div','Описание: '+c.report[0]+'\n\nЗаключение: '+c.report[1],'u9report')}
function schematic(parent,c){
 const bladder='<ellipse cx="160" cy="83" rx="117" ry="62" fill="#163c48" stroke="#b6c9d8" stroke-width="12"/>';
 const shapes={fold:'<path d="M65 58l17 15-17 15 17 15m175-45-17 15 17 15-17 15" stroke="#e6bc80" stroke-width="8" fill="none"/>',clot:'<ellipse cx="140" cy="110" rx="37" ry="18" fill="#e7ad75"/>',diffuse:'<ellipse cx="160" cy="83" rx="107" ry="52" stroke="#e7ad75" stroke-width="12" fill="none"/>',scar:'<path d="M215 30q20 25 44 38" stroke="#e7ad75" stroke-width="11" fill="none"/>',divert:'<circle cx="285" cy="82" r="25" fill="#163c48" stroke="#b6c9d8" stroke-width="4"/><circle cx="292" cy="82" r="12" fill="#e7ad75"/>',neck:'<path d="M125 157q0-48 35-48t35 48" fill="#e7ad75"/>',leak:'<path d="M264 103q25 20 42 49" stroke="#65cfe0" stroke-width="12" stroke-dasharray="4 4"/>',fistula:'<path d="M130 103q45 12 93 59" stroke="#e7ad75" stroke-width="10" fill="none"/>',tumor:'<ellipse cx="148" cy="112" rx="24" ry="15" fill="#e7ad75"/>'};
 const urethral='<ellipse cx="115" cy="32" rx="40" ry="24" fill="#163c48" stroke="#b6c9d8" stroke-width="5"/><path d="M115 56v44q0 30 32 35h70" stroke="#b6c9d8" stroke-width="12" fill="none"/>';
 const f=add(parent,'figure',null,'u9scheme');const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 320 178');svg.setAttribute('role','img');svg.setAttribute('aria-label','Условная схема: '+c.title);svg.innerHTML='<rect width="320" height="178" fill="#102030"/>'+(isBladder?bladder:urethral)+shapes[c.shape];f.append(svg);add(f,'figcaption','Условная схема · выделение оранжевым патологического признака (голубым — жидкость). Не МР-снимок.');
}
function compare(parent,c){if(!c.category)return;const other=bladderCases.find(x=>x.category===(c.category===5?4:c.category+1));const det=add(parent,'details');add(det,'summary','Сравнить соседние категории · разные пациенты');const row=add(det,'div',null,'u9compare');for(const a of [c,other]){const f=add(row,'figure'),p=a.panels.find(p=>p.sequence==='T2');const img=add(f,'img');img.src=p.file;img.alt='VI-RADS '+a.category+' · Т2';add(f,'figcaption','VI-RADS '+a.category+' · Т2; '+a.why);f.append(button('Открыть категорию '+a.category,()=>choose(a.id,0)))}}
function choose(id,index=0,update=true){
 selected=all.find(c=>c.id===id)||mainCases[0];frame=Math.max(0,Math.min((selected.panels?.length||1)-1,Number.isFinite(+index)?Math.trunc(+index):0));select.value=selected.id;
 for(const b of picker.querySelectorAll('[data-case]'))b.setAttribute('aria-pressed',String(b.dataset.case===selected.id));
 const c=selected;view.replaceChildren();const article=add(view,'article',null,'card');article.dataset.caseId=c.id;add(article,'h2',c.title);
 if(c.panels){const title=add(article,'p',null,'u9method');const stage=button('',()=>{const p=c.panels[frame];zoom(p.file,p.sequence,p.caption,stage)});stage.className='u9stage';stage.setAttribute('aria-label','Увеличить клинический кадр');const img=add(stage,'img');article.append(stage);
 const bar=add(article,'div',null,'u9bar');const prev=button('‹ Назад',()=>show(frame-1));const count=add(bar,'output');bar.prepend(prev);const next=button('Далее ›',()=>show(frame+1));bar.append(next);
 const caption=add(article,'div',null,'u9caption');const series=add(article,'div',null,'u9grid');const bs=c.panels.map((p,i)=>{const b=button(p.sequence.length>28?'Композиция '+(i+1):p.sequence,()=>show(i));series.append(b);return b});
 function show(i,write=true){frame=Math.max(0,Math.min(c.panels.length-1,i));const p=c.panels[frame];img.src=p.file;img.alt=c.title+' · '+p.sequence;title.textContent=p.method+' · '+p.sequence;caption.textContent=p.sequence+'. '+p.caption;count.textContent=(frame+1)+' / '+c.panels.length;prev.disabled=frame===0;next.disabled=frame===c.panels.length-1;bs.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===frame)));if(article.querySelector('.u9normal'))article.querySelectorAll('.u9normal a').forEach((a,j)=>a.href=normalLink(page,c.id,frame,['ax','sag','cor'][j],normalFamily(c)));if(write)save()}
 show(frame,false);
 import('./personal252.js').then(m=>{if(article.isConnected)m.caseTools(series)});
 if(c.original)article.append(button('Исходная композиция',()=>zoom(c.original,c.title,c.context,article.querySelector('.u9stage'))));
 appendCaseScheme(article,c.family,c.schemeKey);
 }else{add(article,'p','Подтверждённого клинического МР-примера в подборке нет. Ниже только условная схема и учебное описание.','note');schematic(article,c)}
 add(article,'h3','На что смотреть');if(c.context)add(article,'p',c.context,'context');add(article,'p',c.why);if(c.histology)add(article,'p','Гистология: '+c.histology);if(c.boundary)add(article,'p',c.boundary);add(article,'p',c.limit,'limit');
 add(article,'h3',q().searchParams.get('pelvisOrigin')==='female'?'Сравнить с нормой · женский таз и мужские ориентиры':'Сравнить с нормой · точки на исходной анатомии');const anatomy=normals(article,c);
 if(q().searchParams.get('pelvisOrigin')==='female'){
  anatomy.before(link('Норма · женский таз','female-pelvis-mri.html'),n('p','Ниже — ориентиры мужского таза.'));
 }
 if(isBladder)compare(article,c);
 else if(['anastomosis','anastomosis-scar'].includes(c.id)){const other=urethraCases.find(x=>x.id===(c.id==='anastomosis'?'anastomosis-scar':'anastomosis'));const det=add(article,'details');add(det,'summary','Сравнение: послеоперационный рубец и стеноз (разные опубликованные примеры)');const row=add(det,'div',null,'u9compare');for(const a of [c,other]){const f=add(row,'figure'),img=add(f,'img');img.src=a.panels[0].file;img.alt=a.title;add(f,'figcaption',a.title);f.append(button('Открыть пример',()=>choose(a.id,0)))}}report(article,c);
 if(c.citation){const ref=add(article,'p',null,'source');ref.append(link(c.citation.author+' · '+c.citation.figure,c.citation.url),document.createTextNode(' · '+c.citation.license+(c.panels.some(p=>p.file.startsWith('urinary-stage9/'))?' · панели кадрированы из исходной композиции':' · источник сохранён')))}
 pelvicCase(article,c,isBladder?'bladder':'urethra',{picker:select,items:all,missing:!c.panels});
 article.querySelector('h3')?.classList.add('pcOld');
 if(update)save();
}
const u=q();const requested=u.searchParams.get('urinaryCase')||(isBladder?(u.searchParams.get('category')?'vi'+u.searchParams.get('category'):null):location.hash.slice(1));choose(requested,u.searchParams.get('frame'),false);
window.addEventListener('popstate',()=>{const u=q();choose(u.searchParams.get('urinaryCase')|| (isBladder?'vi'+u.searchParams.get('category'):location.hash.slice(1)),u.searchParams.get('frame'),false)});
if($('extraCases')){const row=add($('extraCases'),'div',null,'u9grid');for(const c of [...bladderCases.filter(c=>!c.category),...mimics])row.append(button(c.title,()=>{choose(c.id,0);$('examples').scrollIntoView({block:'start'})}))}
if($('u9rules')){
 const host=$('u9rules'),p=add(host,'p','Только для первичной оценки одной опухоли на полноценной диагностической mpMRI. При спорных сочетаниях помощник не выставляет балл.','u9notice');
 const controls=add(host,'div',null,'u9rules');const fields={};
 for(const [key,label,opts] of [['context','Контекст',[['','Выберите'],['primary','До лечения · обычная стенка'],['post','После ТУР / терапии'],['divert','Дивертикул / нет детрузора'],['other','Другая ситуация']]],...['sc','dw','ce'].map((k,i)=>[k,['SC · T2','DW · ДВИ/ИКД','CE · ДКУ'][i],[['','Не оценено'],...Array.from({length:5},(_,i)=>[String(i+1),String(i+1)])]])]){
  const wrap=add(controls,'label',label);const sel=add(wrap,'select',null,'u9pick');for(const [value,text] of opts){const opt=add(sel,'option',text);opt.value=value}fields[key]=sel;sel.onchange=refresh;
 }
 for(const [key,label] of [['adequate','Все три серии диагностического качества'],['sameLesion','Один очаг, сопоставимый уровень']]){const lab=add(host,'label',null,'u9check');const input=add(lab,'input');input.type='checkbox';lab.append(document.createTextNode(' '+label));fields[key]=input;input.onchange=refresh}
 const result=add(host,'p',null,'note');result.id='u9result';result.setAttribute('aria-live','polite');
 function refresh(){const obj=Object.fromEntries(Object.entries(fields).map(([k,v])=>[k,v.type==='checkbox'?v.checked:v.value]));const r=viRadsPattern(obj);result.textContent=(r.category?'Учебное сочетание VI-RADS '+r.category+' · ':'Категория не установлена · ')+r.reason;}
 refresh();
}
if($('sourceList'))for(const c of bladderCases.filter((c,i,a)=>a.findIndex(x=>x.citation.url===c.citation.url)===i)){const p=add($('sourceList'),'p');p.append(link(c.citation.author+' · '+c.citation.title,c.citation.url))}
setMalePelvisBreadcrumbs();
if(location.hash&&['#stricture','#trauma','#anastomosis','#fistula-abscess'].includes(location.hash))$('examples').scrollIntoView({block:'start'});
