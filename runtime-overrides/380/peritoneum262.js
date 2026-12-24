import {categories} from './atlas-point-colors.js';
import {masks,abdomenAnchor} from './space-masks22.js';
import {spaces,levels as original,sources} from './peritoneum262-data.js';
import {scheme} from './peritoneum262-schemes.js';
const $=s=>document.querySelector(s),byId=new Map(spaces.map(s=>[s.id,s])),params=new URLSearchParams(location.search);
const kinds={cavity:['Брюшинная полость','#d9edf9'],retro:['Забрюшинное','#f5d9c5'],extra:['Внебрюшинное','#f7e8bd'],sub:['Ткань брыжейки','#ffe9a2'],pelvic:['Подбрюшинное таза','#f9e4ac'],perineal:['Промежность','#e0d6f2'],fascia:['Фасция','#168b7b'],peritoneum:['Брюшина','#e47d26'],muscle:['Мышцы','#b2bdd0']};
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const target=params.get('level262'),pelvic=target?original.slice(6).some(l=>l.id===target):params.has('pelvisOrigin')||params.has('sex262')
const levels=pelvic?original.slice(6):original.slice(0,6)
let index=Math.max(0,levels.findIndex(l=>l.id===params.get('level262'))),sex=(params.get('sex262')??params.get('pelvisOrigin'))==='female'?'female':'male';
const quick=$('#stage10Spaces'),atlas=$('#atlas')
atlas.after(quick)
if(!pelvic){quick.remove();$('#sex').parentElement.hidden=true}
$('h1').textContent=pelvic?'Фасции и пространства таза':'Брюшина и фасции живота'
$('.lead').textContent=pelvic?'МРТ · от входа в таз до промежности':'МРТ · от диафрагмы до корня брыжейки'
atlas.querySelector('h2').textContent='МРТ и схема · 6 уровней'
$('#legend').style.display='none'
if(pelvic)document.title='Фасции и пространства таза · МРТ'

atlas.querySelector('.small').textContent='Пунктир обозначает зону поиска. Сплошной контур выделяет фрагмент ткани. Крест на животе отмечает одну позицию в трёх плоскостях. Границы спавшихся карманов и фасций условны. Живот · CHAOS MR 1, T2 и две MPR без метрической калибровки. Таз · три исходные серии без совмещения.'
const jump=document.createElement('p')
jump.innerHTML=pelvic?'<a href="peritoneum-spaces.html">К уровням живота</a>':'Тазовые уровни  ·  <a href="?pelvisOrigin=male">Мужской таз</a>  ·  <a href="?pelvisOrigin=female">Женский таз</a>'
atlas.append(jump)
$('#sex').value=sex;
function origin(){
 if(!pelvic)return
 const a=$('#origin420'),b=$('#series420');if(!a||!b)return
 a.href='region.html?area='+sex+'-pelvis';a.textContent=sex==='female'?'‹ Женский таз':'‹ Мужской таз'
 b.href=sex+'-pelvis-mri.html?pelvisOrigin='+sex
}
if($('.concept'))atlas.after($('.concept'))

