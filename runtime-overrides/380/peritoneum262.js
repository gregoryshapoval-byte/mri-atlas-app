import {anchor} from './space-geometry.js';
import {spaces,levels as original,sources} from './peritoneum262-data.js';
const $=s=>document.querySelector(s),byId=new Map(spaces.map(s=>[s.id,s])),params=new URLSearchParams(location.search);
const kinds={cavity:['Брюшинная полость','#d9edf9'],retro:['Забрюшинное','#f5d9c5'],extra:['Внебрюшинное','#f7e8bd'],sub:['Ткань брыжейки','#ffe9a2'],pelvic:['Подбрюшинное таза','#f9e4ac'],perineal:['Промежность','#e0d6f2'],fascia:['Фасция','#168b7b'],peritoneum:['Брюшина','#e47d26'],muscle:['Мышцы','#b2bdd0']};
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const target=params.get('level262'),pelvic=target?original.slice(6).some(l=>l.id===target):params.has('pelvisOrigin')||params.has('sex262')
const level=original.find(x=>x.id===target);
const name=pelvic?((params.get('sex262')||params.get('pelvisOrigin'))==='female'?'female':'male'):'abd';
const page=name==='abd'?'abdomen-mri.html':name+'-pelvis-mri.html';
function href(id){
 const q=new URLSearchParams({layers:'spaces'});
 if(id&&anchor(name,id,0)!=null)q.set('space262',id);
 const k=anchor(name,id,0)??({abd:16,female:10,male:23})[name];
 if(name==='abd')q.set('slice',k);
 else{q.set('series',(name==='female'?629:312)+'-contraste_');q.set('frame',k)}
 return page+'?'+q;
}
if(!params.has('reference')&&(!location.hash||location.hash==='#atlas')&&!params.has('guide419')&&!params.has('case421')){
 location.replace(href(params.get('space262')||level?.spaces[0]));
}
$('#series420').href=href();
if(pelvic){
 $('#origin420').href='region.html?area='+name+'-pelvis';
 $('#origin420').textContent=name==='male'?'‹ Мужской таз':'‹ Женский таз';
}
function detail(id){const s=byId.get(id);return `<span class="tag">${kinds[s.kind][0]}</span><h4>${safe(s.name)}</h4><p><b>Границы:</b> ${safe(s.bounds)}</p><p><b>Содержимое:</b> ${safe(s.contents)}</p><p><b>Связи:</b> ${safe(s.links)}</p><p><b>Не перепутать:</b> ${safe(s.tip)}</p><p class="small">Источники: ${s.refs.map(k=>`<a href="#source-${k}">${safe(sources[k][0].split(' · ')[0])}</a>`).join(' · ')}</p>`;}
const normal=s=>s.toLowerCase().replace(/ё/g,'е');
$('#glossary').innerHTML=spaces.map(s=>`<details data-id="${s.id}"><summary>${safe(s.name)} <span class="tag">${kinds[s.kind][0]}</span></summary><div class="detail">${detail(s.id)}</div></details>`).join('');
$('#filter').oninput=e=>{let count=0;const q=normal(e.target.value.trim());for(const el of $('#glossary').children){el.hidden=!normal(el.textContent).includes(q);if(!el.hidden)count++;}$('#empty').hidden=count!==0;};
const renderSources=()=>$('#sourceList').innerHTML=Object.entries(sources).map(([k,[name,url]])=>`<li id="source-${k}"><a href="${url}" target="_blank" rel="noopener">${safe(name)}</a></li>`).join('');
renderSources();
for(const node of $('#glossary').children){
 const id=node.dataset.id;
 if(anchor(name,id,0)==null)continue;
 const a=document.createElement('a');a.href=href(id);a.textContent='На МРТ →';node.append(a);
}
