import {bindViewer221,pageExamples} from './report-forms18.js';
import {cases} from './stress269-data.js';
const $=s=>document.querySelector(s), gallery=$('#gallery269');
const groups={all:'Все снимки',sif:'SIFK / SIF-ON',hip:'Бедро',pelvis:'Таз / после ЛТ',leg:'Голень',foot:'Стопа',mimic:'Имитаторы'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
gallery.innerHTML=cases.map(c=>`<article class="case269" id="case269-${c.id}" data-group269="${c.group}"><p class="eyebrow">${groups[c.group]}</p><h3>${esc(c.title)}</h3><div class="frames269">${c.frames.map(f=>`<figure><button class="photo269" data-image269="${f.file}" data-label269="${esc(c.title+' · '+f.label)}" aria-label="Увеличить: ${esc(c.title+' · '+f.label)}"><img loading="lazy" src="${f.file}" alt="${esc(c.title+' · '+f.label)}"></button><figcaption>${esc(f.label)} · нажмите для увеличения</figcaption></figure>`).join('')}</div><p><strong>Признак.</strong> ${esc(c.sign)}</p><p class="trap269"><strong>Ловушка.</strong> ${esc(c.trap)}</p><p class="context269">${esc(c.context)}</p><a class="source269" href="stress269/${c.original}" target="_blank" rel="noopener">Исходная опубликованная иллюстрация ↗</a></article>`).join('');
// The short finding in each published card is its description. Keep the
// conclusion attached to the same case when the image or filter changes.
const conclusions221={
 sifk:'Субхондральный недостаточностный перелом медиального мыщелка левой бедренной кости.',
 'sifk-root':'Субхондральный перелом медиального плато правой большеберцовой кости в сочетании с разрывом заднего корня медиального мениска.',
 'sifk-healing':'Положительная динамика изменений в зоне субхондрального перелома, признаки заживления.',
 'sif-on':'Субхондральные переломы с остеонекрозом и коллапсом плато большеберцовой кости в динамике.',
 'femoral-head':'Картина наиболее соответствует субхондральному недостаточностному перелому головки бедренной кости.',
 shaft:'Признаки стрессового повреждения диафиза бедренной кости.',
 aff:'Стрессовое повреждение латерального кортикального слоя левой бедренной кости. Необходимо исключить неполный атипичный перелом.',
 acetabulum:'Недостаточностный перелом крыши правой вертлужной впадины в зоне предшествующего облучения.',
 fibula:'Картина стрессового повреждения диафиза малоберцовой кости.',
 foot:'Множественные недостаточностные переломы костей стопы с вовлечением блока таранной кости.',
 metatarsal:'Стрессовый перелом проксимальной трети диафиза IV плюсневой кости.',
 avn:'МР-картина остеонекроза с сохранением жирового сигнала в центре изменённого участка.',
 cartilage:'Глубокий локальный дефект суставного хряща с реактивными изменениями субхондральной кости.',
 bmes:'С учётом обратимости изменений наиболее вероятен транзиторный отёк костного мозга проксимального отдела правой бедренной кости.'
};
const neck=pageExamples('stress-fractures').find(row=>row.id==='v221-neck');
const reports=new Map();
for(const c of cases){
 const pair=c.id==='neck'?neck:{id:'stress269-'+c.id,title:c.title,description:c.sign,conclusion:conclusions221[c.id]};
 if(!pair?.conclusion)continue;
 const card=$('#case269-'+c.id),details=document.createElement('details'),label=document.createElement('summary');
 label.textContent='Описание и заключение по случаю';
 reports.set(c.id,{...pair,notice:'По материалам выбранного случая.'});
 details.append(label);
 for(const key of ['description','conclusion']){
  const name=document.createElement('b'),value=document.createElement('p');
  name.textContent=key==='description'?'Описание':'Заключение';
  value.dataset.section=key;value.textContent=pair[key];
  details.append(name,value);
 }
 details.ontoggle=()=>{if(details.open&&!card.hidden)selectReport221(c.id)};
 card.insertBefore(details,card.querySelector('.trap269'));
}
function selectReport221(key){
 const url=new URL(location.href);
 if(key)url.searchParams.set('stress269',key);
 else url.searchParams.delete('stress269');
 if(url.href!==location.href)history.replaceState(history.state,'',url);
 gallery.dataset.currentStress=key;
 bindViewer221(gallery,key,reports.get(key));
}
gallery.addEventListener('click',event=>{
 const card=event.target.closest('.case269');
 if(card&&!card.hidden)selectReport221(card.id.slice('case269-'.length));
});

$('#filters269').innerHTML=Object.entries(groups).map(([id,label])=>`<button data-filter269="${id}" aria-pressed="${id==='all'}">${label}</button>`).join('');
function filter(id){if(!groups[id])return;document.querySelectorAll('[data-filter269]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter269===id)));gallery.querySelectorAll('.case269').forEach(a=>a.hidden=id!=='all'&&a.dataset.group269!==id);if(gallery.dataset.currentStress&&$('#case269-'+gallery.dataset.currentStress)?.hidden)selectReport221('');
 const visible=cases.filter(c=>id==='all'||c.group===id);$('#count269').textContent=visible.length+' примеров · '+visible.reduce((n,c)=>n+c.frames.length,0)+' МР-кадров';}
$('#filters269').addEventListener('click',e=>{const b=e.target.closest('[data-filter269]');if(b)filter(b.dataset.filter269);});filter('all');
document.querySelectorAll('[data-open269]').forEach(a=>a.addEventListener('click',()=>{filter('sif');}));
const dialog=$('#zoom269'),img=$('#zoomImage269'),range=$('#scale269');let opener;
function scale(){img.style.width=range.value+'%';$('#scaleValue269').textContent=range.value+'%';}range.addEventListener('input',scale);
document.addEventListener('click',e=>{const b=e.target.closest('[data-image269]');if(!b)return;opener=b;img.src=b.dataset.image269;img.alt=b.dataset.label269;$('#zoomTitle269').textContent=b.dataset.label269;range.value='100';scale();dialog.showModal();});
$('#close269').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener?.focus());
const id=new URLSearchParams(location.search).get('stress269');if(cases.some(c=>c.id===id)){selectReport221(id);filter(cases.find(c=>c.id===id).group);requestAnimationFrame(()=>$('#case269-'+id).scrollIntoView());}
