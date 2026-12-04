import { appendCaseScheme, appendCaseReview } from './case-schemes341.js';
import {panelGuides} from './panel-guides256-data.js';
import {createPanelGallery,initPanelZoom} from './case-panels.js';
import {cases,sources} from './rectal-cases-data.js';
import {caseJumps,caseReport,rectalLink} from './rectal-console.js';
const el=id=>document.getElementById(id);
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const path=c=>'rectal-cases/'+c.file;
const params = new URLSearchParams(location.search);
let selected=cases.find(c=>c.id===params.get('case252')) ?? cases.find(c=>c.id==='t3-mrf'),filter='Все',query='';
const groups=['Все',...new Set(cases.map(c=>c.group))];
function rememberCase() {
 if (!selected) return;
 const url = new URL(location.href);
 url.searchParams.set('case252', selected.id);
 url.searchParams.set('tab252', 'cases');
 history.replaceState(history.state, '', url.href);
}
function visible(){return cases.filter(c=>(filter==='Все'||c.group===filter)&&(!query||[c.title,c.question,c.finding,c.check,c.trap,c.group].join(' ').toLowerCase().includes(query)));}
function renderFilters(){const label=make('label','Тема'),select=make('select');select.id='caseGroup';label.htmlFor=select.id;for(const g of groups){const o=make('option',g);o.value=g;select.append(o);}select.value=filter;select.onchange=()=>{filter=select.value;refresh();};el('caseFilters').replaceChildren(label,select);}
function refresh(){const items=visible();if(!items.includes(selected))selected=items[0];renderFilters();renderChoices();renderCase();}
function renderChoices(){
 const items=visible(),label=make('label','МР-пример'),select=make('select');select.id='caseSelect';label.htmlFor=select.id;
 for(const c of items){const o=make('option',c.title);o.value=c.id;o.dataset.case=c.id;select.append(o);}select.value=selected?.id||'';select.disabled=!items.length;
 select.onchange=()=>{selected=cases.find(c=>c.id===select.value);renderCase();rememberCase();};
 const prev=make('button','← Предыдущая'),next=make('button','Следующая →');prev.type=next.type='button';prev.disabled=next.disabled=!items.length;
 const step=d=>{selected=items[(items.indexOf(selected)+d+items.length)%items.length];select.value=selected.id;renderCase();rememberCase();};prev.onclick=()=>step(-1);next.onclick=()=>step(1);
 el('caseChoices').replaceChildren(label,select);
 el('casePager').replaceChildren(prev,next);
}
function renderCase(){
 const c=selected,root=el('realCase');root.replaceChildren();if(!c){root.append(make('p','По этому запросу нет иллюстраций. Измените поиск или выберите «Все».'));return;}
 const title = make('h3',c.title);
 const gallery = createPanelGallery(path(c),c.title,undefined,panelGuides[path(c)]);
 const scheme = make('div');
 const hasScheme = appendCaseScheme(scheme, 'rectal', c.id);
 const report = caseReport(c);
 const review = make('details',null,'caseAnswer');
 root.append(title,caseJumps([['Снимки',gallery],['Схема',hasScheme?scheme:null],['Описание',report],['Разбор',review]]),gallery);
 if (hasScheme) root.append(scheme);
 if (report) root.append(report);
 root.append(make('p',c.series,'caseMeta'));
 root.append(make('p',c.question,'casePanelNote'));
 appendCaseReview(root, [
  ['На снимках',report?null:c.finding], ['Что проверить',c.check], ['Ловушка',c.trap]
 ], {fold:true,target:review});
 const names={staging:'Стадирование',nodes:'Узлы и риски',response:'После лечения'};
 const jump=make('button','Открыть раздел «'+names[c.tab]+'» →','caseFeature');jump.type='button';jump.onclick=()=>{
  if(c.stage) {
   el('stage').value=c.stage;
   el('stage').dispatchEvent(new Event('change'));
  }
  document.querySelector(`[data-tab="${c.tab}"]`).click();
 };root.append(jump);
 if(c.tab==='response') {
  const control=make('a','Этот случай в разделе после лечения →','caseFeature');
  control.href=rectalLink('rectal-post-treatment.html?scenario=neoadjuvant&postCase='+c.id+'#cases');
  root.append(control);
 }
 const source=sources[c.source],credit=make('p',null,'caseCredit'),a=make('a',source.short+` · Fig. ${c.figure}`);a.href=c.source==='mdpi'?source.url+'#fig_body_display_jcm-13-00172-f'+String(c.figure).padStart(3,'0'):source.url+'#Fig'+c.figure;a.target='_blank';a.rel='noopener';
 const license=make('a','CC BY 4.0');license.href='https://creativecommons.org/licenses/by/4.0/';license.target='_blank';license.rel='noopener';
 credit.append(a,document.createTextNode(' · '),license,document.createTextNode(` · © Авторы, ${source.copyrightYear||source.year}. Исходный файл без изменений; панели показаны отдельно. Русский разбор — MRIAtlas.`));review.append(credit);
}
initPanelZoom();
el('caseSearch').oninput=e=>{query=e.target.value.trim().toLowerCase();refresh();};
for(const source of Object.values(sources)){const li=make('li'),a=make('a',source.authors+'. '+source.title+'. DOI '+source.doi);a.href=source.url;a.target='_blank';a.rel='noopener';li.append(a);el('caseSourceList').append(li);}
refresh();
