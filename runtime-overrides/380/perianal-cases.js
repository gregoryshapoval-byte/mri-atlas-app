import {pelvicCase} from './pelvis-console.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';
import {parksTypes,jamesGrades,classificationSvg} from './perianal-classifications.js';
import {stage8NormalLink,modelForCase} from './perianal-stage8-data.js';
import {stablePerianalViewer} from './perianal-stage8-viewer.js';
import {makeScanHint,reportExample} from './perianal-report-examples.js';
import {clinicalFistulaLinks,anatomyCaseUrl,clinicalCaseUrl,fistulaModelUrl} from './perianal-clinical-links.js';
import { appendCaseScheme, appendCaseReview } from './case-schemes341.js';
import {initPanelZoom} from './case-panels.js';
import {cases, sources, perianalLayout, perianalCredit} from './perianal-case-gallery.js';
import {clinicalFrameSummary} from './perianal-frame-summary.js';
const el=id=>document.getElementById(id);
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const params = new URLSearchParams(location.search);
const origin=params.get('pelvisOrigin'),storageKey='perianal-stage8-'+(origin||'all');let saved={};
try{saved=JSON.parse(sessionStorage.getItem(storageKey)||'{}')||{}}catch{}
let selected=cases.find(c=>c.id===params.get('case252'))||cases.find(c=>c.id===params.get('lessonVariant'))||cases.find(c=>c.id===saved.id)||cases[0],filter='Все',query='';
let frame=params.has('frame')&&/^\d+$/.test(params.get('frame'))?+params.get('frame'):selected.id===saved.id?saved.frame:0;
function remember(){if(!selected)return;try{sessionStorage.setItem(storageKey,JSON.stringify({id:selected.id,frame}))}catch{}
 const url=new URL(location.href);url.searchParams.set('case252',selected.id);url.searchParams.set('frame',String(frame??0));history.replaceState(history.state,'',url.href);}

