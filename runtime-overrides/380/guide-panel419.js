import {documents,guideReferences,showReference} from './atlas-references.js';
import {regionalGuide,addWork} from './regional-guide.js';
import {guideRows} from './guide-data419.js';
import {regions} from './anatomy-regions.js';
import {normalize,clinicalQueries,directCases} from './search252-core.js';

const names=new Map(regions.map(r=>[r.id,r.name]));
names.set('pelvis','Прямая кишка, свищи и мочевой пузырь');
const related={
 'female-pelvis':['pelvis'],'male-pelvis':['pelvis'],pelvis:['female-pelvis','male-pelvis'],
 'upper-limb':['shoulder','elbow','wrist','bones'],'lower-limb':['hip','knee','foot','bones'],
 'face-neck':['orbits','temporal-bone'],spine:['hip'],hip:['spine'],brain:['temporal-bone'],orbits:['face-neck'],foot:['lower-limb']
};
// Keep literal spelling for partial input and canonical spelling for synonyms.
const index=guideRows.map(([area,url,title,...aliases])=>({
 area,url,title,text:[title,...aliases,names.get(area)].flatMap(x=>clinicalQueries(x).map(normalize)).join(' ')
}));
// Curated facets are keyed by existing guide titles, independent of catalogue order.
// An entry can serve several tasks. "All" always includes new entries.
const tasks={
 'Шкалы и критерии':new Set([
  'МР-энтерография · активность болезни Крона',
  'Стриктура тонкой кишки · SAR 2025',
  'IPMN · оценка HRS и WF',
  'Панкреатит · классификация скоплений',
  'Почки · выбор категории Bosniak v2019',
  'Миомы · интерактивная схема FIGO',
  'Миомы · 3D FIGO',
  'Шейка матки · FIGO',
  'Эндометрий · FIGO 2023',
  'O-RADS MRI · расчёт',
  'O-RADS MRI · схемы категорий',
  'Аномалии матки · ESHRE/ESGE',
  'PI-RADS · оценка очага',
  'PI-RR · местный рецидив',
  'PI-QUAL v2 · качество МРТ',
  'PI-QUAL v2 · калькулятор',
  'Parks · типы I–IV',
  'St James · степени 1–5',
  'Garg · сопоставление со St James и Parks',
  'Прямая кишка · схема mrT',
  'Ответ после лечения · mrTRG',
  'Мочевой пузырь · VI-RADS',
  'BI-RADS · категории',
  'Категории на снимках',
  'ГЦР после лечения · LI-RADS TRA 2024',
  'Печень · LI-RADS',
  'Кисты почек · Bosniak',
  'IPMN · Киотские критерии',
  'Панкреатит · скопления',
  'Надпочечники · алгоритм',
  'Fazekas · глубокое белое вещество',
  'Атрофия · MTA',
  'Каверномы · Zabramski',
  'Рассеянный склероз · критерии',
  'Моямоя · стадии Suzuki I–VI',
  'Перивентрикулярные очаги · Fazekas',
  'Глиома после лечения · RANO 2.0',
  'Центральный стеноз · Schizas',
  'Фораминальный стеноз · Lee',
  'Переходный позвонок · Castellvi',
  'Остеонекроз головки · ARCO 2019',
  'SLAP · верхняя губа',
  'Мышцы манжеты · Goutallier',
  'Манжета · Patte, Lafosse и Goutallier',
  'АКС · Rockwood I–VI',
  'Остеонекроз головки · Cruess I–V',
  'После шва манжеты · Sugaya I–V',
  'ТФХК · Palmer',
  'ТФХК · Atzei',
  'Стадии Geissler',
  'Межкостные связки · EWAS',
  'Хрящ · МР-Outerbridge',
  'Надколенник · Wiberg',
  'RAMP · классификация и схемы',
  'Двудольный надколенник · Saupe',
  'Блок бедренной кости · дисплазия',
  'Связки · классификации и измерения',
  'Хрящ · сравнение степеней Outerbridge',
  'Таранная кость · Hepple I–V',
  'Солитарный очаг · Bone-RADS',
  'Стрессовые переломы · критерии',
  'Подозрительные узлы шеи',
  'Вестибулярная шваннома · Koos I–IV',
  'Туннельные невропатии · критерии'
 ]),
 'Измерения':new Set([
  'Печень · перегрузка железом и R2*',
  'МР-PCI · карта 13 областей',
  'Почки · расчёт усиления на МРТ',
  'Надпочечник · химический сдвиг',
  'Надпочечник · рост инциденталомы',
  'Пролапс · измерения',
  'Плотность ПСА · объём и риск',
  'PI-QUAL v2 · калькулятор',
  'Прямая кишка · MRF · МР-пример',
  'Прямая кишка · экстрамуральная глубина',
  'Кинетика контрастирования',
  'Размах и размер очага',
  'Желудочки · индекс Эванса',
  'Каллозальный угол',
  'Импинджмент · измерения и схемы',
  'Glenoid track · костный дефект',
  'Карпальные углы',
  'Срединный нерв · измерение площади',
  'Дистальный лучелоктевой сустав · положение',
  'Высота надколенника · Insall–Salvati',
  'Блок бедренной кости · дисплазия',
  'Связки · классификации и измерения',
  'Пателлофеморальные измерения',
  'Высота надколенника · Caton–Deschamps',
  'Расстояние TT–TG',
  'После пластики ПКС · каналы',
  'Хрящ · глубина и размер дефекта',
  'SIFK · измерения',
  'Латеральные связки · дефект и ретракция',
  'Блок таранной кости · размер и стабильность',
  'Ахилл · уровень и диастаз',
  'Малоберцовые сухожилия · длина расщепления',
  'Подошвенный апоневроз · толщина',
  'Глазодвигательные мышцы · толщина',
  'Боковой край языка · глубина инвазии',
  'Хамстринги · отрыв и ретракция'
 ]),
 'Стадирование':new Set([
  'Брюшина · импланты и асцит',
  'МР-PCI · карта 13 областей',
  'ПЖ · сосудистый контакт при PDAC',
  'Почки · солидный узел и распространение',
  'Шейка матки · FIGO',
  'Эндометрий · FIGO 2023',
  'Шейка матки · карта стадирования',
  'Эндометрий · карта стадирования',
  'Придатки · распространение опухоли',
  'Простата · местное распространение',
  'Прямая кишка · схема mrT',
  'Прямая кишка · MRF · МР-пример',
  'Прямая кишка · EMVI · МР-пример',
  'Прямая кишка · лимфоузлы',
  'Мочевой пузырь · VI-RADS',
  'Прямая кишка · экстрамуральная глубина',
  'Местное стадирование · T',
  'Молочная железа · лимфоузлы',
  'Размах и размер очага',
  'Подозрительные узлы шеи',
  'Слюнные железы · периневральное распространение',
  'Шейка матки · инвазия параметрия на T2',
  'Боковой край языка · глубина инвазии',
  'Носоглотка · периневральное распространение'
 ]),
 'После лечения':new Set([
  'Позвоночник · эпидуральный абсцесс',
  'Позвоночник · диск или рубец',
  'Прямая кишка · рубец или рецидив',
  'Гранулематозный простатит после БЦЖ',
  'PI-RR · местный рецидив',
  'Простата на фоне АДТ · динамика',
  'Ответ после лечения · mrTRG',
  'Прямая кишка · рестадирование',
  'Свищи · контроль после лечения',
  'Ответ на лечение · сопоставление МРТ',
  'ГЦР после лечения · LI-RADS TRA 2024',
  'Глиома после лечения · RANO 2.0',
  'После шва манжеты · Sugaya I–V',
  'После пластики ПКС · каналы',
  'Холестеатома · после операции',
  'Шейка бедра · МР-пример перелома после ЛТ'
 ]),
 'Анатомия и схемы':new Set([
  'Сосуды брыжейки · КТ-анатомия',
  'Забрюшинные затёки · пути распространения',
  'Миомы · интерактивная схема FIGO',
  'Миомы · 3D FIGO',
  'O-RADS MRI · схемы категорий',
  'Эндометриоз · крестцовые корешки',
  'Шейка матки · карта стадирования',
  'Эндометрий · карта стадирования',
  'Эндометриоз · карта распространения',
  'Прямая кишка · схема mrT',
  'Циферблат молочной железы',
  'МРХПГ · варианты слияния протоков',
  'Мужской таз · брюшинная складка на МРТ',
  'Женский таз · брюшинная складка на МРТ',
  'Панкреатические протоки · анатомия и МРХПГ',
  'Селезёнка · МРТ нормы и варианты',
  'Брюшина · сообщения пространств',
  'Фасции и пространства · справочник',
  'МРТ живота · нормальная анатомия',
  'КТ · сегменты печени по Куино',
  'КТ · живот и таз',
  'Забрюшинное пространство · анатомия',
  'Брюшина · сальниковая сумка',
  'Забрюшинные фасции · уровень почек',
  'Артерии мозга · 3D',
  'Диск и корешок · латеральный карман',
  'Конус и конский хвост',
  'Корешок S3 · три плоскости',
  'Корешок S4 · три плоскости',
  'Крестцовое сплетение',
  'Седалищный нерв',
  'Суставная губа · 3D',
  'Манжета · 3D',
  'Надостная мышца · 3D',
  'Hill–Sachs · 3D',
  'Невропатии · уровни поражения',
  'Нервы локтя · ход и компрессия',
  'Дистальный бицепс · прикрепление',
  'Кубитальный канал',
  'Задний межкостный нерв',
  'Круглый пронатор',
  'ТФХК · нормальная анатомия',
  'Нервы · ориентиры на МРТ',
  'Запястье · 3D',
  'Дистальный лучелоктевой сустав · положение',
  'Мениски · RAMP в 3D',
  'Связки · 3D',
  'Хрящ · 3D',
  'Пателлофеморальный сустав · 3D',
  'Нервы колена · топография',
  'RAMP · классификация и схемы',
  'Дельтовидная связка · 3D',
  'Синдесмоз · пучки',
  'Нервы стопы · ориентиры',
  'Тарзальный канал · уровень компрессии',
  'Пространства шеи · локализация',
  'Лимфоузлы шеи · уровни',
  'Парафарингеальное пространство',
  'Каротидное пространство',
  'Зрительные нервы и хиазма',
  'КТ · ориентиры височной кости',
  'Лицевой нерв · сегменты',
  'Плечевое сплетение · анатомия',
  'Ретробульбарное образование · компартмент',
  'Лучевой нерв · задняя межкостная ветвь у локтя',
  'Общий малоберцовый нерв · анатомия на уровне колена',
  'Лучевой нерв до деления · МР-анатомия'
 ]),
 'Примеры и отличия':new Set([
  'Позвоночник · диск или рубец',
  'Прямая кишка · рубец или рецидив',
  'Гранулематозный простатит после БЦЖ',
  'МР-энтерография · активность болезни Крона',
  'Почки · солидный узел и распространение',
  'Надпочечник · химический сдвиг',
  'Надпочечник · рост инциденталомы',
  'Простата на фоне АДТ · динамика',
  'Прямая кишка · MRF · МР-пример',
  'Прямая кишка · EMVI · МР-пример',
  'Прямая кишка · экстрамуральная глубина',
  'Кинетика контрастирования',
  'Категории на снимках',
  'Ответ на лечение · сопоставление МРТ',
  'Селезёнка · МРТ нормы и варианты',
  'IPMN · Киотские критерии',
  'Рассеянный склероз · критерии',
  'Глиома после лечения · RANO 2.0',
  'Диск и корешок · латеральный карман',
  'Остеонекроз головки · ARCO 2019',
  'SLAP · верхняя губа',
  'После шва манжеты · Sugaya I–V',
  'SLAC и SNAC · сравнение',
  'ТФХК · разрыв или вариант нормы',
  'RAMP · классификация и схемы',
  'После пластики ПКС · каналы',
  'Хрящ · сравнение степеней Outerbridge',
  'Вестибулярная шваннома · Koos I–IV',
  'Холестеатома · после операции',
  'Шейка бедра · МР-пример перелома после ЛТ',
  'Шейка матки · инвазия параметрия на T2',
  'Лучевой нерв · задняя межкостная ветвь у локтя',
  'Боковой край языка · глубина инвазии',
  'Хамстринги · отрыв и ретракция',
  'Носоглотка · периневральное распространение',
  'Простата · воспалительный имитатор рака',
  'Острая боль · перекрут придатков',
  'ПСХ · множественные стриктуры',
  'МРХПГ · уровень и причина обрыва',
  'ПЖ · очаговый АИП и PDAC',
  'Тонкокишечная непроходимость',
  'Мезентериальная ишемия · ВБА и ВБВ',
  'Селезёнка · усиление очага',
  'Селезёнка · дефекты перфузии',
  'Забрюшинная масса · орган происхождения',
  'NME · clumped и clustered-ring',
  'Фоновое усиление · BPE',
  'Печень · очаг или диффузный процесс',
  'Жёлчный пузырь · аденомиоматоз и опухоль',
  'Печень · диффузные изменения',
  'Печень · навигатор по находке',
  'Поджелудочная железа · сравнение очагов',
  'Селезёнка · инфаркт, инфекция и травма',
  'Почки · сравнение образований',
  'Надпочечники · феохромоцитома и кровоизлияние',
  'Забрюшинные образования',
  'Поджелудочная железа · кисты',
  'Поджелудочная железа · солидные очаги',
  'МРХПГ · паттерны поражения',
  'Печень · сравнение очагов',
  'Почки · солидные очаги',
  'Печень · ФНГ или аденома',
  'Печень · ГЦР или холангиокарцинома',
  'Селезёнка · инфаркт или абсцесс',
  'Фиброз или лимфома',
  'DESH · борозды у свода',
  'Modic I и спондилодисцит',
  'Возможности МРТ плеча 1,5 Т',
  'Костный Bankart',
  'SIFK и SIF-ON',
  'ZIP · задний рог латерального мениска',
  'Импинджмент голеностопа',
  'Синдесмоз · объём повреждения',
  'Слюнные железы · дифференциальная диагностика',
  'Кистозный лимфоузел',
  'Орбита · диагностический навигатор',
  'Неврит и периневрит · отличия',
  'Верхушка орбиты · компрессия',
  'Опухоль оболочек периферических нервов',
  'Стрессовые переломы · признаки',
  'Липома и атипичная липоматозная опухоль',
  'Головной мозг · сопоставить DWI и ИКД',
  'Кольцевидное усиление · сравнение МР-примеров',
  'Перимедуллярные вены · спинальная дуральная АВФ',
  'Плечо · изолированные изменения подостной мышцы',
  'Плечо · субхондральная линия',
  'Латеральная тендинопатия · разгибатели',
  'Дистальный бицепс · пример частичного разрыва',
  'Полулунная кость · болезнь Кинбека',
  'Полулунная кость · локтезапястная импакция',
  'Задний корень медиального мениска · три плоскости',
  'Верхняя конечность · липома и АЛО',
  'Общий малоберцовый нерв · пример интраневрального ганглия',
  'Отёк костного мозга · паттерны',
  'Костный мозг · очаговое замещение',
  'Костный мозг · диффузное замещение',
  'Кистозный узел или боковая киста',
  'Околоушная железа · два паттерна',
  'Носоглотка · опухоль или гиперплазия',
  'Верхняя конечность · липома и АЛО на МРТ',
  'Нижняя конечность · липома и АЛО на МРТ',
  'Денервация предплечья',
  'Бедро · отслоение или отрыв',
  'Медиальное бедро · денервация',
  'Десмоидный фиброматоз мягких тканей',
  'Десмоидный фиброматоз · нижняя конечность',
  'Яичко · сегментарный инфаркт',
  'Невралгическая амиотрофия · синдром Парсонейджа — Тёрнера'
 ])
};
const organs={
 'Печень':new Set([
  'Печень · перегрузка железом и R2*',
  'ГЦР после лечения · LI-RADS TRA 2024',
  'Печень · очаг или диффузный процесс',
  'Печень · диффузные изменения',
  'Печень · навигатор по находке',
  'КТ · сегменты печени по Куино',
  'Печень · LI-RADS',
  'Печень · сравнение очагов',
  'Печень · ФНГ или аденома',
  'Печень · ГЦР или холангиокарцинома'
 ]),
 'Жёлчные пути и пузырь':new Set([
  'ПСХ · множественные стриктуры',
  'МРХПГ · уровень и причина обрыва',
  'МРХПГ · варианты слияния протоков',
  'Жёлчный пузырь · аденомиоматоз и опухоль',
  'МРХПГ · паттерны поражения'
 ]),
 'Поджелудочная железа':new Set([
  'ПЖ · очаговый АИП и PDAC',
  'IPMN · оценка HRS и WF',
  'ПЖ · сосудистый контакт при PDAC',
  'Панкреатит · классификация скоплений',
  'Панкреатические протоки · анатомия и МРХПГ',
  'Поджелудочная железа · сравнение очагов',
  'IPMN · Киотские критерии',
  'Поджелудочная железа · кисты',
  'Поджелудочная железа · солидные очаги',
  'Панкреатит · скопления'
 ]),
 'Почки':new Set([
  'Почки · выбор категории Bosniak v2019',
  'Почки · расчёт усиления на МРТ',
  'Почки · солидный узел и распространение',
  'Почки · сравнение образований',
  'Кисты почек · Bosniak',
  'Почки · солидные очаги'
 ]),
 'Надпочечники':new Set([
  'Надпочечник · химический сдвиг',
  'Надпочечник · рост инциденталомы',
  'Надпочечники · феохромоцитома и кровоизлияние',
  'Надпочечники · алгоритм'
 ]),
 'Селезёнка':new Set([
  'Селезёнка · усиление очага',
  'Селезёнка · дефекты перфузии',
  'Селезёнка · МРТ нормы и варианты',
  'Селезёнка · инфаркт, инфекция и травма',
  'Селезёнка · инфаркт или абсцесс'
 ]),
 'Кишечник и брыжейка':new Set([
  'МР-энтерография · активность болезни Крона',
  'Стриктура тонкой кишки · SAR 2025',
  'Тонкокишечная непроходимость',
  'Мезентериальная ишемия · ВБА и ВБВ',
  'Сосуды брыжейки · КТ-анатомия'
 ]),
 'Брюшина и фасции':new Set([
  'Брюшина · импланты и асцит',
  'МР-PCI · карта 13 областей',
  'Брюшина · сообщения пространств',
  'Фасции и пространства · справочник',
  'Брюшина · сальниковая сумка',
  'Забрюшинные фасции · уровень почек'
 ]),
 'Забрюшинное пространство':new Set([
  'Забрюшинные затёки · пути распространения',
  'Забрюшинная масса · орган происхождения',
  'Забрюшинные образования',
  'Забрюшинное пространство · анатомия',
  'Фиброз или лимфома',
  'Забрюшинные фасции · уровень почек'
 ]),
 'Общая анатомия':new Set([
  'МРТ живота · нормальная анатомия',
  'КТ · живот и таз'
 ])
};
const target=url=>url.replace(/[?&]guide419=[^#]+/,'');
// A separate control keeps the clinical destination a normal, single-tap link.
const citationCache=new Map();
export function appendGuideLink(list,url,title,withSources){
 const link=document.createElement('a');link.href=url;link.textContent=title;
 if(!withSources){list.append(link);return}
 const key=url+'\n'+title;
 if(!citationCache.has(key))citationCache.set(key,guideReferences(title,url));
 const ids=citationCache.get(key);
 if(!ids.length){list.append(link);return}
 const row=document.createElement('div'),cite=document.createElement('button');
 row.className='guideRef22';
 const [label,year,kind]=documents[ids[0]];
 cite.type='button';cite.textContent=(kind==='R'?'Обзор ':'')+year+' ⓘ';
 cite.title=label+' · '+year;
 cite.setAttribute('aria-haspopup','dialog');
 cite.setAttribute('aria-label','Источники и редакции · '+title+' · '+year);
 cite.onclick=()=>showReference(ids,cite);
 row.append(link,cite);list.append(row);
}
export function mountGuide(before,area=''){
 if(!before||document.getElementById('openGuide419'))return;
 const style=document.createElement('style');
 style.textContent=`
 #openGuide419,#guide419{box-sizing:border-box;font:600 15px/1.35 system-ui;color:#eef8ff}
 #openGuide419{display:flex;align-items:center;gap:10px;width:100%;margin:0 0 8px;min-height:46px;padding:9px 13px;background:#13383e;color:#a8f4e3;border:1px solid #34706e;border-radius:12px;text-align:left}
 #guide419 input::placeholder{color:#aac0cf}
 @media(max-width:699px) and (min-height:720px){
  [data-page=home] .areaGrid{gap:5px;grid-auto-rows:minmax(56px,auto)}
  [data-page=home] .areaCard{padding:4px 6px;min-height:clamp(56px,calc((100dvh - 186px - env(safe-area-inset-bottom))/9),76px)}
  [data-page=home] .areaCard>img{width:38px;height:38px}
 }
 .areaGuide419{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:4px;margin-bottom:6px}
 .areaGuide419 a,.guidePair419 button:last-child{display:grid;place-items:center;min-height:44px;background:#172e40;color:#d7eaff;border:1px solid #37576c;border-radius:10px;font:600 14px/1.2 system-ui;text-decoration:none;text-align:center;overflow-wrap:anywhere}
 .guidePair419{display:grid;grid-template-columns:minmax(0,1fr) 32%;gap:4px;margin-bottom:4px}
 .guidePair419 #openGuide419{margin:0;padding:6px 9px;gap:5px;font-size:14px}
 .guidePair419 #openGuide419 svg{display:none}
 #guide419[data-find] header :is(input,select:not(.findingJump21)),#guide419:not([data-find]) .findingJump21{display:none}
 #guide419 h3{scroll-margin-top:var(--guideTop,0px)}
 #guide419 h3:focus{outline:2px solid #87d8c8;outline-offset:-2px}
 #openGuide419[hidden]{display:none}
 #openGuide419 span{margin-left:auto;font-size:19px}
 #guide419{background:#101b25;border:1px solid #374f5c;border-radius:18px;padding:0;width:min(620px,96vw);max-width:96vw;max-height:92dvh;overflow:auto;overscroll-behavior:contain}
 #guide419::backdrop{background:#040b13c9}
 #guide419 *{box-sizing:border-box;font-family:inherit}
 #guide419 header{position:sticky;top:0;background:#101b25;padding:8px 13px;z-index:1;border-bottom:1px solid #345160}
 #guide419 header>div{display:flex;align-items:center;gap:8px}
 #guide419 button,#guide419 select,#guide419 input{font-size:15px;color:#eff8ff;background:#182e3d;border:1px solid #355160;border-radius:10px;padding:8px;min-height:44px;min-width:0}
 #guide419 input{width:100%;margin-top:7px;font-size:16px}
 #guide419 select{width:100%;margin-top:6px}
 #guide419 button{margin-left:auto;min-width:44px}
 #guide419 h3{margin:0;padding:13px 15px 7px;font-size:14px;color:#87d8c8;background:#132634}
 #guide419 a{display:flex;align-items:center;gap:8px;padding:10px 15px;min-height:46px;border-bottom:1px solid #243642;color:#eef5ff;text-decoration:none;overflow-wrap:anywhere}
 #guide419 .guideRef22{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;padding-right:8px;border-bottom:1px solid #243642}
 #guide419 .guideRef22 a{border:0;align-self:stretch;padding-right:9px}
 #guide419 .guideRef22 button{color:#9ce6d8;font-size:13px;font-weight:600;background:#102e34;border-color:#39655f}
 #guide419 a:after{content:'›';margin-left:auto;color:#83b8c5}
 #guide419 a:focus-visible,#guide419 a:active{background:#23565b}
 #guide419{box-sizing:border-box;max-width:min(100%,96vw);max-height:92vh;max-height:92dvh;font:15px/1.3 system-ui,Arial,sans-serif}
 #guide419[data-find] header>input,#guide419:not([data-find]) .findingJump21{display:none!important}
 #guide419 header>.guideFilters{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;margin:6px 0 0}
 #guide419 .guideFilters select{min-width:0;margin:0;font:500 14px/1.2 system-ui,Arial,sans-serif;text-overflow:ellipsis}
 #guide419 .guideFilters [hidden],#guide419[data-find] .guideFilters{display:none!important}
 #guide419 .guideFilters select:last-child:not([hidden]){grid-column:1/-1}
 #guide419 .guideFilters select[data-set]{background:#18423f;border-color:#70cfc1;color:#c0fff3}
 #guide419 .guideStatus{display:flex;align-items:center;justify-content:space-between;font:14px/1.2 system-ui;color:#b5eee4;gap:6px;margin:4px 12px}
 #guide419 .guideStatus button{color:#a1e5d9}
 #guide419 .guideRef22 button{max-width:36vw;overflow-wrap:anywhere;white-space:normal}
 #guide419 header>div:first-child{font:600 16px/1.18 system-ui,Arial,sans-serif}
 @media(max-height:500px){#guide419 header{position:static}}
 #guide419 p{padding:10px 15px}
 body:has(#guide419[open]){overflow:hidden}
 `;
 document.head.append(style);
 const button=document.createElement('button');button.id='openGuide419';button.type='button';
 button.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="7" height="7" rx="2"/><circle cx="17.5" cy="6.5" r="3.5"/><path d="M3 15h18M3 20h13"/></svg>Схемы и классификации<span>›</span>';
 button.setAttribute('aria-haspopup','dialog');before.before(button);
 const plan=regionalGuide(area);
 // Shared pelvic topics retain their own case ids, including on return from a viewer.
 if(plan&&['female-pelvis','male-pelvis'].includes(area)){
  plan.groups.push(...regionalGuide('pelvis').groups.map(g=>({...g,owner:'pelvis'})));
 }
 let findings=false,trigger=button;
 if(plan){
  const pair=document.createElement('div'),bar=document.createElement('nav');
  pair.className='guidePair419';bar.className='areaGuide419';
  bar.setAttribute('aria-label','Частые схемы и классификации');
  const find=document.createElement('button');find.type='button';find.dataset.caseIndex='';find.textContent='Все разборы';
  find.setAttribute('aria-haspopup','dialog');
  button.before(pair,bar);pair.append(button,find);
  find.onclick=()=>openGuide(true);
  for(const {title,url,detail,routeId} of plan.pins){
   const a=document.createElement('a');a.textContent=title;a.href=url;a.title=detail;
   a.dataset.routeId=routeId;a.setAttribute('aria-label',detail);bar.append(a);
  }
  trigger=find;
 }
 const dialog=document.createElement('dialog');dialog.id='guide419';dialog.setAttribute('aria-label','Схемы и классификации');
 dialog.innerHTML='<header><div>Схемы и классификации<button type="button" aria-label="Закрыть">✕</button></div><input type="search" aria-label="Поиск схемы" placeholder="Киста почки, FIGO, ПИРАДС 4…"><select aria-label="Анатомическая область"></select></header><section></section>';
 document.body.append(dialog);
 const field=dialog.querySelector('header input'),scope=dialog.querySelector('select'),list=dialog.querySelector('section');
 // Start with the current limb. A separate scope keeps adjacent joints available.
 if(area==='upper-limb'||area==='lower-limb')scope.add(new Option('Только '+names.get(area).toLowerCase(),area));
 const jump=document.createElement('select');
 if(plan?.groups.length>1){
  jump.className='findingJump21';jump.setAttribute('aria-label','Перейти к находке');
  jump.add(new Option('К находке · '+plan.groups.length,''));
  plan.groups.forEach((g,i)=>jump.add(new Option(g.title,String(i))));
  scope.after(jump);
  jump.onchange=()=>{
   if(!jump.value)return;
   const target=list.querySelectorAll('h3')[Number(jump.value)];
   jump.value='';
   if(!target)return;
   dialog.style.setProperty('--guideTop',scope.parentElement.offsetHeight+'px');
   target.tabIndex=-1;target.focus({preventScroll:true});target.scrollIntoView({block:'start'});
  };
 }
 if(area)scope.add(new Option(area.endsWith('-limb')?'Включая суставы и кости':names.get(area),'here'));
 scope.add(new Option('Все области',''));
 for(const [id,name] of names)if(!(id===area&&(!related[area]||area.endsWith('-limb')))&&guideRows.some(r=>r[0]===id))scope.add(new Option(name,id));
 const filters=document.createElement('div'),task=document.createElement('select'),organ=document.createElement('select');
 filters.className='guideFilters';
 task.setAttribute('aria-label','Задача');organ.setAttribute('aria-label','Орган или отдел живота');
 scope.after(filters);filters.append(scope,task,organ);
 function options(control,entries,prompt,available){
  const old=control.value;
  control.replaceChildren(new Option(prompt,''));
  for(const [name,titles] of Object.entries(entries)){
   const count=available.filter(r=>titles.has(r.title)).length;
   if(count)control.add(new Option(name+' · '+count,name));
  }
  if([...control.options].some(o=>o.value===old))control.value=old;
  control.toggleAttribute('data-set',!!control.value);
 }
 function refine(keys){
  const available=index.filter(r=>keys.includes(r.area));
  organ.hidden=keys.length!==1||keys[0]!=='abdomen';
  if(organ.hidden)organ.value='';
  options(organ,organs,'Все органы',organ.hidden?[]:available);
  options(task,tasks,'Все задачи',available.filter(r=>!organ.value||organs[organ.value].has(r.title)));
 }
 function render(showRecent=true){
  const query=normalize(field.value);
  const variants=clinicalQueries(query).map(x=>normalize(x).split(' '));
  const keys=scope.value==='here'?[area,...related[area]||[]]:scope.value?[scope.value]:[...new Set(guideRows.map(r=>r[0]))];
  list.replaceChildren();
  const seen=new Set();
  function group(label,rows,branch){
   let head=false;
   for(const {url,title} of rows){
    if(seen.has(target(url)))continue;
    seen.add(target(url));
    if(!head){const h=document.createElement('h3');h.textContent=label;list.append(h);if(branch)addWork(list,branch.owner||area,branch);head=true}
    appendGuideLink(list,url,title,!findings);
   }
  }
  if(findings){
   for(const g of plan.groups){seen.clear();group(g.title,g.links,g)}
   dialog.scrollTop=0;return;
  }
  refine(keys);
  const filtered=!!(task.value||organ.value);
  const accepts=r=>(!organ.value||organs[organ.value].has(r.title))&&(!task.value||tasks[task.value].has(r.title));
  if(showRecent&&!query&&!scope.value&&!filtered){
   try{
    const recent=JSON.parse(localStorage.getItem('recentGuide419')||'[]');
    if(Array.isArray(recent))group('Недавно открывали',recent.map(item=>typeof item==='string'?index.find(r=>r.url===item):
      directCases(item?.query||'').find(r=>r.url===item?.url)).filter(Boolean).slice(0,3));
   }catch{}
  }
  if(query){
   const exact=directCases(query).filter(r=>(!scope.value||keys.includes(r.area))&&
    (!filtered||index.some(t=>t.area===r.area&&target(t.url)===target(r.url)&&accepts(t))));
   group('Быстрый переход',exact);
  }
  for(const key of keys){
   group(names.get(key),index.filter(r=>r.area===key&&accepts(r)&&(!query||
    variants.some(words=>words.every(w=>r.text.includes(w))))));
  }
  if(!list.children.length){
   const p=document.createElement('p');p.textContent='Совпадений нет. ';list.append(p);
   if(scope.value){const all=document.createElement('button');all.textContent='Искать во всех областях';all.onclick=()=>{scope.value=task.value=organ.value='';render()};p.append(all)}
  }
  if(filtered){
   const status=document.createElement('div'),clear=document.createElement('button');
   status.className='guideStatus';status.setAttribute('role','status');
   clear.type='button';clear.textContent='Снять фильтры';
   clear.onclick=()=>{task.value=organ.value='';render(false);task.focus({preventScroll:true})};
   status.append('Найдено · '+list.querySelectorAll('a').length,clear);list.prepend(status);
  }
  dialog.scrollTop=0;
 }
 function save(value){history.replaceState({...history.state,guide419:value},'',location.href)}
 // close fires asynchronously. Clear the saved position before a quick reload
 // can reopen a dismissed guide. A nested reference intercepts cancel in capture.
 function dismiss(){if(history.state?.guide419)save(null)}
 dialog.querySelector('button').onclick=()=>{dismiss();dialog.close()};
 dialog.addEventListener('cancel',e=>{if(!e.defaultPrevented)dismiss()});
 dialog.onclose=()=>{
  if(dialog.open)return;
  dismiss();
  const target=findings&&trigger.getClientRects().length?trigger:findings?document.querySelector('.findingPicker21>summary'):button;
  target?.focus({preventScroll:true});
 };
 field.oninput=()=>render(false);
 task.onchange=organ.onchange=()=>render(false);
 scope.onchange=()=>{task.value=organ.value='';render()};
 function openGuide(mode,recent=true,top=0){
  findings=!!(mode&&plan);
  const title=findings?'Быстрые разборы':'Шкалы и схемы';
  dialog.toggleAttribute('data-find',findings);
  dialog.setAttribute('aria-label',title);
  dialog.querySelector('header div').firstChild.nodeValue=title;
  render(recent);dialog.showModal();dialog.querySelector('button').focus({preventScroll:true});dialog.scrollTop=top;
 }
 button.onclick=()=>openGuide(false);
 list.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
  const work=a.closest('.regionalWork')||a.previousElementSibling?.closest('.regionalWork');
  let active=work;
  if(findings&&!active){
   let prev=a.previousElementSibling;
   while(prev?.tagName==='A')prev=prev.previousElementSibling;
   if(prev?.classList.contains('regionalWork'))active=prev;
  }
  const reader=active?.captureWork?.();
  const position=reader?[...list.querySelectorAll('.regionalWork')].indexOf(active):-1;
  save([field.value,scope.value,dialog.scrollTop,list.querySelector("h3")?.textContent==="Недавно открывали",findings,
   reader?[position,reader.frame,reader.view,reader]:null,task.value,organ.value]);
  if(a.closest('[data-frame]'))return;
  try{
   const url=a.getAttribute('href');
   const item=index.some(r=>r.url===url)?url:{url,query:normalize(field.value)};
   const old=JSON.parse(localStorage.getItem('recentGuide419')||'[]');
   localStorage.setItem('recentGuide419',JSON.stringify([item,...old.filter(x=>(x?.url||x)!==url)].slice(0,3)));
  }catch{}});
 async function resumeGuide(){
  const state=history.state?.guide419;
  if(!Array.isArray(state)||dialog.open)return;
  [field.value,scope.value]=state;
  if(state[6]||state[7]){
   render(false);organ.value=state[7]||'';render(false);task.value=state[6]||'';
  }
  openGuide(state[4],state[3],state[2]);
  if(findings&&Array.isArray(state[5])){
   const [index,frame,viewState,reader]=state[5],wrap=list.querySelectorAll('.regionalWork')[index];
   if(!wrap)return;
   if(reader){
    await wrap.resumeWork(reader);dialog.scrollTop=state[2];return;
   }
   // History entries created before the task and organ filters.
   await wrap.restorePhoto();
   const photo=wrap.querySelector('[data-frame]');
   photo?.querySelectorAll('.row419:first-child button')[frame]?.click();
   photo?.restoreView?.(viewState);dialog.scrollTop=state[2];
  }
 }
 window.addEventListener('pageshow',resumeGuide);
 if(document.readyState==='complete')queueMicrotask(resumeGuide);
}
