const $=id=>document.getElementById(id)
const id=new URL(location.href).searchParams.get('guide419')||location.hash.slice(1)
if($(id)?.matches('details.hep420')){$(id).open=true;requestAnimationFrame(()=>$(id).scrollIntoView())}
const method=$('therapy420'),enh=$('enh420'),out=$('trout420')
if(method){
 const prompt=out.textContent
 const af=$('af420'),upgrade=$('upgrade420')
 const common=[['Выберите признак','',prompt],['Фазы пропущены или артефакты мешают оценке','unevaluable','LR-TR Nonevaluable · укажите причину.'],['Тканевого усиления нет','none','LR-TR Nonviable · нет видимой жизнеспособной ткани. Микроскопическую остаточную опухоль исключить нельзя.']]
 const viable='LR-TR Viable · измерьте наибольший непрерывный усиливающийся компонент без некроза.'
 const options={
  nr:[['Есть тканевое усиление','viable',viable],['Наличие или форма усиления сомнительны','equivocal','LR-TR Equivocal · проверьте совмещение и дополнительные признаки МРТ.']],
  rt:[['Усиливающийся компонент стабилен или уменьшается','stable','LR-TR Nonprogressing · сопоставьте размеры усиливающегося компонента в динамике.'],['Новый или растущий усиливающийся компонент','viable',viable],['Нет надёжного сравнения','unknown','Уточните исходный размер и динамику. Автоматическая категория не присвоена.']]
 }
 const features=[['Не оценены',''],['Нет или расположены вне этой зоны','absent'],['Ограничение диффузии','dwi'],['Слабая или умеренная гиперинтенсивность T2','t2'],['Оба признака','both']]
 function render(){
  const base=enh.options[enh.selectedIndex]?.dataset.result||prompt
  const allowed=(method.value==='nr'&&enh.value==='equivocal'||method.value==='rt'&&enh.value==='stable')&&['dwi','t2','both'].includes(af.value)
  $('upgradeBox420').hidden=!allowed
  upgrade.disabled=!allowed
  if(!allowed)upgrade.checked=false
  out.textContent=base
  if(allowed&&upgrade.checked){
   const from=method.value==='rt'?'Nonprogressing (появление или рост)':'Equivocal'
   out.textContent=viable+' Основание для повышения из '+from+' — '+af.options[af.selectedIndex].text+'.'
  }else if(allowed)out.textContent+=' Допустимо повышение до LR-TR Viable по решению врача.'
  else if(af.value==='unchanged')out.textContent+=' Без появления или увеличения дополнительного признака оснований для повышения нет.'
 }
 af.onchange=()=>{upgrade.checked=false;render()}
 upgrade.onchange=render
 enh.onchange=()=>{
  const rt=method.value==='rt',active=rt?enh.value==='stable':enh.value==='equivocal'
  $('afBox420').hidden=!active
  af.disabled=!active
  $('afLabel420').textContent=rt?'Что появилось или увеличилось в зоне стабильного либо уменьшающегося тканевого усиления?':'Что видно в зоне сомнительного тканевого усиления?'
  const choices=features.slice()
  if(rt)choices.splice(2,0,['Признаки стабильны или уменьшаются','unchanged'])
  af.replaceChildren(...choices.map(([text,key])=>new Option(text,key)))
  af.value='';upgrade.checked=false;render()
 }
 method.onchange=()=>{
  enh.disabled=!method.value
  enh.replaceChildren(...common.concat(options[method.value]||[]).map(([text,key,result])=>{
   const option=new Option(text,key);option.dataset.result=result;return option
  }))
  enh.value='';enh.onchange()
 }
 method.onchange()
}
const v=$('variant420')
if(v){
 const variants=[['L112 72','Задний и передний секторные протоки формируют правый печёночный проток.'],['L169 106','Оба правых секторных и левый печёночный протоки сходятся в одной точке. Отдельного ствола правого печёночного нет.'],['Q122 25 218 81','Задняя ветвь пересекает среднюю линию и дренируется в левый проток. Обязательно отразите это перед резекцией.'],['L169 141','Ветвь VI–VII впадает ниже основного конфлюенса, выше пузырного протока. Укажите расстояние до конфлюенса.']]
 v.onchange=()=>{const [path,text]=variants[v.selectedIndex];$('branch420').setAttribute('d','M32 72 '+path);$('ductout420').textContent=text}
 v.onchange()
}
