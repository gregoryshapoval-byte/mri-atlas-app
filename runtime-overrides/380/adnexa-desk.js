// Display names and preferred panels only. The existing series, reports and
// scoring engine remain the source of truth for individual observations.
const groups=[
 ['Кисты и жидкостные образования',[
  ['endo','Эндометриома','Кровь · T1 и T1 FS','шоколадная эндометриоидная киста эндометриоз'],
  ['inclusion','Инклюзионная киста','Перитонеальная жидкость'],
  ['mucinous','Муцинозные цистаденомы','Многокамерные кисты'],
  ['collision','Жир и муцинозный компонент','Два компонента одного образования']
 ]],
 ['Маточные трубы',[
  ['hydrosalpinx','Гидросальпинкс','Жидкость · T2 в трёх плоскостях'],
  ['hematosalpinx','Гематосальпинкс','Кровь · эндометриоз'],
  ['pyosalpinx','Пиосальпинкс','Воспаление · DWI и ИКД','гной сальпингит']
 ]],
 ['Тератомы и фибромы',[
  ['dermoid-confirmed','Зрелая тератома','Жир · T1 и T1 FS','дермоид дермоидная киста'],
  ['immature-teratoma','Незрелая тератома','Жир и солидная ткань'],
  ['fibroma','Фибромы яичников','Низкий сигнал на T2','фиброзная ткань']
 ]],
 ['Опухоли и дифференциальная диагностика',[
  ['dysgerminoma','Дисгерминома и геморрагическая киста','Слева опухоль, справа киста','кровь'],
  ['borderline-dce','Серозная пограничная опухоль','Ветвящиеся разрастания · DCE','сосочки папиллярные'],
  ['clearcell-dce','Светлоклеточная карцинома','Кистозно-солидная опухоль · DCE','рак'],
  ['serous-highgrade','Серозная карцинома высокой степени','Кистозно-солидная опухоль','рак hgsc'],
  ['metastasis','Метастазы в яичники','Другой первичный очаг','вторичное поражение']
 ]],
 ['Ориентиры и качество исследования',[
  ['normal-atlas','Нормальный яичник','T2 · AX, SAG, COR','норма'],
  ['dce-incomplete','Неполная динамическая серия','DCE без нативной фазы','ошибка контраст']
 ]]
];
const labels=new Map(groups.flatMap(([,rows])=>rows.map(([id,...data])=>[id,data])));
export const shortName=id=>labels.get(id)[0];
const signs=[
 ['simple','Простая киста','Однокамерная','Проверьте, где яичник, как выглядит стенка и есть ли усиливающаяся ткань. Для сравнения ниже — нормальный яичник и жидкостные структуры вне яичника.',[['normal-atlas'],['hydrosalpinx'],['inclusion']], [['simple','Однокамерная киста'],['para','Параовариальная киста']]],
 ['t1','Высокий T1','Кровь или жир','Сравните T1 и T1 FS в одной зоне. Сигнал жира снижается. Для яркого на T1 содержимого проверьте усиление на субтракциях.',[['endo',1],['dermoid-confirmed',1],['collision'],['hematosalpinx',2],['dysgerminoma']]],
 ['t2','Низкий T2','Ткань или содержимое','Определите, что даёт низкий сигнал. У солидной ткани проверьте однородность и DWI с высоким b, у кистозного содержимого — T1 FS.',[['fibroma'],['endo']]],
 ['multi','Многокамерное','Стенки и перегородки','Сравните гладкие перегородки с усиливающимися разрастаниями. Проследите форму образования на соседних срезах.',[['mucinous'],['inclusion'],['borderline-dce'],['serous-highgrade']]],
 ['mixed','Кистозно-солидное','Узел и усиление','Отличите сгусток от усиливающейся ткани. Сопоставьте T2 с сериями до и после контрастирования.',[['clearcell-dce'],['serous-highgrade'],['metastasis'],['fibroma'],['immature-teratoma',1]]],
 ['solid','Солидное','T2, DWI и динамика','Сопоставьте T2 и DWI с высоким b. Для оценки кривой проверьте нативную фазу и положение ROI.',[['dysgerminoma'],['fibroma',1],['dce-incomplete'],['immature-teratoma',1]]],
 ['tube','Трубчатое','Жидкость, кровь, гной','Проследите извитой ход трубы. Сравните содержимое на T1 FS и DWI, проверьте стенку на постконтрастных сериях.',[['hydrosalpinx'],['hematosalpinx',2],['pyosalpinx',2]]],
 ['papilla','Папиллярные разрастания','Морфология и DCE','На T2 найдите ветвящуюся ткань и проверьте её усиление. Сопоставьте с другими формами солидной ткани и гладкими перегородками.',[['borderline-dce'],['clearcell-dce'],['serous-highgrade',3],['mucinous']]]
];
// A pair is a visual differential, never a second sequence of the same patient.
const peers={
 endo:['dermoid-confirmed','dysgerminoma','hematosalpinx'],
 inclusion:['hydrosalpinx','mucinous'],mucinous:['borderline-dce','inclusion'],
 collision:['dermoid-confirmed','mucinous'],hydrosalpinx:['hematosalpinx','pyosalpinx'],
 hematosalpinx:['pyosalpinx','hydrosalpinx','endo'],pyosalpinx:['hematosalpinx','hydrosalpinx'],
 'dermoid-confirmed':['endo','immature-teratoma'], 'immature-teratoma':['dermoid-confirmed','collision'],
 fibroma:['dysgerminoma','metastasis'],dysgerminoma:['fibroma','endo'],
 'borderline-dce':['clearcell-dce','mucinous'],'clearcell-dce':['borderline-dce','serous-highgrade'],
 'serous-highgrade':['metastasis','clearcell-dce'],metastasis:['serous-highgrade','fibroma'],
 'normal-atlas':['endo','hydrosalpinx'],'dce-incomplete':['clearcell-dce','borderline-dce']
};
const el=(tag,text='',cls='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
function link(title,url,cls=''){const a=el('a',title,cls);a.href=url;return a}
function caseUrl(id,index=0){
 const q=new URLSearchParams({ovcase:id,frame:String(index)});
 if(new URLSearchParams(location.search).get('pelvisOrigin')==='female')q.set('pelvisOrigin','female');
 return 'orads-mri.html?'+q+'#real';
}
export function seriesName(p){
 const cap=p.caption;
 return /TIC|график/.test(cap)?'TIC':/DCE/.test(cap)?'DCE':/post|Постконтраст/i.test(cap)?'T1 +КУ':
  /DWI/.test(cap)?'DWI':/ADC/.test(cap)?'ИКД':/T1 FS/.test(cap)?'T1 FS':/T1/.test(cap)?'T1':/T2 FS/.test(cap)?'T2 FS':'T2';
}
function preview(p){
 const box=el('span','','adThumb'),img=el('img');
 img.alt='';img.loading='lazy';img.src=p.src;
 if(p.crop){
  const [x,y,w,h]=p.crop;
  Object.assign(img.style,{width:100/w+'%',height:100/h+'%',left:-100*x/w+'%',top:-100*y/h+'%'});
  box.style.aspectRatio=p.aspect;box.style.setProperty("--ratio",p.aspect);
 }
 box.append(img);return box;
}
export function comparePanels(host,cases,entry,index,zoom){
 const choices=el('div','','adPeers'),pair=el('div','','adPair');
 host.append(el('b','Сравнить с другим наблюдением'),choices,pair);
 function panel(c,i){
  const box=el('div'),select=el('select'),open=el('button','','adPhoto'),note=el('p');
  open.type='button';select.setAttribute('aria-label','Серия · '+labels.get(c.id)[0]);
  c.panels.forEach((p,j)=>select.add(new Option((j+1)+' · '+seriesName(p),j)));
  select.value=String(i);
  const title=link(labels.get(c.id)[0],caseUrl(c.id,i));
  function display(){
   const p=c.panels[select.selectedIndex];
   open.replaceChildren(preview(p));open.setAttribute('aria-label','Увеличить · '+p.caption);
   open.onclick=()=>zoom(p.src,c.title,p.caption,p);
   note.textContent=p.caption;title.href=caseUrl(c.id,select.selectedIndex);
  }
  select.onchange=display;display();box.append(title,select,open,note);return box;
 }
 const current=panel(entry,index);
 for(const id of peers[entry.id]){
  const other=cases.get(id),btn=el('button',labels.get(id)[0]);btn.type='button';
  btn.onclick=()=>{
   for(const n of choices.children)n.setAttribute('aria-pressed',String(n===btn));
   const seq=seriesName(entry.panels[current.querySelector('select').selectedIndex]);
   const j=other.panels.findIndex(p=>seriesName(p)===seq);
   pair.replaceChildren(current,panel(other,Math.max(0,j)));
  };
  choices.append(btn);
 }
 choices.firstChild.onclick();
}
const icons=[
 'M11 3a8 8 0 1 0 0 16a8 8 0 1 0 0-16M17 17l5 5M7 11h8m-4-4v8',
 'M3 4h18v16H3zM3 12h18M12 4v16M7 8h1m8 8h1',
 'M4 20V4m0 16h17M7 16c5-1 5-10 9-10h5M7 17l14-6',
 'M2 12h5l3-8 4 16 3-8h5'
];
export function buildDesk(cases){
 const desk=document.getElementById('ovDesk'),nav=document.querySelector('.ovNav');
 const sections=[
  ['ov-signs','По МР-признакам','Сигнал, структура и форма','Признаки'],
  ['ov-atlas','Атлас образований',cases.size+' МР-примеров · поиск по названию','Атлас'],
  ['score','O-RADS MRI','Калькулятор, критерии и кривые','O-RADS'],
  ['ov-urgent','Острые состояния','Перекрут, кровь, воспаление','Острая боль']
 ];
 const home=el('div','','adHome');home.id='ov-home';
 sections.forEach(([hash,title,detail,short],i)=>{
  const a=link('','#'+hash,'adEntry');
  const icon=el('span','','adIcon');
  icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg>';
  const text=el('span');text.append(el('strong',title),el('small',detail));
  a.append(icon,text,el('span','›'));home.append(a);
  const tab=link(short,'#'+hash);tab.dataset.tab=hash;nav.append(tab);
 });
 function row([id,i=0]){
  const c=cases.get(id),[title,note]=labels.get(id),a=link('',caseUrl(id,i),'adItem'),text=el('span');
  text.append(el('strong',title),el('small',note));
  a.append(preview(c.panels[i]),text,el('span','›'));a.dataset.ovId=id;return a;
 }
 function fillList(query=''){
  const clean=s=>s.toLowerCase().replaceAll('ё','е').replaceAll('т1','t1').replaceAll('т2','t2');
  const terms=clean(query).trim().split(/\s+/);let count=0;
  list.replaceChildren();
  for(const [name,rows] of groups){
   const matched=rows.filter(([id,...words])=>{
    const c=cases.get(id),line=clean([name,...words,c.title,...c.panels.map(seriesName)].join(' '));
    return terms.every(t=>line.includes(t));
   });
   if(matched.length){list.append(el('h3',name),...matched.map(([id])=>row([id])));count+=matched.length}
  }
  status.textContent=count?'Найдено '+count+' из '+cases.size:'Нет совпадений. Попробуйте выбрать признак.';
  clear.hidden=!query;
 }
 const atlas=el('div'),input=el('input'),status=el('small'),list=el('div'),clear=el('button','Сбросить');
 input.id='ovFilter';status.id='ovCount';atlas.id='ov-atlas';input.type='search';input.placeholder='Эндометриома, жир, труба…';input.setAttribute('aria-label','Поиск по атласу придатков');
 status.setAttribute('role','status');clear.type='button';
 const search=el('div','','adSearch');search.append(input,clear);
 atlas.append(el('h2','Атлас образований'),search,status,list);
 input.oninput=()=>fillList(input.value);clear.onclick=()=>{input.value='';fillList();input.focus()};
 fillList();
 // The browser restores the search field after building a history entry.
 window.addEventListener('pageshow',()=>requestAnimationFrame(()=>{
  if(input.value)fillList(input.value);
 }));
 const findings=el('div'),grid=el('div','','adGrid');findings.id='ov-signs';
 findings.append(el('h2','Что видно на МРТ?'),grid);
 const details=el('div');details.id='ov-matches';
 for(const [key,title,note,,items] of signs){
  const a=link('','#ov-sign-'+key);
  if(key==='simple'){
   const diagram=el('span','','adDiagram');
   diagram.innerHTML='<svg viewBox="0 0 140 78" aria-hidden="true"><ellipse cx="70" cy="39" rx="43" ry="31" fill="#709fb4" stroke="#bce9e8" stroke-width="2"/><text x="6" y="13" fill="#d0e6ea" font-size="10">Схема</text></svg>';
   a.append(diagram);
  }else{
   const [id,i=0]=items[0];a.append(preview(cases.get(id).panels[i]));
  }
  a.append(el('strong',title),el('small',note));grid.append(a);
 }
 const urgent=el('div');urgent.id='ov-urgent';
 urgent.append(el('h2','Острые состояния'),link('Перекрут придатков · ножка на T2 FS','orads-mri.html?acute21=1#acute21','adAlert'),
  el('h3','Кровоизлияние'),el('p','В первом наблюдении оцените кисту справа. Слева у этой пациентки дисгерминома.'),
  row(['dysgerminoma']),row(['hematosalpinx',2]),el('h3','Воспаление'),row(['pyosalpinx',2]));
 desk.append(home,atlas,findings,details,urgent);
 const tools=el('div','','adLinks');
 for(const [title,hash] of [['Критерии','ov-guide'],['Кривые DCE','ov-borderline'],['Схемы 0–5','schemes'],['Отличия','compare'],['Распространение','spread-stage4'],['Протокол','scan280'],['Описание и заключение','report280'],['Источники','ov-sources']])tools.append(link(title,'#'+hash));
 home.append(tools);
 return function route(hash){
  const sign=signs.find(([k])=>hash==='ov-sign-'+k);
  if(sign){
   const [key,title,,note,items,criteria=[]]=sign;
   details.replaceChildren(link('‹ Все признаки','#ov-signs'),el('h2',title),el('p',note));
   for(const [kind,name] of criteria)details.append(link(name+' · схема и критерии','orads-mri.html?cat252=2&oradsCase252='+kind+'#ov-guide','adAlert'));
   if(key==='simple')details.append(el('h3','Другие наблюдения для сравнения'));
   details.append(...items.map(row),link('Таблица отличий','#compare','adMore'));
  }
  const section=sign?details:document.getElementById(hash);
  for(const child of desk.children)child.hidden=section!==child;
  const mode=desk.contains(section)?'menu':hash==='real'?'case':hash==='acute21'?'torsion':
    ['score','ov-guide','ov-borderline','schemes'].includes(hash)?'score':'reference';
  document.body.dataset.adMode=mode;
  const slot=document.getElementById('adRead');
  if(mode==='case')document.querySelector('.adPicker').append(slot);else nav.after(slot);
  desk.hidden=mode!=='menu';
  for(const a of nav.children){
   const active=sign?'ov-signs':mode==='case'?'ov-atlas':mode==='score'?'score':mode==='torsion'?'ov-urgent':hash;
   if(a.dataset.tab===active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  }
  for(const node of document.querySelectorAll('main > section,main > details,main > footer')){
   if(node.id==='clinicalBrief'||node.id==='clinicalDraft')continue;
   const visible=mode==='score'?node.id==='score'||(hash!=='score'||new URLSearchParams(location.search).has('cat252'))&&['ov-guide','schemes'].includes(node.id):
    mode==='torsion'?node.id==='score':mode==='case'?node.id==='real'||node.classList.contains('ovTools'):
    mode==='reference'&&node===section;
   node.toggleAttribute('data-ad-off',!visible);
  }
  if(hash==='acute21'||hash==='ov-borderline'||hash==='schemes')section.open=true;
  return mode;
 };
}
