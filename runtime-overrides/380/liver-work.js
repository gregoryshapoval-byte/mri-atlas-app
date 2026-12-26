import {bindViewer221} from './report-forms18.js';
import {gallery as comparisonFrames} from './comparison-frames.js';
import {diagnostic,fromGallery} from './diagnostic-pairs.js';
import {review as foldCase, following, revealReview} from './clinical-review.js';
import {data as diffuseData} from './diffuse-liver-data.js';
import {catalog} from './search252-catalog.js';
import {favoriteButton,rememberCase} from './personal252.js';

// Key sign, discriminator, pitfall, description, impression, related case, observed tags.
const rows={
 hemangioma:['Гемангиома','Периферические узелки','Заполнение к центру вслед за кровью','При сплошном ободке исключите метастаз','Высокий Т2-сигнал. Периферические участки усиления постепенно сливаются к центру','МР-картина типичной гемангиомы','mucinous','артерия т2 заполнение'],
 'hemangioma-dwi':['Гемангиома на ДВИ','Яркий очаг на Т2 и ДВИ','ИКД остаётся высоким','На ДВИ возможен эффект просвечивания Т2','Очаг гиперинтенсивен на Т2 и ДВИ без снижения ИКД, с периферическим узелковым усилением','Признаки гемангиомы без истинного ограничения диффузии','mucin-shine','т2 дви заполнение'],
 giant:['Гигантская гемангиома','Крупный очаг в левой доле','Прерывистое периферическое усиление','Центр может заполниться не полностью','В S II–III объёмное образование с периферическими узелками контрастирования и центрипетальным заполнением','Наиболее вероятна гигантская гемангиома','sclerosed','артерия заполнение'],
 sclerosed:['Гиалинизация гемангиомы','Уменьшение очага за шесть лет','Сравните с исходным усилением','Фиброз меняет типичную картину','Размер ранее выявленного образования уменьшился с 17 до 8 см, характер усиления изменился','Динамика согласуется с гиалинизацией гемангиомы','giant','динамика'],
 'fnh-hbp':['Фокальная нодулярная гиперплазия · ФНГ','Неободковое артериальное усиление','Рубец и удержание в гепатобилиарную фазу','Аденома тоже может удерживать контраст','Очаг с центральным рубцом и артериальным гиперусилением без вымывания, с накоплением в гепатобилиарную фазу','МР-картина наиболее характерна для ФНГ','adenoma-hbp','артерия удержание'],
 'fnh-vessels':['ФНГ и сосудистый пул','Яркое артериальное усиление','Портально сигнал ниже сосудов','Усиление в одной фазе неспецифично','Умеренно гиперинтенсивный на Т2 узел активно усиливается в артериальную фазу, в портальную фазу уступает по сигналу сосудам','В представленном примере вероятна ФНГ','hemangioma','артерия'],
 adenomas:['Множественные аденомы','Множественные гиперваскулярные узлы','Сопоставьте Т2 и гепатобилиарную фазу','Дефект накопления неспецифичен','Множественные Т2-гиперинтенсивные узлы с артериальным усилением и дефектами накопления в гепатобилиарную фазу','В дифференциальном ряду гепатоцеллюлярные аденомы','fnh-hbp','артерия т2 дефект'],
 inflammatory:['Воспалительная аденома','Падение сигнала в противофазе','Оцените жир и динамику усиления','Подтип по одной серии не установить','В узле снижен сигнал в противофазе, отмечается артериальное усиление','Возможна гепатоцеллюлярная аденома. Подтип требует подтверждения','fnh-hbp','артерия жир'],
 hcc:['Гепатоцеллюлярный рак · ГЦР','Неободковое артериальное гиперусиление','Портальное вымывание и капсула','Для категории нужны риск и размер','Узел с неободковым артериальным гиперусилением, непериферическим вымыванием в портальную фазу и капсулоподобным ободком','Паттерн подозрителен на ГЦР. Категорию без размеров и анамнеза не присваиваем','icc','артерия вымывание'],
 nodule:['ГЦР · узел в узле','Гиперваскулярный участок внутри узла','Портального вымывания нет','Поздний дефект не равен вымыванию','Артериальное усиление без явного портального вымывания, неоднородный сигнал в гепатобилиарную фазу','Подозрительный гепатоцеллюлярный узел. Требуется оценка риска ГЦР','hcc','артерия дефект'],
 icc:['Внутрипечёночная холангиокарцинома','Артериальный ободок','Отсроченное усиление центра','Ободок не является типичным признаком ГЦР','Периферическое кольцевидное усиление сменяется прогрессирующим усилением центральных отделов','Злокачественный паттерн, возможна внутрипечёночная холангиокарцинома','hcc','артерия ободок мишень'],
 metastasis:['Колоректальные метастазы','Некроз и усиливающийся край','Сравните периферию и центр на ИКД','Жидкостный центр может имитировать кисту','Т2-гиперинтенсивные очаги с периферическим усилением и мишеневидной структурой на карте ИКД','При известной первичной опухоли вероятно метастатическое поражение','abscess','ободок мишень дви т2'],
 mucinous:['Муцинозный метастаз','Очень высокий сигнал на Т2','Оцените непрерывность усиливающегося края','Прогрессирующее усиление бывает и при метастазах','Очаг с резко повышенным сигналом на Т2, периферическим артериальным и дальнейшим прогрессивным усилением','При соответствующем онкоанамнезе следует исключить муцинозный метастаз','hemangioma','артерия т2 заполнение'],
 'mucin-shine':['Муцинозный метастаз на ДВИ','Высокий сигнал на Т2 и ДВИ','Истинного снижения ИКД нет','Высокий ИКД не исключает метастаз','Очаг гиперинтенсивен на Т2 и ДВИ, без снижения ИКД, с периферическим усилением','С учётом онкоанамнеза возможен муцинозный метастаз','hemangioma-dwi','т2 дви'],
 abscess:['Послеоперационный абсцесс','Полость с ограничением диффузии','Сверьте с клиникой инфекции и сроком операции','Опухоль также может снижать ИКД','В зоне вмешательства Т2-гиперинтенсивное образование с высоким сигналом на ДВИ и низким ИКД','При клинических признаках инфекции вероятен абсцесс','residual','дви т2 операция'],
 residual:['Остаточная опухоль','Сниженный ИКД после операции','Проверьте жизнеспособную ткань на контрастных сериях','По ДВИ трудно отличить от абсцесса','В области вмешательства сохраняется участок высокого сигнала на Т2 и ДВИ со сниженным ИКД','Необходимо исключить остаточную опухоль, сопоставить с данными операции и контрастирования','abscess','дви т2 операция'],
 motion:['Дыхательные артефакты','Смазаны артериальные субфазы','Оцените резкость контуров сосудов','Нельзя уверенно отрицать гиперусиление','Выраженные дыхательные артефакты во всех представленных артериальных субфазах','Достоверно оценить артериальное усиление невозможно','hcc','артерия качество'],
 fistula:['Сосудистая фистула','Гиперваскулярный фокус у сосудов','Проследите связь ветвей','Сосудистое сообщение имитирует узел','Фокус артериального усиления расположен между артериальной и портальной ветвями','Возможное артериопортальное сообщение. Сопоставить с допплерографией','fnh-vessels','артерия'],
 aml:['Ангиомиолипома','Макроскопический жир','Сверьте Т2 с жироподавлением и без него','Жир не определяет гистологию','Сигнал значительной части образования снижается на серии с подавлением жира','Жиросодержащее образование, возможна ангиомиолипома','inflammatory','жир'],
 ehe:['Эпителиоидная гемангиоэндотелиома','Мишень и втяжение капсулы','Слабое прогрессивное усиление','Ретракция встречается и при других опухолях','Субкапсулярное образование слоистой структуры с ретракцией капсулы и постепенным усилением','Подозрение на злокачественное образование. Тип требует верификации','icc','мишень'],
 cyst:['Простая киста','Однородная жидкость','Стенка без солидного узла','В данном примере усиление оценено на КТ','Округлая однородная полость с высоким сигналом на Т2. На представленной КТ контрастирования нет','Признаки простой кисты','blood-cyst','т2 киста'],
 'blood-cyst':['Геморрагическая киста','Высокий сигнал на нативной Т1','На субтракции усиления нет','Проверьте совмещение серий','Содержимое яркое на нативной Т1 с подавлением жира и неоднородное на Т2, без усиления на субтракции','Вероятна киста с геморрагическим содержимым','mcn','киста т1'],
 mcn:['Муцинозная кистозная неоплазия','Кистозное образование с перегородками','Септы и капсула усиливаются','По перегородкам не судят об инвазии','Многокамерное образование с контрастированием стенки и внутренних перегородок','Следует исключить муцинозную кистозную неоплазию печени','hydatid','киста перегородки'],
 hydatid:['Эхинококковая киста','Дочерние кисты','Сопоставьте Т2 и КТ стенки','Многокамерность сама по себе неспецифична','Внутри кистозного образования визуализируются дочерние пузыри','МР-картина подозрительна на кистозный эхинококкоз','mcn','киста т2'],
 fnh:['ФНГ с удержанием контраста','Артериальное усиление','Накопление в гепатобилиарную фазу','Удержание встречается и при аденоме','Узел активно усиливается в артериальную фазу и удерживает гадоксетат в гепатобилиарную','Наиболее вероятна ФНГ','adenoma-hbp','артерия удержание'],
 'adenoma-hbp':['Аденома с удержанием контраста','Неоднородное слабое удержание','Оцените структуру узла на Т2','Накопление не доказывает ФНГ','В гепатобилиарную фазу определяется неоднородное слабое удержание гадоксетата в узле','В дифференциальном ряду аденома и ФНГ','fnh','удержание'],
 'fat-sparing':['Стеатоз · сохранённая паренхима','В противофазе темнеет фон','В S IV сигнал сохранён','Относительно яркий участок имитирует узел','В противофазе сигнал печени диффузно снижается, за исключением участка в S IV','Стеатоз с локально сохранённой паренхимой','fnh','жир'],
 cirrhosis:['Цирроз · регенераторные узлы','Множественные узлы на фоне цирроза','Оцените подозрительные узлы по фазам','Одной гепатобилиарной фазы недостаточно','На фоне цирротической перестройки определяются множественные гиперинтенсивные узлы в гепатобилиарную фазу','Вероятны регенераторные узлы. Для оценки отдельных очагов нужны динамические серии','hcc-dynamic','удержание цирроз'],
 'hcc-dynamic':['ГЦР с удержанием контраста','Артериальное усиление на фоне цирроза','Проверьте портальное вымывание','Удержание гадоксетата не исключает ГЦР','Узел с артериальным гиперусилением и портальным вымыванием, без явного дефекта в гепатобилиарную фазу','На фоне цирроза картина подозрительна на ГЦР','fnh','артерия вымывание удержание цирроз'],
 'icc-hbp':['Холангиокарцинома · мишень','Тёмная периферия в гепатобилиарную фазу','Центр удерживает контраст','Мишень не определяет тип опухоли','Определяется мишеневидное образование с центральным удержанием контраста и гипоинтенсивной периферией','Подозрение на злокачественное образование, в том числе холангиокарциному','icc','мишень']
};
// The source panel boundaries stay intact. Each tuple is a zoom origin in % and scale.
// A null entry preserves a close crop, distributed disease or a whole comparison field.
const focus={
 hemangioma:[[12,57,1.58],[11,66,1.67],[12,64,1.65],[15,43,1.55]],
 'hemangioma-dwi':[[11,46,1.52],[10,51,1.55],[12,51,1.53],[13,47,1.55],[12,49,1.6],[13,47,1.58]],
 giant:[null,null,null,null],sclerosed:[[55,32,1.6],[54,33,1.62],[55,32,1.59],[55,33,1.61]],
 'fnh-hbp':[[0,38,1.27],[0,41,1.22],[0,37,1.36],null,null,null,[1,39,1.49]],
 'fnh-vessels':[[12,94,1.75],[13,94,1.73],[12,94,1.71],null,null,null],
 adenomas:[null,null,null,null,null,null],inflammatory:[null,null,null,[41,8,1.46],[41,9,1.48],[40,10,1.43],[38,12,1.41],[40,11,1.43],[39,13,1.45]],
 hcc:[[0,86,2.1],[0,87,2.08]],nodule:[[26,0,1.95],[26,1,1.97],[27,1,1.94],[25,0,1.93]],
 icc:[[44,0,1.37],[45,3,1.41],[45,2,1.39],[45,2,1.4]],
 metastasis:[[5,40,1.44],[5,40,1.42],[6,41,1.4],[5,41,1.45],[6,42,1.44],[4,43,1.43]],
 mucinous:[[1,20,1.96],[2,19,1.93],[0,10,1.98],[0,12,1.99],[1,13,1.95],[0,13,1.96]],
 'mucin-shine':[null,[0,88,1.41],[0,86,1.45],[0,87,1.43],[0,91,1.49],[0,96,1.42],[0,93,1.44],[0,87,1.45],[0,88,1.43],[0,86,1.44]],
 abscess:[[23,65,1.66],[23,65,1.68],[0,40,1.47],[0,42,1.49]],
 residual:[[28,81,1.64],[28,79,1.67],[7,84,1.7],[8,84,1.69]],
 motion:[null,null,null],fistula:[[0,13,1.79],[0,14,1.78],[0,14,1.75],null,null],
 aml:[null,[60,53,1.51],[60,51,1.54],[60,50,1.52],[59,51,1.53],[58,52,1.54]],
 ehe:[[0,50,1.4],[0,51,1.41],[0,45,1.37],[0,46,1.38],[0,47,1.36],[0,46,1.35]],
 cyst:[null,[49,50,1.62],[26,41,1.38],[43,54,1.39]],
 'blood-cyst':[[0,41,1.29],[0,43,1.32],[0,40,1.31],[0,44,1.33]],
 mcn:[[47,37,1.25],[43,40,1.26],[45,39,1.23],[44,41,1.24]],
 hydatid:[null,null,null,null],
 fnh:[[12,50,1.74],[13,50,1.72],[12,53,1.73],[14,52,1.75],[15,53,1.76]],
 'adenoma-hbp':[[20,29,1.63],[19,27,1.61],[18,28,1.65],[19,28,1.64],[18,29,1.62]],
 'fat-sparing':[null,null,null],cirrhosis:[null],
 'hcc-dynamic':[[65,0,1.69],[64,0,1.68],[66,0,1.65]],'icc-hbp':[[52,31,1.16],[51,30,1.17]]
};
const diffuseCases=[...diffuseData.local,...diffuseData.spread];
const diffuseURL=id=>'diffuse-liver.html?focus252='+id+'&tab252='+(diffuseData.local.some(f=>f.id===id)?'local':'spread');
const menuOnly=new Set(['fnh','adenoma-hbp','fat-sparing','cirrhosis','hcc-dynamic','icc-hbp']);
const route=id=>menuOnly.has(id)?'liver.html#case-'+id:'liver-lesions.html?case252='+id+'&tab252=cases';
const by=id=>document.getElementById(id);
function el(tag,text,cls){
 const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;
}
function btn(text,click){const b=el('button',text);b.type='button';b.onclick=click;return b}
function link(text,url){const a=el('a',text);a.href=url;return a}
function read(key,fallback){try{return JSON.parse(sessionStorage.getItem('hep2:'+key))??fallback}catch{return fallback}}
function save(key,v){try{sessionStorage.setItem('hep2:'+key,JSON.stringify(v))}catch{}}
function brief(items){
 const box=el('div','','hepBrief');
 items.forEach((v,i)=>{const p=el('div');p.append(el('b',['Признак ','Отличие ','Ловушка '][i]),v);box.append(p)});
 return box;
}
function copy(label,text){
 const box=el('div','','hepCopy'),status=el('span'),field=el('textarea');
 field.hidden=true;field.readOnly=true;field.value=text;field.setAttribute('aria-label',label);
 status.setAttribute('role','status');
 box.append(btn(label,async()=>{
  try{await navigator.clipboard.writeText(text);status.textContent='Скопировано'}
  catch{field.hidden=false;field.focus();field.select()}
 }),status,field);
 return box;
}
function report(id){
 const box=el('section','','hepReport'),row=rows[id];
 for(const [index,name] of [[4,'Описание'],[5,'Заключение']]){
  const p=el('p',row[index]+'.',index===4?'hepDesc':'hepConclusion');
  p.prepend(el('b',name+' · учебный пример. '));
  box.append(p,copy('Скопировать '+name.toLowerCase(),p.textContent));
 }
 return box;
}
function resize(frame,profile,full){
 const [w,h]=frame.style.aspectRatio.split('/').map(Number);
 const box=frame.parentElement;
 if(!box.clientWidth||!h)return;
 const scale=Math.min(box.clientWidth/w,box.clientHeight/h);
 frame.style.width=w*scale+'px';frame.style.height=h*scale+'px';
 const [x,y,z]=profile||[50,50,1];
 frame.style.transformOrigin=x+'% '+y+'%';
 frame.style.transform='scale('+(full?1:z)+')';
}
function mount(card,id,figures,indices,menu=false){
 const row=rows[id],peer=row[6],key=(menu?'menu:':'case:')+id;
 const reference=({hemangioma:'metastasis',metastasis:'hemangioma'})[id]||peer;
 if(!menu){
  bindViewer221(card,id,{title:row[0],description:row[4],conclusion:row[5],notice:'Учебный пример по выбранному наблюдению.'});
  const offer=fromGallery(comparisonFrames['liver-lesions'][reference],row[2],row[3]);
  if(offer.frame&&reference==='metastasis')offer.frame.zoom=[.37,.47,1.35];
  diagnostic(card,{...offer,noPair:['giant','sclerosed'].includes(id),caseId:id,sign:row[1],peerSign:rows[reference]?.[1]});
 }
 const header=card.querySelector('h2,h3');
 const gallery=menu?el('div'):card.querySelector('.g283gallery');
 if(menu){header.after(gallery);gallery.append(...figures)}
 gallery.classList.add('hepGallery');card.classList.add('hepCard');
 const notes=brief(row.slice(1,4)),nav=el('nav','','hepNav'),bar=el('div','','hepBar');
 const compare=el('div','','hepCompare'),r=report(id);
 const same=id==='giant'||id==='sclerosed';
 compare.append(link((same?'Динамика · ':'С чем перепутать? · ')+rows[peer][0],route(peer)),el('small',(same?'Тот же пациент':'Другой пример')+' · '+rows[peer][1]));
 if(['hcc','nodule','icc','hcc-dynamic','icc-hbp','cirrhosis'].includes(id)){
  compare.append(link('Когда применим LI-RADS','liver.html#li-rads'));
 }
 if(!menu){
  const classification=figures[0].querySelector('.g283stage')?.textContent;
  if(classification)r.append(el('small',classification));
  compare.querySelector('a').addEventListener('click',()=>{
   if(!location.href.includes(route(id)))history.replaceState(history.state,'',route(id));
  });
 }
 const entry=catalog.find(e=>e.url===route(id));
 if(entry){compare.append(favoriteButton(entry));if(!menu&&!by('cases').hidden)rememberCase(entry.id)}
 const goto=n=>()=>{revealReview(n);n.scrollIntoView({block:'center'})};
 nav.append(btn('Снимки',()=>card.scrollIntoView()),btn('Отличия',goto(compare)),btn('Описание и заключение',goto(r)));
 header.after(notes,nav);gallery.after(bar,compare);card.append(r);
 const initial={inflammatory:3,'mucin-shine':4,aml:1,cyst:1,hydatid:2}[id]||0;
 let i=read(key,menu?0:initial),full=false,pin=null,other=null;
 if(!figures[i])i=0;
 const label=el('div','','hepSeries'),caption=el('div','','hepCaption');
 const frames=figures.map(f=>f.querySelector('.g283frame,.liver-frame'));
 const current=()=>focus[id][indices[i]];
 const fit=()=>resize(frames[i],current(),full);
 const count=el('span'),toggle=btn('Весь кадр',()=>{full=!full;paint()});
 const pick=btn('Фаза А',()=>{
  if(pin===null){pin=i;other=(i+1)%figures.length;step(1)}
  else if(pin===i){i=other;full=false;paint()}
  else{other=i;i=pin;full=false;paint()}
 });
 const reset=btn('Сброс фазы',()=>{pin=null;other=null;paint()});
 const step=d=>{i=(i+d+figures.length)%figures.length;full=false;paint()};
 if(figures.length>1)bar.append(btn('‹',()=>step(-1)),count,btn('›',()=>step(1)),pick,reset);
 bar.append(toggle,btn('Подпись',()=>{caption.hidden=!caption.hidden}));
 caption.hidden=true;
 gallery.before(label);bar.after(caption);
 const plate=card.querySelector(':scope > .abdominal-case-diagram,:scope > .case-scheme');
 if(plate)plate.after(compare);
 foldCase(card,plate||caption,following(plate||caption),id);
 function paint(){
  figures.forEach((f,j)=>f.hidden=j!==i);
  const f=figures[i];
  if(!f.closest('[hidden]'))f.querySelector('img').loading='eager';
  label.textContent=f.querySelector('.g283band span,figcaption').textContent;
  caption.textContent=menu?row[4]:f.querySelector('figcaption').textContent;
  toggle.hidden=!current();toggle.textContent=full?'Приблизить область':'Весь кадр';
  count.textContent=(i+1)+'/'+figures.length;
  pick.textContent=pin===null?'Фаза А':pin===i?'К Б · '+(other+1):'К А · '+(pin+1);
  reset.hidden=pin===null;

  fit();save(key,i);
 }
 paint();
 const observer=new ResizeObserver(fit);observer.observe(gallery);
 return ()=>observer.disconnect();
}

