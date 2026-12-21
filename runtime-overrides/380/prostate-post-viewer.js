import {pelvicCase,foldOptions,keepProstate} from './pelvis-console.js';
import {groups,postCases,caseLink,assessmentExample} from './prostate-post-stage5.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';
const page=location.pathname.endsWith('prostate-adt.html')?'adt':'recurrence';
const items=postCases.filter(c=>page==='adt'?c.group==='adt':c.group!=='adt');
const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t!==undefined)n.textContent=t;if(cls)n.className=cls;return n};
const btn=(label,fn)=>{const b=el('button',label);b.type='button';b.onclick=fn;return b};
const a=(label,href)=>{const n=el('a',label);n.href=href;return n};
const params=new URLSearchParams(location.search);
const key='atlas-post5-'+page;let saved={};try{saved=JSON.parse(sessionStorage.getItem(key)||'{}')||{}}catch{}
let current=items.find(c=>c.id===params.get('case338'))||items.find(c=>c.id===saved.id)||items[0];
const initialFrame=c=>c.id.startsWith('pirr-')?5:c.id==='rt-change'?4:c.id==='adt-response'?3:0;
const resume=!params.has("case338")&&current.id===saved.id;
let frame=resume&&Number.isInteger(saved.frame)?Math.max(0,Math.min(current.panels.length-1,saved.frame)):initialFrame(current);
let pair=resume&&Number.isInteger(saved.pair)&&saved.pair>=0&&saved.pair<current.pairs.length?saved.pair:-1;
if(params.has("frame")&&/^\d+$/.test(params.get("frame"))){frame=Math.max(0,Math.min(current.panels.length-1,+params.get("frame")));pair=-1;}
if(params.has('pair')&&/^\d+$/.test(params.get('pair'))&&+params.get('pair')<current.pairs.length)pair=+params.get('pair');
function remember(){keepProstate(current.id,frame,pair);try{sessionStorage.setItem(key,JSON.stringify({id:current.id,frame,pair}))}catch{}}
const section=document.getElementById('real338');section.className='prostateReal338 primaryProstate4 post5';
const groupBar=el('div',undefined,'primary4-groups'),choice=el('select');choice.setAttribute('aria-label','Клинический пример после лечения');
const list=el('div',undefined,'primary4-cases'),heading=el('h3');
const viewport=el('div',undefined,'primary4-viewport'),stage=btn('',()=>zoom(current.panels[frame]));stage.className='primary4-stage-button';stage.setAttribute('aria-label','Увеличить клиническую панель');
const img=el('img');stage.append(img);const empty=el('div','Подтверждённого клинического МР-примера пока нет. Ниже — условная схема и пример описания.','post5-empty');const paired=el('div',undefined,'post5-pair');viewport.append(stage,empty,paired);
const prev=btn('‹',()=>move(-1)),next=btn('›',()=>move(1));prev.setAttribute('aria-label','Предыдущая панель');next.setAttribute('aria-label','Следующая панель');
const indicator=el('span');indicator.setAttribute('aria-live','polite');const controls=el('div',undefined,'primary4-paging');controls.append(prev,indicator,next);
const panels=el('div',undefined,'primary4-panels'),pairs=el('div',undefined,'primary4-cases'),caption=el('p',undefined,'post5-caption'),details=el('div');
const dialog=el('dialog');dialog.id='prostateZoom338';const big=el('img'),zoomLabel=el('p');const close=btn('Закрыть',()=>dialog.close());dialog.append(close,big,zoomLabel);document.body.append(dialog);
let opener;dialog.addEventListener('close',()=>opener?.focus({preventScroll:true}));
function zoom(p){if(!p)return;opener=document.activeElement;big.src=p.file;big.alt=zoomLabel.textContent=p.label;dialog.showModal()}
for(const [id,title] of groups){
 if(id==='adt'&&page!=='adt'){groupBar.append(a('АДТ → отдельная оценка','prostate-adt.html?pelvisOrigin=male#real338'));continue}
 if(id!=='adt'&&page==='adt')continue;
 const b=btn(title,()=>select(items.find(c=>c.group===id).id));b.dataset.group=id;groupBar.append(b)
}
choice.onchange=()=>select(choice.value);
const back=btn('↑ К калькулятору PI-RR',()=>document.getElementById('assessment')?.scrollIntoView({block:'start'}));back.hidden=true;
section.append(el('h2','Клинический просмотр'),groupBar,list,choice,back,heading,viewport,controls,panels,pairs,caption,details);
const options=foldOptions(section,[groupBar,list,choice]);
section.querySelector('h2').classList.add('pcOld');heading.classList.add('pcOld');
function move(d){if(!current.panels.length)return;pair=-1;frame=(frame+d+current.panels.length)%current.panels.length;renderFrame()}
const nodesLink=a('Лимфоузлы таза','');
function renderFrame(){
 const target=new URLSearchParams({nodes:'all',series:'312-contraste_',frame:10,returnPostProstate:current.id,returnFrame:frame});
 if(pair>=0)target.set('returnPair',pair);
 nodesLink.href='male-pelvis-mri.html?'+target;
 const p=current.panels[frame],q=current.pairs[pair];stage.hidden=!p||!!q;empty.hidden=!!p;paired.hidden=!q;controls.hidden=!p;panels.hidden=!p;
 prev.disabled=next.disabled=current.panels.length<2;indicator.textContent=(frame+1)+' / '+current.panels.length;
 if(p){img.src=p.file;img.alt=p.label;caption.textContent=p.label+(p.method==='КТ'?' · КТ, не МРТ':'')}
 else caption.textContent='Учебный паттерн, не снимок пациента.';
 paired.replaceChildren();
 if(q){
 for(const i of q.slice(0,2)){const v=current.panels[i],figure=el('figure'),b=btn('',()=>zoom(v)),im=el('img');b.className='primary4-stage-button';im.src=v.file;im.alt=v.label;b.append(im);figure.append(b,el('figcaption',v.label));paired.append(figure)}
 caption.textContent=q[2]+' · один пациент, не совмещённые изображения; масштаб и уровень могут различаться.';
 indicator.textContent='Сравнение';
 }
 for(const b of panels.querySelectorAll('button'))b.setAttribute('aria-pressed',String(pair<0&&Number(b.dataset.index)===frame));
 for(const b of pairs.querySelectorAll('button'))b.setAttribute('aria-pressed',String(Number(b.dataset.index)===pair));
 remember()
}
function select(id){const c=items.find(c=>c.id===id);if(!c)return;current=c;frame=initialFrame(c);pair=-1;render()}
function diagram(c){
 const isRp=['scar','rp-recur','stenosis','blood'].includes(c.scheme);
 const marks={scar:'<ellipse cx="150" cy="89" rx="22" ry="7" class="scar"/>','rp-recur':'<ellipse cx="173" cy="91" rx="11" ry="9" class="target"/>','rt-fibrosis':'<ellipse cx="150" cy="105" rx="29" ry="18" fill="#71828e" opacity=".9"/>','rt-recur':'<ellipse cx="129" cy="108" rx="11" ry="8" class="target"/>','rt-two':'<ellipse cx="173" cy="115" rx="9" ry="7" class="target"/><circle cx="172" cy="100" r="5" class="target"/>',stenosis:'<ellipse cx="150" cy="89" rx="17" ry="6" class="scar"/><path d="M150 79v22" stroke="#f2aa77" stroke-width="2"/>',blood:'<ellipse cx="170" cy="108" rx="28" ry="17" fill="#9c657b" stroke="#f3b3b9"/>',adt:'<ellipse cx="150" cy="106" rx="35" ry="22" fill="none" stroke="#a2bdc9" stroke-dasharray="4 3"/><ellipse cx="140" cy="108" rx="7" ry="5" class="target"/>'};
 // A central prostatic-bed marker would mislocalize these lateral collections.
 if(['leak','fluid','abscess'].includes(c.scheme)){
  const box=el('div');
  box.innerHTML='<svg class="post5-scheme" viewBox="0 0 300 175" role="img" aria-label="Схема таза спереди"><text x="12" y="18">Правая</text><text x="237" y="18">Левая</text><path d="M92 25L122 105M208 25L178 105" stroke="#99b7ca" stroke-width="4" fill="none"/><ellipse cx="150" cy="118" rx="39" ry="25" fill="#334f65" stroke="#8ab4ca"/><text x="150" y="122" text-anchor="middle">Пузырь</text>'+
   ({leak:'<ellipse cx="238" cy="79" rx="32" ry="51" class="fluid"/><path d="M191 69L222 78" stroke="#ffd277" stroke-width="4"/><text x="150" y="162" text-anchor="middle">Утечка из левого мочеточника</text>',
    fluid:'<ellipse cx="66" cy="94" rx="33" ry="34" class="fluid"/><ellipse cx="234" cy="94" rx="19" ry="20" class="fluid"/><text x="150" y="162" text-anchor="middle">Лимфоцеле с обеих сторон</text>',
    abscess:'<circle cx="65" cy="112" r="20" class="fluid"/><circle cx="235" cy="119" r="15" class="fluid"/><circle cx="236" cy="65" r="25" fill="#6c93b6" stroke="#e98889" stroke-width="5"/><text x="150" y="162" text-anchor="middle">Абсцесс слева и лимфоцеле</text>'})[c.scheme]+'</svg>';
  return box;
 }
 const box=el('div');box.innerHTML='<svg class="post5-scheme" viewBox="0 0 300 175" role="img" aria-label="Условная топографическая схема"><path d="M110 28Q150 10 190 28L187 61Q180 78 150 79Q120 78 113 61Z" fill="#334f65" stroke="#8ab4ca"/><text x="150" y="44" text-anchor="middle">Мочевой пузырь</text><path d="M150 79v66" stroke="#9dc7da" stroke-width="6"/><path d="M226 30Q209 100 229 150" stroke="#886e75" stroke-width="17" fill="none"/><text x="236" y="155">ПК</text>'+(isRp?'<ellipse cx="150" cy="109" rx="34" ry="23" fill="none" stroke="#607482" stroke-dasharray="3 3"/><text x="150" y="157" text-anchor="middle">Ложе после РПЭ</text>':'<ellipse cx="150" cy="106" rx="30" ry="19" fill="#597c91" stroke="#aac6d4"/><text x="150" y="157" text-anchor="middle">Сохранённая железа</text>')+marks[c.scheme]+'</svg>';
 return box
}
function render(){
 for(const b of groupBar.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.group===current.group));
 list.replaceChildren();choice.replaceChildren();
 for(const c of items.filter(x=>x.group===current.group)){const b=btn(c.title,()=>select(c.id));b.setAttribute('aria-pressed',String(c.id===current.id));list.append(b);const o=el('option',c.title);o.value=c.id;choice.append(o)}choice.value=current.id;
 heading.textContent=current.title;panels.replaceChildren();pairs.replaceChildren();
 for(const [i,p] of current.panels.entries()){const b=btn(p.label,()=>{pair=-1;frame=i;renderFrame()});b.dataset.index=i;panels.append(b)}
 for(const [i,q] of current.pairs.entries()){const b=btn(q[2],()=>{pair=i;renderFrame()});b.dataset.index=i;pairs.append(b)}
 details.replaceChildren(el('h4','Учебная схема'),diagram(current),el('p',['leak','fluid','abscess'].includes(current.scheme)?'Вид спереди. Стороны указаны относительно пациента.':'Условное расположение изменений. ПК — прямая кишка.','hint'),el('h4','Признаки'),el('p',current.sign),el('h4','Как оценивать'),el('p',current.tip));
 const notice=current.panels.some(p=>p.method==='КТ')?'По материалам КТ. Описание относится ко всей серии показанного случая.':
  current.id.startsWith('pirr-')||current.id.startsWith('rp-low-')?'По материалам случая. Категория PI-RR приведена авторами по полному исследованию.':
  current.id==='lymphocele'?'По материалам случая, включая контрольное исследование.':'Условный учебный пример по теме.';
 const report=el('article',undefined,'card');report.append(el('h4','Пример описания и заключения'),el('p',notice,'hint'),el('p',current.report));
 const status=el('p');status.setAttribute('role','status');report.append(btn('Копировать текст',async()=>{try{await navigator.clipboard.writeText(current.report);status.textContent='Скопировано.'}catch{const t=el('textarea');t.value=current.report;t.readOnly=true;report.append(t);t.select();status.textContent='Выделено для ручного копирования.'}}),status);details.append(report);
 const source=el('details',undefined,'post5-source');source.append(el('summary','Источник и оригинальная композиция'),el('p',current.authors?current.authors+' · рис. '+current.figure+' · '+current.license:'Источник учебного разбора'),a('Публикация',current.source));for(const file of current.originals)source.append(btn('Открыть оригинал',()=>zoom({file,label:'Исходная композиция'})));details.append(source);
 if(current.group==='comp')details.append(a('Связанный раздел · мочевой пузырь и уретра','male-urethra.html?pelvisOrigin=male'));
 if(current.group!=='adt')details.append(nodesLink);
 pelvicCase(section,current,current.group,{picker:choice,items,notice,image:viewport,initial:initialFrame,missing:!current.panels.length});
 if(!groupBar.contains(document.activeElement))options.open=false;
 renderFrame()
}
render();
const calc=document.getElementById('post5Example');
if(calc){const E=id=>document.getElementById(id);function update(){const id=assessmentExample(E('therapy').value,+E('dwi').value,+E('dce').value,E('sameFocus').checked);calc.disabled=!id||!E('adequate').checked||E('differentFocus').checked;calc.dataset.case=id||''}
 for(const id of ['therapy','dwi','dce','sameFocus','adequate','differentFocus'])E(id).addEventListener('change',update);
 calc.onclick=()=>{if(!calc.disabled){select(calc.dataset.case);back.hidden=false;section.scrollIntoView({block:'start'})}};update()}
setMalePelvisBreadcrumbs();
