import {femalePanel} from './female-console.js';
import {targets,dimensions,normals,differential} from './cervical-stage9-data.js';
import {uterineCases,uterineSources} from './uterine281-data.js';
import {appendUterineScheme} from './female-case-schemes.js';
import {APP_VERSION} from './app-version-data.js';
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const button=(text,fn)=>{const n=el('button',text);n.type='button';n.onclick=fn;return n;};
const link=(text,url)=>{const n=el('a',text);n.href=url;return n;};

export function cropRect(panel,full=false){
 const [width,height]=dimensions[panel.src]||[1,1];
 let [x,y,w,h]=panel.box||[0,0,1,1];
 if(!full&&(panel.focus||targets[panel.src])){const [cx,cy,f]=panel.focus||targets[panel.src];x+=Math.max(0,Math.min(w*(1-f),w*(cx-f/2)));y+=Math.max(0,Math.min(h*(1-f),h*(cy-f/2)));w*=f;h*=f;}
 return {x,y,w,h,width,height};
}
export function frameViewer(panels,{start=0,onFrame=()=>{},zoom,original}={}){
 const host=el('div',null,'ec8-viewer'),stage=el('div',null,'ec8-stage'),nav=el('div',null,'ec8-controls'),caption=el('p',null,'ec8-caption'),choices=el('div',null,'ec8-choices');
 let index=Math.max(0,Math.min(panels.length-1,Number.isFinite(+start)?Math.trunc(+start):0)),full=false;
 if(!panels.length)return host;
 const render=()=>{
  const p=panels[index],rect=cropRect(p,full),{x,y,w,h,width,height}=rect,box=el('div',null,'ec8-image-box'),im=el('img');
  const label=[p.label,p.sequence,p.clue].filter(Boolean).join(' · ');im.alt=label;im.src=p.src;
  box.style.setProperty('--ratio',String(width*w/(height*h)));
  Object.assign(im.style,{width:100/w+'%',height:100/h+'%',left:-100*x/w+'%',top:-100*y/h+'%'});
  box.append(im);stage.replaceChildren(box);caption.textContent=label;
  const prev=button('‹',()=>step(index-1)),next=button('›',()=>step(index+1));prev.disabled=index===0;next.disabled=index===panels.length-1;
  const toggle=button(full?'Прицельно':'Весь кадр',()=>{full=!full;render();});
  nav.replaceChildren(prev,el('output',(index+1)+' / '+panels.length),next,toggle,button('Оригинал',()=>zoom?.(original||p.src,label,'Полное опубликованное изображение; исходные стрелки сохранены.')));
  choices.replaceChildren(...panels.map((p,i)=>{const b=button((i+1)+'. '+(p.sequence||p.label||'Кадр'),()=>step(i));b.setAttribute('aria-pressed',String(i===index));return b;}));
  host.dataset.frame=String(index);host.dataset.full=String(full);onFrame(index);
 };
 function step(i){index=Math.max(0,Math.min(panels.length-1,i));full=false;render();}
 host.append(stage,nav,caption,choices);render();return host;
}
export function editableReport(description,conclusion=''){
 const wrap=el('div',null,'ec8-report'),area=el('textarea');area.rows=6;area.value=description+(conclusion?'\nЗаключение: '+conclusion:'');area.setAttribute('aria-label','Редактируемый учебный пример');const status=el('output');status.setAttribute('aria-live','polite');
 wrap.append(el('h4','Учебный пример · не данные пациентки'),area,button('Копировать',async()=>{try{await navigator.clipboard.writeText(area.value);status.textContent='Скопировано';}catch{area.focus();area.select();status.textContent='Выделено для ручного копирования';}}),status);return wrap;
}
export function normalLinks(id,frame,kind='case'){
 return normals.map(([label,series,f])=>link('Норма · '+label,'female-pelvis-mri.html?'+new URLSearchParams({series,frame:f,profile:'cervix',structure:'3466',returnCc:id,returnCcKind:kind,returnFrame:frame,pelvisOrigin:'female'})));
}
export function sizeBand(values){
 if(values.length!==3||values.some(v=>String(v).trim()===''||!Number.isFinite(Number(v))||Number(v)<=0))return null;
 const max=Math.max(...values.map(Number));return {max,ib:max<=20?'IB1':max<=40?'IB2':'IB3',iia:max<=40?'IIA1':'IIA2'};
}
const fields=['Нарушение наружной стромы','Передний параметрий справа','Передний параметрий слева','Латеральный параметрий справа','Латеральный параметрий слева','Задний параметрий справа','Задний параметрий слева','Верхние 2/3 влагалища','Нижняя треть влагалища','Правая боковая стенка таза','Левая боковая стенка таза','Обструкция правого мочеточника','Обструкция левого мочеточника','Слизистая мочевого пузыря','Слизистая прямой кишки','Тазовые лимфоузлы','Парааортальные лимфоузлы','Отдалённые очаги','Распространение в тело матки'];
function scheme(type){
 const f=el('figure',null,'ec-scheme'),base='<ellipse cx="110" cy="81" rx="65" ry="52" fill="#536b7e" stroke="#c2d7e2" stroke-width="2"/><ellipse cx="110" cy="81" rx="50" ry="39" fill="#22394a" stroke="#9fb6c7"/><path d="M110 25V137" stroke="#8cdeed" stroke-width="8"/>';
 const marks={normal:'',cyst:'<circle cx="85" cy="54" r="13" fill="#8cdeed"/><circle cx="137" cy="104" r="16" fill="#8cdeed"/>',multi:'<g fill="#8cdeed"><circle cx="90" cy="53" r="10"/><circle cx="113" cy="53" r="5"/><circle cx="127" cy="65" r="6"/><circle cx="142" cy="47" r="12"/><circle cx="108" cy="69" r="5"/></g>',infil:'<path d="M106 36Q155 30 169 57L186 82L158 96L173 116Q125 130 107 91Z" fill="#ff9a6d"/><circle cx="143" cy="58" r="8" fill="#8cdeed"/>',inflammation:'<ellipse cx="110" cy="81" rx="45" ry="36" stroke="#eb977a" stroke-width="12" fill="none"/>',polyp:'<path d="M101 42L108 68" stroke="#eb977a" stroke-width="5"/><ellipse cx="111" cy="84" rx="14" ry="21" fill="#eb977a"/>',solid:'<ellipse cx="135" cy="80" rx="27" ry="30" fill="#172733" stroke="#c7d2e0"/>',blood:'<path d="M125 115L155 123L163 143L123 140Z" fill="#6b4057"/><circle cx="146" cy="132" r="5" fill="#ffa6ad"/>'};
 f.innerHTML='<svg viewBox="0 0 220 168" role="img" aria-label="Условная схема шейки">'+base+marks[type]+'<text x="110" y="160" text-anchor="middle" font-size="11" fill="#e5e9ef">Условная схема · не МРТ</text></svg>';return f;
}
const caseLabels={'cc-3':'Опухоль 15 мм','cc-4':'Сохранная наружная строма · 28 мм','cc-5':'Деформация свода · 45 мм','cc-6':'Выход в оба параметрия','cc-7':'Нижняя треть влагалища','cc-8':'Опухолевая обструкция мочеточника','cc-9':'Запирательный узел слева','cc-10':'Парааортальные узлы','cc-12':'Подозрение на костные метастазы','cc-vagina':'Инвазия стенки влагалища','cc-bladder':'Подозрение на инвазию слизистой пузыря','cc-edema':'Буллёзный отёк стенки пузыря'};
const worked={
 'cc-3':['В передней губе шейки определяется опухолевый очаг около 15 мм, умеренно гиперинтенсивный на T2, с высоким сигналом на DWI и низким ADC. Оценить наружную строму и остальные зоны по полному исследованию.','МР-картина небольшой опухоли шейки. Размерный диапазон IB1 при подтверждённой инвазии >5 мм и ограничении шейкой.'],
 'cc-4':['Эндоцервикальное образование длиной 28 мм. Наружное низкосигнальное стромальное кольцо прослеживается на косоаксиальной T2.','Опухоль шейки с сохранённым наружным стромальным контуром; размерный диапазон IB2 при ограничении шейкой.'],
 'cc-5':['Объёмное образование задней губы шейки 45 мм, деформирует задний свод. На представленных T2 задняя влагалищная стенка не нарушена.','Опухоль шейки, размерный диапазон IB3 при ограничении шейкой. Растяжение свода не равно инвазии.'],
 'cc-6':['Опухолевая ткань шейки с распространением к нижнему сегменту матки; двусторонне за наружным контуром шейки определяются узловые компоненты в параметрии.','МР-признаки двусторонней параметриальной инвазии, местный критерий IIB при отсутствии более высокого местного критерия.'],
 'cc-7':['Опухолевое образование шейки распространяется вдоль влагалища до нижней трети с нарушением нормального контура стенки.','МР-признаки вовлечения нижней трети влагалища — местный критерий IIIA, если стенка таза не поражена.'],
 'cc-8':['Опухоль шейки с инфильтрацией параметрия; левый мочеточник расширен проксимальнее зоны опухолевого вовлечения. Уточнить уровень обструкции и состояние левой почки по обзору.','Подозрение на опухолевую обструкцию слева. При гидронефрозе или нефункционирующей почке опухолевого происхождения — критерий IIIB.'],
 'cc-9':['В левой запирательной области увеличенный лимфоузел, подозрительный на метастатический. Короткую ось, морфологию и другие станции уточнить по полному исследованию.','Подозрительный левый запирательный лимфоузел; при принятом радиологическом узловом критерии — IIIC1r, местную протяжённость указать отдельно.'],
 'cc-10':['Определяются подозрительные парааортальные и преаортальные лимфоузлы; на данном срезе также расширена чашечно-лоханочная система правой почки.','Подозрение на парааортальные метастазы — IIIC2r при узловом критерии по визуализации; обструкцию справа оценить отдельно.'],
 'cc-12':['На фоне опухоли шейки определяются очаги в левой вертлужной впадине и левом крыле крестца, подозрительные на вторичное поражение.','Подозрение на отдалённые костные метастазы; при подтверждении — IVB.'],
 'cc-bladder':['Непрерывная опухолевая ткань распространяется от шейки через стенку пузыря к его просвету, с высоким сигналом опухолевого участка на DWI.','МР-подозрение на инвазию слизистой пузыря. Для формального IVA требуется соответствующее подтверждение; отразить уверенность.'],
 'cc-edema':['Смежно с опухолью шейки стенка мочевого пузыря отёчна, с буллёзными изменениями. Убедительного выступания опухолевого компонента сквозь слизистую на представленном кадре нет.','Буллёзный отёк не доказывает IVA; при сомнении требуется клиническая/эндоскопическая корреляция.'],
 'cc-vagina':['Нарушен низкосигнальный контур передней стенки влагалища, определяются участки опухолевой инфильтрации. Степень вовлечения по длине и параметрий уточнить по полному исследованию.','МР-признаки вовлечения влагалищной стенки. Полная FIGO и размерная подстадия по данным панелям не определяются.']
};
// These seven diagrams do not have a local patient series. The publication
// and its figure number are kept distinct from the example wording.
const comparisons23={
 legh:[10,'Мелкие кисты в центре, более крупные по периферии. Сопоставьте с инфильтративным солидным компонентом при GAS.','cervical-cancer.html?ccdiff=gas#cc9-diff','Сравнить с GAS'],
 cervicitis:[13,'На T2 оцените строму и ретенционные кисты. Изменения неспецифичны. Уточните дату биопсии.'],
 polyp:[12,'Проследите ножку и место прикрепления к эндоцервиксу. Уточните, не исходит ли образование из полости матки.'],
 myoma:[14,'На T2 определите эпицентр узла в строме шейки и его отношение к каналу.'],
 endo:[18,'Сопоставьте T1 и T1 FS. В опубликованном примере геморрагическая киста исходит из левой стенки шейки.'],
 iia:[22,'Отличайте деформацию свода от замещения стенки влагалища опухолью. Для IIA необходимо исключить инвазию параметрия.','cervical-cancer.html?ucase281=cc-vagina#real281','Вовлечение стенки влагалища'],
 rectum:[27,'Оцените слои передней стенки прямой кишки. Контакт и утрата жировой прослойки не доказывают инвазию слизистой. Для IVA по этому признаку нужно морфологическое подтверждение.']
};
function diagramGuide(c){
 if(!Object.hasOwn(comparisons23,c.id))return el("p","Учебная схема · без локальной МР-серии","ec-note");
 const [fig,clue,other,label]=comparisons23[c.id];
 const mimics=['legh','polyp'].includes(c.id);
 const url=mimics?'https://pmc.ncbi.nlm.nih.gov/articles/PMC6389813/':'https://pmc.ncbi.nlm.nih.gov/articles/PMC8448214/';
 const box=el('div',null,'ec-note');
 box.dataset.comparison23=c.id;
 box.append(el('strong','Учебная схема · без локальной МР-серии'),el('p',clue),
  link('МРТ в публикации · рис. '+fig+' ↗',url));
 if(other)box.append(el('br'),link(label+' · другой пример',other));
 return box;
}
function mount(){
 const $=id=>document.getElementById(id),q=new URLSearchParams(location.search),cases=uterineCases.filter(c=>c.organ==='cervical'),select=$('cc9-select'),query=$('u281query'),filter=$('u281stage'),root=$('u281cases'),diff=$('cc9-diff-select'),diffRoot=$('cc9-diff-card'),dialog=$('u281zoom');
 document.querySelector('header>span').textContent='MRIAtlas · '+APP_VERSION;
 const zoom=(src,label,caption)=>{$('u281zoomStage').textContent=label;$('u281zoomImage').src=src;$('u281zoomImage').alt=label;$('u281zoomText').textContent=caption;dialog.showModal();};
 $('u281close').onclick=()=>dialog.close();dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 const opt=(value,label)=>{const o=el('option',label);o.value=value;return o;};
 mountGuide({cases,zoom,q});
 for(const v of new Set(cases.map(c=>c.stage)))filter.append(opt(v,v));
 function renderCase(start=0){
  const c=cases.find(c=>c.id===select.value);root.replaceChildren();if(!c){root.append(el('p','Нет примеров по фильтру.'));return;}
  const a=el('article',null,'u281case');a.id='u281-'+c.id;const refs=el('div',null,'ec8-controls');
  a.append(el('h3',(caseLabels[c.id]||'Пример')+' · '+c.stage),el('p',c.basis,'u281basis'),frameViewer(c.panels,{start,zoom,original:c.original,onFrame:i=>refs.replaceChildren(...normalLinks(c.id,i))}));
  const viewer=a.querySelector('.ec8-viewer');femalePanel('stage',c,viewer,viewer,{report:worked[c.id]?.[0],conclusion:worked[c.id]?.[1]});
  appendUterineScheme(a,c);a.append(el('h4','Ключевые признаки'),el('p',c.why),el('h4','Ограничения и ловушки'),el('p',c.limit,'trap'),refs);
  const source=uterineSources[c.source];a.append(link(source.authors+' · рис. '+c.figure+' · '+source.license,source.url));
  a.append(editableReport(...worked[c.id]));
  const comparator={'cc-3':'cc-4','cc-4':'cc-6','cc-5':'cc-vagina','cc-6':'cc-4','cc-7':'cc-vagina','cc-8':'cc-6','cc-9':'cc-10','cc-10':'cc-9','cc-12':'cc-3','cc-bladder':'cc-edema','cc-edema':'cc-bladder','cc-vagina':'cc-5'}[c.id];
  if(comparator){const other=cases.find(x=>x.id===comparator);const box=el('details');box.append(el('summary','Сравнить с '+other.stage+' · отдельный пациент'),frameViewer(other.panels,{zoom,original:other.original}),el('p',other.why),el('p',other.limit),link('Открыть случай', 'cervical-cancer.html?ucase281='+other.id+'#real281'));a.append(box);}
  root.append(a);
 }
 function update(preferred=select.value,start=0){
  const term=query.value.trim().toLowerCase(),list=cases.filter(c=>(!filter.value||c.stage===filter.value)&&(!term||[c.stage,c.why,c.limit,...c.panels.map(p=>p.clue)].join(' ').toLowerCase().includes(term)));
  select.replaceChildren(...list.map(c=>opt(c.id,(caseLabels[c.id]||c.why)+' · '+c.stage)));if(list.some(c=>c.id===preferred))select.value=preferred;
  $('u281count').textContent='Примеров: '+list.length+' из '+cases.length+' · кадров: '+list.reduce((n,c)=>n+c.panels.length,0);renderCase(start);
 }
 query.oninput=filter.onchange=()=>update();select.onchange=()=>{renderCase();remember423(false)};$('u281reset').onclick=()=>{query.value=filter.value='';update();};
 update(q.get('ucase281'),q.get('frame')||0);
 for(const c of differential)diff.append(opt(c.id,c.title));
 diff.value=differential.some(c=>c.id===q.get('ccdiff'))?q.get('ccdiff'):'normal';
 function renderDiff(start=0){const c=differential.find(c=>c.id===diff.value),refs=el('div',null,'ec8-controls');diffRoot.replaceChildren(el('h3',c.title));if(c.panels.length){diffRoot.append(frameViewer(c.panels,{start,zoom,original:c.original,onFrame:i=>refs.replaceChildren(...normalLinks(c.id,i,'diff'))}));if(c.id==='nabothian')diffRoot.append(el('p','Shroff и Bhargava 2021 · рис. 1 · CC BY-NC-ND 4.0 · без изменения композиции. A — КТ, B–E — МРТ.','ec-note'));}else{diffRoot.append(diagramGuide(c));refs.replaceChildren(...normalLinks(c.id,0,'diff'));}
  femalePanel('cc',c,diffRoot.children[1]);diffRoot.append(scheme(c.scheme),el('h4','На что смотреть'),el('p',c.finding),el('h4','Ловушки'),el('p',c.trap),refs);if(c.credit)diffRoot.append(el('p',c.credit,'ec-note'),link('CC BY 4.0','https://creativecommons.org/licenses/by/4.0/'));if(c.source)diffRoot.append(link('Источник и клинические примеры',c.source));if(c.link)diffRoot.append(link('Связанный модуль',c.link));if(c.panels.length)diffRoot.append(editableReport(c.report));}
 function remember423(isDiff){
  const u=new URL(location.href);
  u.searchParams.delete(isDiff?'ucase281':'ccdiff');
  u.searchParams.delete('frame');u.searchParams.delete('diffFrame');
  u.searchParams.set(isDiff?'ccdiff':'ucase281',isDiff?diff.value:select.value);
  u.hash=isDiff?'cc9-diff':'real281';history.replaceState(history.state,'',u);
 }
 diff.onchange=()=>{renderDiff();remember423(true)};renderDiff(q.get('diffFrame')||0);
 const measurements=['ap','tr','cc','os','stroma'].map(id=>$('cc9-'+id)),uncertain=$('cc9-uncertain'),notes=$('cc9-notes'),draft=$('cc9-draft'),controls=[];
 for(const name of fields){const label=el('label',name),s=el('select');for(const v of ['Не оценено','Не выявлено','Подозрительно','Неопределённо','Вне зоны сканирования'])s.append(opt(v,v));label.append(s);$('cc9-fields').append(label);controls.push([name,s]);s.onchange=assessment;}
 function assessment(){const b=uncertain.checked?null:sizeBand(measurements.slice(0,3).map(x=>x.value));$('cc9-size').textContent=uncertain.checked?'Размер неопределён':b?'Максимум '+b.max+' мм. Только размерные диапазоны: '+b.ib+' при ограничении шейкой и морфологически подтверждённой IB; '+b.iia+' при подтверждённом местном критерии IIA.':'Введите три положительных размера.';draft.value='Первичное МР-стадирование шейки (не окончательная FIGO).\nРазмеры: '+(b?measurements.slice(0,3).map(x=>x.value).join(' × ')+' мм':'не оценены / неопределённы')+'.\nДо внутреннего зева: '+(measurements[3].value!==''&&measurements[3].valueAsNumber>=0?measurements[3].value+' мм':'не оценено')+'.\nМинимальная остаточная строма: '+(measurements[4].value!==''&&measurements[4].valueAsNumber>=0?measurements[4].value+' мм':'не оценено')+'.\n'+controls.map(([t,s])=>t+': '+s.value).join('.\n')+'.\n'+notes.value+'\nЗаключение: местная распространённость и подозрительные узлы отдельно. IA и подтверждение слизистой — морфология; IIICr — визуализация, IIICp — патология.';}
 measurements.forEach(x=>x.oninput=assessment);uncertain.onchange=notes.oninput=assessment;$('cc9-copy').onclick=async()=>{try{await navigator.clipboard.writeText(draft.value);$('cc9-status').textContent='Скопировано';}catch{draft.focus();draft.select();$('cc9-status').textContent='Выделено для ручного копирования';}};assessment();
 if([...q.keys()].some(k=>/^(focus252|tab252|compare256|tab|feature)$/.test(k))||location.hash==='#u281reference')$('u281reference').open=true;
 for(const a of document.querySelectorAll('a[href="#u281reference"]'))a.onclick=()=>{$('u281reference').open=true;};
 if(q.has('ucase281'))requestAnimationFrame(()=>root.scrollIntoView({block:'start'}));
}


