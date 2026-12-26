import {mountQuickAccess} from './quick-access.js';
const groups=[
 ["ankle-ligaments", "Снаружи", "Повреждены связки с обеих сторон", "g8", "Сочетанная травма латеральных и медиальных связок", "разрыв ПТМС дельтовидная связка"],
 ["ankle-ligaments", "Снаружи", "Исчерченные волокна позади блока", "g6", "Сохранные латеральные связки", "норма ЗТМС PTFL"],
 ["ankle-ligaments", "Выше сустава", "Дефект между костями голени", "syndesmosis-anterior", "Разрыв передней нижней межберцовой связки", "синдесмоз AITFL"],
 ["ankle-ligaments", "Выше сустава", "Сохранные межберцовые пучки", "synd-normal", "Синдесмоз в норме", "поперечная связка"],
 ["ankle-ligaments", "Изнутри", "Видны оба слоя", "deltoid-normal", "Дельтовидная связка в норме", "глубокий поверхностный"],
 ["ankle-ligaments", "Изнутри", "Сохранена опора головки таранной кости", "spring-normal", "Подошвенная пяточно-ладьевидная связка в норме", "spring ligament"],
 ["ankle-ligaments", "Снаружи", "Сужение пазухи при вальгусе", "sinus-contact", "Латеральное соударение и пазуха предплюсны", "пазуха предплюсны контакт"],
 ["ankle-tendons", "Сзади", "Дефект части волокон у прикрепления", "achilles-partial", "Частичный разрыв ахиллова сухожилия", "инсерционный разрыв ахилла"],
 ["ankle-tendons", "Сзади", "Утолщение сухожилия в зоне шва", "td-postop", "Ахиллово сухожилие после операции", "послеоперационные изменения повторный разрыв", true],
 ["heel-pain", "Под пяткой", "Линия в пяточном бугре", "hp-stress", "Стрессовый перелом пяточной кости", "боль в пятке перегрузка"],

 ['ankle-ligaments','Снаружи','Часть волокон сохранена','partial','Частичный разрыв передней таранно-малоберцовой связки','частичный дефект ПТМС ATFL'],
 ['ankle-ligaments','Снаружи','Отёк без перерыва волокон','sprain','Повреждение без видимого разрыва','растяжение',true],
 ['ankle-ligaments','Снаружи','Утолщение после повторных травм','chronic','Рубцовые изменения','нестабильность рубец хроническая',true],
 ['ankle-ligaments','Выше сустава','Костный фрагмент у прикрепления','avulsion','Авульсия у синдесмоза','отрывной перелом Вагстаффа',true],
 ['ankle-ligaments','Снаружи','Отёк в пазухе предплюсны','sinus-injury','Подтаранные связки','синдром пазухи нестабильность шейная межкостная',true],
 ['ankle-ligaments','Изнутри','Волнистый поверхностный пучок','deltoid-superficial-partial','Поверхностный слой дельтовидной связки','большеберцово пружинный'],
 ['ankle-ligaments','Снаружи','Дефект связок у лодыжки','lateral-complete','Разрыв латеральных связок','ATFL CFL ПТМС ПМС передняя таранно-малоберцовая пяточно-малоберцовая инверсия'],
 ['ankle-ligaments','Выше сустава','Отёк между берцовыми костями','g7','Повреждение синдесмоза','AITFL межберцовая связка'],
 ['ankle-ligaments','Изнутри','Изменён глубокий пучок','deltoid-deep-partial','Частичный разрыв дельтовидной связки','медиальная лодыжка'],
 ['ankle-ligaments','Изнутри','Дефект под головкой таранной кости','g13','Разрыв подошвенной пяточно-ладьевидной связки','spring плоская стопа'],
 ['ankle-tendons','Снаружи','Два фрагмента сухожилия за лодыжкой','g16','Продольное расщепление короткого малоберцового сухожилия','сплит split разрыв'],
 ['ankle-tendons','Снаружи','Сухожилия смещены кпереди','g15','Повреждение верхнего удерживателя','вывих подвывих малоберцовые'],
 ['ankle-tendons','Снаружи','Диастаз у кубовидной кости','g17','Разрыв длинного малоберцового сухожилия','os peroneum'],
 ['ankle-tendons','Изнутри','Утолщение сухожилия за лодыжкой','g12','Тендинопатия задней большеберцовой мышцы','теносиновит'],
 ['ankle-tendons','Сзади','Диастаз волокон выше пятки','g10','Полный разрыв ахиллова сухожилия','ахилл ретракция'],
 ["ankle-tendons", "Сзади", "Веретенообразное утолщение", "td-achilles", "Тендинопатия средней части ахиллова сухожилия", "ахилл тендиноз", true],
 ["ankle-tendons", "Сзади", "Отёк вокруг ахиллова сухожилия", "td-paratenon", "Паратенонит ахиллова сухожилия", "паратендинит", true],
 ["ankle-tendons", "Изнутри", "Жидкость позади таранной кости", "td-flex", "Теносиновит длинного сгибателя большого пальца", "сгибатели пальцев FHL FDL", true],
 ["ankle-tendons", "Спереди", "Утолщённая культя у удерживателя", "td-ant", "Разрыв сухожилия передней большеберцовой мышцы", "передняя большеберцовая", true],
 ["ankle-tendons", "Спереди", "Жидкость под удерживателем", "td-ext", "Теносиновит длинного разгибателя пальцев", "разгибатели большого пальца EDL EHL", true],
 ["ankle-tendons", "Изнутри", "Высокий сигнал на изгибе", "td-angle", "Эффект магического угла", "магический угол magic angle", true],
 ["heel-pain", "Сзади", "Жидкость между кожей и ахилловым сухожилием", "hp-bursae", "Подкожный пяточный бурсит", "поверхностная сумка ахиллобурсит", true],
 ["heel-pain", "Сзади", "Утолщение у пяточного бугра", "hp-insertion", "Инсерционная тендинопатия без разрыва", "энтезопатия ахилл", true],
 ["heel-pain", "Сзади", "Задневерхний выступ пяточной кости", "hp-haglund", "Деформация Хаглунда", "хаглунд haglund", true],
 ["heel-pain", "Под пяткой", "Утолщение без перерыва волокон", "hp-fascia", "Подошвенная фасциопатия", "подошвенный фасциит апоневроз", true],
 ["ankle-tendons", "В суставе", "Дополнительное мышечное брюшко", "g9", "Добавочные мышцы и карта сухожилий", "четвёртая малоберцовая добавочный сгибатель", false],
 ['heel-pain','Сзади','Дефект у пяточного прикрепления','g10','Инсерционная тендинопатия и частичный разрыв','ахилл энтезопатия бурсит'],
 ['heel-pain','Под пяткой','Прерывание подошвенных волокон','g19','Разрыв подошвенной фасции','фасциопатия апоневроз фасциит'],
 ['heel-pain','Изнутри','Киста в тарзальном канале','g20','Ганглий и смещение нерва','невропатия компрессия'],
 ["ankle-impingement", "Сзади", "Отёк по обе стороны синхондроза", "lavery3", "Задний импинджмент · треугольная кость", "os trigonum треугольная кость задний импинджмент"],
 ["ankle-impingement", "Сзади", "Удлинённый латеральный бугорок непрерывен с таранной костью", "stieda", "Отросток Стайды или os trigonum", "Стейда Стайды задний отросток"],
 ["ankle-impingement", "Сзади", "Фиброз за медиальной лодыжкой", "im-pm", "Заднемедиальный импинджмент", "Заднемедиальный импинджмент"],
 ["ankle-impingement", "Спереди", "Остеофиты и костномозговая реакция спереди", "im-anterior", "Передний костный импинджмент", "Передний костный импинджмент"],
 ["ankle-impingement", "Спереди", "Ищите менискоидную ткань впереди латеральной лодыжки", "im-al", "Переднелатеральный импинджмент", "Переднелатеральный импинджмент"],
 ["ankle-impingement", "Спереди", "Ткань у переднего края медиальной лодыжки", "im-am", "Переднемедиальный импинджмент", "Переднемедиальный импинджмент"],
 ["ankle-impingement", "Снаружи", "Встречная реакция в точках костного контакта", "g14", "Подмалоберцовый и таранно-пяточный конфликт", "подмалоберцовый субфибулярный вальгус"],
 ["ankle-impingement", "Снаружи", "Отёк и утрата нормального жирового сигнала", "g13", "Пазуха предплюсны · вальгус", "синдром пазухи предплюсны sinus tarsi"],
 ["ankle-impingement", "В суставе", "Утолщённая синовия усиливается после контрастирования", "arthritis", "Артрит и синовит · детский пример", "синовит артрит ювенильный теносиновит"],
 ["ankle-impingement", "В суставе", "Распространённая ткань низкого сигнала на Т2", "tgct", "Теносиновиальная гигантоклеточная опухоль", "PVNS TGCT пигментный виллонодулярный синовит"],
 ["ankle-impingement", "В суставе", "Дольчатые хрящевые узлы с тёмными включениями", "bodies", "Синовиальный хондроматоз и тела", "внутрисуставные свободные тела хондроматоз"],
 ["ankle-impingement", "В суставе", "Неоднородное внутреннее контрастирование", "mass", "Мягкотканное образование или ганглий", "синовиальная саркома опухоль ганглий"],
 ["ankle-impingement", "Нервы", "Киста раздвигает ветви канала", "tibial", "Тарзальный канал · большеберцовый нерв", "ганглий тарзального канала большеберцовый нерв киста"],
 ["ankle-impingement", "Нервы", "Нерв утолщён и яркий на PD с жироподавлением", "medial", "Медиальный подошвенный нерв", "стопа бегуна jogger"],
 ["ankle-impingement", "Нервы", "Изменены несколько мышц латерального бассейна", "lateral", "Латеральный подошвенный нерв", "послеоперационная денервация"],
 ["ankle-impingement", "Нервы", "Жировая атрофия мышцы, отводящей мизинец", "baxter", "Нерв Бакстера · нижний пяточный", "Бакстер нижний пяточный нерв атрофия мизинца"],
 ["ankle-impingement", "Нервы", "Изменены обе ветви у шейки малоберцовой кости", "common", "Общий малоберцовый нерв", "свисающая стопа головка малоберцовой кости"],
 ["ankle-impingement", "Нервы", "Рубец замещает жир вокруг нерва", "deep-fib", "Глубокий малоберцовый нерв", "передний тарзальный канал первый межпальцевой"],
 ["ankle-impingement", "Нервы", "Проверьте выход через фасцию голени", "super-fib", "Поверхностный малоберцовый нерв", "выход через фасцию тыл стопы"],
 ["ankle-impingement", "Нервы", "Цепочка кист вдоль заднелатерального края", "sural", "Икроножный нерв", "интраневральный ганглий наружный край стопы"],
 ["talar-olt", "В суставе", "Дефект только хряща", "r2a", "Hepple I", "OLT хрящ блока"],
 ["talar-olt", "В суставе", "Перелом под повреждённым хрящом с отёком", "r2cd", "Hepple IIA", "2a остеохондральное повреждение блока таранной кости"],
 ["talar-olt", "В суставе", "Перелом под хрящом без отёка", "olt-iib", "Hepple IIB · схема и МРТ IIA", "2b остеохондральное повреждение"],
 ["talar-olt", "В суставе", "Отделённый фрагмент в ложе", "r2e", "Hepple III", "без смещения"],
 ["talar-olt", "В суставе", "Фрагмент вне ложа", "r2f", "Hepple IV", "смещённое тело"],
 ["talar-olt", "В суставе", "Кисты под дефектом", "g4", "Hepple V", "геоды"],
 ["talar-olt", "В суставе", "Ободок вокруг фрагмента", "g5", "Стабильность и измерения", "нестабильность жидкость"],
 ["talar-olt", "Отёк кости", "Линия под поверхностью головки", "g1", "Недостаточностный перелом таранной кости", "SIF SIF-ON отёк костного мозга"],
 ["talar-olt", "Отёк кости", "Отёк под неровным хрящом", "cartilage", "Хрящ блока в динамике", "хондральный дефект отёк костного мозга"],
 ["talar-olt", "Отёк кости", "Несколько зон после инверсии", "bruise", "Контузия или скрытый перелом", "ушиб травма отёк костного мозга"],
 ["talar-olt", "Отёк кости", "Очаг у прикрепления фасции", "reactive", "Реактивный отёк пятки", "энтезопатия отёк костного мозга"],
 ["talar-olt", "Отёк кости", "Линия от тыла ладьевидной кости", "navicular", "Стрессовый перелом ладьевидной кости", "нагрузка усталостный перелом отёк костного мозга"],
 ["talar-olt", "Отёк кости", "Полосы в пятке и голени", "stress", "Стрессовые переломы", "пяточная кость большеберцовая отёк костного мозга"],
 ["talar-olt", "Отёк кости", "Извилистая граница на Т1", "infarct", "Остеонекроз и перелом таранной кости", "аваскулярный некроз костный инфаркт SIF-ON отёк костного мозга"],
 ["talar-olt", "Отёк кости", "По сторонам синхондроза", "ossicle", "Добавочная кость или перелом", "os trigonum Стайды отёк костного мозга"],
 ["talar-olt", "Отёк кости", "Перемычка у средней фасетки", "bridge", "Таранно-пяточная коалиция", "мостик отёк костного мозга"],
 ["talar-olt", "Отёк кости", "У переднего отростка пятки", "anteriorBridge", "Пяточно-ладьевидная коалиция", "перемычка отёк костного мозга"],
 ["talar-olt", "Отёк кости", "У переднего остеофита", "ankleOA", "Голеностопный артроз или конфликт", "остеоартроз отёк костного мозга"],
 ["talar-olt", "Отёк кости", "У латерального края фасетки", "subOA", "Подтаранный артроз или конфликт", "импинджмент отёк костного мозга"]
];
const clean=s=>s.toLowerCase().replace(/хепп?ле/g,'hepple').replace(/(?:ii|ии|2)([аaбbв])(?=\s|$)/g,(_,s)=>'ii'+('аa'.includes(s)?'a':'b')).replace(/ё/g,'е').split(/[^а-яa-z0-9]+/).filter(Boolean);
// A shared illustration can show a different finding from the one being taught.
const context={
 'im-al':'МРТ нормы + схема','im-am':'МРТ нормы + схема','im-pm':'МРТ нормы + схема',
 stieda:'Рентген + МРТ имитатора','olt-iib':'Схема + МРТ IIA',
 ankleOA:'МРТ имитатора',subOA:'МРТ имитатора','super-fib':'МРТ + УЗИ'
};
export function ankleHits(q){
 const words=clean(q);
 return groups.filter(row=>words.every(w=>clean(row.slice(1,6).join(' ')).some(v=>v.startsWith(w)))).map(result);
}
function result([page,zone,sign,id,title,aliases,scheme]){
 return {title,url:page+'.html?case274='+id,kind:(context[id]||(scheme?'Схема':'МРТ'))+' · '+sign};
}
const paths=[
 'M11 5v10L5 22q-2 5 5 5h16q4-4-3-6l-4-5V5M11 14h8',
 'M6 8h20M6 16h20M6 24h20M12 5v6M20 13v6M14 21v6',
 'M8 4v11l15 11M22 5v10L8 26M6 13h18',
 'M9 4q12 11 2 24M14 4q12 11 2 24M19 4q12 11 2 24',
 'M4 23Q5 9 13 10l3 5 4-5q7 1 8 13ZM14 6h5',
 'M4 7l12 6 12-6M4 25l12-6 12 6M16 3v6M16 29v-6',
 'M21 4v12q8 12-5 12H5M6 21q11 0 10-17M19 23h2',
 'M6 7v11q0 8 7 8h14M11 6v10l14 5M17 7v4M23 9v5',
 'M15 4v9l-7 7v7M15 13l9 7v7M15 13v14M4 20l4 4 4-4M20 20l4 4 4-4',
 'M16 4Q6 16 6 20a10 9 0 0 0 20 0Q26 16 16 4ZM11 21q0 3 4 3'
];
function icon(i){
 const color=['77decd','c3a7f3','92bcff','f4ac87','ffd38b','f5a1ce','72dbed','98bff1','ffda72','77c7f6'][i];
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><rect x="1" y="1" width="46" height="46" rx="12" fill="#101d2b"/><path transform="scale(1.5)" d="'+paths[i]+'" stroke="#'+color+'" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>');
}
export function ankleMenu(host,row){
 const rows=[...host.children];
 rows.forEach((r,i)=>{const img=r.querySelector('img');if(img&&i<7)img.src=icon(i?i+1:0)});
 rows[0].querySelector('.brainRowTitle').textContent='Нормальная анатомия';
 rows[0].querySelector('.brainRowDescription').textContent='Голеностоп и стопа · 284 среза T1 и PD';
 const panel=document.createElement('details');
 panel.style.gridColumn='1/-1';
 panel.dataset.ankleNavigator='';
 panel.append(row('summary',{title:'Диагностический навигатор',description:'Где и что видно на МРТ',thumb:icon(1)}));
 const zones=document.createElement('div'),choices=document.createElement('div');
 zones.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:8px 0';
 choices.style.cssText='display:grid;gap:6px';
 const filter=document.createElement('input');
 filter.type='search';filter.placeholder='Уточнить признак…';filter.setAttribute('aria-label','Уточнить признак');
 filter.style.cssText='box-sizing:border-box;width:100%;min-height:44px;padding:10px;border-radius:10px;background:#10212f;color:white;border:1px solid #476372;margin-bottom:8px;font:inherit';
 panel.append(zones,filter,choices);
 const edema=document.createElement('details');
 edema.style.gridColumn='1/-1';
 edema.append(row('summary',{title:'Вижу отёк костного мозга — что это?',description:'Линия, суставная поверхность, энтезис',thumb:icon(9)}));
 const note=document.createElement('p');
 note.textContent='Сверьте с Т1 и второй плоскостью. При язве с замещением жирового сигнала исключите инфекцию. При деструкции или мягкотканном компоненте исключите опухоль. Затем выберите признак.';
 edema.append(note);
 for(const entry of groups.filter(g=>g[1]==='Отёк кости'||['r2cd','g4','g5'].includes(g[3]))){
  const a=document.createElement('a');
  a.href=result(entry).url;
  a.textContent=entry[2]+' → '+entry[4];
  a.style.cssText='display:block;box-sizing:border-box;min-height:44px;color:#bce9e7;padding:12px 6px;border-bottom:1px solid #345160';
  edema.append(a);
 }
 const quick=(title,desc,number,match)=>{
  const menu=document.createElement('details');
  menu.style.gridColumn='1/-1';
  menu.append(row('summary',{title,description:desc,thumb:icon(number)}));
  for(const entry of groups.filter(g=>g[0]==='ankle-impingement'&&match(g))){
   const a=document.createElement('a');
   a.href=result(entry).url;a.textContent=entry[4];
   a.style.cssText='display:block;box-sizing:border-box;min-height:44px;color:#bce9e7;padding:13px 6px;border-bottom:1px solid #345160';
   menu.append(a);
  }
  return menu;
 };
 rows[0].after(panel,edema,quick('Нервы и денервация','Ход нерва в норме → клинический пример',8,g=>g[1]==='Нервы'));
 const imp=host.querySelector('a[href="ankle-impingement.html"]');
 if(imp)imp.after(quick('Импинджменты и полость сустава','Завороты, синовия, тела и образования',5,g=>g[1]!=='Нервы'));
 function select(zone){
  for(const b of zones.children){
   b.setAttribute('aria-pressed',String(b.textContent===zone));
   b.style.background=b.textContent===zone?'#23695f':'#1c3143';
  }
  choices.replaceChildren();
  const words=clean(filter.value);
  const local=groups.filter(g=>g[1]===zone);
  const ranked=local.map(g=>[g,words.filter(w=>clean(g.slice(2,6).join(' ')).some(v=>v.startsWith(w))).length]);
  const exact=ranked.filter(([,score])=>score===words.length);
  const matches=exact.length?exact:ranked.filter(([,score])=>score>0);
  if(!exact.length)choices.append(matches.length?'Совпала часть слов. Сверьте локализацию и признаки.':'Совпадений нет. Измените признак или область.');
  for(const [entry] of matches){
   const {url,kind,title}=result(entry);
   const link=document.createElement('a');
   link.href=url;link.style.cssText='padding:10px;color:#edfaf9;background:#152838;border-radius:10px;text-decoration:none';
   const sub=document.createElement('small');sub.style.cssText='display:block;color:#9ad9cf;margin-top:4px';
   sub.textContent=kind.split(' · ')[0]+' · '+title;
   link.append(entry[2],sub);choices.append(link);
  }
  filter.oninput=()=>select(zone);
  try{sessionStorage.setItem('ankle-filter',filter.value);sessionStorage.setItem('ankle-zone',zone)}catch{}
 }
 const options=new Set(groups.map(g=>g[1]));
 for(const name of options){
  const button=document.createElement('button');button.textContent=name;
  button.style.cssText='min-height:44px;padding:10px;border:1px solid #476372;border-radius:12px;color:white;font:inherit';
  button.onclick=()=>select(name);zones.append(button);
 }
 let saved;
 try{filter.value=sessionStorage.getItem('ankle-filter')||'';saved=sessionStorage.getItem('ankle-zone');panel.open=sessionStorage.getItem('ankle-open')==='true'}catch{}
 select(options.has(saved)?saved:'Снаружи');
 panel.ontoggle=()=>{try{sessionStorage.setItem('ankle-open',String(panel.open))}catch{}};
 mountQuickAccess(host,{routes:findingRoutes,area:'foot',groups:findings});
}

