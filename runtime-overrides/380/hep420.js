const $=id=>document.getElementById(id)
const id=new URL(location.href).searchParams.get('guide419')||location.hash.slice(1)
if($(id)?.matches('details.hep420')){$(id).open=true;requestAnimationFrame(()=>$(id).scrollIntoView())}
const method=$('therapy420'),enh=$('enh420'),out=$('trout420')
if(method){
 const prompt=out.textContent
 const common=[['Выберите признак',prompt],['Фазы пропущены или артефакты мешают оценке','LR-TR Nonevaluable · укажите причину.'],['Тканевого усиления нет','LR-TR Nonviable · нет видимой жизнеспособной ткани. Микроскопическую остаточную опухоль исключить нельзя.']]
 const viable='LR-TR Viable · измерьте наибольший непрерывный усиливающийся компонент без некроза.'
 const options={nr:[['Есть тканевое усиление',viable],['Наличие или форма усиления сомнительны','LR-TR Equivocal · проверьте совмещение и дополнительные признаки МРТ.']],rt:[['Усиление стабильно или уменьшается в размерах','LR-TR Nonprogressing · сопоставьте размеры усиливающегося компонента в динамике.'],['Новый или растущий компонент',viable],['Нет надёжного сравнения','Уточните исходный размер и динамику. Автоматическая категория не присвоена.']]}
 method.onchange=()=>{
  out.textContent=prompt;enh.disabled=!method.value
  enh.replaceChildren(...common.concat(options[method.value]||[]).map(([text,value])=>new Option(text,value)))
 }
 enh.onchange=()=>out.textContent=enh.value
 method.onchange()
}
const v=$('variant420')
if(v){
 const variants=[['L112 72','Задний и передний секторные протоки формируют правый печёночный проток.'],['L169 106','Оба правых секторных и левый печёночный протоки сходятся в одной точке. Отдельного ствола правого печёночного нет.'],['Q122 25 218 81','Задняя ветвь пересекает среднюю линию и дренируется в левый проток. Обязательно отразите это перед резекцией.'],['L169 141','Ветвь VI–VII впадает ниже основного конфлюенса, выше пузырного протока. Укажите расстояние до конфлюенса.']]
 v.onchange=()=>{const [path,text]=variants[v.selectedIndex];$('branch420').setAttribute('d','M32 72 '+path);$('ductout420').textContent=text}
 v.onchange()
}
