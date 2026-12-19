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

atlas.querySelector('.small').textContent='Пунктирное кольцо указывает область поиска. Фасции и потенциальные пространства могут быть неразличимы. Схема условная. МРТ живота — CHAOS MR 1, МРТ таза — встроенные серии атласа.'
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
function card(level,initial){const {svg,ids}=scheme(level,sex,initial),visible=ids.filter(id=>byId.has(id)),selected=visible.includes(initial)?initial:visible[0];
 const article=document.createElement('div');article.className='levelcard';article.dataset.level=level.id;
 article.innerHTML=`<h3>${safe(level.title)}</h3><p class="orientation">Выберите структуру под снимком</p><div class="levelbody"><div><div class="diagram">${svg}<button type="button" class="zoom" aria-pressed="false">Увеличить</button></div>${level.notes.map(n=>`<p class="note">${safe(n)}</p>`).join('')}</div><div class="annotations"><div class="keys">${visible.map((id,i)=>`<button type="button" data-space="${id}" aria-pressed="${id===selected}"><b>${i+1}</b><span>${safe(byId.get(id).name)}</span></button>`).join('')}</div><div class="detail" aria-live="polite">${detail(selected)}</div></div></div>`;
 const updateMR=mountMR(article,original.indexOf(level),sex);
 const select=id=>{if(!byId.has(id))return;updateMR(id);article.querySelector('.detail').innerHTML=detail(id);for(const el of article.querySelectorAll('[data-space]')){const active=el.dataset.space===id;el.classList.toggle('active',active);if(el.classList.contains('pin'))el.classList.toggle('selected',active);if(el.tagName==='BUTTON')el.setAttribute('aria-pressed',String(active));}};
 for(const pin of article.querySelectorAll('.pin'))pin.setAttribute('aria-label',byId.get(pin.dataset.space).name);
 article.addEventListener('click',ev=>{const zoom=ev.target.closest('.zoom');if(zoom){const on=zoom.getAttribute('aria-pressed')!=='true';zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'Уменьшить':'Увеличить';zoom.closest('.diagram').classList.toggle('zoomed',on);return;}const target=ev.target.closest('[data-space]');if(target)select(target.dataset.space);});
 article.addEventListener('keydown',ev=>{if(ev.target.classList.contains('pin')&&['Enter',' '].includes(ev.key)){ev.preventDefault();select(ev.target.dataset.space);}});select(selected);return article;
}
function updateURL(){const p=new URLSearchParams(location.search);if(pelvic)p.set('pelvisOrigin',sex);p.set('level262',levels[index].id);p.set('sex262',sex);try{history.replaceState(null,'',location.pathname+'?'+p+location.hash);}catch{}}
function all(){const host=$('#allLevels');host.replaceChildren(...levels.map(l=>card(l)));}
function render(){origin();const l=levels[index];$('#level').value=String(index);$('#current').replaceChildren(card(l,params.get('space262')));$('#counter').textContent=`${index+1} / ${levels.length}`;$('#prev').disabled=index===0;$('#next').disabled=index===levels.length-1;for(const el of $('#levelmap').children)el.setAttribute('aria-pressed',String(Number(el.dataset.index)===index));if(!$('#allLevels').hidden)all();updateURL();}
$('#level').addEventListener('change',e=>{index=Number(e.target.value);render();});$('#sex').addEventListener('change',e=>{sex=e.target.value;render();});$('#prev').onclick=()=>{if(index>0){index--;render();}};$('#next').onclick=()=>{if(index<levels.length-1){index++;render();}};
$('#levelmap').onclick=e=>{const b=e.target.closest('[data-index]');if(b){index=Number(b.dataset.index);render();}};
$('#showAll').onclick=()=>{const show=$('#allLevels').hidden;$('#allLevels').hidden=!show;$('.atlasgrid').hidden=show;$('#showAll').setAttribute('aria-pressed',String(show));$('#showAll').textContent=show?'Один уровень':'Все уровни';if(show)all();};window.addEventListener('beforeprint',all);
const normal=s=>s.toLowerCase().replace(/ё/g,'е');
$('#glossary').innerHTML=spaces.map(s=>`<details data-id="${s.id}"><summary>${safe(s.name)} <span class="tag">${kinds[s.kind][0]}</span></summary><div class="detail">${detail(s.id)}</div></details>`).join('');
$('#filter').oninput=e=>{let count=0;const q=normal(e.target.value.trim());for(const el of $('#glossary').children){el.hidden=!normal(el.textContent).includes(q);if(!el.hidden)count++;}$('#empty').hidden=count!==0;};
$('#sourceList').innerHTML=Object.entries(sources).map(([k,[name,url]])=>`<li id="source-${k}"><a href="${url}" target="_blank" rel="noopener">${safe(name)}</a></li>`).join('');render();


