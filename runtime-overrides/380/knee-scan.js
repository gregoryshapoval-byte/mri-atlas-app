const byId=id=>document.getElementById(id);
const tasks=[
 ['Стандарт · боль или травма','Проверьте костный мозг на T1 без подавления жира и на жидкостно-чувствительных сериях. На T2 оцените жидкость и отличите стойкий высокий сигнал от эффекта магического угла.','knee-mri.html','Нормальная МР-анатомия'],
 ['Мениск · корни, RAMP, ZIP','Сохраните тонкие непрерывно прослеживаемые срезы через оба корня. Проверьте заднемедиальный менискокапсулярный переход сагиттально и аксиально. Сопоставьте задний рог латерального мениска с подколенным сухожилием. Нормальная МРТ не исключает небольшой периферический разрыв.','knee.html#rampClassification335','RAMP и связки менисков'],
 ['Крестообразные связки','Если передняя крестообразная связка видна фрагментарно, добавьте кососагиттальную серию вдоль её хода по аксиальному и корональному ориентирам. Проверьте оба прикрепления и межмыщелковую вырезку.','cruciate-ligaments.html','Крестообразные связки'],
 ['Хрящ и субхондральная кость','Не ограничивайтесь подавлением жира. На корональной T1 ищите субхондральную линию, на PD FS и T2 оцените отёк и контур суставной поверхности. При необходимости прицельно уменьшите поле обзора, сохранив полный охват в базовых сериях.','knee-sif.html','Субхондральные переломы'],
 ['Нестабильность надколенника','Аксиальный блок должен включать всю борозду бедренной кости и бугристость большеберцовой кости в одной геометрии. Избегайте ротации конечности между срезами. Отметьте положение сустава при измерениях.','patella-atlas.html','Надколенник и измерения'],
 ['Нервы · киста у головки малоберцовой кости','Продлите аксиальные T1 и PD FS от подколенной ямки за шейку малоберцовой кости. При подозрении на денервацию включите мышцы голени отдельным блоком. На корональных срезах ищите сообщение с проксимальным межберцовым суставом.','knee-nerves.html','Нервы и ганглии'],
 ['После операции · металл','Уточните тип операции, срок и условия МР-безопасности импланта. Для оценки трансплантата охватите каналы целиком. При артефактах рассмотрите быстрое спиновое эхо, расширение полосы приёма и STIR до контраста. Оцените потери сигнала.','acl-postop.html','Послеоперационные изменения']
];
const steps=[
 ['PD FS · сагиттально','PD с подавлением жира в сагиттальной плоскости','На аксиальном локализаторе ориентируйте блок перпендикулярно линии задних контуров мыщелков бедра. От медиальной до латеральной коллатеральной связки, включая головку малоберцовой кости.','653-contraste_dp',64],
 ['PD FS · коронально','PD с подавлением жира в корональной плоскости','На аксиальном локализаторе ориентируйте блок параллельно задним контурам мыщелков бедра. От надколенника до подколенных сосудов. Включите дистальное прикрепление медиальной коллатеральной связки.','654-contraste_dp',100],
 ['PD FS · аксиально','PD с подавлением жира в аксиальной плоскости','Ориентируйтесь по плато большеберцовой кости. От наднадколенникового заворота до бугристости большеберцовой кости включительно. Проверьте мягкие ткани по окружности.','652-contraste_dp',28],
 ['T1 · коронально без жироподавления','T1 без подавления жира в корональной плоскости','Скопируйте геометрию корональной серии. Оцените трабекулы, субхондральную кость, жировой костный мозг и мышцы.','654-contraste_',100],
 ['T2 · сагиттально','T2 в сагиттальной плоскости','Для полноценного T2-контраста используйте длинное эффективное время эха. Включите оба мениска, разгибательный аппарат и задние мягкие ткани.']
];
const form=byId('scanForm'),task=byId('task');
for(const [title] of tasks)task.add(new Option(title));
function adjust(){
 const [,note,url,text]=tasks[task.selectedIndex];
 byId('adjust').textContent=note;
 byId('related').href=url;byId('related').textContent=text+' →';
}
task.onchange=adjust;
byId('acquired').innerHTML=steps.map(([title,,note,series,n],i)=>
 '<div class="step"><label><input type="checkbox" value="'+i+'">'+title+'</label><p>'+note+'</p>'+
 (series?'<a href="knee-mri.html?series='+series+'&amp;frame='+n+'">Срез нормы № '+n+' →</a>':'')+'</div>').join('');
const boxes=[...form.querySelectorAll('input[type=checkbox]')];
const selected=()=>boxes.filter(b=>b.checked).map(b=>steps[b.value][1]);
function update(){
 const missing=boxes.filter(b=>!b.checked).map(b=>steps[b.value][0]);
 byId('coverage').textContent=missing.length?'Не отмечены · '+missing.join(', '):'Отмечены все пять серий. Проверьте качество и охват.';
 byId('sendTech').disabled=!selected().length;
 byId('scanStatus').textContent='';
}
byId('sendTech').onclick=()=>{
 const tech=byId('tech'),line='МРТ коленного сустава, 1,5 Т. Выполнены '+selected().join(', ')+'.';
 if(tech.value.split('\n').includes(line)){byId('scanStatus').textContent='Эта методика уже добавлена.';return}
 if(tech.value.trim()&&!confirm('В методике уже есть текст. Добавить отмеченные серии отдельной строкой?'))return;
 tech.value=[tech.value.trim(),line].filter(Boolean).join('\n');
 tech.dispatchEvent(new Event('input',{bubbles:true}));
 byId('scanStatus').textContent='Серии добавлены. Проверьте текст в описании.';
 tech.scrollIntoView({block:'center'});
};
function geometry(){
 const fields=[...form.querySelectorAll('.grid input')];
 const values=fields.map(e=>e.value.trim().replace(',','.'));
 const [x,y,a,b,h,g]=values.map(Number);
 const out=byId('pixel'),flag=byId('quality');
 if(values.some(v=>!/^\d{1,5}(\.\d{1,4})?$/.test(v))||Math.min(x,y,a,b,h)<=0||!Number.isInteger(a)||!Number.isInteger(b)){
  out.textContent='Проверьте числа. Матрица задаётся целыми значениями. Нулевым может быть только зазор.';flag.textContent='';return;
 }
 const px=10*x/a,py=10*y/b,area=px*py;
 const fmt=v=>v.toLocaleString('ru-RU',{maximumFractionDigits:4});
 out.textContent=fmt(px)+' × '+fmt(py)+' мм · '+fmt(area)+' мм². Шаг срезов '+fmt(h+g)+' мм.';
 const issues=[area>0.600000001&&'площадь пикселя',h>4&&'толщина среза',g>1&&'зазор'].filter(Boolean);
 flag.textContent=issues.length?'Выше ориентиров ACR — '+issues.join(', ')+'.':'Три параметра в пределах ориентиров ACR. Интерполяция не повышает исходное разрешение.';
}
form.onsubmit=e=>e.preventDefault();
form.oninput=e=>e.target.type==='checkbox'?update():geometry();
function init(){adjust();update();geometry()}
form.onreset=()=>queueMicrotask(init);
init();
function openScan(){
 if(location.hash!=='#scan')return;
 byId('scan').open=true;
 requestAnimationFrame(()=>byId('scan').scrollIntoView());
}
window.addEventListener('hashchange',openScan);openScan();