// Local frame crops use the viewer's orientation and original source coordinates.
function preview(title,caption,url,file,crop,flipY=false){
 return {title,caption,url,file,crop,flipY};
}

// Reuse the same finding and interpretation as the regional diagnostic navigator.
function example(page,id,file,crop,shot=0,finding){
 const entry=groups.find(row=>row[0]===page&&row[3]===id);
 const url=result(entry).url+(shot?'#shot-'+shot:'');
 return preview(finding||entry[2],entry[4],url,file,crop);
}
const landmarks={
 "atfl":preview("Передняя таранно-малоберцовая связка","Атлас · Аксиальная PD · 20","foot-mri.html?series=541-contraste_dp&frame=20&structure=9830","foot-mri-source/831b431ecae1523aba9c18a998510fcc40b975c9ef166c3cb48b9edd7bc1d095.jpg",[1.81818,2.21861,0.25758,1.02237]),
 "cfl":preview("Пяточно-малоберцовая связка","Атлас · Корональная PD · 51","foot-mri.html?series=543-contraste_dp&frame=128&structure=9828","foot-mri-source/69753422e8252266f800796dd0c0876a739948367a48dc9f4eed642845e41f18.jpg",[1.81818,2.21861,0.20346,0.75902]),
 "ptfl":preview("Задняя таранно-малоберцовая связка","Атлас · Аксиальная PD · 20","foot-mri.html?series=541-contraste_dp&frame=20&structure=9831","foot-mri-source/831b431ecae1523aba9c18a998510fcc40b975c9ef166c3cb48b9edd7bc1d095.jpg",[1.81818,2.21861,0.31169,1.20635]),
 "deep":preview("Задний большеберцово-таранный пучок","Атлас · Корональная PD · 47","foot-mri.html?series=543-contraste_dp&frame=124&structure=9827","foot-mri-source/980306654f41c2f5f6d15e2910f4eaf68bb16817efdc4bcd43b0c0d3b7080fd7.jpg",[1.81818,2.21861,0.76623,0.56782]),
 "front":preview("Передний большеберцово-таранный пучок","Атлас · Аксиальная PD · 20","foot-mri.html?series=541-contraste_dp&frame=20&structure=9829","foot-mri-source/831b431ecae1523aba9c18a998510fcc40b975c9ef166c3cb48b9edd7bc1d095.jpg",[1.81818,2.21861,0.71573,0.92857]),
 "calc":preview("Большеберцово-пяточный пучок","Атлас · Аксиальная PD · 20","foot-mri.html?series=541-contraste_dp&frame=20&structure=9825","foot-mri-source/831b431ecae1523aba9c18a998510fcc40b975c9ef166c3cb48b9edd7bc1d095.jpg",[1.81818,2.21861,0.75541,0.96104]),
 "nav":preview("Большеберцово-ладьевидный пучок","Атлас · Корональная PD · 42","foot-mri.html?series=543-contraste_dp&frame=119&structure=9826","foot-mri-source/cfcc632af6118053c16520903b8f4121419b07a2c2f875b6e5d85cc4d51f7da1.jpg",[1.81818,2.21861,0.78788,0.67244]),
 "synd":preview("Передняя нижняя межберцовая связка","Атлас · Аксиальная PD · 8","foot-mri.html?series=541-contraste_dp&frame=8&structure=1689","foot-mri-source/4ad798e3c059f598e81e0137c9b5aeb4f1788ef6beec11f6d14793ee19c049bd.jpg",[1.81818,2.21861,0.27201,1.02597]),
 "back":preview("Задняя нижняя межберцовая связка","Атлас · Аксиальная PD · 10","foot-mri.html?series=541-contraste_dp&frame=10&structure=1690","foot-mri-source/026fe805a479be61d80effcb0ff358cab624dc11ead4774bf2ceb9403a8c7fcd.jpg",[1.81818,2.21861,0.30447,1.20996]),
 "ach":preview("Ахиллово сухожилие","Атлас · Сагиттальная PD · 20","foot-mri.html?series=542-contraste_dp&frame=65&structure=2306","foot-mri-source/654790927def343367a5792b5a71a417a2b497168a803546a5a5d4e7744114f2.jpg",[1.81818,2.21861,0.81818,0.78788]),
 "insert":preview("Ахиллово сухожилие у пятки","Атлас · Аксиальная PD · 31","foot-mri.html?series=541-contraste_dp&frame=31&structure=2306","foot-mri-source/94117960b326032f7dd780df1bb48e762e5bf28700c3283124975c55d4ae98f5.jpg",[1.81818,2.21861,0.44877,1.21861]),
 "bursa":preview("≈ Ретрокальканеальная сумка","Атлас · Сагиттальная PD · 20","foot-mri.html?series=542-contraste_dp&frame=65&structure=144307","foot-mri-source/654790927def343367a5792b5a71a417a2b497168a803546a5a5d4e7744114f2.jpg",[1.81818,2.21861,0.81818,0.81554]),
 "short":preview("Сухожилие короткой малоберцовой мышцы","Атлас · Аксиальная PD · 23","foot-mri.html?series=541-contraste_dp&frame=23&structure=9489","foot-mri-source/84b34684d23c6c15805064b9664aa20dbc8b45c6b8b8969fa6036e0928385b61.jpg",[1.81818,2.21861,0.22511,1.16306]),
 "long":preview("Сухожилие длинной малоберцовой мышцы","Атлас · Сагиттальная PD · 13","foot-mri.html?series=542-contraste_dp&frame=58&structure=9484","foot-mri-source/0a0a249c57ccd822d23a430299133964b788218c2c67529ca3347dfaa88d3a83.jpg",[1.81818,2.21861,0.72294,0.91955]),
 "upper":preview("Верхний удерживатель малоберцовых сухожилий","Атлас · Аксиальная PD · 23","foot-mri.html?series=541-contraste_dp&frame=23&structure=2357","foot-mri-source/84b34684d23c6c15805064b9664aa20dbc8b45c6b8b8969fa6036e0928385b61.jpg",[1.81818,2.21861,0.23232,1.21861]),
 "tib":preview("Сухожилие задней большеберцовой мышцы","Атлас · Аксиальная PD · 20","foot-mri.html?series=541-contraste_dp&frame=20&structure=9483","foot-mri-source/831b431ecae1523aba9c18a998510fcc40b975c9ef166c3cb48b9edd7bc1d095.jpg",[1.81818,2.21861,0.77345,1.05483]),
 "spring":preview("Подошвенная пяточно-ладьевидная связка","Атлас · Корональная PD · 42","foot-mri.html?series=543-contraste_dp&frame=119&structure=1746","foot-mri-source/cfcc632af6118053c16520903b8f4121419b07a2c2f875b6e5d85cc4d51f7da1.jpg",[1.81818,2.21861,0.56782,0.91775]),
 "navBone":preview("Ладьевидная кость","Атлас · Корональная PD · 31","foot-mri.html?series=543-contraste_dp&frame=108&structure=1370","foot-mri-source/d0e21c437d38490c445f1f53401ddf4763ea64bf77081b108a936e362b8fac75.jpg",[1.81818,2.21861,0.66883,0.84199]),
 "dome":preview("Блок таранной кости","Атлас · Корональная PD · 47","foot-mri.html?series=543-contraste_dp&frame=124&structure=1344","foot-mri-source/980306654f41c2f5f6d15e2910f4eaf68bb16817efdc4bcd43b0c0d3b7080fd7.jpg",[1.81818,2.21861,0.48846,0.43074]),
 "sagBlock":preview("Блок таранной кости · сагиттально","Атлас · Сагиттальная PD · 21","foot-mri.html?series=542-contraste_dp&frame=66&structure=1344","foot-mri-source/35c73c104c740941de86dd815ec82dc296c212df85fed7bec65f057bc5560765.jpg",[1.81818,2.21861,0.78066,0.56782]),
 "head":preview("Головка таранной кости","Атлас · Сагиттальная PD · 23","foot-mri.html?series=542-contraste_dp&frame=68&structure=1335","foot-mri-source/2ec1169bc14ea041eefb238d512269b51a28727f93e8f34d933434c94c94f0fe.jpg",[1.81818,2.21861,0.52092,0.75541]),
 "heel":preview("Бугор пяточной кости","Атлас · Сагиттальная PD · 20","foot-mri.html?series=542-contraste_dp&frame=65&structure=1356","foot-mri-source/654790927def343367a5792b5a71a417a2b497168a803546a5a5d4e7744114f2.jpg",[1.81818,2.21861,0.81818,1.05123]),
 "fascia":preview("Подошвенный апоневроз","Атлас · Сагиттальная PD · 20","foot-mri.html?series=542-contraste_dp&frame=65&structure=2360","foot-mri-source/654790927def343367a5792b5a71a417a2b497168a803546a5a5d4e7744114f2.jpg",[1.81818,2.21861,0.6039,1.21861]),
 "anterior":preview("≈ Передний заворот","Атлас · Сагиттальная PD · 20","foot-mri.html?series=542-contraste_dp&frame=65&structure=144301","foot-mri-source/654790927def343367a5792b5a71a417a2b497168a803546a5a5d4e7744114f2.jpg",[1.81818,2.21861,0.61352,0.51491]),
 "posterior":preview("≈ Задний заворот","Атлас · Сагиттальная PD · 20","foot-mri.html?series=542-contraste_dp&frame=65&structure=144302","foot-mri-source/654790927def343367a5792b5a71a417a2b497168a803546a5a5d4e7744114f2.jpg",[1.81818,2.21861,0.81818,0.60269]),
 "sinus":preview("Пазуха предплюсны","Атлас · Корональная PD · 47","foot-mri.html?series=543-contraste_dp&frame=124&structure=1363","foot-mri-source/980306654f41c2f5f6d15e2910f4eaf68bb16817efdc4bcd43b0c0d3b7080fd7.jpg",[1.81818,2.21861,0.6075,0.78427]),
 "nerve":preview("≈ Большеберцовый нерв","Атлас · Аксиальная PD · 16","foot-mri.html?series=541-contraste_dp&frame=16&structure=7461","foot-mri-source/a0d9a1e1842e9232b14c73cfb755e9779f0d34ff6dbcbfdf6ce7da188752dce7.jpg",[1.81818,2.21861,0.61472,1.21861]),
 "med":preview("Медиальный подошвенный нерв","Атлас · Аксиальная PD · 23","foot-mri.html?series=541-contraste_dp&frame=23&structure=7469","foot-mri-source/84b34684d23c6c15805064b9664aa20dbc8b45c6b8b8969fa6036e0928385b61.jpg",[1.81818,2.21861,0.67244,1.21861]),
 "lat":preview("≈ Латеральный подошвенный нерв","Атлас · Аксиальная PD · 23","foot-mri.html?series=541-contraste_dp&frame=23&structure=7472","foot-mri-source/84b34684d23c6c15805064b9664aa20dbc8b45c6b8b8969fa6036e0928385b61.jpg",[1.81818,2.21861,0.6075,1.21861]),
 "sural":preview("Икроножный нерв","Атлас · Аксиальная PD · 12","foot-mri.html?series=541-contraste_dp&frame=12&structure=7465","foot-mri-source/de6fbbd53aa9770876a3f313c9ca126d0432462c887647ced0065a8b915d7467.jpg",[1.81818,2.21861,0.32251,1.21861]),
 "outside":preview("≈ Латеральный заворот","Атлас · Корональная PD · 46","foot-mri.html?series=543-contraste_dp&frame=123&structure=144303","foot-mri-source/24714801ddd43b5907572aa03f07f8d6c3b4370aebc539186fca54369cf0286a.jpg",[1.81818,2.21861,0.20707,0.49687]),
 "rearFacet":preview("≈ Подтаранный сустав","Атлас · Сагиттальная PD · 17","foot-mri.html?series=542-contraste_dp&frame=62&structure=1740","foot-mri-source/4f82d0b1d3067f9140358ece8b6f8e4e8d50c39c83e7049ae912bb78caf2afc0.jpg",[1.81818,2.21861,0.81818,0.77201])
};
const examples={
 "l:g6":example("ankle-ligaments","g6","ankle274/gorbachova-6.jpg",[3.40909,4.54545,1.13636,1.72727]),
 "l:partial":example("ankle-ligaments","partial","ankle-console/ligaments-9.jpg",[3.04383,5.92532,0.0,2.0765]),
 "l:lateral-complete":example("ankle-ligaments","lateral-complete","ankle-console/ligaments-7.jpg",[3.47866,1.97124,2.15677,0.23469]),
 "l:cfl":example("ankle-ligaments","lateral-complete","ankle-console/ligaments-7.jpg",[3.36443,1.90651,1.04073,0.48676],2,"Дефект пяточно-малоберцовой связки"),
 "l:g8":example("ankle-ligaments","g8","ankle274/gorbachova-8.jpg",[2.01818,1.10199,0.0,0.03998]),
 "l:deltoid-normal":example("ankle-ligaments","deltoid-normal","ankle274/gorbachova-6.jpg",[3.40909,4.54545,0.0,1.72727]),
 "l:deltoid-deep-partial":example("ankle-ligaments","deltoid-deep-partial","ankle-console/ligaments-12.jpg",[2.50858,1.55532,1.45549,0.30796]),
 "l:deltoid-superficial-partial":example("ankle-ligaments","deltoid-superficial-partial","ankle-console/ligaments-15.jpg",[4.38575,2.18118,3.30393,0.69936]),
 "l:synd-normal":example("ankle-ligaments","synd-normal","ankle274/gorbachova-6.jpg",[3.40909,4.54545,0.0,0.21212]),
 "l:syndesmosis-anterior":example("ankle-ligaments","syndesmosis-anterior","ankle-console/ligaments-9.jpg",[2.88906,5.62404,0.0,0.0963]),
 "l:g7":example("ankle-ligaments","g7","ankle274/gorbachova-7.jpg",[3.89942,1.16364,0.05892,0.15164]),
 "t:achilles-partial":example("ankle-tendons","achilles-partial","ankle274/gorbachova-10.jpg",[2.21818,1.3133,1.21818,0.0]),
 "t:g10":example("ankle-tendons","g10","ankle274/gorbachova-10.jpg",[2.21818,1.3133,0.10909,0.0]),
 "h:g10":example("heel-pain","g10","ankle274/gorbachova-10.jpg",[2.21818,1.3133,1.21818,0.0]),
 "t:g16":example("ankle-tendons","g16","ankle274/gorbachova-16.jpg",[2.87273,1.50932,0.43636,0.50932]),
 "t:g15":example("ankle-tendons","g15","ankle274/gorbachova-15.jpg",[1.65609,1.49091,0.0,0.49091]),
 "t:g17":example("ankle-tendons","g17","ankle274/gorbachova-17.jpg",[1.16364,1.16364,0.14,0.16364]),
 "t:g9":example("ankle-tendons","g9","ankle274/gorbachova-9.jpg",[1.0,1.43534,0.0,0.21767]),
 "t:g12":example("ankle-tendons","g12","ankle274/gorbachova-12.jpg",[2.85455,1.59039,0.42727,0.48604]),
 "l:spring-normal":example("ankle-ligaments","spring-normal","ankle274/gorbachova-6.jpg",[3.40909,4.54545,0.0,3.24242]),
 "l:g13":example("ankle-ligaments","g13","ankle274/gorbachova-13.jpg",[2.54545,1.40202,1.54545,0.22905],1),
 "j:g14":example("ankle-impingement","g14","ankle274/gorbachova-14.jpg",[1.10909,1.19507,0.0,0.14534]),
 "b:r2a":example("talar-olt","r2a","hepple276/rungprai-2.jpg",[3.81198,2.40155,0.11818,0.0]),
 "b:r2cd":example("talar-olt","r2cd","hepple276/rungprai-2.jpg",[3.74108,2.35688,2.52865,0.04782]),
 "b:r2e":example("talar-olt","r2e","hepple276/rungprai-2.jpg",[4.25863,2.68294,1.5709,1.43966]),
 "b:r2f":example("talar-olt","r2f","hepple276/rungprai-2.jpg",[4.14195,2.60943,3.04358,1.3607]),
 "b:g4":example("talar-olt","g4","ankle274/gorbachova-4.jpg",[1.34545,1.52353,0.33418,0.13988]),
 "b:g5":example("talar-olt","g5","ankle274/gorbachova-5.jpg",[1.40909,1.52565,0.40182,0.14077]),
 "b:cartilage":example("talar-olt","cartilage","marrow-edema/szaro-17.png",[4.01321,2.68319,0.86676,0.092]),
 "b:g1":example("talar-olt","g1","ankle274/gorbachova-1.jpg",[2.94367,1.25455,0.00042,0.15236]),
 "b:bruise":example("talar-olt","bruise","marrow-edema/szaro-2.png",[3.38259,1.8691,1.12555,0.19157]),
 "b:navicular":example("talar-olt","navicular","ankle274/gorbachova-2.jpg",[1.26364,1.32389,0.00545,0.0]),
 "b:stress":example("talar-olt","stress","ankle-console/szaro-13.png",[2.30203,1.32547,0.08182,0.1742]),
 "b:infarct":example("talar-olt","infarct","ankle-console/szaro-16.png",[2.66154,1.49744,0.03005,0.24274]),
 "b:reactive":example("talar-olt","reactive","marrow-edema/szaro-12.png",[4.07792,1.42727,1.03861,0.42727]),
 "h:g19":example("heel-pain","g19","ankle274/gorbachova-19.jpg",[1.54301,1.39091,0.28693,0.39091]),
 "h:hp-stress":example("heel-pain","hp-stress","ankle-console/szaro-13.png",[3.32731,1.91581,0.56364,0.78057]),
 "j:baxter":example("ankle-impingement","baxter","ankle-console/ner5.png",[2.96564,2.14129,1.74263,0.16364],3),
 "j:im-anterior":example("ankle-impingement","im-anterior","ankle-console/sz19.png",[1.3,1.72727,0.007,0.26]),
 "j:lavery3":example("ankle-impingement","lavery3","ankle-console/posterior.jpg",[2.58938,1.48127,0.29091,0.22582]),
 "l:sinus-contact":example("ankle-ligaments","sinus-contact","ankle274/gorbachova-14.jpg",[1.2384,1.3344,0.0096,0.29923]),
 "h:g20":example("heel-pain","g20","ankle274/gorbachova-20.jpg",[1.12727,1.23028,0.12727,0.17665]),
 "j:tibial":example("ankle-impingement","tibial","ankle274/gorbachova-20.jpg",[1.22727,1.33942,0.22727,0.15631],4),
 "j:medial":example("ankle-impingement","medial","ankle-console/ner3.png",[1.4,2.06943,0.046,0.92791],3),
 "j:lateral":example("ankle-impingement","lateral","ankle-console/ner4.png",[2.24646,2.24646,1.24646,0.2108],3),
 "j:deep-fib":example("ankle-impingement","deep-fib","ankle-console/ner8.png",[2.15458,3.66705,0.02564,0.0],3),
 "j:super-fib":example("ankle-impingement","super-fib","ankle-console/ner7.png",[3.54416,1.12727,2.38953,0.05236],3),
 "j:sural":example("ankle-impingement","sural","ankle-console/ner9.png",[2.04906,3.36301,0.0,1.39629],3),
 "j:common":example("ankle-impingement","common","ankle-console/ner7.png",[3.62991,1.15455,1.25916,0.04264],3),
 "j:arthritis":example("ankle-impingement","arthritis","ankle-console/jia6.jpg",[1.39368,3.71696,0.30833,0.06364]),
 "j:tgct":example("ankle-impingement","tgct","ankle-console/mass7.png",[1.14545,3.09555,0.14545,0.43189]),
 "j:bodies":example("ankle-impingement","bodies","ankle-console/mass9.png",[3.46169,1.23527,0.09691,0.23527]),
 "j:mass":example("ankle-impingement","mass","ankle-console/mass11.png",[1.50828,2.52561,0.32956,0.083]),
 "b:bridge":example("talar-olt","bridge","ankle-console/szaro-23.png",[3.96199,1.12727,0.45169,0.02982]),
 "b:anteriorBridge":example("talar-olt","anteriorBridge","ankle-console/szaro-24.png",[3.85272,1.51684,0.03945,0.25347])
};
const findings=[
 {key:"cross",title:"Наружные связки",head:"Латеральный связочный комплекс",icon:["#76e1d3","M5 3L19 21M19 3L5 21M9 3L20 17M15 3L4 17"],
  normal:[landmarks["atfl"],landmarks["cfl"],landmarks["ptfl"]],
  items:[examples["l:g6"],examples["l:partial"],examples["l:lateral-complete"],examples["l:cfl"],examples["l:g8"]]},
 {key:"deltoid",action:{title:"3D · ход пучков и прикрепления",url:"ankle-ligaments.html?case274=deltoid-normal#deltoid3d"},title:"Дельто\u00adвидная",head:"Дельтовидная связка · пучки и 3D-схема",icon:["#92bffd","M12 3L2 18Q12 23 22 18ZM12 3L8 20M12 3L16 20"],
  normal:[landmarks["deep"],landmarks["front"],landmarks["calc"],landmarks["nav"]],
  items:[examples["l:deltoid-normal"],examples["l:deltoid-deep-partial"],examples["l:deltoid-superficial-partial"],examples["l:g8"]]},
 {key:"joint",title:"Синдесмоз",head:"Дистальный межберцовый синдесмоз",icon:["#f1b3d6","M3 6H9V18H3M21 6H15V18H21M12 3V21"],
  normal:[landmarks["synd"],landmarks["back"]],
  items:[examples["l:synd-normal"],examples["l:syndesmosis-anterior"],examples["l:g7"]]},
 {key:"achilles",title:"Ахилл",head:"Ахиллово сухожилие и ретрокальканеальная сумка",icon:["#ffce83","M4 3Q9 11 5 18L9 21Q14 12 9 3M12 19Q20 14 21 21"],
  normal:[landmarks["ach"],landmarks["insert"],landmarks["bursa"]],
  items:[examples["t:achilles-partial"],examples["t:g10"],examples["h:g10"]]},
 {key:"tendon",title:"Малобер\u00adцовые",head:"Малоберцовые сухожилия и удерживатель",icon:["#97dcd9","M4 3Q11 12 4 21M20 3Q13 12 20 21M9 3Q14 12 9 21M15 3Q10 12 15 21"],
  normal:[landmarks["short"],landmarks["long"],landmarks["upper"]],
  items:[examples["t:g16"],examples["t:g15"],examples["t:g17"],examples["t:g9"]]},
 {key:"arch",title:"Свод стопы",head:"Медиальный свод и задняя большеберцовая мышца",icon:["#ffa5a1","M2 19Q11 6 22 19M4 21Q11 13 20 21M12 3V9"],
  normal:[landmarks["tib"],landmarks["spring"],landmarks["navBone"]],
  items:[examples["t:g12"],examples["l:spring-normal"],examples["l:g13"],examples["j:g14"]]},
 {key:"cartilage",title:"Блок таранной кости",head:"Остеохондральные повреждения блока таранной кости",icon:["#76e1d3","M3 6Q12 17 21 6M3 10Q12 21 21 10M4 17Q12 23 20 17"],
  normal:[landmarks["dome"],landmarks["sagBlock"]],
  items:[examples["b:r2a"],examples["b:r2cd"],examples["b:r2e"],examples["b:r2f"],examples["b:g4"],examples["b:g5"],examples["b:cartilage"]]},
 {key:"edema",title:"Отёк кости",head:"Отёк костного мозга и субхондральная линия",icon:["#92bffd","M12 2Q5 11 5 15A7 7 0 0 0 19 15Q19 11 12 2ZM8 15Q8 18 12 19"],
  normal:[landmarks["head"]],
  items:[examples["b:g1"],examples["b:bruise"],examples["b:navicular"],examples["b:stress"],examples["b:infarct"],examples["b:reactive"],examples["b:cartilage"]]},
 {key:"heel",title:"Пятка",head:"Пяточная кость, фасция и прикрепление ахилла",icon:["#f1b3d6","M6 3V12Q1 21 9 21H21V17L12 13V3M6 16H13"],
  normal:[landmarks["heel"],landmarks["fascia"]],
  items:[examples["h:g19"],examples["b:reactive"],examples["h:hp-stress"],examples["h:g10"],examples["j:baxter"]]},
 {key:"conflict",title:"Импиндж\u00adмент",head:"Передний, задний и латеральный импинджмент",icon:["#ffce83","M2 12H9L6 8M9 12L6 16M22 12H15L18 8M15 12L18 16M12 3V21"],
  normal:[landmarks["anterior"],landmarks["posterior"],landmarks["sinus"]],
  items:[examples["j:im-anterior"],examples["j:lavery3"],examples["j:g14"],examples["l:sinus-contact"]]},
 {key:"nerve",title:"Нервы",head:"Тарзальный канал и периферические нервы",icon:["#97dcd9","M4 3Q15 11 10 21M11 14L20 9M15 11L16 5M11 17L19 20"],
  normal:[landmarks["nerve"],landmarks["med"],landmarks["lat"],landmarks["sural"]],
  items:[examples["h:g20"],examples["j:tibial"],examples["j:medial"],examples["j:lateral"],examples["j:baxter"],examples["j:deep-fib"],examples["j:super-fib"],examples["j:sural"],examples["j:common"]]},
 {key:"synovia",title:"Синовия и тела",head:"Синовия, свободные тела и образования",icon:["#ffa5a1","M4 4Q1 12 5 20M20 4Q23 12 19 20M8 5C16 9 6 12 15 19M15 5L12 8"],
  normal:[landmarks["anterior"],landmarks["outside"]],
  items:[examples["j:arthritis"],examples["j:tgct"],examples["j:bodies"],examples["j:mass"],examples["h:g20"]]},
 {key:"ankle",title:"Подтаран\u00adный",head:"Подтаранный сустав и коалиции",icon:["#76e1d3","M9 3V13L3 18Q2 21 7 21H21V18L15 13V3M9 11H15"],
  normal:[landmarks["rearFacet"],landmarks["sinus"]],
  items:[examples["b:bridge"],examples["b:anteriorBridge"],examples["l:sinus-contact"],examples["j:g14"]]}
];