function mountMR(article,n,sex){
 const female=sex==='female',sag=n===8
 const frames=female?[1,7,11,10,13,16]:[1,9,7,17,22,31]
 const k=frames[n-6],pad=(x,l)=>String(x).padStart(l,'0')
 const src=n<6?'abd-mr1.webp':female?'female-pelvis-mri-images/'+(sag?'630':'629')+'-contraste_-'+pad(k+(sag?24:0),4)+'.jpg':'male-pelvis-mri-images/'+(sag?'sag':'ax')+'-'+pad(k,3)+'.jpg'
 const j=[4,10,12,15,21,30][n]
 const hint=[
 'Между куполом печени и диафрагмой. Слева ориентируйтесь по верхнему контуру селезёнки.',
 'Карман Морисона прилежит к нижней поверхности печени и правой почке. Сальниковую сумку ищите позади желудка.',
 'Тело железы лежит кпереди от крупных сосудов. Двенадцатиперстную кишку прослеживайте рядом с головкой.',
 'Начните с жира вокруг почки. Переднюю почечную фасцию ищите между ним и поджелудочной железой.',
 'Боковые каналы расположены латеральнее восходящей и нисходящей ободочной кишки.',
 'Проследите сосуды в жире брыжейки к задней брюшной стенке. Нижний полюс почки может попадать в срез.',
 'Вход в таз. Найдите петли кишки между подвздошными сосудами. Корень брыжейки прослеживают на соседних срезах.',
 'Прямая кишка впереди крестца. Мезоректум окружает её, пресакральная клетчатка лежит позади его фасции.',
 female?'Ищите переход брюшины между маткой и прямой кишкой. Спереди от матки — пузырно-маточное углубление.':'Проследите углубление между мочевым пузырём и прямой кишкой над семенными пузырьками.',
 'Сопоставьте мезоректальную клетчатку с жиром за лобковым симфизом. Оцените переднюю границу мезоректума.',
 'Мезоректум сужается книзу. Ректосакральную фасцию уточняют на сагиттальной серии.',
 'Седалищно-анальный жир расположен латерально от анального канала и ниже мышцы, поднимающей задний проход.'
 ][n]
 const points=[
 {'right-subphrenic':[31,31],'left-subphrenic':[75,49],bare:[35,63],peritoneum:[21,38]},
 {morison:[37,58],lesser:[60,39],peritoneal:[25,30],omentum:[51,28]},
 {aps:[46,39],prs:[71,63],pps:[72,70],fusion:[48,43],lesser:[52,34],central:[52,51]},
 {aps:[43,42],prs:[28,63],pps:[30,71],'renal-fascia':[30,55],interfascial:[24,56],central:[52,50],transversalis:[22,70],lateroconal:[19,58]},
 {'gutter-r':[14,51],'gutter-l':[86,51],'infra-r':[40,45],'infra-l':[65,45],mesentery:[50,42],fusion:[26,52]},
 {preperitoneal:[50,32],'infra-r':[36,43],'infra-l':[64,43],mesentery:[50,43],central:[51,51],interfascial:[31,58]},
 {peritoneal:[46,41],mesentery:[55,45],central:[50,57],preperitoneal:[50,21],pararectal:[62,66]},
 {mesorectum:[57,71],mrf:[61,70],peritoneum:[50,57],retrorectal:[50,79],'presacral-fascia':[50,81],pararectal:[66,70]},
 female?{peritoneum:[51,50],douglas:[51,50],vesicouterine:[31,51],mrf:[64,57],dvf:[46,58],mesorectum:[61,56]}:{peritoneum:[54,39],rectovesical:[54,39],mrf:[69,49],dvf:[51,50],mesorectum:[64,45]},
 {retzius:[50,21],perivesical:[38,34],paravesical:[31,44],mesorectum:[56,64],mrf:[60,65],dvf:[50,55],retrorectal:[50,74],pararectal:[63,63],parametrium:[60,49]},
 {mesorectum:[55,60],mrf:[58,61],retrorectal:[50,69],'presacral-fascia':[50,73],rsf:[50,69],dvf:[50,54],levator:[61,60]},
 {levator:[59,53],ischioanal:[65,64],mesorectum:[50,54],mrf:[55,55]}
 ][n]
 const diagram=article.querySelector('.diagram'),host=document.createElement('div')
 diagram.before(host)
 host.innerHTML='<div class="mrbar"><button>МРТ</button><button>Схема</button><button>Метка</button><button>×1</button></div><div class="mrscroll"><div class="mrfield"><img alt="МР-анатомия"><i></i></div></div><strong></strong><p></p>'
 const [mr,schemeBtn,mark,zoom]=host.querySelectorAll('button'),pic=host.querySelector('img'),field=pic.parentElement,ring=host.querySelector('i')
 pic.src=src
 if(n<6)pic.style.cssText='width:600%;max-width:none;transform:translate('+(-j%6*100/6)+'%,'+(-Math.floor(j/6)*100/6)+'%);position:absolute;top:0;left:0'
 else field.style.aspectRatio='auto'
 host.querySelector('p').textContent=(sag?'Сагиттально · перед слева': 'Аксиально · справа у пациента — слева')+' · '+hint
 const link=document.createElement('a')
 link.href=n<6?'abdomen-mri.html?slice='+j:sex+'-pelvis-mri.html?series='+(female?(sag?630:629):(sag?313:312))+'-contraste_&frame='+(sag?k+(female?24:65):k)+'&pelvisOrigin='+sex
 link.textContent='Открыть серию ↗';host.append(link)
 if(n===3){const d=document.createElement('details');d.innerHTML='<summary>Передняя почечная фасция на T2</summary><img style="width:100%" src="retroperitoneum-imaging/anatomy-mr.jpg" alt="Фасция между хвостом ПЖ и левой почкой"><p>Белые наконечники — передняя почечная фасция. PT — хвост ПЖ, LK — левая почка. <a href="https://doi.org/10.1007/s00276-024-03432-8">Boekestijn и соавт., 2024, рис. 11 · CC BY 4.0</a></p>';host.append(d)}
 function mode(on){diagram.style.display=on?'none':'';for(const el of [...host.children].slice(1))el.hidden=!on;mr.setAttribute('aria-pressed',on);schemeBtn.setAttribute('aria-pressed',!on);zoom.disabled=mark.disabled=!on}
 mr.onclick=()=>mode(true);schemeBtn.onclick=()=>mode(false);mode(true)
 mark.onclick=()=>{ring.hidden=!ring.hidden;mark.setAttribute('aria-pressed',!ring.hidden)}
 zoom.onclick=()=>{const big=zoom.textContent==='×1';field.style.width=big?'200%':'100%';zoom.textContent=big?'×2':'×1';if(big)field.parentElement.scrollLeft=field.offsetWidth/4}

 const planes=document.createElement('div')
 planes.className='mrbar';host.querySelector('.mrscroll').before(planes)
 const names=['Аксиально','Сагиттально','Коронально']
 const originalHref=link.href
 const initialHint=host.querySelector('p').textContent
 return id=>{
  const p=points[id],set=pelvicPoints()[sex][id]
  planes.replaceChildren()
  function plane(idx){
   const hit=set?.[idx],pos=hit?hit.slice(3):p
   if(n>=6)pic.src=hit?hit[0]:src
   link.href=hit?sex+'-pelvis-mri.html?series='+hit[1]+'&frame='+hit[2]+'&pelvisOrigin='+sex:originalHref
   host.querySelector('p').textContent=hit?names[idx]+' · точка исходного атласа. Срезы подобраны отдельно по структуре.'+(id==='levator'?' Показана мышца, поднимающая задний проход.':''):initialHint
   ring.style.display=pos?'':'none'
   ring.style.cssText=pos?'left:'+pos[0]+'%;top:'+pos[1]+'%;'+(hit?'width:5%;border-style:solid;border-color:#76ffdf':''):'display:none'
   host.querySelector('strong').textContent=(hit?'Метка атласа · ':p?'Область поиска · ':'Только на схеме · ')+byId.get(id).name
   for(const [j,btn] of [...planes.children].entries())btn.setAttribute('aria-pressed',j===idx)
   field.style.width='100%';zoom.textContent='×1'
  }
  if(set)names.forEach((name,idx)=>{const btn=document.createElement('button');btn.textContent=['Акс','Саг','Кор'][idx];btn.title=name;btn.onclick=()=>plane(idx);planes.append(btn)})
  plane(sag?1:0)
 }
}
function pelvicPoints(){return {"male":{"retzius":[["male-pelvis-mri-images/ax-025.jpg","312-contraste_",25,45.87,37.26],["male-pelvis-mri-images/sag-009.jpg","313-contraste_",74,32.76,40.69],["male-pelvis-mri-images/cor-022.jpg","314-contraste_",167,40.41,61.7]],"ischioanal":[["male-pelvis-mri-images/ax-033.jpg","312-contraste_",33,36.19,65.42],["male-pelvis-mri-images/sag-016.jpg","313-contraste_",81,65.68,46.2],["male-pelvis-mri-images/cor-057.jpg","314-contraste_",202,39.31,69.0]],"levator":[["male-pelvis-mri-images/ax-025.jpg","312-contraste_",25,41.03,60.66],["male-pelvis-mri-images/sag-013.jpg","313-contraste_",78,59.91,43.37],["male-pelvis-mri-images/cor-053.jpg","314-contraste_",198,43.21,64.23]],"rsf":[["male-pelvis-mri-images/ax-012.jpg","312-contraste_",12,47.43,80.18],["male-pelvis-mri-images/sag-010.jpg","313-contraste_",75,84.09,21.31],["male-pelvis-mri-images/cor-072.jpg","314-contraste_",217,47.58,54.55]],"rectovesical":[["male-pelvis-mri-images/ax-007.jpg","312-contraste_",7,48.36,66.17],["male-pelvis-mri-images/sag-007.jpg","313-contraste_",72,64.59,20.72],["male-pelvis-mri-images/cor-051.jpg","314-contraste_",196,50.23,47.69]],"presacral-fascia":[["male-pelvis-mri-images/ax-010.jpg","312-contraste_",10,46.96,84.05],["male-pelvis-mri-images/sag-009.jpg","313-contraste_",74,85.8,12.07],["male-pelvis-mri-images/cor-055.jpg","314-contraste_",200,48.67,25.19]]},"female":{"retzius":[["female-pelvis-mri-images/629-contraste_-0022.jpg","629-contraste_",22,54.79,33.83],["female-pelvis-mri-images/630-contraste_-0036.jpg","630-contraste_",36,31.9,75.05],["female-pelvis-mri-images/631-contraste_-0054.jpg","631-contraste_",54,53.62,74.49]],"ischioanal":[["female-pelvis-mri-images/629-contraste_-0018.jpg","629-contraste_",18,63.99,54.34],["female-pelvis-mri-images/630-contraste_-0037.jpg","630-contraste_",37,59.1,65.06],["female-pelvis-mri-images/631-contraste_-0064.jpg","631-contraste_",64,61.84,66.17]],"levator":[["female-pelvis-mri-images/629-contraste_-0018.jpg","629-contraste_",18,54.79,44.55],["female-pelvis-mri-images/630-contraste_-0037.jpg","630-contraste_",37,53.82,75.42],["female-pelvis-mri-images/631-contraste_-0061.jpg","631-contraste_",61,55.97,76.16]],"douglas":[["female-pelvis-mri-images/629-contraste_-0006.jpg","629-contraste_",6,50.68,47.13],["female-pelvis-mri-images/630-contraste_-0034.jpg","630-contraste_",34,49.9,45.66],["female-pelvis-mri-images/631-contraste_-0062.jpg","631-contraste_",62,50.1,45.29]],"vesicouterine":[["female-pelvis-mri-images/629-contraste_-0008.jpg","629-contraste_",8,49.51,28.28],["female-pelvis-mri-images/630-contraste_-0035.jpg","630-contraste_",35,27.98,49.17],["female-pelvis-mri-images/631-contraste_-0053.jpg","631-contraste_",53,52.64,50.09]]}}}
