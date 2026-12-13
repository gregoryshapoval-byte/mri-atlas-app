import {shoulderConsole} from './shoulder-console.js';
import {levels,labrumVisibility} from './shoulder-visibility-data.js';
import {cases} from './labrum267-data.js';
import {framesFor,showFrames,normalLink,sector,reportFor,modeLabel} from './labrum-stage4.js';
const $=s=>document.querySelector(s),params=new URLSearchParams(location.search);
const group=$('#ls4-group'),mode=$('#ls4-mode'),select=$('#ls4-case');
const rank={variant:0,visible:1,conditional:2,limited:3};
const sorted=[...cases].sort((a,b)=>rank[labrumVisibility[a.model].level]-rank[labrumVisibility[b.model].level]);
function credit(c,f){
 if(f?.source){const p=$('#ls4-credit'),a=document.createElement('a');a.textContent=f.source;a.href=f.sourceUrl;p.replaceChildren(a);if(f.licenseUrl){const l=document.createElement('a');l.href=f.licenseUrl;l.textContent=f.license||'Лицензия';p.append(' · ',l)}return;}
 const a=document.createElement('a');a.textContent=c.credit||(c.source==='slap'?'Boutin, Marder, 2018':'Pouliart и соавт., 2016');
 if(c.source!=='atlas')a.href=c.sourceUrl||(c.source==='slap'?'https://doi.org/10.2174/1874325001812010314':'https://doi.org/10.5334/jbr-btr.1227');
 const p=$('#ls4-credit');p.replaceChildren(a);if(c.license!==''&&c.source!=='atlas'){const l=document.createElement('a');l.textContent=c.license||'CC BY 4.0';l.href=c.licenseUrl||'https://creativecommons.org/licenses/by/4.0/';p.append(' · ',l);}
}
function save(c,i){const p=new URLSearchParams({labrum267:c.id,mode:mode.value,group:group.value,frame:String(i)});history.replaceState(null,'','?'+p);}
function paint(i=0){
 const c=cases.find(x=>x.id===select.value);$('#ls4-content').hidden=!c;$('#ls4-empty').hidden=!!c;$('#ls4-rating').hidden=!c;if(!c){shoulderConsole('labrum',null);return}
 const v=labrumVisibility[c.model];$('#ls4-rating').textContent='Нативная МРТ 1,5 Т · '+levels[v.level];$('#ls4-rating').dataset.level=v.level;
 $('#ls4-context').textContent=c.context;$('#ls4-sign').textContent='Искать: '+c.sign;$('#ls4-trap').textContent='Ловушка: '+c.trap+' '+v.limit;

 sector($('#ls4-scheme'),c.model);$('#ls4-model').href='shoulder-labrum-model.html?lesion='+c.model;credit(c);
 showFrames($('#ls4-view'),framesFor([c],mode.value),(f,n)=>{credit(c,f);const [desc,conclusion]=reportFor(c,f);$('#ls4-report').textContent='Описание: '+desc;$('#ls4-conclusion').textContent='Заключение: '+conclusion;const l=normalLink(c.model,f);$('#ls4-normal').href=l.url;$('#ls4-normal').textContent=l.same?'Норма · та же плоскость PD-SPIR · точки →':'Норма · ближайшая информативная плоскость PD-SPIR · точки →';shoulderConsole('labrum',c,cases,f,{description:desc,conclusion,method:modeLabel[f.mode],limit:v.limit});save(c,n);},i);
}
function filter(id,i=0){
 const visible=sorted.filter(c=>(group.value==='all'||c.group===group.value)&&framesFor([c],mode.value).length);
 select.replaceChildren(...visible.map(c=>new Option(c.title,c.id)));select.disabled=!visible.length;
 if(visible.some(c=>c.id===id))select.value=id;
 $('#count267').textContent=visible.length+' разборов · '+framesFor(visible,mode.value).length+' кадров · '+(modeLabel[mode.value]||'Все методы');
 paint(i);
}
let id=params.get('labrum267')||params.get('lesion')||location.hash.replace('#case267-','');
const direct=cases.find(c=>c.id===id)||cases.find(c=>c.model===id&&c.frames.some(f=>f.mode==='mri'))||cases.find(c=>c.model===id);
if(['mri','mra','mixed','all'].includes(params.get('mode')))mode.value=params.get('mode');
else if(direct&&!framesFor([direct],'mri').length)mode.value=direct.frames[0].mode;
if(['anterior','posterior','slap','variants','associated'].includes(params.get('group')))group.value=params.get('group');
if(params.get('group')==='mri')mode.value='mri';
if(direct&&group.value!=='all'&&group.value!==direct.group)group.value='all';
if(direct&&!framesFor([direct],mode.value).length)mode.value=direct.frames[0].mode;
if(id&&!direct&&labrumVisibility[id]){const notice=document.createElement('p'),link=document.createElement('a');link.href='shoulder-labrum-model.html?lesion='+id;link.textContent='Открыть выбранный вариант в 3D →';notice.append('Отдельный клинический снимок для этого варианта отсутствует. ',link);$('#ls4-content').before(notice);}
mode.onchange=()=>filter(select.value);group.onchange=()=>filter(select.value);select.onchange=()=>paint();
filter(direct?.id,Number(params.get('frame'))||0);
$('#copy267').onclick=async()=>{try{await navigator.clipboard.writeText($('#draft267').value);$('#copyStatus267').textContent='Заготовка скопирована.';}catch{$('#draft267').focus();$('#draft267').select();$('#copyStatus267').textContent='Выделено для ручного копирования.';}};
const seen=new Set();for(const c of cases){if(seen.has(c.original))continue;seen.add(c.original);const a=document.createElement('a');a.href='labrum267/'+c.original;a.textContent=c.title+' · оригинал';const p=document.createElement('p');p.append(a);$('#originals267').append(p);}
document.documentElement.dataset.labrum267='ready';
