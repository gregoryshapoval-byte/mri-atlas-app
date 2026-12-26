import {anchor} from './space-geometry.js';
import {spaces,levels as original,sources} from './peritoneum262-data.js';
const $=s=>document.querySelector(s),byId=new Map(spaces.map(s=>[s.id,s])),params=new URLSearchParams(location.search);
const kinds={cavity:['Брюшинная полость','#d9edf9'],retro:['Забрюшинное','#f5d9c5'],extra:['Внебрюшинное','#f7e8bd'],sub:['Ткань брыжейки','#ffe9a2'],pelvic:['Подбрюшинное таза','#f9e4ac'],perineal:['Промежность','#e0d6f2'],fascia:['Фасция','#168b7b'],peritoneum:['Брюшина','#e47d26'],muscle:['Мышцы','#b2bdd0']};
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const target=params.get('level262'),level=original.find(x=>x.id===target);
const sex=params.get('sex262')||params.get('pelvisOrigin');
const explicit=params.get('space262');
const pelvic=level?original.slice(6).includes(level):sex==='male'||sex==='female'||(explicit&&anchor('abd',explicit,0)==null&&['male','female'].some(k=>anchor(k,explicit,0)!=null));
const name=pelvic?(['male','female'].includes(sex)?sex:''):'abd';
// The first structure of a legacy plate often belongs to an adjacent level.
const landmarks={diaphragm:'right-subphrenic','lesser-sac':'lesser',pancreas:'aps',kidneys:'renal-fascia',
 mesocolon:'mesentery',infrarenal:'preperitoneal',sigmoid:'peritoneal','upper-rectum':'mesorectum',
 reflection:'peritoneum','mid-rectum':'mrf','low-rectum':'rsf',floor:'levator'};
const focus=explicit||landmarks[target];
function href(id,group=name){
 const q=new URLSearchParams({layers:'spaces'});
 const k=id?anchor(group,id,0):null;
 if(k!=null)q.set('space262',id);
 const frame=k??({abd:16,female:10,male:23})[group];
 if(group==='abd')q.set('slice',frame);
 else{q.set('series',(group==='female'?629:312)+'-contraste_');q.set('frame',frame)}
 return (group==='abd'?'abdomen-mri':group+'-pelvis-mri')+'.html?'+q;
}
const direct=!params.has('reference')&&(!location.hash||location.hash==='#atlas')&&!params.has('guide419')&&!params.has('case421');
const choices=id=>['abd','female','male'].filter(group=>!id||anchor(group,id,0)!=null);
const titles={female:'Женский таз',male:'Мужской таз',abd:'Живот'};
if(direct){
 const options=choices(focus).filter(k=>!pelvic||k!=='abd');
 if(name&&options.includes(name))location.replace(href(focus));
 else if(options.length===1)location.replace(href(focus,options[0]));
 else{
  const nav=$('#atlas nav');nav.replaceChildren();
  $('#atlas h2').textContent='Выберите раздел таза';
  for(const key of options.length?options:['female','male']){
   const a=document.createElement('a');a.textContent=titles[key];a.href=href(focus,key);nav.append(a);
  }
  $('#series420').hidden=true;
  $('#origin420').href='index.html';$('#origin420').textContent='‹ Разделы атласа';
  const style=document.createElement('style');
  style.textContent='body>main>:not(#atlas),body>header #series420,[data-quick-report]{display:none!important}';
  document.head.append(style);
 }
}
if(name)$('#series420').href=href();
else $('#series420').href='#atlas';
if(pelvic&&name&&(!direct||choices(focus).includes(name))){
 $('#origin420').href='region.html?area='+name+'-pelvis';
 $('#origin420').textContent='‹ '+titles[name];
}
function detail(id){const s=byId.get(id);return `<span class="tag">${kinds[s.kind][0]}</span><h4>${safe(s.name)}</h4><p><b>Границы:</b> ${safe(s.bounds)}</p><p><b>Содержимое:</b> ${safe(s.contents)}</p><p><b>Связи:</b> ${safe(s.links)}</p><p><b>Не перепутать:</b> ${safe(s.tip)}</p><p class="small">Источники: ${s.refs.map(k=>`<a href="#source-${k}">${safe(sources[k][0].split(' · ')[0])}</a>`).join(' · ')}</p>`;}
const normal=s=>s.toLowerCase().replace(/ё/g,'е');
$('#glossary').innerHTML=spaces.map(s=>`<details data-id="${s.id}"><summary>${safe(s.name)} <span class="tag">${kinds[s.kind][0]}</span></summary><div class="detail">${detail(s.id)}</div></details>`).join('');
$('#filter').oninput=e=>{let count=0;const q=normal(e.target.value.trim());for(const el of $('#glossary').children){el.hidden=!normal(el.textContent).includes(q);if(!el.hidden)count++;}$('#empty').hidden=count!==0;};
const renderSources=()=>$('#sourceList').innerHTML=Object.entries(sources).map(([k,[name,url]])=>`<li id="source-${k}"><a href="${url}" target="_blank" rel="noopener">${safe(name)}</a></li>`).join('');
renderSources();
for(const node of $('#glossary').children){
 const id=node.dataset.id;
 for(const group of choices(id)){
  const a=document.createElement('a');a.href=href(id,group);a.textContent=titles[group]+' · на МРТ →';node.append(a);
 }
}