$('#level').innerHTML=levels.map((l,i)=>`<option value="${i}">${safe(l.title)}</option>`).join('');
$('#legend').innerHTML=Object.values(kinds).map(([name,color])=>`<span><i class="swatch" style="background:${color}"></i>${name}</span>`).join('');
$('#levelmap').innerHTML=levels.map((l,i)=>`<button data-index="${i}" type="button">${safe(l.title)}</button>`).join('');
function detail(id){const s=byId.get(id);return `<span class="tag">${kinds[s.kind][0]}</span><h4>${safe(s.name)}</h4><p><b>Границы:</b> ${safe(s.bounds)}</p><p><b>Содержимое:</b> ${safe(s.contents)}</p><p><b>Связи:</b> ${safe(s.links)}</p><p><b>Не перепутать:</b> ${safe(s.tip)}</p><p class="small">Источники: ${s.refs.map(k=>`<a href="#source-${k}">${safe(sources[k][0].split(' · ')[0])}</a>`).join(' · ')}</p>`;}
function card(level,initial){const {svg,ids}=scheme(level,sex,initial),visible=ids.filter(id=>byId.has(id)).concat(level.id==='mid-rectum'?['umbilical-fascia']:[]),selected=visible.includes(initial)?initial:visible[0];
 const article=document.createElement('div');article.className='levelcard';article.dataset.level=level.id;
 article.innerHTML=`<h3>${safe(level.title)}</h3><p class="orientation">Удерживайте снимок, чтобы временно скрыть разметку.</p><div class="levelbody"><div><div class="diagram">${svg}<button type="button" class="zoom" aria-pressed="false">Увеличить</button></div>${level.notes.map(n=>`<p class="note">${safe(n)}</p>`).join('')}</div><div class="annotations"><div class="keys">${visible.map((id,i)=>`<button type="button" data-space="${id}" aria-pressed="${id===selected}"><b>${i+1}</b><span>${safe(byId.get(id).name)}</span></button>`).join('')}</div><div class="detail" aria-live="polite">${detail(selected)}</div></div></div>`;
 const updateMR=mountMR(article,original.indexOf(level),sex);
 const select=id=>{if(!byId.has(id))return;updateMR(id);article.querySelector('.detail').innerHTML=detail(id);for(const el of article.querySelectorAll('[data-space]')){const active=el.dataset.space===id;el.classList.toggle('active',active);if(el.classList.contains('pin'))el.classList.toggle('selected',active);if(el.tagName==='BUTTON')el.setAttribute('aria-pressed',String(active));}if(article.parentElement===$('#current'))updateURL()};
 for(const pin of article.querySelectorAll('.pin'))pin.setAttribute('aria-label',byId.get(pin.dataset.space).name);
 article.addEventListener('click',ev=>{const zoom=ev.target.closest('.zoom');if(zoom){const on=zoom.getAttribute('aria-pressed')!=='true';zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'Уменьшить':'Увеличить';zoom.closest('.diagram').classList.toggle('zoomed',on);return;}const target=ev.target.closest('[data-space]');if(target)select(target.dataset.space);});
 article.addEventListener('keydown',ev=>{if(ev.target.classList.contains('pin')&&['Enter',' '].includes(ev.key)){ev.preventDefault();select(ev.target.dataset.space);}});select(selected);return article;
}
function updateURL(){const p=new URLSearchParams(location.search);if(pelvic)p.set('pelvisOrigin',sex);p.set('level262',levels[index].id);p.set('sex262',sex);p.set('space262',$('#current .keys [aria-pressed=true]').dataset.space);try{history.replaceState(null,'',location.pathname+'?'+p+location.hash);}catch{}}
function all(){const host=$('#allLevels');host.replaceChildren(...levels.map(l=>card(l)));}
function render(){origin();const l=levels[index];$('#level').value=String(index);$('#current').replaceChildren(card(l,new URLSearchParams(location.search).get('space262')));$('#counter').textContent=`${index+1} / ${levels.length}`;$('#prev').disabled=index===0;$('#next').disabled=index===levels.length-1;for(const el of $('#levelmap').children)el.setAttribute('aria-pressed',String(Number(el.dataset.index)===index));if(!$('#allLevels').hidden)all();updateURL();}
$('#level').addEventListener('change',e=>{index=Number(e.target.value);render();});$('#sex').addEventListener('change',e=>{sex=e.target.value;render();});$('#prev').onclick=()=>{if(index>0){index--;render();}};$('#next').onclick=()=>{if(index<levels.length-1){index++;render();}};
$('#levelmap').onclick=e=>{const b=e.target.closest('[data-index]');if(b){index=Number(b.dataset.index);render();}};
$('#showAll').onclick=()=>{const show=$('#allLevels').hidden;$('#allLevels').hidden=!show;$('.atlasgrid').hidden=show;$('#showAll').setAttribute('aria-pressed',String(show));$('#showAll').textContent=show?'Один уровень':'Все уровни';if(show)all();};window.addEventListener('beforeprint',all);
const normal=s=>s.toLowerCase().replace(/ё/g,'е');
$('#glossary').innerHTML=spaces.map(s=>`<details data-id="${s.id}"><summary>${safe(s.name)} <span class="tag">${kinds[s.kind][0]}</span></summary><div class="detail">${detail(s.id)}</div></details>`).join('');
$('#filter').oninput=e=>{let count=0;const q=normal(e.target.value.trim());for(const el of $('#glossary').children){el.hidden=!normal(el.textContent).includes(q);if(!el.hidden)count++;}$('#empty').hidden=count!==0;};
const renderSources=()=>$('#sourceList').innerHTML=Object.entries(sources).map(([k,[name,url]])=>`<li id="source-${k}"><a href="${url}" target="_blank" rel="noopener">${safe(name)}</a></li>`).join('');


