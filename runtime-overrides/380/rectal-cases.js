import {pelvicCase} from './pelvis-console.js';
import {specificScheme} from './rectal-stage6-schemes.js';
import {appendCaseScheme,appendCaseReview} from './case-schemes341.js';
import {rectalCases as cases,sources,media,rectalPanelReport,stage6Groups,normalLink} from './rectal-stage6-data.js';
import {caseReport,rectalLink} from './rectal-console.js';
import {setFemalePelvisBreadcrumbs} from './female-pelvis-navigation.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';
const el=id=>document.getElementById(id);
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined&&text!==null)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(label,fn)=>{const b=make('button',label);b.type='button';b.onclick=fn;return b};
const a=(label,href)=>{const n=make('a',label);n.href=href;return n};
const params=new URLSearchParams(location.search),key='rectal-primary-stage6';let saved={};try{saved=JSON.parse(sessionStorage.getItem(key)||'{}')||{}}catch{}
const selectedByParam=cases.find(c=>c.id===params.get('case252'));
let selected=selectedByParam||cases.find(c=>c.id===saved.caseId&&c.tab!=='response')||cases.find(c=>c.id==='t3-mrf');
const fallbackFrame=c=>['sphincter','emvi'].includes(c.id)?1:0;
let index=selected.id===saved.caseId&&Number.isInteger(saved.frame)?saved.frame:fallbackFrame(selected);
if(params.has('frame')&&/^\d+$/.test(params.get('frame')))index=+params.get('frame');
let filter=selected.tab==='response'?'После лечения · архив':'Все',query='';
const groups=['Все',...stage6Groups],root=el('realCase');root.classList.add('rectal6-view');
function rememberCase(){
 if(!selected)return;
 try{sessionStorage.setItem(key,JSON.stringify({caseId:selected.id,frame:index}))}catch{}
 const url=new URL(location.href);url.searchParams.set('case252',selected.id);url.searchParams.set('tab252','cases');url.searchParams.set('frame',String(index));history.replaceState(history.state,'',url.href);
}
function visible(){return cases.filter(c=>((filter==='Все'&&c.tab!=='response')||c.group===filter)&&(!query||[c.title,c.finding,c.check,c.trap,c.group].join(' ').toLowerCase().includes(query)))}
function changeCase(c){if(!c)return;const same=selected?.id===c.id;selected=c;if(!same)index=fallbackFrame(c);renderCase();rememberCase()}
function refresh(){
 const items=visible();if(!items.includes(selected)){selected=items[0];index=selected?fallbackFrame(selected):0}
 const selectGroup=make('select');selectGroup.id='caseGroup';selectGroup.setAttribute('aria-label','Тема МР-примеров');
 for(const g of groups){const o=make('option',g);o.value=g;selectGroup.append(o)}selectGroup.value=filter;selectGroup.onchange=()=>{filter=selectGroup.value;refresh()};
 // Deep links can select a legacy example from All; it is clearly marked as post-treatment.
 const topic=make('div',null,'rectal6-topics');
 for(const g of groups){const b=button(g,()=>{filter=g;refresh()});b.setAttribute('aria-pressed',String(g===filter));topic.append(b)}
 el('caseFilters').replaceChildren(topic,selectGroup);
 const select=make('select');select.id='caseSelect';select.setAttribute('aria-label','Клинический МР-пример');
 for(const c of items){const o=make('option',(c.tab==='response'?'После лечения · ':'')+c.title);o.value=c.id;o.dataset.case=c.id;select.append(o)}
 select.value=selected?.id||'';select.disabled=!items.length;select.onchange=()=>changeCase(cases.find(c=>c.id===select.value));
 el('caseChoices').replaceChildren(make('label','МР-пример'),select);
 const step=d=>{if(!items.length)return;const c=items[(items.indexOf(selected)+d+items.length)%items.length];select.value=c.id;changeCase(c)};
 const prev=button('← Предыдущий случай',()=>step(-1)),next=button('Следующий случай →',()=>step(1));prev.disabled=next.disabled=!items.length;el('casePager').replaceChildren(prev,next);
 renderCase();
}
function crop(path,layout,panel,stage=false){
 const [x,y,w,h]=panel.box,frame=make('span',null,'rectal6-frame');
 frame.style.aspectRatio=w+' / '+h;frame.style.width=stage?'min(100%, calc((var(--stage-h) - 2px) * '+(w/h)+'))':'100%';
 const im=make('img');im.src=path;im.alt=panel.label;im.decoding='async';
 Object.assign(im.style,{width:layout.width/w*100+'%',height:layout.height/h*100+'%',left:-x/w*100+'%',top:-y/h*100+'%'});
 frame.append(im);return frame;
}
let opener;
const dialog=el('caseZoom'),zoomScroll=dialog.querySelector('.caseZoomScroll');
function zoom(path,layout,panel,title){opener=document.activeElement;const frame=crop(path,layout,panel);frame.id='caseZoomImage';zoomScroll.replaceChildren(frame);el('caseZoomTitle').textContent=title+' · '+panel.label;el('caseZoomScale').value='1';dialog.showModal()}
dialog.querySelector('.close').onclick=()=>dialog.close();
el('caseZoomScale').oninput=()=>{const frame=el('caseZoomImage');if(frame)frame.style.width=Number(el('caseZoomScale').value)*100+'%'};
dialog.addEventListener('close',()=>{zoomScroll.replaceChildren();opener?.focus({preventScroll:true})});
function renderCase(){
 const c=selected;root.replaceChildren();if(!c){root.append(make('p','По этому запросу нет иллюстраций.'));return}
 const data=media(c),{path,layout,panels}=data;index=Math.max(0,Math.min(panels.length-1,index));
 const heading=make('h3',c.title);root.append(heading);
 if(c.tab==='response')root.append(a('Архивный пример · открыть отдельный модуль рестадирования',rectalLink('rectal-post-treatment.html?scenario=neoadjuvant&postCase='+c.id+'#cases')));
 const stage=button('',()=>zoom(path,layout,panels[index],c.title));stage.className='rectal6-stage caseImageButton';stage.setAttribute('aria-label','Увеличить текущую МР-панель');
 const prev=button('‹',()=>changeFrame(-1)),next=button('›',()=>changeFrame(1));prev.setAttribute('aria-label','Предыдущая панель');next.setAttribute('aria-label','Следующая панель');
 const count=make('span');count.setAttribute('aria-live','polite');const controls=make('div',null,'rectal6-page');controls.append(prev,count,next);
 const strip=make('div',null,'rectal6-strip'),caption=make('p',null,'rectal6-label');
 for(const [i,p] of panels.entries()){const b=button(p.label,()=>{index=i;renderFrame(true)});b.dataset.index=i;strip.append(b)}
 function renderFrame(save=false){const p=panels[index];stage.replaceChildren(crop(path,layout,p,true));count.textContent=(index+1)+' / '+panels.length;caption.textContent=p.label+(p.cue?' · '+p.cue:'');prev.disabled=next.disabled=panels.length<2;for(const b of strip.querySelectorAll('button'))b.setAttribute('aria-pressed',String(+b.dataset.index===index));for(const [link,plane] of normal)link.href=normalLink(c,index,plane);const pair=response?null:rectalPanelReport(c,p);
  if(pair){
   setPair(pair);
   if(exampleText)exampleText.textContent=pair.description+' Заключение: '+pair.conclusion;
  }
  if(save)rememberCase()}
 function changeFrame(d){index=(index+d+panels.length)%panels.length;renderFrame(true)}
 const jumps=make('div',null,'rectal6-jumps');
 const normal=[];
 if(c.tab!=='response'&&params.get('pelvisOrigin')==='female')jumps.append(a('Норма · женский таз','female-pelvis-mri.html'));
 if(c.tab!=='response')for(const [plane,label] of [['ax','AX'],['sag','SAG'],['cor','COR']]){const link=a('Норма (муж.) · '+label,normalLink(c,index,plane));normal.push([link,plane]);jumps.append(link)}
 jumps.append(a('Лимфоузлы · мужской таз','male-pelvis-mri.html?nodes=esgar&series=312-contraste_&frame=10'),a('Лимфоузлы · женский таз','female-pelvis-mri.html?nodes=esgar&series=629-contraste_&frame=9'));
 root.append(stage,controls,strip,caption,jumps);
 heading.classList.add('pcOld');
 const response=c.tab==='response';
 const setPair=pelvicCase(root,c,response?'crt':'rect',{image:stage,picker:el('caseSelect'),items:cases.filter(x=>(x.tab==='response')===response),report:c.report||[c.finding,caseReport(c)?.querySelector('p:last-child')?.textContent]});
 const bespoke=specificScheme(c),scheme=make('div');if(bespoke)root.append(bespoke);else if(appendCaseScheme(scheme,'rectal',c.scheme||c.id))root.append(scheme);
 const review=make('div');appendCaseReview(review,[['На снимках',c.finding],['Что проверить',c.check],['Ловушка',c.trap]],{panelTexts:panels.map(p=>p.label)});root.append(review);
 let exampleText;
 if(c.report){const example=make('section',null,'rectal6-example');exampleText=make('p',c.report);
 const tied=!response&&rectalPanelReport(c,panels[index]);
 example.append(make('h3',tied?'Разбор выбранного наблюдения':'Условный пример описания и заключения'),make('p','Учебный пример. Для полного протокола необходимы все серии исследования.','muted'),exampleText);const status=make('p');status.setAttribute('role','status');const copy=button('Копировать пример',async()=>{try{await navigator.clipboard.writeText(exampleText.textContent);status.textContent='Скопировано.'}catch{const tx=make('textarea');tx.value=exampleText.textContent;tx.readOnly=true;example.append(tx);tx.select();tx.addEventListener('blur',()=>tx.remove(),{once:true});status.textContent='Выделено для ручного копирования'}});copy.className='rectal6-copy';example.append(copy,status);root.append(example)}
 else{const report=caseReport(c);if(report)root.append(report)}
 const jump=button('Открыть критерии →',()=>{if(c.stage){el('stage').value=c.stage;el('stage').dispatchEvent(new Event('change'))}document.querySelector('[data-tab="'+c.tab+'"]').click()});jump.className='caseFeature';root.append(jump);
 const source=sources[c.source],details=make('details');details.className='caseAnswer';details.append(make('summary','Оригинал, источник и ограничения'),make('p',c.series),make('p',data.limit||c.trap),a(source.short+' · рис. '+c.figure,c.source==='mdpi'?source.url+'#fig_body_display_jcm-13-00172-f'+String(c.figure).padStart(3,'0'):source.url+'#Fig'+c.figure),make('span',' · '),a('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'),make('p',c.path?.endsWith('.jpg')?'Полная композиция переведена в JPEG без изменения масштаба и контраста; панели выделены виртуально.':'Исходная композиция не изменена; панели выделены виртуально. Не измерять на учебных изображениях.'));
 details.append(button('Увеличить полную композицию',()=>zoom(path,layout,{box:[0,0,layout.width,layout.height],label:'Полная композиция'},c.title)));root.append(details);renderFrame()
}
el('caseSearch').oninput=e=>{query=e.target.value.trim().toLowerCase();refresh()};
for(const source of Object.values(sources)){const li=make('li');li.append(a(source.authors+'. '+source.title+'. DOI '+source.doi,source.url));el('caseSourceList').append(li)}
refresh();setMalePelvisBreadcrumbs();if(params.get('pelvisOrigin')==='female')setFemalePelvisBreadcrumbs();

// A case URL can arrive without #cases. Position the live viewer after the
// generic deep-link handler has finished rebuilding the case picker.
if(selectedByParam && !location.hash && !params.has('guide419') &&
   (!params.has('tab252') || params.get('tab252')==='cases') &&
   performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
 const controller=new AbortController();
 const cancel=()=>controller.abort();
 for(const event of ['pointerdown','wheel','touchstart','keydown','pagehide']){
  addEventListener(event,cancel,{capture:true,passive:true,signal:controller.signal});
 }
 addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(controller.signal.aborted)return;
  cancel();
  if(selected!==selectedByParam||location.hash||document.querySelector('dialog[open]'))return;
  const strip=root.querySelector('.pcStrip'),stage=root.querySelector('.rectal6-stage');
  if(!strip?.offsetHeight||!stage?.offsetHeight)return;
  const target=strip.offsetHeight>innerHeight*.6?stage:strip;
  target.style.scrollMarginTop='64px';
  target.scrollIntoView({block:'start',behavior:'instant'});
 })),{once:true,signal:controller.signal});
}