// Match stable destinations, independent of gallery order.
const findingRoutes={
 cross:[
  ["Сохранность волокон","ankle-ligaments.html?case274=g6","ankle-ligaments.html?case274=partial"],
  ["Дефект связки","ankle-ligaments.html?case274=lateral-complete","ankle-ligaments.html?case274=lateral-complete#shot-2"],
  ["Травма с двух сторон","ankle-ligaments.html?case274=g8"]
 ],
 deltoid:[
  ["Сравнить слои","ankle-ligaments.html?case274=deltoid-normal"],
  ["Глубокий слой","ankle-ligaments.html?case274=deltoid-deep-partial"],
  ["Поверхностный слой","ankle-ligaments.html?case274=deltoid-superficial-partial"],
  ["Сочетанная травма","ankle-ligaments.html?case274=g8"]
 ],
 joint:[
  ["Пучки сохранены","ankle-ligaments.html?case274=synd-normal"],
  ["Дефект или отёк","ankle-ligaments.html?case274=syndesmosis-anterior","ankle-ligaments.html?case274=g7"]
 ],
 achilles:[
  ["Частичный дефект","ankle-tendons.html?case274=achilles-partial"],
  ["Диастаз волокон","ankle-tendons.html?case274=g10"],
  ["У прикрепления","heel-pain.html?case274=g10"]
 ],
 tendon:[
  ["Расщепление или диастаз","ankle-tendons.html?case274=g16","ankle-tendons.html?case274=g17"],
  ["Смещение сухожилий","ankle-tendons.html?case274=g15"],
  ["Добавочная мышца","ankle-tendons.html?case274=g9"]
 ],
 arch:[
  ["Изменено сухожилие","ankle-tendons.html?case274=g12"],
  ["Опора головки таранной кости","ankle-ligaments.html?case274=spring-normal","ankle-ligaments.html?case274=g13#shot-1"],
  ["Встречный отёк","ankle-impingement.html?case274=g14"]
 ],
 cartilage:[
  ["Хрящ и подлежащая кость","talar-olt.html?case274=r2a","talar-olt.html?case274=r2cd","talar-olt.html?case274=cartilage"],
  ["Положение фрагмента","talar-olt.html?case274=r2e","talar-olt.html?case274=r2f","talar-olt.html?case274=g5"],
  ["Кисты под дефектом","talar-olt.html?case274=g4"]
 ],
 edema:[
  ["Под суставной поверхностью","talar-olt.html?case274=g1","talar-olt.html?case274=cartilage"],
  ["После травмы","talar-olt.html?case274=bruise"],
  ["Линии в костях стопы","talar-olt.html?case274=navicular","talar-olt.html?case274=stress"],
  ["Извилистая граница","talar-olt.html?case274=infarct"],
  ["У прикрепления","talar-olt.html?case274=reactive"]
 ],
 heel:[
  ["Подошвенная фасция","heel-pain.html?case274=g19","talar-olt.html?case274=reactive"],
  ["В пяточном бугре","heel-pain.html?case274=hp-stress"],
  ["Прикрепление ахилла","heel-pain.html?case274=g10"],
  ["Атрофия мышц","ankle-impingement.html?case274=baxter#shot-3"]
 ],
 conflict:[
  ["Спереди","ankle-impingement.html?case274=im-anterior"],
  ["Сзади","ankle-impingement.html?case274=lavery3"],
  ["Латеральный контакт","ankle-impingement.html?case274=g14","ankle-ligaments.html?case274=sinus-contact"]
 ],
 nerve:[
  ["Киста рядом с нервом","heel-pain.html?case274=g20","ankle-impingement.html?case274=tibial#shot-4","ankle-impingement.html?case274=sural#shot-3"],
  ["Нерв и его ветви","ankle-impingement.html?case274=medial#shot-3","ankle-impingement.html?case274=common#shot-3"],
  ["Денервация","ankle-impingement.html?case274=lateral#shot-3","ankle-impingement.html?case274=baxter#shot-3"],
  ["Где искать компрессию","ankle-impingement.html?case274=deep-fib#shot-3","ankle-impingement.html?case274=super-fib#shot-3"]
 ],
 synovia:[
  ["Утолщение синовии","ankle-impingement.html?case274=arthritis","ankle-impingement.html?case274=tgct"],
  ["Тела или объёмная ткань","ankle-impingement.html?case274=bodies","ankle-impingement.html?case274=mass"],
  ["Киста в канале","heel-pain.html?case274=g20"]
 ],
 ankle:[
  ["Костная перемычка","talar-olt.html?case274=bridge","talar-olt.html?case274=anteriorBridge"],
  ["Пазуха и контакт костей","ankle-ligaments.html?case274=sinus-contact","ankle-impingement.html?case274=g14"]
 ]
};
