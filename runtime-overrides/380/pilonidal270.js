import {pelvicCase} from './pelvis-console.js';
import {stablePilonidalViewer} from './perianal-stage8-viewer.js';
import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import {cases} from './pilonidal270-data.js';
const $=s=>document.querySelector(s),gallery=$('#gallery270'),groups={all:'Все снимки',forms:'Киста / ход',extension:'Ветви и протяжённость',complication:'Осложнения',mimic:'Анальный свищ'};
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const params=new URLSearchParams(location.search),from=params.get('from'),backs={spine:['region.html?area=spine','‹ Позвоночник'],pelvis:['region.html?area=pelvis','‹ Малый таз'],perianal:['perianal-cases.html','‹ Перианальные свищи']};
if(Object.hasOwn(backs,from)){$('#back270').href=backs[from][0];$('#back270').textContent=backs[from][1];}
const origin=params.get('pelvisOrigin');
if(['female','male'].includes(origin)){
 $('#back270').href='region.html?area='+origin+'-pelvis';$('#back270').textContent=origin==='male'?'‹ Мужской таз':'‹ Женский таз'
}
const dialog=$('#zoom270'),img=$('#zoomImage270'),range=$('#scale270');let opener;
function scale(){img.style.width=range.value+'%';$('#scaleValue270').textContent=range.value+'%';}range.addEventListener('input',scale);
function zoom(f){opener=document.activeElement;img.src=f.file;img.alt=f.label;$('#zoomTitle270').textContent=f.label;range.value='100';scale();dialog.showModal();}
$('#close270').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>opener?.focus());
let selected=cases.find(c=>c.id===params.get('case270'))||cases[0],frame=/^\d+$/.test(params.get('frame')||'')?Number(params.get('frame')):0,group='all';
const examples={
 cyst:['В подкожной клетчатке межъягодичной складки позади копчика определяется округлая жидкостная структура 12 × 8 мм; связь с анальным каналом не прослеживается.','МР-картина кистоподобной формы пилонидальной болезни.'],
 tract:['В ретрокопчиковой подкожной клетчатке срединный трубчатый ход длиной 35 мм с короткой краниальной ветвью; убедительного сообщения с анальным каналом нет.','МР-картина разветвлённого эпителиального копчикового хода.'],
 branches:['Срединный подкожный ход в межъягодичной складке с латеральной ветвью в левую ягодичную область длиной 24 мм.','Разветвлённая пилонидальная болезнь с латеральным распространением.'],
 cranial:['В подкожной клетчатке позади крестца и копчика определяется продольный жидкостный ход от S2 до верхней части межъягодичной складки, с перифокальным отёком.','Протяжённый ЭКХ с краниальным распространением и воспалительными изменениями.'],
 abscess:['Позади копчика определяется разветвлённое жидкостное скопление 28 × 16 × 20 мм с перифокальным отёком и кольцевидным усилением.','Пилонидальная болезнь с абсцессом в соответствующем клиническом контексте.'],
 sphincter:['От ретрокопчиковой полости прослеживается каудальная ветвь к задней перианальной области через глубокую часть наружного сфинктера в межсфинктерное пространство; сообщение с просветом канала не установлено.','Осложнённая пилонидальная болезнь с распространением к сфинктерному комплексу.'],
 coccyx:['В сравнении с предыдущим исследованием рядом с первым сегментом копчика сформировалась жидкостная коллекция и появился высокий STIR-сигнал прилежащего костного мозга.','Прогрессирование воспалительных изменений; подозрение на контактный остеомиелит копчика, требуется клиническое сопоставление.'],
 'anal-fistula':['Межсфинктерный ход от анального канала на 5 часах к коже слева от межъягодичной складки; отдельный ретрокопчиковый ход не выявлен.','Межсфинктерный свищ (Parks I); картины изолированного ЭКХ нет.']
};
const picker=document.createElement('select');picker.id='caseSelect270';picker.setAttribute('aria-label','МР-пример ЭКХ');const nav=document.createElement('div');nav.className='fistula8-paging';const prev=document.createElement('button'),next=document.createElement('button');prev.textContent='‹';next.textContent='›';prev.setAttribute('aria-label','Предыдущий пример');next.setAttribute('aria-label','Следующий пример');nav.append(prev,picker,next);gallery.before(nav);
const list=()=>cases.filter(c=>group==='all'||group===c.group);
function remember(){const u=new URL(location.href);u.searchParams.set('case270',selected.id);u.searchParams.set('frame',String(frame));history.replaceState(history.state,'',u.href);}
function render(){
 const visible=list();if(!visible.includes(selected)){selected=visible[0];frame=0;}frame=Math.max(0,Math.min(frame,selected.frames.length-1));
 picker.replaceChildren(...visible.map(c=>{const o=document.createElement('option');o.value=c.id;o.textContent=c.title;return o}));picker.value=selected.id;
 $('#count270').textContent=visible.length+' примеров · '+visible.reduce((n,c)=>n+c.frames.length,0)+' МР-кадров';
 const c=selected,article=document.createElement('article');article.className='case270';article.id='case270-'+c.id;
 article.innerHTML='<p class="eyebrow">'+esc(groups[c.group])+'</p><h3>'+esc(c.title)+'</h3>';
 article.append(stablePilonidalViewer(c,{frame,onChange:i=>{frame=i;remember()},onZoom:zoom}));
 appendPelvicDiagram(article,'pilonidal',c.id);
 const worked=examples[c.id];
 article.insertAdjacentHTML('beforeend','<p><strong>Признак.</strong> '+esc(c.sign)+'</p><p class="trap270"><strong>Ловушка.</strong> '+esc(c.trap)+'</p><p class="context270">'+esc(c.context)+'</p>'+(c.id==='coccyx'?'<p>Сравнение: аксиальные STIR исходно и через 6 месяцев (кадры 2 и 4). Сагиттальные STIR/T2 не являются идентичными последовательностями.</p>':'')+'<div class="fistula8-report"><h4>Условный пример описания</h4><p>Учебные размеры и отрицательные признаки не относятся автоматически к опубликованным кадрам.</p><p>'+esc(worked[0])+'</p><h4>Заключение</h4><p>'+esc(worked[1])+'</p></div><a class="source270" href="pilonidal270/'+c.original+'" target="_blank" rel="noopener">Исходная опубликованная иллюстрация ↗</a><p><a href="perianal-cases.html?pelvisOrigin=male#cases">Сравнить с перианальным свищом</a> · <a href="presacral-masses.html#presacralCases">Пресакральная область</a></p>');
 gallery.replaceChildren(article);
 article.querySelector('h3').classList.add('pcOld');
 pelvicCase(article,c,'sinus',{items:cases,picker,report:worked});
 if(origin==='female')for(const a of article.querySelectorAll('a[href^="perianal-cases"],a[href^="presacral-masses"]')){const u=new URL(a.href);u.searchParams.set('pelvisOrigin','female');a.href=u.href}
 remember();
}
$('#filters270').innerHTML=Object.entries(groups).map(([id,label])=>'<button data-filter270="'+id+'" aria-pressed="'+(id==='all')+'">'+label+'</button>').join('');
function filter(id){if(!Object.hasOwn(groups,id))return;group=id;document.querySelectorAll('[data-filter270]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter270===id)));render();}
$('#filters270').addEventListener('click',e=>{const b=e.target.closest('[data-filter270]');if(b)filter(b.dataset.filter270);});
picker.onchange=()=>{selected=cases.find(c=>c.id===picker.value);frame=0;render()};
function step(n){const v=list();selected=v[(v.indexOf(selected)+n+v.length)%v.length];frame=0;render()}prev.onclick=()=>step(-1);next.onclick=()=>step(1);
document.querySelectorAll('[data-show270]').forEach(a=>a.addEventListener('click',()=>{const c=cases.find(c=>c.id===a.dataset.show270);if(c){selected=c;frame=0;filter(c.group);}}));
filter('all');
if(params.has('case270'))requestAnimationFrame(()=>document.getElementById('case270-'+selected.id)?.scrollIntoView());
const base='Описание:\nВ подкожной клетчатке межъягодичной складки позади [уровень крестца / копчика], [по средней линии / справа / слева], определяется [трубчатый ход / кистоподобная полость] протяжённостью [ ] мм, максимальным поперечником [ ] мм, глубиной [ ] мм. Кожные выходы: [локализация / убедительно не визуализируются]. Краниальные, каудальные и латеральные ветви: [описать / не выявлены в пределах исследования].\n';
const end='Сфинктерный комплекс и межсфинктерное пространство: [отношение и степень уверенности]. Сообщение с анальным каналом: [локализация / убедительно не визуализируется / оценка ограничена]. Расстояние до копчика [ ] мм; кортикальный слой и костномозговой сигнал: [описать].\n\nЗаключение:\n';
const templates={tract:base+'Отдельная дренируемая жидкостная коллекция в пределах исследования убедительно не определяется. Воспаление окружающей клетчатки: [описать].\n'+end+'МР-картина [эпителиального копчикового хода / пилонидальной болезни кистоподобной формы], [протяжённость и ветви]. Клиническое сопоставление кожных выходов.',abscess:base+'В области [локализация] определяется жидкостная коллекция [ ] × [ ] × [ ] мм с [характером стенки и содержимого]. Прилежащая клетчатка: [описать]. DWI / ADC и усиление: [результат / серии не выполнялись].\n'+end+'МР-признаки пилонидальной болезни с жидкостной коллекцией [локализация, размеры], подозрительной на абсцесс в соответствующем клиническом контексте. [Другие выявленные осложнения]. Клиническая / хирургическая оценка.'};
const output=$('#reportOutput'),copy=$('#copy270'),status=$('#copyStatus270');
$('#mode270').addEventListener('change',e=>{output.value=templates[e.target.value]||'';copy.disabled=!output.value.trim();status.textContent=output.value?'Заготовка выбрана. Заполните все [поля] и проверьте отрицательные признаки.':'';});
output.addEventListener('input',()=>{copy.disabled=!output.value.trim();status.textContent='';});
copy.addEventListener('click',async()=>{if(!output.value.trim())return;try{await navigator.clipboard.writeText(output.value);status.textContent='Заготовка скопирована. Проверьте заполнение всех полей.';}catch{output.focus();output.select();status.textContent='Текст выделен: скопируйте вручную.';}});
