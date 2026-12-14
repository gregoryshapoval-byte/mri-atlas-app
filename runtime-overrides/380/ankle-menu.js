const groups=[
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
 ['ankle-impingement','Сзади','Отёк в области добавочной кости','lavery3','Задний импинджмент','os trigonum треугольная'],
 ['ankle-impingement','Снаружи','Сближение костей под лодыжкой','g14','Латеральный импинджмент','подмалоберцовый конфликт'],
 ['ankle-impingement','Спереди','Краевые остеофиты','im-anterior','Передний импинджмент','костный конфликт',true],
 ['ankle-impingement','Спереди','Ткань в наружном кармане','im-al','Переднелатеральный импинджмент','синовит',true],
 ['talar-olt','В суставе','Отёк под хрящом блока','r2cd','Остеохондральное повреждение · Hepple IIA','OLT IIa таранная кость'],
 ['talar-olt','В суставе','Киста под хрящом','g4','Остеохондральное повреждение · Hepple V','субхондральная киста'],
 ['talar-olt','В суставе','Жидкость под фрагментом','g5','Оценка стабильности фрагмента','отслойка нестабильность'],
 ['talar-olt','Спереди','Линия перелома в головке','g1','Субхондральный перелом таранной кости','отёк костного мозга']
];
const clean=s=>s.toLowerCase().replace(/ё/g,'е').split(/[^а-яa-z0-9]+/).filter(Boolean);
export function ankleHits(q){
 const words=clean(q);
 return groups.filter(row=>words.every(w=>clean(row.slice(1,6).join(' ')).some(v=>v.startsWith(w)))).map(result);
}
function result([page,zone,sign,id,title,aliases,scheme]){
 return {title,url:page+'.html?case274='+id,kind:(scheme?'Схема':'МРТ')+' · '+sign};
}
const paths=[
 'M11 5v10L5 22q-2 5 5 5h16q4-4-3-6l-4-5V5M11 14h8',
 'M6 8h20M6 16h20M6 24h20M12 5v6M20 13v6M14 21v6',
 'M8 4v11l15 11M22 5v10L8 26M6 13h18',
 'M9 4q12 11 2 24M14 4q12 11 2 24M19 4q12 11 2 24',
 'M4 23Q5 9 13 10l3 5 4-5q7 1 8 13ZM14 6h5',
 'M4 7l12 6 12-6M4 25l12-6 12 6M16 3v6M16 29v-6',
 'M21 4v12q8 12-5 12H5M6 21q11 0 10-17M19 23h2',
 'M6 7v11q0 8 7 8h14M11 6v10l14 5M17 7v4M23 9v5'
];
function icon(i){
 const color=['347C6C','6651A9','426FA6','A05844','826339','87557A','287685','495F7D'][i];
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
 rows[0].after(panel);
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
