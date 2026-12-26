import {findingDestination,findingComparison,addFindingCue,matchFindings,noCombination} from './finding-search.js';
import {ankleHits} from './ankle-menu.js';
import {breastHits} from './breast-quick.js';
import {brainHits} from './brain-quick.js';
import {orbitHits} from './orbit-quick.js';
import {pelvicHits} from './pelvis-quick.js';
import {wristHits} from './wrist-quick.js';
import {shoulderHits} from './shoulder-quick.js';
import {kneeHits} from './knee-quick.js';
import {catalog} from './search252-catalog.js';
import {prepare,search,normalize,clinicalQueries,routesForQuery,directCases} from './search252-core.js';
import {getItems,resumeURL} from './personal252.js';
import {withMalePelvisOrigin} from './male-pelvis-navigation.js';
import {withFemalePelvisOrigin} from './female-pelvis-navigation.js';

const page=url=>url.split(/[?#]/)[0];
const text=(tag,label)=>{const n=document.createElement(tag);n.textContent=label;return n};
const canonical=s=>normalize(s).replace(/[тt]([12])/gu,'т$1').replace(/тфхк/g,'tfcc');
const css=`
body.menuPage .menuMain{padding-top:10px}
body.menuPage .regionHeading{margin-bottom:10px}
body.menuPage .regionHeading>img{width:58px;height:58px}
body.menuPage .sectionLine{margin:8px 0}
#cards .brainRow{min-height:57px;grid-template-columns:37px minmax(0,1fr) 13px;gap:8px;padding:7px 10px}
#cards .brainRow img{width:37px;height:37px}
#cards .brainRowDescription{white-space:normal;line-height:1.28}
#cards .sectionCard{min-height:76px;max-height:none;gap:9px;padding:8px 10px}
#cards .sectionCard>img{height:60px;width:60px;object-fit:contain}
#cards .sectionCard h3{display:block;font-size:15px;line-height:1.25;margin:3px 0;overflow:visible}
#cards .sectionCard p{display:block;overflow:visible;line-height:1.28}
.areaMatches:empty{display:none}
.areaMatches a[data-tear-choice]{flex:1 1 140px;min-width:0;padding:10px;font-weight:650}
.areaMatches strong{width:100%;color:#9fe0d6;overflow-wrap:anywhere;font-size:15px}
.areaShortcuts,.areaMatches{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0}
.areaShortcuts button,.areaMatches button,.areaMatches a{font:inherit;font-size:14px;min-height:44px;background:#172a38;color:#99e5d7;border:1px solid #335262;border-radius:12px;padding:8px 11px;text-align:left;cursor:pointer;text-decoration:none}
.areaShortcuts button[aria-pressed=true]{color:#10232d;background:#8ce4d6}
.areaMatches a{display:block;width:100%;box-sizing:border-box;overflow-wrap:anywhere;color:#e3edf6}
.areaMatches small{color:#acbdcd;font-size:12px;margin-left:6px}
.areaMatches button{width:100%;text-align:center}
`;
export function regionalSearch(region,items,input,host){
 const names=new Set(items.map(i=>page(i.url)).filter(p=>p!=='region.html'&&!/^bone-(marrow|lesions)/.test(p)));
 const pelvis=/^(male|female)-pelvis$/.test(region.id);
 const scope=e=>e.kind!=='Область'&&page(e.url)!=='region.html'&&
   (e.area===region.name||names.has(page(e.url))&&(!pelvis||!e.area||['pelvis','Малый таз'].includes(e.area)||e.area==='Брюшная полость · Малый таз'));
 const entries=catalog.filter(scope);
 const href=url=>region.id==='male-pelvis'?withMalePelvisOrigin(url):region.id==='female-pelvis'?withFemalePelvisOrigin(url):url;
 const list=document.createElement('section'),bar=document.createElement('nav'),style=text('style',css);
 bar.className='areaShortcuts';bar.setAttribute('aria-label','Быстрый доступ в области');
 list.className='areaMatches';list.setAttribute('aria-label','Прямые переходы');
 document.head.append(style);
 const line=host.previousElementSibling;
 line.before(bar,list);
 const controls=new Map();
 let mode='',limit=8,index;
 const key='areaQuick:'+region.id;
 try{const state=JSON.parse(sessionStorage.getItem(key)||'{}');mode=state.mode||'';limit=state.limit||8}catch{}
 function remember(){try{sessionStorage.setItem(key,JSON.stringify({mode,limit}))}catch{}}
 function add(id,label){
   const b=text('button',label);b.type='button';controls.set(id,b);bar.append(b);
   b.onclick=()=>{mode=mode===id?'':id;limit=8;input.value='';input.dispatchEvent(new Event('input'))};
 }
 add('favorites','★ Избранное');add('recent',document.body.classList.contains('compactRegion18')?'Недавние здесь':'Последние 5');
 const clear=text('button','Очистить');clear.type='button';bar.append(clear);
 clear.onclick=()=>{input.value='';mode='';input.dispatchEvent(new Event('input'));input.focus()};
 input.addEventListener('input',e=>{if(e.isTrusted||input.value){mode='';limit=8}});
 function render(){
   const query=canonical(input.value);
   if(query)mode='';
   list.replaceChildren();clear.hidden=!query&&!mode;
   for(const [k,b] of controls)b.setAttribute('aria-pressed',String(k===mode));
   remember();
   if(!query&&!mode)return;
   let results;
   if(mode){
     results=getItems(mode).filter(scope).map(e=>({...e,url:resumeURL(e)}));
     if(mode==='recent')results=results.slice(0,5);
   }else{
     const combination=matchFindings(input.value,region.id);
     if(combination.explicit||combination.rows.length){
       document.getElementById('noModules').hidden=true;
       const compare=findingComparison(combination.rows);
       list.append(text(compare?'strong':'small',compare||(combination.rows.length?'Темы для сопоставления':(combination.prompt||noCombination))));
       for(const item of combination.rows){
         const a=text('a',item.title);a.href=href(findingDestination(item,item.signs||combination.signs));
         if(!compare)a.append(text('small',item.kind));
         else a.dataset.tearChoice='';
         addFindingCue(a,item.cue);list.append(a);
       }
       return;
     }
     index??=prepare(entries.map(e=>({...e,text:canonical([e.title,...(e.aliases||[])].join(' '))})));
     results=search(index,query);
     const lookup={breast:breastHits,brain:brainHits,orbits:orbitHits,wrist:wristHits,
       hip:hipHits,elbow:elbowHits,shoulder:shoulderHits,foot:ankleHits,knee:kneeHits}[region.id]||(pelvis?pelvicHits:null);
     if(region.id==='orbits')results=results.filter(e=>!e.url.startsWith('orbits-optic.html'));
     const exact=directCases(input.value,region.id);
     const related=lookup?clinicalQueries(input.value).flatMap(q=>lookup(q,region.id)):[];
     const routes=routesForQuery(input.value,region.id);
     const primary=region.id==='male-pelvis'&&/^свищи?$/.test(query)?exact.filter(r=>r.area==='male-pelvis'):[];
     results=routes[0]?.normalOnly?routes:[...primary,...routes,...exact,...related,...results];
     if(region.id==='elbow'){
       // Numeric aliases in the legacy search catalogue point to the same clinical examples.
       const aliases={'elbow-clinical.html?pattern252=12':'olecranon','elbow-clinical.html?pattern252=13':'biceps-bursa'};
       results=results.map(r=>aliases[r.url]?{...r,url:'elbow-clinical.html?pattern240='+aliases[r.url]}:r);
     }
   }
   const seen=new Set([...host.querySelectorAll('a[href]')].filter(a=>!a.closest('details:not([open])')).map(a=>a.getAttribute('href')));
   const direct=results.filter(e=>{
     // Filter before applying the return breadcrumb, which rewrites pelvisOrigin.
     if(region.id==='male-pelvis'&&/(?:[?&]pelvisOrigin=female(?:&|#|$)|#vaginal$)/.test(e.url))return false;
     const dest=href(e.url);if(!mode&&seen.has(dest))return false;seen.add(dest);return true});
   if(!direct.length){if(mode)list.append(text('small','В этом разделе пока нет сохранённых тем.'));return}
   if(query){
     document.getElementById('noModules').hidden=true;
     list.append(text('small','Прямые переходы · '+direct.length));
   }
   for(const item of direct.slice(0,limit)){
     const a=text('a',item.title);a.href=href(item.url);
     if(item.kind)a.append(text('small',item.kind));
     list.append(a);
   }
   if(direct.length>limit){
     const more=text('button','Ещё результаты · '+(direct.length-limit));more.type='button';
     more.onclick=()=>{limit+=12;render()};list.append(more);
   }
 }
 return render;
}

// Elbow home and regional search share the same clinical targets.
export const elbowFindings=[
 ['outside','Снаружи','Латеральная боль · сухожилие или связки?','боль снаружи латеральная латеральный надмыщелок эпикондилит теннисиста',[
  ['lateral','Тендинопатия разгибателей','разгибатели'],['lateral-partial','Частичный разрыв разгибателей','разгибатели'],
  ['lcl','Латеральные связки и ротационная нестабильность','lucl lcl plri заднелатеральная'],['normal','Норма · латеральный отдел']]],
 ['inside','Изнутри','Медиальная боль · сгибатели или связка?','боль изнутри медиальная медиальный надмыщелок эпикондилит гольфиста',[
  ['medial','Тендинопатия сгибателей','сгибатели'],['medial-partial','Частичный разрыв сгибателей','сгибатели'],
  ['ucl-partial','Передний пучок локтевой коллатеральной связки','ucl мкл частичный разрыв'],
  ['medial-apophysis','Апофиз медиального надмыщелка','апофизит отрыв локоть метателя'],['ucl-full','Полный разрыв локтевой коллатеральной связки','ucl мкл','Корональные PD FS и T1 · полный проксимальный разрыв'],
  ['valgus','Вальгусная перегрузка','импинджмент заднемедиальный','Аксиальные T1 и T2 · заднемедиальная перегрузка'],['medial-normal','Норма · медиальный отдел']]],
 ['front','Спереди','Спереди · бицепс и плечевая мышца','спереди передняя боль',[
  ['biceps-tend','Бицепс · тендинопатия','магический угол'],['brachialis','Плечевая мышца · норма и повреждение','брахиалис brachialis локтевая бугристость'],['biceps-partial','Бицепс · частичный разрыв','апоневроз lacertus fabs фабс'],['biceps-full','Бицепс · полный разрыв','ретракция'],
  ['biceps-elbow.html?from=elbow','Раздельное повреждение пучков','длинная короткая головка'],
  ['biceps-bursa','Двуглаволучевой бурсит','бурсит бицепса двуглаволучевая сумка бицепиторадиальный'],['elbow-mri.html#distal-biceps-anatomy','Анатомия дистального бицепса']]],
 ['back','Сзади','Сзади · трицепс или локтевая сумка?','сзади задняя боль локтевой отросток',[
  ['triceps-partial','Трицепс · частичный разрыв','трицепса'],['triceps-full','Трицепс · полный разрыв','трицепса'],['olecranon-stress','Апофиз локтевого отростка','стрессовое повреждение апофизит'],['olecranon','Локтевой бурсит','олекранон припухлость подкожная сумка локтевого отростка']]],
 ['injury','Травма','После травмы · что повреждено?','после травмы падение',[
  ['dislocation','Вывих и ужасная триада','головка лучевой кости'],['occult-fracture','Скрытый перелом или ушиб','отек костного мозга'],
  ['anteromedial-coronoid','Переднемедиальная фасетка венечного отростка','перелом'],['posttraumatic-instability','Посттравматическая нестабильность'],['traumatic-cartilage','Травматический дефект хряща']]],
 ['nerve','Нервы','Парестезии и денервация · уровень поражения','нерв невропатия нейропатия парестезии онемение',[
  ['cubital-tunnel','Локтевой нерв · кубитальный канал','мизинец'],['posterior-interosseous','Задний межкостный нерв','pin лучевой фрозе'],
  ['pronator-syndrome','Срединный нерв · синдром пронатора','круглый пронатор'],
  ['anconeus-epitrochlearis','Добавочная локтевая мышца','anconeus epitrochlearis'],['elbow-denervation','Денервация мышц','атрофия'],
  ['elbow-nerves.html','Обзор невропатий']]],
 ['bone','Кость и хрящ','Субхондральный очаг или блокада','кость хрящ головочка',[
  ['elbow-oa','Артроз локтя','остеофит импинджмент конфликт'],['elbow-marrow','Отёк или объёмная находка','костный мозг опухоль образование'],['capitellar-ocd','Рассекающий остеохондрит','ocd кенига'],['panner-disease','Болезнь Паннера','panner'],['loose-body','Свободное тело','блокада'],
  ['bone-marrow.html?from=elbow','Изменения костного мозга','отек'],['bone-lesions.html?from=elbow','Очаг в кости','образование']]],
 ['joint','Синовия','Выпот и изменения синовиальной оболочки','синовия выпот',[
  ['elbow-plica','Синовиальная складка','щелчок plica'],['synovitis-arthritis','Синовит и артрит'],['synovial-chondromatosis','Синовиальный хондроматоз','свободные тела'],
  ['tenosynovial-giant-cell-tumor','Теносиновиальная гигантоклеточная опухоль','tgct пвнс pvns гемосидерин'],['elbow-arthritis.html','Обзор артритов']]],
 ['atlas','Норма','Нормальная МР-анатомия','анатомия норма срезы',[
  ['elbow-mri.html','Норма на МРТ'],['elbow-mri.html#elbow-bursae','Сумки локтя на МРТ','сумка сумки трицепс бицепс межкостная двуглаволучевая']]]
].map(([key,title,head,terms,rows],i)=>({
 key,title,head,icon:[['#7ce0cb','#91beff','#f6c889','#edabce','#beafff','#ffda72'][i%6],[
 'M10 3v6l-4 5 3 7M14 3v7l-4 5 3 6M3 9v8',
 'M14 3v6l4 5-3 7M10 3v7l4 5-3 6M21 9v8',
 'M6 3q-3 10 5 13l9 5M11 3q-4 8 3 10l7 4M10 15l6 1',
 'M7 3v8q0 7 12 9M12 3v8l8 5M4 13l2 5 4 3',
 'M5 3l5 8-4 2 6 8M12 3l5 6-4 3 6 8M3 7l3 1M18 5l3-2',
 'M10 3v10l-6 7M14 3v10l6 7M12 16v5M14 10l6-5',
 'M9 5a3 3 0 1 0-4 4l10 10a3 3 0 1 0 4-4L9 5Z',
 'M12 2Q5 11 5 15a7 7 0 1 0 14 0Q19 11 12 2ZM9 15q0 3 3 3',
 'M3 8V3h5M16 3h5v5M21 16v5h-5M8 21H3v-5M7 12a5 5 0 1 0 10 0a5 5 0 1 0-10 0'
 ][i]],
 links:rows.map(([id,label,aliases='',detail])=>({title:label,detail,url:id.includes('.html')?id:'elbow-clinical.html?pattern240='+id,terms:[label,aliases,title,terms,key==='front'&&id!=='brachialis'?'двуглавая мышца дистальный бицепс бицепса':''].join(' ')}))
}));
function elbowHits(query){
 const words=canonical(query).split(/\s+/).filter(Boolean);
 if(!words.length)return [];
 return elbowFindings.flatMap(g=>g.links).filter(a=>words.every(w=>canonical(a.terms).split(' ').some(token=>token.startsWith(w))))
  .map(a=>({title:a.title,url:a.url,kind:a.detail||'Локоть'}));
}

export const hipFindings=[
 ["Головка и шейка",[["hip-findings.html#trauma","Травма и скрытый перелом","травма шейка вколоченный вывих ушиб"],["hip-findings.html#post","После эндопротезирования","протез операция металл остеолиз перелом MARS"],["hip-findings.html#on","Остеонекроз","АНГБК AVN ARCO асептический некроз"],["hip-findings.html#sif","Субхондральный перелом","SIF недостаточностный перелом головки"],["hip-findings.html#neck","Перелом шейки","стресс усталостный перелом компрессия растяжение"],["hip-findings.html#edema","Диффузный отёк","транзиторный остеопороз синдром отёка костного мозга"],["hip-findings.html#oa","Коксартроз","артроз остеофиты дегенеративный"]]],
 ["Губа и FAI",[["hip-findings.html#cam","Cam · угол α","FAI фаи альфа несферичность импинджмент"],["hip-findings.html#cover","Покрытие · LCEA","дисплазия пинсер pincer покрытие угол Виберга"],["hip-findings.html#lab","Губа · циферблат","разрыв отрыв паралабральная киста выемка лабрум"],["hip-findings.html#cart","Хрящ","деламинация дефект хондропатия хондролабральный"]]],
 ["Большой вертел",[["hip-soft.html#med","Средняя ягодичная","тендинопатия разрыв абдукторы gluteus medius"],["hip-soft.html#min","Малая ягодичная","передняя фасетка gluteus minimus разрыв"],["hip-soft.html#bursa","Вертельные сумки","бурсит латеральная боль большой вертел"],["hip-tendons.html","Ягодичные сухожилия","тендинопатия средней малой ягодичной разрыв"],["hip-mri.html?series=632-contraste_dpfs&frame=28","Фасетки · аксиально","фасетка большого вертела"],["hip-mri.html?series=633-contraste_dpfs&frame=70","Фасетки · коронально","фасетка большого вертела"],["hip-mri.html?series=634-contraste_dpfs&frame=120","Фасетки · сагиттально","фасетка большого вертела"],["hip-tendons.html?case275=mak32","Жидкость в вертельных сумках","бурсит"]]],
 ["Сумки",[["hip-mri.html#hip-bursae","Все сумки на МРТ","бурсит"],["hip-mri.html?series=632-contraste_dpfs&frame=22&structure=2423","Подвздошно-гребешковая сумка","сумка бурсит"],["hip-mri.html?series=634-contraste_dpfs&frame=110&structure=2424","Подсухожильная подвздошная сумка","сумка бурсит"],["hip-mri.html?series=633-contraste_dpfs&frame=78&structure=2422","Седалищная сумка","сумка бурсит"],["hip-mri.html?series=632-contraste_dpfs&frame=28&structure=2415","Сумка большой ягодичной мышцы","сумка бурсит"],["hip-mri.html?series=632-contraste_dpfs&frame=28&structure=2416","Сумка средней ягодичной мышцы","сумка бурсит"],["hip-mri.html?series=632-contraste_dpfs&frame=28&structure=2417","Сумка малой ягодичной мышцы","сумка бурсит"]]],
 ["Сухожилия",[["hip-soft.html#psoas","Подвздошно-поясничная","илиопсоас iliopsoas бурсит малый вертел"],["hip-soft.html#ham","Проксимальные хамстринги","седалищный бугор отрыв задняя группа бедра"],["hip-soft.html#add","Приводящие мышцы","аддукторы пах лобковая кость энтезис"],["hip-tendons.html","Сухожилия ТБС","хамстринг сухожилие тендиноз разрыв"]]],
 ["Выпот и тела",[["hip-findings.html#syn","Выпот и синовит","артрит заворот синовиальная оболочка"],["hip-findings.html#septic","Подозрение на инфекцию","септический артрит остеомиелит абсцесс"],["hip-findings.html#bodies","Свободные тела и хондроматоз","блокада хондромы минерализация"],["hip-findings.html#tgct","Теносиновиальная гигантоклеточная опухоль","TGCT ПВНС PVNS гемосидерин"],["hip-arthritis.html","Синовит и артрит","воспаление"]]],
 ["Нервы",[["hip-soft.html#plexus","Крестцовое сплетение · S3–S4","корешки S3 S4 эндометриоз"],["hip-soft.html#sci","Седалищный нерв","глубокий ягодичный синдром грушевидная ишиас"],["hip-soft.html#glut","Верхний ягодичный нерв","денервация абдукторы напрягатель широкой фасции"],["hip-soft.html#fem","Бедренный нерв","четырёхглавая бедренная артерия гематома"],["hip-soft.html#obt","Запирательный нерв","обтураторный канал приводящие денервация"],["hip-soft.html#lfc","Латеральный кожный нерв бедра","мералгия Рота Бернгардта парестетическая meralgia"],["hip-soft.html#ifi","Седалищно-бедренный конфликт","ишиофеморальный импинджмент квадратная мышца бедра"],["hip-nerves.html","Туннельные невропатии","седалищный нерв"],["hip-nerves.html#topic271-meralgia","Парестетическая мералгия","рота бернгардта онемение"]]],
 ["Очаг в кости",[["hip-findings.html#lesion","Очаг во впадине и костях таза","образование опухоль хондросаркома Bone-RADS"],["bone-lesions.html?from=hip","Очаг в кости","образование опухоль"]]],
 ["Норма",[["hip-mri.html","МРТ в трёх плоскостях","анатомия"],["hip-mri.html?set=vascular","3D-ракурсы","3д сосуды"]]]
].map(([title,rows],i)=>({key:'hip-'+i,title,links:rows.map(([url,label,aliases])=>({url,title:label,terms:[title,label,aliases].join(' ')}))}));
function hipHits(query){
 const words=canonical(query).split(/\s+/).filter(Boolean);
 if(!words.length)return [];
 return hipFindings.flatMap(g=>g.links).filter(a=>words.every(w=>canonical(a.terms).split(' ').some(token=>token.startsWith(w))))
  .map(a=>({title:a.title,url:a.url,kind:a.detail||'ТБС'}));
}