function navigatorHome(){
 const labels={артерия:'Артериальное усиление',т2:'Яркий Т2',дви:'Яркая ДВИ',ободок:'Ободок',киста:'Киста',жир:'Жир',вымывание:'Вымывание',удержание:'Удержание в ГБФ',дефект:'Дефект в ГБФ',мишень:'Мишень',заполнение:'Заполнение к центру',операция:'После операции',цирроз:'Цирроз',т1:'Яркий Т1',перегородки:'Перегородки',качество:'Артефакты',динамика:'Динамика'};
 const home=el('div','','hepHome'),input=el('input'),panel=el('div','','hepFilters'),list=el('div','','hepList');
 const initial={term:'',tags:[],more:false,closed:false,once:false};
 const state=read('finder',initial);
 input.type='search';input.placeholder='Гемангиома, ФНГ, ГЦР, LI-RADS…';input.value=state.term;
 input.setAttribute('aria-label','Поиск по печени');
 home.append(input,panel,list);by('liver-sections').before(home);
 const normalize=s=>s.toLowerCase().replaceAll('ё','е').replace(/т2/g,'t2').replace(/дви/g,'dwi');
 const aliases={hemangioma:'гемангиома hemangioma',hcc:'гепатоцеллюлярная карцинома гцр hcc',icc:'холангиокарцинома хк', 'fnh-hbp':'фнг фнх фокальная узловая гиперплазия fnh', 'fat-sparing':'стеатоз жировой гепатоз',aml:'амл'};
 function draw(){
  panel.replaceChildren();list.replaceChildren();
  const q=normalize(input.value.trim()),{tags}=state;state.term=input.value;
  const exact=[],partial=[];
  for(const [id,row] of Object.entries(rows)){
   const words=normalize([row[0],aliases[id]||'',...row.slice(1,4),row[7]].join(' '));
   if(q&&!q.split(/\s+/).every(t=>words.includes(t)))continue;
   const match=tags.filter(t=>row[7].split(' ').includes(t));
   const a=link(row[0],route(id));
   if(match.length===tags.length)exact.push(a);
   else if(match.length){a.append(el('small',match.map(t=>labels[t]).join(' · ')));partial.push(a)}
  }
  if(q&&!tags.length){
   if(/li.?rads|ли.?радс|lr-/.test(q))exact.unshift(link('Применимость LI-RADS и категории','liver.html#li-rads'));
   for(const item of diffuseCases){
    const words=normalize(item.label+' '+item.good+' '+item.id);
    if(q.split(/\s+/).every(t=>words.includes(t)))exact.push(link(item.label,diffuseURL(item.id)));
   }
  }
  if(state.closed)panel.append(btn(tags.map(t=>labels[t]).join(' · ')+' — изменить',()=>{state.closed=false;draw()}));
  else{
   for(const [j,t] of Object.keys(labels).entries()){
    const on=tags.includes(t);
    if(!on&&!state.more&&j>=6)continue;
    const b=btn(labels[t],()=>{
     if(on)tags.splice(tags.indexOf(t),1);else tags.push(t);
     if(!on&&!state.once&&tags.length===3&&Object.values(rows).some(r=>tags.every(k=>r[7].split(' ').includes(k))))state.closed=state.once=true;
     draw();
    });
    b.setAttribute('aria-pressed',String(on));panel.append(b);
   }
   panel.append(btn(state.more?'Свернуть':'Ещё признаки',()=>{state.more=!state.more;draw()}));
  }
  if(q||tags.length){
   panel.append(btn('Сбросить',()=>{input.value='';Object.assign(state,{tags:[],closed:false,more:false,once:false});draw()}));
   list.append(el('b',exact.length?'Совпадения · '+exact.length:'Нет полного совпадения'),...exact);
   if(partial.length){
    const d=el('details');d.append(el('summary','Часть признаков · '+partial.length),...partial);list.append(d);
   }
  }
  save('finder',state);
 }
 input.oninput=draw;draw();
}
function menuWork(galleries,comparisons){
 for(const [group,items] of Object.entries(galleries)){
  const cards=by(group+'-cases').querySelectorAll('.liver-case');
  items.forEach((item,j)=>{
   const card=cards[j],id=card.id?card.id.slice(5):new URL(item.details,location.href).searchParams.get('case252');
   const more=card.querySelector('details');
   if(more){more.open=true;more.dispatchEvent(new Event('toggle'))}
   const figures=[...card.querySelectorAll('figure')].filter(f=>f.querySelector('.liver-image'));
   mount(card,id,figures,id==='cyst'?[1,3]:figures.map((_,k)=>k),true);
   more?.remove();
  });
 }
 for(const [key,,,sides] of comparisons){
  const pair=by(key).querySelector('.liver-pair');
  const controls=el('div','','hepSides');
  controls.setAttribute('role','group');controls.setAttribute('aria-label','Переключить пример');
  const items=Array.from(pair.children);
  function choose(index){
   items.forEach((side,i)=>{
    side.classList.toggle('hepSelected',index===i);
    controls.children[i].setAttribute('aria-pressed',String(index===i));
   });
  }
  items.forEach((side,i)=>{
   const label=side.querySelector('h3').textContent.trim();
   controls.append(btn(label,()=>{choose(i);save('comparison:'+key,i)}));
  });
  const selected=read('comparison:'+key,0);
  choose(Number.isInteger(selected)&&items[selected]?selected:0);
  pair.before(controls);
  sides.forEach(([item,...indices],j)=>{
   const url=new URL(item.details,location.href),id=url.searchParams.get('case252')||url.hash.slice(6);
   const side=pair.children[j];
   side.querySelector('h3').after(brief(rows[id].slice(1,4)));
   side.querySelectorAll('.liver-image').forEach((box,k)=>{
    const frame=box.firstElementChild;
    const idx=indices[k];
    const profile=item.file.endsWith('hemangioma-t2.jpg')?(j?[[48,44,1.52],[46,34,1.33]][idx]:null):focus[id][({cyst:[1,3],abscess:[0,2,3],mucinous:[1,3,4,5]})[id]?.[idx]??idx];
    box.classList.add('hepWindow');
    let full=false;
    const fit=()=>resize(frame,profile,full);
    new ResizeObserver(fit).observe(box);
    if(profile){
     const toggle=btn('Весь кадр',()=>{full=!full;toggle.textContent=full?'Приблизить область':'Весь кадр';fit()});
     box.after(toggle);
    }
   });
  });
 }
 navigatorHome();
}
function detailed(){
 const card=by('realCase');
 let disconnect;
 function update(){
  disconnect?.();
  const figures=[...card.querySelectorAll('.g283panel')];
  if(!figures.length)return;
  disconnect=mount(card,card.dataset.case,figures,figures.map((_,i)=>i));
  const p=new URLSearchParams(location.search);
  if(p.get('case252')===card.dataset.case&&!location.hash)requestAnimationFrame(()=>card.scrollIntoView());
 }
 update();
 new MutationObserver(()=>{
  if(!card.querySelector('.hepNav'))update();
 }).observe(card,{childList:true});
}
if(by('liver-sections')){
 const {galleries,comparisons}=await import('./liver-menu-data.js');
 menuWork(galleries,comparisons);
 if(location.hash)requestAnimationFrame(()=>by(location.hash.slice(1))?.scrollIntoView());
}
if(by('realCase'))detailed();

