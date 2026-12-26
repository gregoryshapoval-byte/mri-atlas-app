import {copyExample,rows,tabKeys} from './clinical-controls.js';
const moduleId=document.body.dataset.module;
const {data}=await import('./'+moduleId+'-data.js');
const $=s=>document.querySelector(s),tabs=[...document.querySelectorAll('[data-tab]')],selections={},groups=['local','spread'],labels=Object.fromEntries(groups.flatMap(g=>data[g]).map(f=>[f.id,f.label]));
function tab(id,focus=false){for(const b of tabs){const on=b.dataset.tab===id;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;document.getElementById(b.dataset.tab).hidden=!on;if(on&&focus)b.focus()}}
for(const b of tabs){b.onclick=()=>tab(b.dataset.tab);b.onkeydown=tabKeys(tabs,b=>tab(b.dataset.tab,true))}
function select(group,f){selections[group]=f;const im=$('[data-figure="'+group+'"] img');im.src='hindfoot228/'+f.id+'.svg';im.alt=f.title;document.querySelector('[data-title="'+group+'"]').textContent=f.title;$('[data-good="'+group+'"]').textContent=f.good;$('[data-trap="'+group+'"]').textContent=f.trap;const ol=$('[data-legend="'+group+'"]');ol.replaceChildren(...f.legend.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));for(const b of document.querySelectorAll('[data-choices="'+group+'"] button'))b.setAttribute('aria-pressed',String(b.dataset.feature===f.id));}
for(const group of groups){for(const f of data[group]){const b=document.createElement('button');b.type='button';b.dataset.feature=f.id;b.textContent=labels[f.id];b.onclick=()=>select(group,f);$('[data-choices="'+group+'"]').append(b)}select(group,data[group][0]);$('[data-figure="'+group+'"]').onclick=()=>{const f=selections[group];$('#zoomTitle').textContent=f.title;$('#zoomImage').src='hindfoot228/'+f.id+'.svg';$('#zoomImage').alt=f.title;$('#zoomCaption').textContent=f.legend.map((t,i)=>(i+1)+'. '+t).join(' ');$('#zoom').showModal()};}
$('#closeZoom').onclick=()=>$('#zoom').close();$('#zoom').addEventListener('click',e=>{if(e.target!==$('#zoom'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()});

rows('scanRows',data.scan,['Роль','Серии / покрытие','Задача и ограничения']);
for(const text of data.checks){const label=document.createElement('label'),c=document.createElement('input');c.type='checkbox';label.append(c,document.createTextNode(text));$('#checklist').append(label)}
for(const[title,text]of data.reports){const card=document.createElement('article');card.className='card';const h=document.createElement('h3'),p=document.createElement('p'),b=document.createElement('button');h.textContent=title;p.textContent=text;p.className='reportText';b.type='button';b.className='copy';b.textContent='Копировать';b.onclick=()=>copyExample(text);card.append(h,p,b);$('#reportCards').append(card)}


rows('assessmentRows',data.assessment,['Категория / вопрос','Критерии и ограничения']);
for(const [title,text]of data.pitfalls){const d=document.createElement('details'),s=document.createElement('summary'),p=document.createElement('p');s.textContent=title;p.textContent=text;d.append(s,p);$('#pitfalls').append(d);}
