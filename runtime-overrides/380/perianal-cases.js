import {makeScanHint} from './perianal-report-examples.js';
import {clinicalFistulaLinks,anatomyCaseUrl,clinicalCaseUrl,fistulaModelUrl} from './perianal-clinical-links.js';
import { appendCaseScheme, appendCaseReview } from './case-schemes341.js';
import {initPanelZoom} from './case-panels.js';
import {cases, sources, perianalGallery, perianalCredit} from './perianal-case-gallery.js';
import {clinicalFrameSummary} from './perianal-frame-summary.js';
const el=id=>document.getElementById(id);
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
let selected=cases[0],filter='Все',query='';
const params = new URLSearchParams(location.search);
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
function refresh(){const items=visible();if(!items.includes(selected))selected=items[0];renderFilters();renderChoices();renderCase();}
function renderChoices(){
 const items=visible(),label=make('label',`Пример · ${items.length} из ${cases.length}`),select=make('select');select.id='caseSelect';label.htmlFor=select.id;
 for(const c of items){const o=make('option',c.title);o.value=c.id;o.dataset.case=c.id;select.append(o);}select.value=selected?.id||'';select.disabled=!items.length;
 select.onchange=()=>{selected=cases.find(c=>c.id===select.value);renderCase();};
 const prev=make('button','←'),next=make('button','→');
 prev.type=next.type='button';
 prev.setAttribute('aria-label','Предыдущая иллюстрация');
 next.setAttribute('aria-label','Следующая иллюстрация');
 prev.disabled=next.disabled=!items.length;
 const step=d=>{selected=items[(items.indexOf(selected)+d+items.length)%items.length];select.value=selected.id;renderCase();};prev.onclick=()=>step(-1);next.onclick=()=>step(1);
 el('caseChoices').replaceChildren(label,select,prev,next);
}
function renderCase(){
 const c=selected,root=el('realCase');
 lessonLink.href = fistulaModelUrl(params.has('lessonVariant') ? undefined : c?.id, params);
 root.replaceChildren();
 if(!c){root.append(make('p','По этому запросу нет иллюстраций. Измените поиск или выберите «Все».'));return;}
 root.append(make('h3',c.title),makeScanHint(c.id),perianalGallery(c),
  make('p',c.series,'caseMeta'),clinicalFrameSummary(c.id,c.finding));
 const anatomy = clinicalFistulaLinks[c.id];
 if(anatomy){
  const a = make('a','Открыть контрольный срез анатомии →','caseFeature');
  a.href = anatomyCaseUrl(c.id);
  root.append(a,make('p',anatomy.landmark,'caseMeta'));
 }
 appendCaseScheme(root, 'perianal', c.id);
 root.append(make('p',c.question,'casePanelNote'));
 const review=make('details',null,'caseAnswer');
 appendCaseReview(root, [
  ['Что проверить',c.check], ['Ловушка',c.trap]
 ], {fold:true,target:review});
 const jump=make('button','Открыть памятку по диагностике →','caseFeature');jump.type='button';jump.onclick=()=>document.querySelector('[data-section=guide]').click();root.append(jump);
 const reportLink = make('a','Условный пример описания и заключения →','caseFeature');
 reportLink.href = clinicalCaseUrl(c.id,'report');
 root.append(reportLink);
 review.append(perianalCredit(c));
}
initPanelZoom();
el('caseSearch').oninput=e=>{query=e.target.value.trim().toLowerCase();refresh();};
for(const source of Object.values(sources)){const li=make('li'),a=make('a',source.short+'. '+source.title);a.href=source.url;a.target='_blank';a.rel='noopener';li.append(a);el('caseSourceList').append(li);}
refresh();