// Hypothetical reporting examples, independent of gallery patients.
const diffuseExamples={
 'ld-fat':['В противофазе сигнал паренхимы диффузно снижается.','Признаки стеатоза печени без количественной оценки.','ld-iron'],
 'ld-focal':['На фоне стеатоза участок сохраняет сигнал в противофазе, сосуды проходят без смещения.','Вероятен участок сохранённой паренхимы на фоне стеатоза.','ld-fat'],
 'ld-iron':['Сигнал печени быстро снижается при увеличении времени эхо.','Возможна перегрузка железом. Количественная оценка требует валидированной калибровки.','ld-fat'],
 'ld-cirrhosis':['Контур печени узловатый, пропорции долей изменены.','Морфологические признаки цирротической перестройки.','ld-portal'],
 'ld-mre':['На валидных участках карты жёсткость паренхимы повышена.','Повышение жёсткости неспецифично. Необходимо учитывать застой и воспаление.','ld-congestion'],
 'ld-portal':['Определяются портосистемные коллатерали, селезёнка увеличена.','Признаки портальной гипертензии.','ld-pvt'],
 'ld-pvt':['В просвете воротной вены сохраняется дефект заполнения без достоверного внутреннего усиления.','Признаки тромбоза воротной вены. Убедительного опухолевого компонента не выявлено.','ld-portal'],
 'ld-budd':['Печёночные вены сегментарно не контрастируются, видны внутрипечёночные венозные коллатерали.','Признаки нарушения венозного оттока. Следует исключить синдром Бадда — Киари.','ld-congestion'],
 'ld-congestion':['Печёночные вены и нижняя полая вена расширены, контрастирование печени неоднородное.','Возможны застойные изменения печени. Сопоставить с данными о функции правых отделов сердца.','ld-budd']
};
const diffuse={
 'ld-fat':['Диффузное падение сигнала в противофазе','Для количества жира нужна карта PDFF','По двум эхо процент не определяют','fat-sparing',0],
 'ld-focal':['Географический участок иного сигнала','Что теряет сигнал, фон или сам участок?','Проверьте смещение сосудов','fat-sparing',0],
 'ld-iron':['Ускоренное падение сигнала с ростом времени эхо','Для оценки железа нужна калиброванная методика','Стеатоз может искажать двухэховую оценку',null,2],
 'ld-cirrhosis':['Неровный контур и перераспределение объёма','Проверьте коллатерали и селезёнку','Ровный контур не исключает ранний фиброз','cirrhosis',3],
 'ld-mre':['Повышенная жёсткость ткани','Проверьте карту доверия и зоны измерения','Застой и воспаление повышают жёсткость',null,5],
 'ld-portal':['Портосистемные коллатерали','Оцените проходимость воротной вены','Диаметр вены сам по себе недостаточен',null,3],
 'ld-pvt':['Дефект заполнения воротной вены','Ищите усиление ткани внутри дефекта','Исключите артефакт смешения крови',null,4],
 'ld-budd':['Нарушение оттока по печёночным венам','Проверьте нижнюю полую вену и коллатерали','Неоднородная перфузия неспецифична',null,5],
 'ld-congestion':['Расширение печёночных вен','Сопоставьте с состоянием правых отделов сердца','Застой влияет на эластографию',null,5]
};
if(document.body.dataset.module==='diffuse-liver'){
 const data=diffuseData;
 for(const group of ['local','spread']){
  const box=el('div','','hepDiffuse');
  document.querySelector('[data-figure="'+group+'"]').before(box);
  function show(){
   const selected=document.querySelector('[data-choices="'+group+'"] [aria-pressed=true]');
   if(!selected)return;
   const id=selected.dataset.feature,d=diffuse[id];
   const [desc,impression,peer]=diffuseExamples[id];
   box.replaceChildren(el('strong',selected.textContent),brief(d.slice(0,3)));
   if(d[3]){const a=link('МР-пример · '+rows[d[3]][0],route(d[3]));a.className='hepRef';box.append(a)}
   else box.append(el('small','Учебная схема. Реальный кадр для этой темы не представлен.'));
   const aside=el('details'),words=el('div','','hepReport');
   aside.append(el('summary','Описание и заключение'),words);
   for(const [kind,text] of [['Описание',desc],['Заключение',impression]]){
    const p=el('p',kind+' · учебный пример. '+text);
    words.append(p,copy('Скопировать '+kind.toLowerCase(),p.textContent));
   }
   const related=link('Сопоставить · '+diffuseCases.find(f=>f.id===peer).label,diffuseURL(peer));
   related.className='hepRef';box.append(related,aside);
   box.append(btn('Формулировка · '+data.reports[d[4]][0],()=>{
    document.querySelector('[data-tab="report"]').click();
    by('reportCards').children[d[4]]?.scrollIntoView({block:'center'});
   }));
  }
  new MutationObserver(show).observe(document.querySelector('[data-choices="'+group+'"]'),{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  show();
 }
}
if(document.body.dataset.module==='diffuse-liver'){
 const expand=()=>document.querySelectorAll('details.essence260-detail').forEach(d=>{if(d.querySelector('[data-choices]'))d.open=true});
 const deep=()=>{
  expand();
  const id=new URLSearchParams(location.search).get('focus252');
  if(!Object.hasOwn(diffuse,id))return;
  const target=document.querySelector('[data-feature="'+id+'"]');
  target?.click();
  target?.closest('section')?.querySelector('.hepDiffuse')?.scrollIntoView();
 };
 if(document.readyState==='complete')deep();else window.addEventListener('load',deep,{once:true});
}
