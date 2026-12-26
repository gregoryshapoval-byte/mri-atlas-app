import {copyExample,showFeature,tabKeys} from './clinical-controls.js';
import {data} from './bone-marrow-data.js';
import {figures} from './bone-marrow-figures.js';
const el=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('[data-tab]')];
function activate(tab,focus=false){for(const b of tabs){const active=b===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;el(b.dataset.tab).hidden=!active;}if(focus)tab.focus();}
for(const b of tabs){b.addEventListener('click',()=>activate(b));b.addEventListener('keydown',tabKeys(tabs,activate));}
let current=data.features[0].id;
function feature(id){if(showFeature(data,figures,id,true))current=id}
for(const b of document.querySelectorAll('[data-feature]'))b.addEventListener('click',()=>feature(b.dataset.feature));
feature(current);
const zoom=el('zoom');el('featureFigure').addEventListener('click',()=>{el('zoomFigure').innerHTML=figures[current];zoom.showModal();});zoom.querySelector('.close').addEventListener('click',()=>zoom.close());
function paragraph(text,className=''){const p=document.createElement('p');p.textContent=text;p.className=className;return p;}
for(const d of data.differentials){const card=document.createElement('article');card.className='card';const h=document.createElement('h3');h.textContent=d[0];card.append(h,paragraph(d[1]),paragraph(d[2],'trap'));el('differentials').append(card);}
for(const row of data.scan){const tr=document.createElement('tr');row.forEach((t,i)=>{const td=document.createElement(i===0?'th':'td');if(i===0)td.scope='row';else td.dataset.label=i===1?'Серии / покрытие':'Проверить';td.textContent=t;tr.append(td);});el('scanRows').append(tr);}
for(const text of data.checklist){const label=document.createElement('label'),input=document.createElement('input'),span=document.createElement('span');input.type='checkbox';span.textContent=text;label.append(input,span);el('checklist').append(label);}
for(const [title,body]of data.reports){const card=document.createElement('article');card.className='card';const h=document.createElement('h3');h.textContent=title;const p=paragraph(body,'reportText'),b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Копировать';b.setAttribute('aria-label','Копировать: '+title);b.addEventListener('click',()=>copyExample(body,true));card.append(h,p,b);el('reportCards').append(card);}


for(const row of data.locations){const tr=document.createElement('tr');row.forEach((t,i)=>{const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='row';else cell.dataset.label='Задача';cell.textContent=t;tr.append(cell);});el('locationRows').append(tr);}

if(el('criteria205'))for(const [title,body]of data.criteria||[]){const d=document.createElement('details'),s=document.createElement('summary');s.textContent=title;d.append(s,paragraph(body));el('criteria205').append(d);}

// One data source for all visible category rows and their mobile labels.
for(const t of data.tables){const d=document.createElement('details'),summary=document.createElement('summary');summary.textContent=t.title;d.id=t.id;d.append(summary);const wrap=document.createElement('div');wrap.className='tableWrap';const table=document.createElement('table'),head=document.createElement('thead'),hr=document.createElement('tr'),body=document.createElement('tbody');for(const title of t.headers){const th=document.createElement('th');th.scope='col';th.textContent=title;hr.append(th);}head.append(hr);for(const row of t.rows){const tr=document.createElement('tr');row.forEach((text,i)=>{const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='row';else cell.dataset.label=t.headers[i];cell.textContent=text;tr.append(cell);});body.append(tr);}table.append(head,body);wrap.append(table);d.append(wrap,paragraph(t.note,'hint'));el('marrowTables').append(d);}

const origins={spine:'Позвоночник',shoulder:'Плечо',elbow:'Локоть',wrist:'Кисть и ЛЗС',knee:'Колено',hip:'Тазобедренный сустав',pelvis:'Таз',foot:'Стопа', 'upper-limb':'Верхняя конечность','lower-limb':'Нижняя конечность'};const from=new URLSearchParams(location.search).get('from');if(Object.prototype.hasOwnProperty.call(origins,from)){el('backRegion').href='region.html?area='+from;el('backRegion').textContent='‹ '+origins[from];}
