import {gallery423} from './case-pairs423.js';
import { appendCaseReview } from './case-schemes341.js';
import{cases}from './oncology247-cases.js';import{createPanelGallery,initPanelZoom}from './case-panels.js';import{make}from './oncology247-ui.js';const el=id=>document.getElementById(id);const groups=['Все',...new Set(cases.map(c=>c.group))];let group=new URLSearchParams(location.search).get('group');if(!groups.includes(group))group='Все';let query='',selected=cases.find(c=>group==='Все'||c.group===group);const visible=()=>cases.filter(c=>(group==='Все'||c.group===group)&&[c.title,c.group,c.finding,c.trap,c.check].join(' ').toLowerCase().includes(query));
for(const g of groups){const o=make('option',g);o.value=g;el('caseGroup').append(o);}el('caseGroup').value=group;
function render(){const host=el('realCase');host.replaceChildren();if(!selected){host.append(make('p','Нет примеров по этому запросу. Измените поиск или тему.'));return;}const c=selected;host.append(make('p',`${cases.indexOf(c)+1} / ${cases.length} · ${c.group}`,'caseCount'),make('h3',c.title));for(const f of c.files)host.append(createPanelGallery('oncology247/'+f.file,c.title,f.layout));const review=make('details',null,'caseAnswer');
 gallery423(host,c);appendCaseReview(host, [
  ['На снимках',c.finding], ['Что проверить',c.check], ['Ловушка',c.trap]
 ], {fold:true,target:review});const credit=make('p',null,'caseCredit'),a=make('a','Jaju, Yeom & Ryan, 2022 · Fig. '+c.figure);a.href='https://doi.org/10.3390/diagnostics12040961';a.target='_blank';a.rel='noopener';credit.append(a,document.createTextNode(' · © 2022 авторы · CC BY 4.0. WebP без потерь; исходное разрешение и RGB-пиксели сохранены. Панели разделены для показа. Русский разбор — MRIAtlas.'));review.append(credit);}
function refresh(){const items=visible();if(!items.includes(selected))selected=items[0];el('caseSelect').replaceChildren();for(const c of items){const o=make('option',c.title);o.value=c.id;el('caseSelect').append(o);}el('caseSelect').value=selected?.id||'';el('caseCount').textContent=`Найдено ${items.length} из ${cases.length}`;for(const id of ['caseSelect','casePrev','caseNext'])el(id).disabled=!items.length;render();}
el('caseSelect').onchange=e=>{selected=cases.find(c=>c.id===e.target.value);render();};el('caseGroup').onchange=e=>{group=e.target.value;refresh();};el('caseSearch').oninput=e=>{query=e.target.value.trim().toLowerCase();refresh();};for(const[id,delta]of [['casePrev',-1],['caseNext',1]])el(id).onclick=()=>{const items=visible();selected=items[(items.indexOf(selected)+delta+items.length)%items.length];refresh();};initPanelZoom();refresh();

// The second viewer can mount above this gallery after deeplink252 positions
// the case. Recheck once after layout, without taking over manual navigation.
const requestedCase=new URLSearchParams(location.search).get('case252');
if(requestedCase&&!location.hash&&performance.getEntriesByType('navigation')[0]?.type!=='back_forward'){
 const stop=new AbortController();
 const cancel=()=>stop.abort();
 for(const event of ['pointerdown','keydown','wheel','touchstart','pagehide']){
  addEventListener(event,cancel,{capture:true,passive:true,signal:stop.signal});
 }
 addEventListener('load',()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{
  if(stop.signal.aborted)return;
  cancel();
  if(selected?.id!==requestedCase||location.hash||document.querySelector('dialog[open]'))return;
  const panel=el('realCase').querySelector('.panelCrop, img');
  if(!panel)return;
  const rect=panel.getBoundingClientRect();
  if(rect.top>=innerHeight||rect.bottom<=0)el('realCase').scrollIntoView({block:'start',behavior:'instant'});
 })),{once:true,signal:stop.signal});
}
