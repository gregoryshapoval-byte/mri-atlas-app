import { appendCaseScheme, appendCaseReview } from './case-schemes341.js';
import {modules306} from './neuro306-data.js';
const page=location.pathname.split('/').pop().replace(/\.html$/,''),cfg=modules306[page],root=document.getElementById('neuro306');
if(cfg&&root){
 document.body.classList.add('neuroCompact309');
 const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;return n;};
 const controls=make('div',undefined,'n306-controls'),label=make('label','Состояние'),condition=make('select');condition.id='condition306';condition.setAttribute('aria-label','Состояние');label.append(condition);controls.append(label);
 for(const c of cfg.conditions){const o=make('option',c.title);o.value=c.id;condition.append(o);}const all=make('option','Все состояния');all.value='all';condition.append(all);
 const casesLabel=make('label','Пример'),caseSelect=make('select');caseSelect.id='case306';caseSelect.setAttribute('aria-label','Опубликованный пример');casesLabel.append(caseSelect);controls.append(casesLabel);root.append(controls);
 const searchLabel=make('label','Поиск в выбранном состоянии','n306-search-label'),query=make('input');query.type='search';query.id='query306';query.setAttribute('aria-label','Поиск в выбранном состоянии');searchLabel.append(query);const searchPanel=make('details',undefined,'n309-search'),searchSummary=make('summary','Поиск в снимках');searchPanel.append(searchSummary,searchLabel);root.append(searchPanel);
 const status=make('p',undefined,'n306-status');status.id='count306';status.setAttribute('role','status');root.append(status);
 const imagesHeading=make('h2','Реальные снимки'),gallery=make('div',undefined,'n306-gallery');gallery.id='gallery306';root.append(imagesHeading,gallery);
 const reference=make('section',undefined,'n306-reference');reference.id='reference306';reference.setAttribute('aria-label','Признаки и классификации выбранного состояния');root.append(reference);
 const modal=make('dialog');modal.id='zoom306';modal.setAttribute('aria-label','Увеличенный реальный снимок');const close=make('button','Закрыть'),image=make('img'),caption=make('p'),zoomHint=make('p','Нажмите на изображение, чтобы показать исходный размер.','n306-note');close.type='button';modal.append(close,zoomHint,image,caption);document.body.append(modal);let opener;
 function open(src,text,b){opener=b;image.src=src;image.alt=text;caption.textContent=text;image.classList.remove('expanded306');modal.showModal();}
 close.addEventListener('click',()=>modal.close());image.addEventListener('click',()=>image.classList.toggle('expanded306'));modal.addEventListener('click',e=>{if(e.target===modal)modal.close();});modal.addEventListener('close',()=>opener?.focus());
 const matches=(c,value)=>c.condition===value||(c.conditions||[]).includes(value);
 const scoped=()=>cfg.cases.filter(c=>condition.value==='all'||matches(c,condition.value));
 function selectedCase(){return cfg.cases.find(c=>c.id===caseSelect.value);}
 function writeLocation(){const u=new URL(location.href);u.searchParams.set('condition306',condition.value);if(caseSelect.value!=='all')u.searchParams.set('case306',caseSelect.value);else u.searchParams.delete('case306');if(page==='brain-oncology247'&&condition.value!=='all')u.searchParams.set('topic',condition.value);u.hash='neuro306';history.replaceState(null,'',u.toString());}
 function updateCaseSelect(wanted='all'){
  caseSelect.replaceChildren();const all=make('option','Все примеры этого состояния');all.value='all';caseSelect.append(all);for(const c of scoped()){const o=make('option',c.title);o.value=c.id;caseSelect.append(o);}caseSelect.value=[...caseSelect.options].some(o=>o.value===wanted)?wanted:'all';caseSelect.disabled=scoped().length===0;
 }
 function render(){
  const q=query.value.trim().toLocaleLowerCase('ru'),items=scoped().filter(c=>(caseSelect.value==='all'||c.id===caseSelect.value)&&[c.title,c.phase,c.note,c.trap,...c.panels.map(p=>p.label+' '+p.note)].join(' ').toLocaleLowerCase('ru').includes(q));gallery.replaceChildren();
  let mri=0,ct=0,other=0;
  for(const c of items){
   const card=make('article',undefined,'n306-case');card.id='n306-case-'+c.id;card.dataset.condition=c.condition;
   const linked={
    'latarjet-graft':['На контрольных КТ после операции Латарже прослеживается костный блок у передненижнего края гленоида. В динамике отмечается костная перестройка и сращение.','КТ-признаки консолидации костного блока после операции Латарже.'],
    'ac-clavicular-site':['У ключичного прикрепления акромиально-ключичной связки определяется дефект с высоким сигналом, прикреплённые волокна у края ключицы не видны.','Отрыв акромиально-ключичной связки от ключицы.']
   }[c.id];
   if(linked&&caseSelect.value===c.id){
    card.dataset.viewer221=c.id;
    card.viewerReport221={id:c.id,sample:{title:c.title,description:linked[0],conclusion:linked[1]}};
   }
   const title=make('h3',c.title);card.append(title);if(c.phase)card.append(make('p',c.phase,'n306-phase'));
   for(const p of c.panels){const isCT=p.modality==='CT';if(isCT)ct+=p.frameCount||1;else if(p.modality==='MRI'||!p.modality)mri+=p.frameCount||1;else other+=p.frameCount||1;
    const figure=make('figure'),button=make('button',undefined,'n306-image'),img=make('img');button.type='button';button.setAttribute('aria-label','Увеличить: '+c.title+' · '+p.label);img.src=p.file;img.alt=c.title+' · '+p.label;img.loading='lazy';img.addEventListener('load',()=>{if(img.naturalWidth<250&&img.naturalHeight<250){img.style.width='auto';img.style.maxWidth='100%';}});button.append(img);const text=(isCT?'КТ · для сопоставления. ':'')+p.label+(p.note?' — '+p.note:'');button.addEventListener('click',()=>open(p.file,text,button));figure.append(button,make('figcaption',text));card.append(figure);}
   appendCaseScheme(card, 'neuro', c.condition, page);
   appendCaseReview(card, [['На снимках',c.note],['Ловушка',c.trap]], {
    panelTexts:c.panels.map(p=>p.note)
   });
   const credit=make('p',undefined,'n306-credit');if(c.source){const a=make('a',c.authors||'Исходная публикация');a.href=c.source;a.target='_blank';a.rel='noopener';credit.append(a);}if(c.license)credit.append(document.createTextNode(' · '+c.license));if(c.license_url){const a=make('a',' · Условия использования');a.href=c.license_url;credit.append(a);}card.append(credit);if(c.canonicalLink){const link=make('a','Подробный модуль');link.href=c.canonicalLink;const line=make('p');line.append(link);card.append(line);}
   if(c.original){const d=make('details'),s=make('summary','Целая исходная фигура'),b=make('button','Открыть оригинал');b.type='button';b.addEventListener('click',()=>open(c.original,c.title+' · оригинальная фигура',b));d.append(s,b);card.append(d);}gallery.append(card);
  }
  status.textContent=`${items.length} подборок · ${mri} МР-кадров${ct?' · КТ: '+ct:''}${other?' · других панелей: '+other:''}`;
  if(!items.length){gallery.append(make('p',scoped().length?'По этому запросу примеров нет. Очистите поиск или выберите другой пример.':'Отдельные реальные снимки для этого состояния пока не подключены. Ниже — имеющиеся диагностические признаки и критерии.','n306-empty'));}
  reference.replaceChildren();
  if(condition.value==='all'){
   reference.append(make('h2','Главные признаки и классификации'));
   reference.append(make('p','Выберите состояние или конкретный пример в подменю: здесь появится относящийся к нему диагностический раздел.'));
  }else{
   const state=cfg.conditions.find(c=>c.id===condition.value);reference.append(make('h2','Главные признаки и классификации · '+state.title));const content=make('div');content.innerHTML=state.reference;reference.append(content);
  }
  reference.append(make('p','Кадры одной серии не считаются независимыми случаями.','n306-note'));
  window.dispatchEvent(new window.CustomEvent('neuro306change',{detail:{page,condition:condition.value,caseId:caseSelect.value}}));
 }
 function fromLocation(){
  query.value='';
  const u=new URL(location.href),params=u.searchParams,hash=decodeURIComponent(u.hash.slice(1));let value=params.get('condition306'),wanted=params.get('case306');
  if(!value&&page==='brain-oncology247')value=params.get('topic');
  const linkedByHash=hash?cfg.cases.find(c=>c.oldAnchor===hash||'n306-case-'+c.id===hash||c.id===hash):undefined;
  const linked=linkedByHash||(wanted?cfg.cases.find(c=>c.id===wanted):undefined);
  if(value&&Object.prototype.hasOwnProperty.call(cfg.conditionAliases||{},value))value=cfg.conditionAliases[value];
  if(linked){if(!value||!matches(linked,value))value=linked.condition;wanted=linked.id;}
  if(!value&&Object.prototype.hasOwnProperty.call(cfg.conditionAliases||{},hash))value=cfg.conditionAliases[hash];
  if(!value&&cfg.conditions.some(c=>c.id===hash))value=hash;
  if(!value)for(const[,v]of params){const canonical=Object.prototype.hasOwnProperty.call(cfg.conditionAliases||{},v)?cfg.conditionAliases[v]:v;if(cfg.conditions.some(c=>c.id===canonical)){value=canonical;break;}}
  if(page==='epilepsy'&&(value==='DNET · пациентка 20 лет'||hash==='DNET · пациентка 20 лет')){value='leat';wanted='PMC8813621-F7';}
  if(!cfg.conditions.some(c=>c.id===value)&&value!=='all')value=(cfg.conditions.find(c=>c.count>0)||cfg.conditions[0]).id;
  condition.value=value;updateCaseSelect(wanted||'all');render();
 }
 condition.addEventListener('change',()=>{query.value='';updateCaseSelect();render();writeLocation();});caseSelect.addEventListener('change',()=>{const c=selectedCase();if(c&&condition.value==='all'){condition.value=c.condition;updateCaseSelect(c.id);}query.value='';render();writeLocation();});query.addEventListener('input',render);
 window.addEventListener('hashchange',fromLocation);window.addEventListener('popstate',fromLocation);fromLocation();document.documentElement.dataset.neuro306='ready';
}
