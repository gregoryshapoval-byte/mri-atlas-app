import {copyExample,showFeature,tabKeys} from './clinical-controls.js';
import {data} from './cns-lymphoma-data.js';
import {figures} from './cns-lymphoma-figures.js';
const el=id=>document.getElementById(id);
const tabs=[...document.querySelectorAll('[data-tab]')];
function activate(tab,focus=false){for(const b of tabs){const active=b===tab;b.setAttribute('aria-selected',String(active));b.tabIndex=active?0:-1;el(b.dataset.tab).hidden=!active;}if(focus)tab.focus();}
for(const b of tabs){b.addEventListener('click',()=>activate(b));b.addEventListener('keydown',tabKeys(tabs,activate));}
let current='solid';
function feature(id){if(showFeature(data,figures,id))current=id}
for(const b of document.querySelectorAll('[data-feature]'))b.addEventListener('click',()=>feature(b.dataset.feature));
feature('solid');
const zoom=el('zoom');el('featureFigure').addEventListener('click',()=>{el('zoomFigure').innerHTML=figures[current];zoom.showModal();});zoom.querySelector('.close').addEventListener('click',()=>zoom.close());
function paragraph(text,className=''){const p=document.createElement('p');p.textContent=text;p.className=className;return p;}
for(const d of data.differentials){const card=document.createElement('article');card.className='card';const h=document.createElement('h3');h.textContent=d.title;card.append(h,paragraph(d.feature),paragraph(d.check),paragraph(d.trap,'trap'));el('differentials').append(card);}
function scan(field){el('scanRows').replaceChildren();for(const row of data.scan[field]){const tr=document.createElement('tr');row.forEach((t,i)=>{const td=document.createElement(i===0?'th':'td');if(i===0)td.scope='row';else td.dataset.label=i===1?'Требования':'Задача';td.textContent=t;tr.append(td);});el('scanRows').append(tr);}for(const b of document.querySelectorAll('button[data-field]'))b.setAttribute('aria-pressed',String(b.dataset.field===field));el('fieldStatus').textContent='Протокол '+(field==='1.5'?'1,5':'3')+' Т';}
for(const b of document.querySelectorAll('button[data-field]'))b.addEventListener('click',()=>scan(b.dataset.field));scan('1.5');
for(const text of data.checklist){const label=document.createElement('label'),input=document.createElement('input'),span=document.createElement('span');input.type='checkbox';span.textContent=text;label.append(input,span);el('checklist').append(label);}
for(const [title,body]of data.reports){const card=document.createElement('article');card.className='card';const h=document.createElement('h3');h.textContent=title;const p=paragraph(body,'reportText'),b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Копировать';b.setAttribute('aria-label','Копировать: '+title);b.addEventListener('click',()=>copyExample(body,true));card.append(h,p,b);el('reportCards').append(card);}


for(const row of data.locations){const tr=document.createElement('tr');row.forEach((t,i)=>{const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='row';cell.textContent=t;tr.append(cell);});el('locationRows').append(tr);}