function color(id){
 const item=byId.get(id);
 if(id==='levator')return categories.muscles.color;
 if(item?.kind==='fascia'||/фасция|перегородка/i.test(item?.name||''))return categories.fascia.color;
 if(item?.kind==='peritoneum')return categories.organs.color;
 return categories.spaces.color;
}
const volume=new Image()
volume.src='abd-mr1.webp'
const loaded=volume.decode().then(()=>true,()=>false)
function reformat(canvas,axis,k){
 const ctx=canvas.getContext('2d')
 if(!axis){
  ctx.drawImage(volume,256*(k%6),256*Math.floor(k/6)+32,256,192,0,0,256,192)
  return
 }
 const raw=document.createElement('canvas')
 raw.width=256;raw.height=36
 const r=raw.getContext('2d')
 if(axis===1)r.setTransform(0,1,1,0,0,0)
 for(let z=0;z<36;z++){
  const x=z%6*256,y=Math.floor(z/6)*256
  if(axis===1)r.drawImage(volume,x+k,y,1,256,z,0,1,256)
  else r.drawImage(volume,x,y+k,256,1,0,z,256,1)
 }
 ctx.drawImage(raw,0,0,256,192)
}
function mountMR(article,n,sex){
 const diagram=article.querySelector('.diagram'),host=document.createElement('div')
 diagram.before(host)
 host.innerHTML=`<div class="mrbar"><button>МРТ</button><button>Схема</button><button>Маска</button><button>×1</button></div>
 <div class="mrbar"><button>Акс</button><button>Саг</button><button>Кор</button></div>
 <select aria-label="Структура на МРТ" style="width:100%;margin-bottom:6px"></select>
 <div class="mrscroll"><div class="mrfield" style="background:#000">
 <canvas style="display:block;width:100%;height:auto"></canvas>
 <svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" aria-hidden="true"><polygon fill-opacity=".4" stroke-width=".8" stroke-linejoin="round"/><path class="anchor" fill="none" stroke="#fff" stroke-width=".75" style="filter:drop-shadow(0 0 .6px #000)"/></svg>
 </div></div><strong></strong><p class="small"></p><a></a>`
 const [mr,schemeBtn,mark,zoom,...planes]=host.querySelectorAll('button')
 const field=host.querySelector('.mrfield'),canvas=host.querySelector('canvas'),svg=host.querySelector('svg'),poly=svg.firstElementChild
 const desc=host.querySelector('p'),title=host.querySelector('strong'),link=host.querySelector('a'),choice=host.querySelector('select')
 const keys=[...article.querySelectorAll('.keys button')]
 for(const b of keys){
  const k=b.dataset.space
  choice.add(new Option(byId.get(k).name,k))
  b.style.borderLeft='4px solid '+color(k)
 }
 choice.onchange=()=>keys[choice.selectedIndex].click()
 if(n===3){const d=document.createElement('details');d.innerHTML='<summary>Передняя почечная фасция на T2</summary><img style="width:100%" src="retroperitoneum-imaging/anatomy-mr.jpg" alt="Фасция между хвостом ПЖ и левой почкой"><p>Белые наконечники — передняя почечная фасция. PT — хвост ПЖ, LK — левая почка. <a href="https://doi.org/10.1007/s00276-024-03432-8">Boekestijn и соавт., 2024, рис. 11 · CC BY 4.0</a></p>';host.append(d)}
 let axis=n===8?1:0,active,show=true,version=0,large=false
 function mode(on){
  diagram.style.display=on?'none':''
  for(const el of [...host.children].slice(1))el.style.display=on?'':'none'
  mr.setAttribute('aria-pressed',on);schemeBtn.setAttribute('aria-pressed',!on)
  zoom.disabled=mark.disabled=!on
 }
 mr.onclick=()=>{mode(true);if(large)focusMask()};schemeBtn.onclick=()=>mode(false);mode(true)
 function visibility(){
  svg.style.visibility=show?'visible':'hidden'
  mark.setAttribute('aria-pressed',show)
 }
 mark.onclick=()=>{show=!show;visibility()};visibility()
 // Let the reader inspect the same pixels without shifting the enlarged field.
 field.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0)return
  field.setPointerCapture(e.pointerId)
  svg.style.visibility='hidden'
 })
 field.addEventListener('lostpointercapture',visibility)
 function focusMask(){
  const box=poly.getBBox(),scroll=field.parentElement
  scroll.scrollLeft=(box.x+box.width/2)*field.clientWidth/svg.viewBox.baseVal.width-scroll.clientWidth/2
  scroll.scrollTop=(box.y+box.height/2)*field.clientHeight/svg.viewBox.baseVal.height-scroll.clientHeight/2
 }
 zoom.onclick=()=>{
  large=!large;field.style.width=large?'200%':'100%';zoom.textContent=large?'×2':'×1'
  focusMask()
 }
 async function paint(){
  const id=active,a=axis,token=++version
  const abd=n<6||id==='central',row=masks[abd?'abd':sex][id]
  const [k,points]=row[a],tint=color(id)
  const w=abd?256:200,h=abd?192:200
  field.style.aspectRatio=w+'/'+h
  svg.setAttribute('viewBox','0 0 '+w+' '+h)
  poly.setAttribute('points',points);poly.setAttribute('fill',tint);poly.setAttribute('stroke',tint)
  // The atlas supplies landmarks, not segmentations of potential spaces.
  const tissue=['ischioanal','mesorectum','levator'].includes(id)
  const referenced=!abd && (['retzius','levator','ischioanal','peritoneal','rectovesical','vesicouterine','douglas','parametrium'].includes(id)
    || (sex==='male' && (['rsf','presacral-fascia'].includes(id) || (id==='mesentery' && a!==0))))
  poly.setAttribute('stroke-dasharray',tissue?'none':'2 1')
  poly.setAttribute('fill-opacity',tissue?'.34':'.18')
  const anchor=svg.querySelector('.anchor')
  anchor.removeAttribute('d')
  poly.style.display='none'
  canvas.width=w;canvas.height=h
  title.style.color=tint;title.textContent=(tissue?'':'≈ Зона поиска · ')+byId.get(id).name
  for(const [i,b] of planes.entries()){
   b.textContent=['Акс','Саг','Кор'][i]+(abd&&i?' · MPR':'')
   b.setAttribute('aria-pressed',i===a)
  }
  desc.textContent='Загрузка…';link.removeAttribute('href');link.textContent=''
  let caption
  try{
   if(abd){
    if(!await loaded)throw Error('T2')
    if(token!==version)return
    reformat(canvas,a,k)
    // MPR samples an exact column/row of the untrimmed 256² slice.
    const [u,v]=abdomenAnchor(row,a)
    anchor.setAttribute('d',`M${u-4} ${v}h3m2 0h3M${u} ${v-4}v3m0 2v3`)
    link.href='abdomen-mri.html?slice='+row[0][0]+'&space262='+encodeURIComponent(id)
    caption=(n>=6?'Ориентир на животе · ':'')+(a?'MPR из 36 срезов T2 · масштаб условный':'T2 · срез '+(k+1))
   }else{
    const female=sex==='female',pic=new Image()
    const frame=female?k:k+[0,65,145][a],series=(female?629:312)+a
    const name=female?series+'-contraste_-'+String(k).padStart(4,'0'):['ax','sag','cor'][a]+'-'+String(k).padStart(3,'0')
    pic.src=sex+'-pelvis-mri-images/'+name+'.jpg'
    await pic.decode()
    if(token!==version)return
    canvas.width=pic.naturalWidth;canvas.height=pic.naturalHeight
    field.style.aspectRatio=canvas.width+'/'+canvas.height
    svg.setAttribute('preserveAspectRatio','none')
    canvas.getContext('2d').drawImage(pic,0,0)
    link.href=sex+'-pelvis-mri.html?series='+series+'-contraste_&frame='+frame+'&pelvisOrigin='+sex
    caption='Серия '+series+' · кадр '+frame
   }
   link.textContent=abd?'Открыть аксиальную серию ↗':'Открыть серию ↗'
   desc.textContent=row[3]+' · '+caption+' · '+(a===1?'перед слева':'правая сторона пациента слева')+'. '+(tissue?'Фрагмент ткани. ':'Зона поиска · границы условны. ')+(referenced?'Есть точка атласа. Серии таза не совмещены.':abd?'Общий ориентир T2.':'По соседним структурам. Серии таза не совмещены.')
   canvas.setAttribute('aria-label',title.textContent+' · '+planes[a].textContent)
   poly.style.display=''
   if(large&&field.clientWidth)focusMask()
  }catch(e){if(token===version)desc.textContent='Кадр недоступен. Выберите другую плоскость.'}
 }
 planes.forEach((b,i)=>b.onclick=()=>{axis=i;paint()})
 return id=>{
  active=id;choice.value=id
  if(id==="umbilical-fascia")mode(true)
  for(const pin of article.querySelectorAll(".pin circle"))pin.style.stroke=color(pin.closest(".pin").dataset.space)
  paint()
 }
}
renderSources()
render()

// Resolve repeated entries to the first level in this module.
function glossaryLinks(){
 const routes=new Map()
 for(const l of levels){
  const ids=scheme(l,sex).ids.slice()
  if(l.id==='mid-rectum')ids.push('umbilical-fascia')
  for(const id of ids)if(!routes.has(id))routes.set(id,l.id)
 }
 for(const item of $('#glossary').children){
  const id=item.dataset.id
  item.querySelector('.mask-link')?.remove()
  if(!routes.has(id))continue
  const a=document.createElement('a')
  a.className='mask-link'
  const query=new URLSearchParams({level262:routes.get(id),space262:id})
  if(pelvic)query.set('pelvisOrigin',sex)
  a.href='?'+query+'#current'
  a.textContent='МРТ · три плоскости →'
  item.querySelector('summary').after(a)
 }
}
glossaryLinks()
$('#sex').addEventListener('change',glossaryLinks)