// FIGO 2018 corrected thresholds, ESGO/ESTRO/ESP imaging update, Table 1.
// https://pmc.ncbi.nlm.nih.gov/articles/PMC10886638/
const guideFields=[
 ['p','Инвазия параметрия','На T2 поперёк канала ищите узловой выход за наружную строму, спикулы, охват сосудов. Истончение кольца и постбиопсийный отёк сами по себе недостаточны.',['4','6'],['Справа','Слева','С обеих сторон']],
 ['v','Стенка влагалища','На сагиттальной и поперечной T2 проследите прерывание тёмной стенки. Отличайте растяжение свода. Отметьте самый нижний уровень инвазии.',['5','vagina','7'],['Только верхние ⅔','До нижней трети']],
 ['w','Стенка таза','Оцените внутреннюю запирательную, грушевидную мышцы, леватор, подвздошные сосуды и кости. Ищите прямую инфильтрацию или охват сосудов. Близости к стенке недостаточно.',[]],
 ['h','Гидронефроз или нефункционирующая почка из-за опухоли','Проследите мочеточник до опухоли, проверьте почки и исключите другую причину обструкции. Изолированный гидроуретер недостаточен. Если почки не вошли в поле, используйте другие исследования или оставьте «Не оценено».',['8','10']],
 ['b','Слизистая мочевого пузыря','Ищите непрерывный опухолевый компонент до слизистой с выступанием в просвет. Контакт и буллёзный отёк не доказывают инвазию. Для формального IVA нужна верификация.',['edema','bladder'],['Вероятна по МРТ','Подтверждена биопсией']],
 ['r','Слизистая прямой кишки','На сагиттальной и аксиальной T2 проследите непрерывность опухоли до слизистой. Исчезновение жировой прослойки и поражение мышечного слоя недостаточны. Уточните эндоскопически с биопсией.',[],['Вероятна по МРТ','Подтверждена биопсией']],
 ['x','Прямой выход за пределы малого таза','Укажите непрерывное распространение первичной опухоли за границу истинного таза. Поражение тела матки само по себе стадию не повышает. Отдельные метастазы укажите ниже.',[]],
 ['n','Метастазы в тазовых лимфоузлах','Оцените запирательные, подвздошные и пресакральные станции. Укажите сторону, короткую ось, округление, некроз и контур. Одной рестрикции недостаточно.',['9'],['По визуализации']],
 ['a','Метастазы в парааортальных узлах','Проверьте забрюшинные узлы до почечных сосудов. При неполном охвате не исключайте поражение по МРТ таза.',['10'],['По визуализации']],
 ['m','Отдалённые метастазы','Учитывайте все доступные исследования, включая внеполостные очаги и нерегионарные узлы. Только МРТ малого таза не позволяет установить M0.',['12'],['Выявлены']]
];
export function cervicalEstimate(s){
 const yes=k=>Number(s[k])>0;
 const pending=guideFields.filter(([k])=>s[k]==null||s[k]===''||s[k]==='?').map(([k])=>k);
 const d=Number(s.mm),valid=Number.isFinite(d)&&d>0;
 const mucosa=['b','r'].some(k=>+s[k]===2);
 const suspect=!mucosa&&!yes('x')&&(yes('b')||yes('r'));
 const localPending=pending.some(k=>'pvwhbrx'.includes(k));
 let [t,f,why]=mucosa||yes('x')||suspect?['T4','IVA',yes('x')?'Выход за пределы малого таза':'Вовлечение слизистой'+(suspect?' требует подтверждения':' подтверждено')]:
 yes('w')||yes('h')?['T3b','IIIB',yes('w')?'Инвазия стенки таза':'Опухолевая обструкция с поражением почки']:
 +s.v===2?['T3a','IIIA','Нижняя треть влагалища']:
 yes('p')?['T2b','IIB','Инвазия параметрия '+['','справа','слева','с обеих сторон'][s.p]]:
 yes('v')?['T2a'+(!valid?'':d<=40?'1':'2'),'IIA'+(!valid?'':d<=40?'1':'2'),'Верхние ⅔ влагалища без инвазии параметрия']:
 localPending?['','','Завершите оценку местного распространения']:
 ['T1b'+(!valid?'':d<=20?'1':d<=40?'2':'3'),'IB'+(!valid?'':d<=20?'1':d<=40?'2':'3'),'Ограничение шейкой. Только размерная группа при подтверждённой IB'];
 if(localPending&&t.startsWith('T2a')&&pending.includes('p')){t='';f='';why='Верхние ⅔ влагалища. Уточните параметрий'}
 const node=yes('a')?'IIIC2r':yes('n')?'IIIC1r':'';
 const figo=yes('m')?'IVB':suspect||localPending?'':t==='T4'?f:node||f;
 const result=yes('m')?'FIGO IVB · отдалённые метастазы':
 pending.length||suspect?'FIGO не определена': 'Ориентировочно FIGO '+figo+(figo.startsWith('IB')?' при подтверждённой IB':'');
 const local=t?(suspect?'Подозрение на ':localPending?'Выявленный критерий ':'')+'mr'+t+' · местный критерий '+f+(suspect?'?':''):'Локальная категория не определена';
 return {result,local,why,node,pending,valid};
}

