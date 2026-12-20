const $=id=>document.getElementById(id)
const storage='bowel79.v1'
let saved={}
try{saved=JSON.parse(sessionStorage.getItem(storage)||'{}')||{}}catch{}
function save(){try{sessionStorage.setItem(storage,JSON.stringify(saved))}catch{}}
function button(parent,label,fn){
 const b=document.createElement('button')
 b.textContent=label;b.onclick=fn;parent.append(b);return b
}
function active(parent,i){[...parent.children].forEach((el,j)=>el.setAttribute('aria-pressed',j===i))}
function copy(id,target){
 const b=$(id)
 b.onclick=async()=>{
  const text=$(target).textContent
  try{await navigator.clipboard.writeText(text);b.textContent='Скопировано'}
  catch{
   const r=document.createRange(),s=getSelection()
   r.selectNodeContents($(target));s.removeAllRanges();s.addRange(r)
   b.textContent=document.execCommand('copy')?'Скопировано':'Выделено'
  }
 }
}
const sources=[
 ['Hameed и соавт. · 2025','10.1007/s00330-025-11620-2'],
 ['Vandecaveye и соавт. · 2025','10.1007/s00330-024-11124-5'],
 ['Florim и соавт. · 2018','10.1007/s13244-018-0641-2']
]
const figures={
 77:['Диссеминация','ПЭТ/КТ и МРТ','A–B · на ПЭТ/КТ изменения малозаметны. C–D · на DWI и T2 видны линейные и мелкоузловые изменения брыжейки и серозы тонкой кишки. При лапароскопии подтверждены милиарные импланты.',1,1],
 49:['Илеит','УЗИ и МР-энтерография','a–b · стенка и кровоток на УЗИ. c · терминальная подвздошная кишка на T2. d · отёк стенки и прилежащей клетчатки на T2 FS. e · высокий сигнал на DWI b600.',0,1],
 66:['Свищи','МРТ, КТ и УЗИ','a–b · на T2 и T2 FS петли подвздошной и сигмовидной кишки стянуты к центру. c · КТ. d · слоистое усиление на T1. e · сужение на КТ. f–g · отдельный активный сегмент на УЗИ и ЦДК через неделю.',0,4],
 73:['Переход','УЗИ и КТ','a · расширение петель. b · на двух срезах стрелками отмечена зона перехода в терминальной подвздошной кишке на контрастной КТ.',0,5],
 75:['Стриктуры','МР-энтерография и КТ','a · множественные сужения, расширенные петли и энтеролиты на корональной T2. b–d · КТ через два месяца. Появился свободный газ при перфорации. Это разные исследования.',0,6],
 27:['ВБА','КТ · артериальный тромбоз','На корональной и аксиальной КТ белые стрелки указывают на тромб в верхней брыжеечной артерии.',2,2],
 57:['ВБВ','КТ · венозный тромбоз','a · оранжевая стрелка указывает на тромб в верхней брыжеечной вене. b · утолщена восходящая ободочная кишка, виден асцит.',2,4]
}
function showCase(host,id){
 const [,title,note,ref,no]=figures[id], [name,doi]=sources[ref]
 const frame=host.querySelector('.frame'),pic=frame.querySelector('img')
 frame.classList.remove('big')
 frame.scrollLeft=frame.scrollTop=0
 pic.alt=title;pic.src='abd79/'+id+'.png'
 host.querySelector('figcaption').textContent=title
 host.querySelector('p').textContent=note
 host.querySelector('small').innerHTML=`<a href="https://doi.org/${doi}">${name} · рис. ${no}</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>`
 host.querySelector('.enlarge').textContent='Увеличить'
}
for(const host of document.querySelectorAll('[data-fig]')){
 const ids=host.dataset.fig.split(',')
 host.innerHTML='<figure><div class="row"></div><figcaption></figcaption><div class="frame"><img loading="lazy"></div><p></p><small></small></figure>'
 const controls=host.querySelector('.row'),frame=host.querySelector('.frame')
 function choose(i){showCase(host,ids[i]);active(controls,i)}
 if(ids.length>1&&ids[0]!=='27')ids.forEach((id,i)=>button(controls,figures[id][0],()=>choose(i)))
 const enlarge=button(host.querySelector('figure'),'Увеличить',()=>{
  const big=frame.classList.toggle('big')
  enlarge.textContent=big?'Уменьшить':'Увеличить'
  frame.scrollLeft=host.dataset.fig==='77'?frame.scrollWidth:(frame.scrollWidth-frame.clientWidth)/2
 })
 enlarge.className='enlarge';choose(0)
}
const names=['Центр','Правое подреберье','Эпигастрий','Левое подреберье','Левый фланк','Левая подвздошная','Таз','Правая подвздошная','Правый фланк','Тощая · проксимально','Тощая · дистально','Подвздошная · проксимально','Подвздошная · дистально']
const cells=[]
let selected=0
const values=saved.pci??Array(13).fill(null)
if(values.some(x=>x!==null))$('prior79').hidden=false
selected=Math.max(0,values.indexOf(null))
for(const i of [1,2,3,8,0,4,7,6,5,9,10,11,12]){
 cells[i]=button(i<9?$('regions79'):$('small79'),'',()=>{selected=i;renderPCI()})
}
for(const [i,t] of ['0 · Нет очагов','1 · ≤5 мм','2 · >5–50 мм','3 · >50 мм или слияние','Не оценено'].entries()){
 button($('scores'),t,()=>{
  values[selected]=i===4?null:i
  if(i<4){
   const next=values.findIndex((v,j)=>v===null&&j>selected)
   if(next!==-1)selected=next
   else if(values.includes(null))selected=values.indexOf(null)
  }
  renderPCI()
 })
}
function renderPCI(){
 const unknown=[],lesions=[]
 let sum=0
 cells.forEach((el,i)=>{
  const v=values[i]
  el.classList.toggle('focused',i===selected)
  el.dataset.score=v??''
  el.innerHTML=`${i} · ${names[i]}<b>${v===null?'—':'LS '+v}</b>`
  if(v===null)unknown.push(i)
  else{sum+=v;if(v)lesions.push(i+' · '+names[i]+' — LS'+v)}
 })
 $('selection').textContent='Область '+selected+' · '+names[selected]
 active($('scores'),values[selected]??4)
 $('pciout').textContent=[unknown.length?'Частичная сумма '+sum+'. Не оценены области '+unknown.join(', ')+'.':'МР-PCI '+sum+' из 39.',...lesions].join('\n')
 $('copyPCI').disabled=unknown.length===13;$('copyPCI').textContent='Копировать'
 saved.pci=values;save()
}
$('resetPCI').onclick=()=>{$('prior79').hidden=true;values.fill(null);selected=0;renderPCI()}
renderPCI();copy('copyPCI','pciout')
const form=$('stricture'),out=$('strout')
function evaluate(){
 const v={}
 for(const el of form.elements)if(el.name)v[el.name]=el.type==='checkbox'?el.checked:el.value
 saved.form=v;save()
 $('copyStr').textContent='Копировать';$('copyStr').disabled=true
 const tract=form.elements.tract.selectedIndex
 if(!v.ok)return 'Без достаточного растяжения оценка ограничена. Исключите спазм.'
 for(const key of ['wall','loss','up','extent']){
  const raw=v[key].trim().replace(',','.')
  if(raw&&!/^\d{1,3}(\.\d{1,2})?$/.test(raw))return 'Проверьте измерения и единицы.'
  v[key]=raw?Number(raw):null
 }
 if(!v.wall||v.loss===null||v.loss>100||v.up===0||v.extent===0)return 'Укажите толщину и процент сужения от 0 до 100. Диаметр и длина должны быть положительными.'
 const core=v.wall>3&&v.loss>50
 const definite=core&&(v.up>=25||v.scope||tract===2)
 const probable=core&&(v.fixed||v.feces||tract===1)
 if(!core)return 'Сочетание >3 мм и >50% не подтверждено. Это не исключает другой причины обструкции.'
 if(!definite&&!probable)return 'Недостаточно данных. Проверьте престенотический диаметр, стойкость на нескольких сериях и осложнения.'
 $('copyStr').disabled=false
 const why=[]
 if(v.scope)why.push('эндоскоп не проходит')
 if(tract)why.push(tract===2?'сужение дистальнее сложного свища':'синус или простой свищ')
 if(v.fixed)why.push('стойкое сужение')
 if(v.feces)why.push('проксимальная фекализация')
 return (definite?'Стриктура':'Вероятная стриктура')+' тонкой кишки (SAR 2025). Стенка '+v.wall+' мм, сужение '+v.loss+'%'+(v.extent?', длина '+v.extent+' см':'')+(v.up?', проксимальный просвет '+v.up+' мм':', проксимальный диаметр не указан')+'.'+(why.length?' Дополнительно — '+why.join(', ')+'.':'')
}
if(saved.form&&Object.values(saved.form).some(x=>x===true||typeof x==='string'&&/^\d/.test(x))){
 const tip=document.createElement('small')
 tip.textContent='Восстановлены измерения этой сессии. Для нового пациента нажмите «Сброс».'
 form.prepend(tip);form.addEventListener('reset',()=>tip.remove())
}
for(const field of form.elements)if(field.name&&saved.form?.[field.name]!=null){
 if(field.type==='checkbox')field.checked=saved.form[field.name]
 else field.value=saved.form[field.name]
}
function recalc(){out.textContent=evaluate()}
form.oninput=form.onchange=recalc;form.onreset=()=>{ $('copyStr').disabled=true;setTimeout(recalc,0) }
form.onsubmit=e=>e.preventDefault()
recalc();copy('copyStr','strout')
const vessel=$('mechanisms')
for(const [i,b] of [...vessel.children].entries())b.onclick=()=>{
 active(vessel,i)
 $('vesselout').textContent=[
 'Верхняя брыжеечная артерия. Проследите от устья до ветвей. Опишите начало и протяжённость дефекта, дистальное заполнение, коллатерали и территорию гипоперфузии.',
 'Верхняя брыжеечная вена. Проверьте дефект в портальную фазу, распространение в воротную вену, утолщение стенки кишки, отёк брыжейки и асцит.',
 'Неокклюзионная ишемия. Проходимость магистралей её не исключает. Сопоставьте гипоперфузию стенки и сужение ветвей с шоком, низким сердечным выбросом и вазопрессорами.'
 ][i]
 const host=$('vessels79').querySelector('[data-fig]')
 host.hidden=i===2
 if(i<2)showCase(host,[27,57][i])
}
vessel.firstElementChild.click()
const landmarks=[
 ['Чревный ствол',25,4627],['ВБА',42,4668],['ВБВ',42,5273],['НБА',79,4684],
 ['Брыжейка',73,3741],['Тощая',57,2783],['Подвздошная',110,2784]
]
const normal=$('normal'),mark=normal.lastElementChild
let current=0
async function anatomy(){
 const [scan,labels]=await Promise.all(['data','labels'].map(async s=>(await fetch('abdomen-ct-'+s+'.json')).json()))
 landmarks.forEach(([title,k,id],i)=>button($('vesselnav'),title,()=>{
  current=i;active($('vesselnav'),i)
  const f=scan.series[0].frames.find(el=>el.sourceFrame===k)
  const point=labels.slices[f.annotation].points.find(p=>p.structure===id)
  normal.firstElementChild.src=f.src
  mark.style.left=100*point.x/f.width+'%';mark.style.top=100*point.y/f.height+'%'
  mark.style.color=id===5273?'#68dcff':i<4?'#ff8e69':'#ffe062'
  $('normalcaption').textContent=point.name+' · срез '+k
  $('openct').href='abdomen-ct.html?series=1-contraste_&frame='+k
 }))
 $('vesselnav').children[current].click()
}
$('hidepoint').onclick=()=>{mark.hidden=!mark.hidden;$('hidepoint').textContent=mark.hidden?'Показать метку':'Скрыть метку'}
const notes={
 implants79:'В малом сальнике и вдоль правого бокового канала узловые очаги до 12 мм с ограничением диффузии и усилением. Умеренный асцит. Картина подозрительна на перитонеальную диссеминацию.',
 crohn79:'На протяжении 8 см стенка терминальной подвздошной кишки утолщена до 6 мм, отёчна, с выраженным усилением и воспалением прилежащей клетчатки. Признаки активного терминального илеита.',
 sbo79:'Две близкие точки перехода в подвздошной кишке, между ними C-образная расширенная петля с гипоусилением стенки. Подозрение на закрытую петлю со странгуляцией. Необходима срочная хирургическая оценка.',
 vessels79:'В портальную фазу в ВБВ определяется дефект наполнения на протяжении 28 мм без перехода на воротную вену. Отёк брыжейки и стенки тощей кишки. Тромбоз ВБВ с признаками венозного застоя.'
}
for(const [id,note] of Object.entries(notes))$(id).insertAdjacentHTML('beforeend','<details><summary>Пример описания и заключения</summary><small>Отдельная учебная ситуация</small><p>'+note+'</p></details>')
const topics=[...document.querySelectorAll('article')]
let requestedNormal=false
function route(){
 const id=location.hash.slice(1)
 if(id==='top79'){scrollTo(0,0);return}
 const topic=topics.find(t=>t.id===id)||topics[0]
 for(const t of topics)t.hidden=t!==topic
 for(const a of $('tabs').children){
  if(a.hash==='#'+topic.id)a.setAttribute('aria-current','location')
  else a.removeAttribute('aria-current')
 }
 if(topic.id==='normal79'&&!requestedNormal){
  requestedNormal=true;anatomy().catch(()=>{$('normalcaption').textContent='Не удалось загрузить исходные метки КТ.'})
 }
 const pm=['implants79','pci79'].includes(topic.id)
 $('refs79').innerHTML=pm?'<details><summary>ESGAR / ESUR / PSOGI / EANM · 2025</summary><p>Совместные рекомендации европейских обществ абдоминальной, урогенитальной радиологии и ядерной медицины с Международной группой по онкологии поверхности брюшины. Область применения — колоректальный рак и рак яичника.</p><a href="https://doi.org/10.1007/s00330-024-11124-5">Публикация</a></details>':topic.id==='crohn79'?'<details><summary>ESGAR · 2025</summary><p>Практические рекомендации Европейского общества желудочно-кишечной и абдоминальной радиологии при болезни Крона.</p><a href="https://doi.org/10.1007/s00330-025-11620-2">Публикация</a></details>':''
 if(id)requestAnimationFrame(()=>$('tabs').scrollIntoView())
}
window.addEventListener('hashchange',route);route()
