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
 const color=['347C6C','6651A9','426FA6','A05844','826339','87557A','287685','495F7D','8A5673','356E8A'][i];
 return 'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" rx="8" fill="#'+color+'"/><path d="'+paths[i]+'" stroke="white" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>');
}
export function ankleMenu(host,row){
 const rows=[...host.children];
 rows.forEach((r,i)=>{const img=r.querySelector('img');if(img&&i<7)img.src=icon(i?i+1:0)});
 rows[0].querySelector('.brainRowTitle').textContent='Нормальная анатомия';
 rows[0].querySelector('.brainRowDescription').textContent='Голеностоп и стопа · 284 среза T1 и PD';
 const panel=document.createElement('details');
 panel.style.gridColumn='1/-1';
 panel.append(row('summary',{title:'Диагностический навигатор',description:'Где и что видно на МРТ',thumb:icon(1)}));
 const zones=document.createElement('div'),choices=document.createElement('div');
 zones.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:8px 0';
 choices.style.cssText='display:grid;gap:6px';
 const filter=document.createElement('input');
 filter.type='search';filter.placeholder='Уточнить признак…';filter.setAttribute('aria-label','Уточнить признак');
 filter.style.cssText='box-sizing:border-box;width:100%;padding:10px;border-radius:10px;background:#10212f;color:white;border:1px solid #476372;margin-bottom:8px;font:inherit';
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
  a.style.cssText='display:block;color:#bce9e7;padding:12px 6px;border-bottom:1px solid #345160';
  edema.append(a);
 }
 const quick=(title,desc,number,match)=>{
  const menu=document.createElement('details');
  menu.style.gridColumn='1/-1';
  menu.append(row('summary',{title,description:desc,thumb:icon(number)}));
  for(const entry of groups.filter(g=>g[0]==='ankle-impingement'&&match(g))){
   const a=document.createElement('a');
   a.href=result(entry).url;a.textContent=entry[4];
   a.style.cssText='display:block;color:#bce9e7;padding:13px 6px;border-bottom:1px solid #345160';
   menu.append(a);
  }
  return menu;
 };
 rows[0].after(panel,edema,quick('Нервы и денервация','Ход нерва в норме → клинический пример',8,g=>g[1]==='Нервы'));
 const imp=host.querySelector('a[href="ankle-impingement.html"]');
 if(imp)imp.replaceWith(quick('Импинджменты и полость сустава','Завороты, синовия, тела и образования',5,g=>g[1]!=='Нервы'));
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
  button.style.cssText='padding:10px;border:1px solid #476372;border-radius:12px;color:white;font:inherit';
  button.onclick=()=>select(name);zones.append(button);
 }
 let saved;
 try{filter.value=sessionStorage.getItem('ankle-filter')||'';saved=sessionStorage.getItem('ankle-zone');panel.open=sessionStorage.getItem('ankle-open')==='true'}catch{}
 select(options.has(saved)?saved:'Снаружи');
 panel.ontoggle=()=>{try{sessionStorage.setItem('ankle-open',String(panel.open))}catch{}};
}