function mountGuide({cases,zoom,q}){
 const host=el('details');host.id='ccGuide';
 const css=el('style');css.textContent=`
 #ccGuide{background:#10222f;color:#e3eff4;border:1px solid #367272;border-radius:16px;margin:12px 0;padding:12px;scroll-margin-top:68px}
 #ccGuide summary{cursor:pointer;color:#8ce4d5;font-weight:650;padding:10px 0}
 #ccGuide>summary{font-size:18px}
 #ccGuide .cgLine{border-top:1px solid #315060;padding:11px 0;min-width:0}
 #ccGuide .cgLine>details>summary{font-size:14px}
 #ccGuide select,#ccGuide input,#ccGuide textarea,#ccGuide button{box-sizing:border-box;min-height:44px;background:#193747;color:#eff8ff;border:1px solid #477185;border-radius:10px;padding:8px;font-size:16px;max-width:100%}
 #ccGuide select,#ccGuide input,#ccGuide textarea{display:block;width:100%;margin-top:6px}
 #ccGuide button[aria-pressed=true]{border-color:#72e5c7;color:#97f5dc;background:#125349}
 #ccGuide button{margin:4px 5px 4px 0;cursor:pointer}
 #ccGuide .cgResult{background:#123a3c;border-radius:12px;padding:12px;color:#b1f5df;white-space:pre-line;overflow-wrap:anywhere;margin:10px 0}
 #ccGuide .cgPending{color:#ffd59e;font-size:14px}
 #ccGuide label{display:block;font-weight:600}
 #ccGuide .cgLine[data-state=yes]{border-left:3px solid #f5b77e;padding-left:9px}
 #ccGuide .cgLine[data-state=no]{border-left:3px solid #63cdb6;padding-left:9px}
 #ccGuide .cgLine[data-state=maybe]{border-left:3px solid #dcaef5;padding-left:9px}
 `;
 document.head.append(css);
 const heading=el('summary','Определить стадию рака шейки матки');
 host.append(heading,el('p','Первичное стадирование видимой инвазивной опухоли до лечения. IA определяют гистологически. Для узлов учитывается визуализация, данные морфологии имеют приоритет.'));
 document.querySelector('main h1').after(host);
 host.open=q.has('stageGuide')||location.hash==='#ccGuide';
 const size=el('input'),label=el('label','Максимальный размер опухоли, мм');
 size.type='number';size.min='0.1';size.step='any';size.inputMode='decimal';size.placeholder='Из трёх измерений';
 label.append(size);host.append(label);
 const status=el('div',null,'cgResult'),list=el('div'),result=el('div',null,'cgResult'),missing=el('div',null,'cgPending'),draft=el('textarea'),controls={};
 status.setAttribute('aria-live','polite');
 const go=button('К заключению ↓',()=>result.scrollIntoView({block:'center'}));
 host.append(status,go,list);
 const titles={'3':'Опухоль 15 мм','4':'Сохранная строма','5':'Растяжение свода','6':'Выход в параметрий','7':'Нижняя треть','8':'Мочеточник','9':'Тазовый узел','10':'Парааортальные узлы','12':'Костные очаги',vagina:'Инвазия влагалища',edema:'Отёк',bladder:'Слизистая пузыря'};
 function compare(parent,ids,key){
  const area=el('div'),tabs=el('div'),normal=differential.find(c=>c.id==='normal');
  parent.append(tabs,area);
  function show(id){
   const c=id==='normal'?normal:cases.find(v=>v.id==='cc-'+id);
   if(!c)return;
   for(const b of tabs.children)b.setAttribute('aria-pressed',String(b.dataset.which===id));
   area.replaceChildren(el('strong',titles[id]||'Норма'),frameViewer(c.panels,{zoom,original:c.original,start:id==='6'?1:0}));
   if(c===normal){
    area.append(scheme('normal'),el('p',c.finding));
    const map=el('details');map.append(el('summary','Открыть анатомическую разметку'));
    map.ontoggle=()=>{
     if(!map.open||map.querySelector('iframe'))return;
     const frame=el('iframe');frame.title='Анатомический атлас · шейка и параметрий';
     frame.style.cssText='width:100%;height:62vh;border:0';
     frame.src='female-pelvis-mri.html?profile=cervix&'+(key==='p'?'series=631-contraste_&frame=59&structure=3476':'series=630-contraste_&frame=34&structure=3466');
     map.append(frame);
    };
    area.append(map);
   }
   else{
    appendUterineScheme(area,c);area.append(el('p',c.why),el('p',c.limit,'trap'));
    const src=uterineSources[c.source];if(src)area.append(link(src.authors+' · рис. '+c.figure+' · '+src.license,src.url));
   }
  }
  for(const id of ['normal',...ids]){
   const b=button(titles[id]||'Норма',()=>show(id));b.dataset.which=id;tabs.append(b);
  }
  show(key==='p'?'6':ids[0]);
 }
 for(const [k,name,hint,ids,positive=['Да']] of guideFields){
  if(k==='p'||k==='n'||k==='m')list.append(el('h3',k==='p'?'Местное распространение':k==='n'?'Регионарные лимфоузлы':'Отдалённое распространение'));
  const line=el('div',null,'cgLine'),l=el('label',name),s=el('select'),help=el('details');
  controls[k]=s;
  for(const [v,title] of [['','Не оценено'],['0','Не выявлено'],...positive.map((t,i)=>[String(i+1),t]),['?','Сомнительно']]){
   const o=el('option',title);o.value=v;s.append(o);
  }
  help.append(el('summary','Как определить?'),el('p',hint));
  if(!ids.length){
   const ref=differential.find(c=>c.id===(k==='r'?'rectum':'normal'));
   help.append(el('p','Отдельного подтверждённого примера в этой подсказке нет.','ec-note'));
   if(k==='r')help.append(scheme(ref.scheme));
  }
  if(ids.length)help.addEventListener('toggle',()=>{if(help.open&&!help.dataset.ready){help.dataset.ready='1';compare(help,ids,k)}});
  l.append(s);line.append(l,help);list.append(line);
  s.onchange=refresh;
 }
 const copy=button('Копировать',async()=>{try{await navigator.clipboard.writeText(draft.value);feedback.textContent='Скопировано'}catch{draft.focus();draft.select();feedback.textContent='Текст выделен для копирования'}});
 const feedback=el('div'),reset=button('Новый случай',()=>{
  size.value='';for(const s of Object.values(controls))s.value='';
  for(const d of list.querySelectorAll('details'))d.open=false;
  refresh();heading.scrollIntoView({block:'center'});
 });
 draft.rows=12;draft.readOnly=true;draft.setAttribute('aria-label','Описание и заключение');
 host.append(el('h3','Описание и заключение'),result,missing,draft,copy,reset,feedback,link('Критерии FIGO · ESGO/ESTRO/ESP, таблица 1','https://pmc.ncbi.nlm.nih.gov/articles/PMC10886638/'));
 function refresh(){
  const state={mm:size.value},lines=[],todo=[];
  for(const [k,name] of guideFields){
   const s=controls[k],v=state[k]=s.value;
   s.parentElement.parentElement.dataset.state=v==='0'?'no':v==='?'?'maybe':v?'yes':'';
   if(!v||v==='?')todo.push(name);
   lines.push(name+' — '+s.options[s.selectedIndex].textContent.toLowerCase()+'.');
  }
  const r=cervicalEstimate(state);
  const output=[r.local,r.why,r.node?'Узловой критерий '+r.node+(state.n==='1'&&r.pending.includes('a')?' · парааортальные узлы требуют оценки':''):'',r.result].filter(Boolean).join('\n');
  status.textContent=(guideFields.length-r.pending.length)+' из '+guideFields.length+' оценено · '+r.local+'\n'+r.result;
  result.textContent=output;
  missing.textContent=todo.length?'Уточнить — '+todo.join(', '):'';
  draft.value=['Первичное стадирование рака шейки матки.',r.valid?'Максимальный размер '+state.mm+' мм.':'Размер не определён.',...lines,'','Заключение',output].join('\n');
  feedback.textContent='';
 }
 size.oninput=refresh;refresh();
}

if(typeof document!=='undefined')mount();