const lessonLink = el('lessonModelLink');
const groups=['Все',...new Set(cases.map(c=>c.group))];
const caseAliases = {
 'maps-26':'подковообразный свищ подковообразный ход подкова horseshoe fistula',
 'aly-5':'транслеваторный свищ ход через леватор транслеваторное распространение st james 5',
 'vo-low':'низкий транссфинктерный свищ parks ii',
 'vo-high':'высокий транссфинктерный свищ parks ii',
};
function visible() {
 return cases.filter(c => {
  const searchable = [c.title,c.question,c.finding,c.check,c.trap,c.group,caseAliases[c.id]].join(' ').toLowerCase();
  return (filter === 'Все' || c.group === filter) && searchable.includes(query);
 });
}
function renderFilters(){const label=make('label','Тема'),select=make('select');select.id='caseGroup';label.htmlFor=select.id;for(const g of groups){const o=make('option',g);o.value=g;select.append(o);}select.value=filter;select.onchange=()=>{filter=select.value;refresh();};el('caseFilters').replaceChildren(label,select);}
function refresh(){const items=visible();if(!items.includes(selected)){selected=items[0];frame=0;}renderFilters();renderChoices();renderCase();}
function renderChoices(){
 const items=visible(),label=make('label',`Пример · ${items.length} из ${cases.length}`),select=make('select');select.id='caseSelect';label.htmlFor=select.id;
 for(const c of items){const o=make('option',c.title);o.value=c.id;o.dataset.case=c.id;select.append(o);}select.value=selected?.id||'';select.disabled=!items.length;
 select.onchange=()=>{if(selected?.id!==select.value)frame=0;selected=cases.find(c=>c.id===select.value);renderCase();remember();};
 const prev=make('button','←'),next=make('button','→');
 prev.type=next.type='button';
 prev.setAttribute('aria-label','Предыдущая иллюстрация');
 next.setAttribute('aria-label','Следующая иллюстрация');
 prev.disabled=next.disabled=!items.length;
 const step=d=>{selected=items[(items.indexOf(selected)+d+items.length)%items.length];select.value=selected.id;frame=0;renderCase();remember();};prev.onclick=()=>step(-1);next.onclick=()=>step(1);
 el('caseChoices').replaceChildren(label,select,prev,next);
}
function renderCase(){
 const c=selected,root=el('realCase');
 lessonLink.href = fistulaModelUrl(c?.id, params);
 lessonLink.textContent=modelForCase(c?.id)?'Учебный ход · этот вариант':'Учебные ходы';
 root.replaceChildren();
 if(!c){root.append(make('p','По этому запросу нет иллюстраций. Измените поиск или выберите «Все».'));return;}
 const jumps=make('div',null,'fistula8-jumps'),normal=[];
 for(const [plane,label] of [['ax','AX'],['sag','SAG'],['cor','COR']]){const a=make('a',(origin==='female'?'Норма (жен.) · ':'Норма (муж.) · ')+label);normal.push([a,plane]);jumps.append(a);}
 const v=stablePerianalViewer(c,perianalLayout(c),{frame,onChange:i=>{frame=i;for(const [a,p] of normal)a.href=stage8NormalLink(c.id,i,p,origin);remember()}});
 frame=v.index;for(const [a,p] of normal)a.href=stage8NormalLink(c.id,frame,p,origin);
 root.append(v.root,jumps);
 if(modelForCase(c.id)){const link=make('a','Открыть соответствующий учебный ход →','caseFeature');link.href=fistulaModelUrl(c.id,params);root.append(link)}
 root.append(make('p',c.series,'caseMeta'),clinicalFrameSummary(c.id,c.finding));
 const anatomy = clinicalFistulaLinks[c.id];
 if(anatomy){
  const a = make('a',origin==='female'?'Учебный контрольный срез (мужская норма) →':'Открыть контрольный срез анатомии →','caseFeature');
  a.href = anatomyCaseUrl(c.id);
  root.append(a,make('p',anatomy.landmark,'caseMeta'));
 }
 if(!appendCaseScheme(root, 'perianal', c.id)&&modelForCase(c.id)){
  const [system,num]=modelForCase(c.id).split('-'),m=(system==='parks'?parksTypes:jamesGrades).find(n=>n.number===Number(num));
  if(m){const f=make('figure',null,'case-scheme');f.innerHTML=classificationSvg(m,system==='parks'?'Parks':'St James',{showBadge:false});f.append(make('figcaption','Условная схема основного типа, не реконструкция хода конкретного пациента. '+m.note));root.append(f)}
 }
 const plate=root.querySelector(':scope > .case-scheme');
 if(plate){
  v.root.after(plate);
  const model=root.querySelector('a.caseFeature');
  if(modelForCase(c.id)&&model)model.classList.add('tractModel');
 }
 root.append(makeScanHint(c.id));
 root.append(make('p',c.question,'casePanelNote'));
 const review=make('details',null,'caseAnswer');
 appendCaseReview(root, [
  ['Что проверить',c.check], ['Ловушка',c.trap]
 ], {fold:true,target:review});
 const jump=make('button','Открыть памятку по диагностике →','caseFeature');jump.type='button';jump.onclick=()=>document.querySelector('[data-section=guide]').click();root.append(jump);
 const reportLink = make('a','Условный пример описания и заключения →','caseFeature');
 reportLink.href = clinicalCaseUrl(c.id,'report');
 root.append(reportLink);
 const sample=reportExample(c.id),worked=make('article',null,'fistula8-report');
 worked.append(make('h3','Условный пример описания'),make('p','Учебный случай: размеры, часы и классификация в этом тексте не относятся автоматически к опубликованным кадрам.'),make('p',sample.description),make('h4','Заключение'),make('p',sample.impression));
 pelvicCase(root,c,c.id==='aly-6'?'sinus':'fistula',{picker:el('caseSelect'),image:v.root,items:cases,label:c.id==='aly-1'?'Parks I · межсфинктерный тип':undefined,report:[sample.description,sample.impression]});
 if(sample.classifications){const p=make('p','Для условного примера: '+Object.entries(sample.classifications).map(([k,v])=>({parks:'Parks',james:'St James',garg:'Garg'})[k]+': '+v).join(' · '));worked.append(p)}
 const copy=make('button','Копировать учебный текст');copy.type='button';copy.onclick=async()=>{const text=sample.description+'\nЗаключение: '+sample.impression;try{await navigator.clipboard.writeText(text);copy.textContent='Скопировано'}catch{const t=make('textarea');t.value=text;worked.append(t);t.select()}};worked.append(copy);root.append(worked,v.original);review.append(perianalCredit(c));
}
initPanelZoom();
el('caseSearch').oninput=e=>{query=e.target.value.trim().toLowerCase();refresh();};
for(const source of Object.values(sources)){const li=make('li'),a=make('a',source.short+'. '+source.title);a.href=source.url;a.target='_blank';a.rel='noopener';li.append(a);el('caseSourceList').append(li);}
refresh();

if(new URLSearchParams(location.search).get('fromNavigator11')==='1')setMalePelvisBreadcrumbs();
