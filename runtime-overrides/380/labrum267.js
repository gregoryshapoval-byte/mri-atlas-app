import { levels, labrumVisibility } from './shoulder-visibility-data.js';
import {cases} from './labrum267-data.js';
const $=s=>document.querySelector(s),gallery=$('#gallery267');
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
let visible=[],frames=[],index=0,lastFocus;
for(const c of cases){
 const section=make('article',null,'case267');section.id='case267-'+c.id;
 section.append(make('h2',c.title),make('p',c.context,'context267'));const visibility=labrumVisibility[c.model];
 const rating=make('span','Нативная МРТ 1,5 Т · '+levels[visibility.level],'visibility-level');
 rating.dataset.level=visibility.level;
 section.append(rating,make('p',visibility.limit));
 const grid=make('div',null,'frames267'+(c.frames.length===1?' one267':''));
 for(const f of c.frames){const figure=make('figure');figure.dataset.file=f.file;const button=make('button',null,'imageButton');button.type='button';button.setAttribute('aria-label','Увеличить: '+c.title+' · '+f.label);const img=make('img');img.src='labrum267/'+f.file;img.alt=c.title+' · '+f.label;img.loading='lazy';button.append(img);button.onclick=()=>open(c.id,f.file,button);figure.append(button,make('figcaption',f.label+' — '+f.note));grid.append(figure);}
 const signs=make('div',null,'signs267');for(const [label,text]of [['Искать',c.sign],['Ловушка',c.trap]]){const p=make('p');p.append(make('b',label+': '),document.createTextNode(text));signs.append(p);}
 const credit=make('a', (c.credit||(c.source==='slap'?'Boutin, Marder, 2018':'Pouliart et al., 2016'))+(c.license===undefined?' · CC BY 4.0':c.license?' · '+c.license:''),'credit267');credit.href=c.sourceUrl||(c.source==='slap'?'https://doi.org/10.2174/1874325001812010314':'https://doi.org/10.5334/jbr-btr.1227');const license=make('a','Условия использования');license.href=c.licenseUrl||'https://creativecommons.org/licenses/by/4.0/';license.hidden=c.license==='';const model=make('a','Показать на 3D-модели →');model.href='shoulder-labrum-model.html?lesion='+c.model;
 section.append(grid,signs,credit,license,model);gallery.append(section);
}
function filter(group){visible=cases.filter(c=>group==='all'||(group==='mri'?c.frames.some(f=>f.mode==='mri'):c.group===group));frames=visible.flatMap(c=>c.frames.filter(f=>group!=='mri'||f.mode==='mri').map(f=>({...f,case:c})));
 for(const c of cases){const row=document.getElementById('case267-'+c.id);row.hidden=!visible.includes(c);for(const f of c.frames)row.querySelector('[data-file="'+f.file+'"]').hidden=group==='mri'&&f.mode!=='mri';}
 for(const b of document.querySelectorAll('[data-filter267]'))b.setAttribute('aria-pressed',String(b.dataset.filter267===group));$('#count267').textContent=visible.length+' разборов · '+frames.length+' кадров'+(group==='mri'?' · показаны только кадры без артрографии':'');
}
for(const b of document.querySelectorAll('[data-filter267]'))b.onclick=()=>filter(b.dataset.filter267);
function paint(){const f=frames[index];$('#zoomTitle267').textContent=f.case.title+' · '+f.label;$('#zoomImage267').src='labrum267/'+f.file;$('#zoomImage267').alt=f.case.title+' · '+f.label;$('#zoomText267').textContent=f.note+' '+f.case.trap;$('#scale267').value=100;$('#zoomImage267').style.width='100%';$('#prev267').disabled=index===0;$('#next267').disabled=index===frames.length-1;$('#zoom267 .zoomScroll').scrollTo(0,0);}
function open(id,file,button){index=frames.findIndex(f=>f.case.id===id&&f.file===file);if(index<0)return;lastFocus=button;paint();$('#zoom267').showModal();$('#close267').focus();}
$('#close267').onclick=()=>$('#zoom267').close();$('#zoom267').addEventListener('close',()=>lastFocus?.focus());$('#prev267').onclick=()=>{if(index>0){index--;paint();}};$('#next267').onclick=()=>{if(index<frames.length-1){index++;paint();}};$('#scale267').oninput=e=>$('#zoomImage267').style.width=e.target.value+'%';
$('#zoom267').addEventListener('keydown',e=>{if(e.target.type==='range')return;if(e.key==='ArrowLeft'){$('#prev267').click();e.preventDefault();}if(e.key==='ArrowRight'){$('#next267').click();e.preventDefault();}});
$('#copy267').onclick=async()=>{try{await navigator.clipboard.writeText($('#draft267').value);$('#copyStatus267').textContent='Заготовка скопирована.';}catch{$('#draft267').focus();$('#draft267').select();$('#copyStatus267').textContent='Выделено для ручного копирования.';}};
const originals=$('#originals267'),seen=new Set();for(const c of cases){if(seen.has(c.original))continue;seen.add(c.original);const p=make('p'),a=make('a',c.title+' · оригинал');a.href='labrum267/'+c.original;p.append(a);originals.append(p);}
const params=new URLSearchParams(location.search),id=params.get('labrum267')||params.get('lesion');
const group=params.get('group');
filter(!id&&['all','mri','anterior','posterior','slap','variants','associated'].includes(group)?group:'all');
if(id){const direct=cases.find(c=>c.id===id)||cases.find(c=>c.model===id);if(direct)document.getElementById('case267-'+direct.id).scrollIntoView({block:'start'});else{const allowed=['bony','reverse','slap1','meniscoid','cord','gagl','kim','polpsa','combined'];if(allowed.includes(id)){const p=make('p',null,'callout'),a=make('a','Открыть выбранный вариант на сохранённой 3D-модели →');a.href='shoulder-labrum-model.html?lesion='+id;p.append(a);gallery.before(p);}}}
document.documentElement.dataset.labrum267='ready';
