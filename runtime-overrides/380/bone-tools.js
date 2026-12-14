import {gallery as comparisonFrames} from './comparison-frames.js';
import {diagnostic,fromGallery} from './diagnostic-pairs.js';
import {review as foldCase, following, revealReview} from './clinical-review.js';
import {catalog} from './search252-catalog.js';
// Store only atlas links. Never persist free text or patient data.
export function readList(key) {
  try {
    const list=JSON.parse(localStorage.getItem('bones-'+key)||'[]');
    return Array.isArray(list)?list.filter(x=>/^bone-[a-z]+\.html#[\w-]+$/.test(x)):[];
  } catch {return []}
}
function save(key,list) {
  try {localStorage.setItem('bones-'+key,JSON.stringify(list));return true}
  catch {return false}
}
const byId=id=>document.getElementById(id);
function button(label,action) {
  const b=document.createElement('button');
  b.type='button'; b.textContent=label; b.onclick=action; return b;
}
const templates={
  edema:'В [кость, отдел, сторона] зона отёкоподобного сигнала [размеры, распределение]. На Т1 [сигнал]. Субхондральная пластинка [состояние]. Линия перелома [данные]. Прилежащие структуры [изменения].',
  fractures:'В [кость, отдел, сторона] [локализация и направление линии, протяжённость]. Смещение [данные]. Суставная поверхность [состояние]. Костный мозг и мягкие ткани [изменения].',
  subchondral:'В [локализация, сторона] субхондрально [сигнал и размеры]. Линия перелома [данные]. Сигнал между линией и суставной поверхностью [характер]. Контур поверхности [состояние]. Хрящ и смежные структуры [изменения].',
  diffuse:'В [область] костный мозг [распределение, симметрия]. Сигнал на Т1 относительно [ориентир] [характер], на жидкостно-чувствительных сериях [характер]. Дополнительные серии [данные]. Очаговые изменения [данные].',
  infection:'В [область, сторона] изменения костного мозга [Т1, Т2 с подавлением жира, протяжённость]. Кортикальный слой [состояние]. Мягкие ткани, жидкостные скопления и свищевые ходы [данные].',
  focus:'В [кость, отдел, сторона] определяется [число и тип изменений] размерами [три размера] мм. Контуры [характер], сигнал на Т1 [характер], на Т2 с подавлением жира [характер]. Кортикальный слой [состояние]. Перифокальный отёк и мягкотканный компонент [данные].'
};
const cues={
  "normal/femur": "Зоны жировой конверсии|Возраст и симметрия|Неоднородность у детей",
  "normal/child-spine": "Т1 тел позвонков|Диск и мышцы с учётом возраста|Взрослые критерии у детей",
  "normal/pelvis": "Симметрия костей таза|Возрастной фон на Т1|Красный мозг у ребёнка",
  "normal/foot": "Пятнистый сигнал предплюсны|Распределение на Т1 и STIR|Остатки красного мозга",
  "normal/hip": "Жир головки и шейки|Сигнал как у подкожного жира|Граница типов мозга",
  "normal/spine": "Жировые участки на Т1|Подавление жира и контуры|Возрастная мозаичность",
  "red/residual": "Остаточный мозг метафиза|Сигнал Т1 относительно мышц|Имитация инфильтрации",
  "red/gcsf": "Диффузное снижение Т1|Срок после стимуляции кроветворения|Имитация прогрессирования",
  "red/focal": "Локальный участок красного мозга|Остаточный жир на Dixon|Сходство с метастазом",
  "red/dixon": "Падение сигнала в противофазе|Сравните одну и ту же зону|Частичный объём",
  "red/equivocal": "Слабое падение сигнала|Морфология и динамика|Один показатель не решает",
  "diffuse/patterns": "Фон и отдельные узлы|Распределение изменений|Очаги на изменённом фоне",
  "diffuse/fat": "Участки высокого Т1|Подавление жира|Псевдоочаг между островками",
  "diffuse/baseline": "Фон на нативном Т1|Серии в фазе и противофазе|Несовпадение срезов",
  "diffuse/anemia": "Снижение Т1 в позвонках|Сравните с диском и мышцей|Анемия имитирует замещение",
  "diffuse/replacement": "Утрата жирового сигнала|Оцените интактные позвонки|Отёк в зоне перелома",
  "diffuse/dark": "Низкий сигнал на Т1 и Т2|КТ и гематологический анамнез|Неспецифичный тёмный сигнал",
  "diffuse/limits": "Распределение и симметрия|Сопоставьте Т1 и Dixon|Визуальная оценка ограничена",
  "edema/hip": "Отёк головки и шейки|Ищите линию и ободок некроза|Скрытый перелом шейки",
  "edema/knee": "Отёк с двух сторон сустава|Соответствие дефекту хряща|Сопутствующий перелом",
  "edema/talus": "Отёк блока таранной кости|Дефект хряща и пластинки|Размер отёка ≠ размер дефекта",
  "edema/heel": "Центр отёка у прикрепления|Состояние сухожилия и фасции|Стрессовый перелом",
  "edema/disuse": "Пятнистый отёк после разгрузки|Связь с иммобилизацией|Неспецифичность рисунка",
  "edema/child": "Пятнистый сигнал стопы|Сравните с Т1 и возрастом|Кроветворный мозг",
  "edema/vessel": "Канал в пяточной кости|Проследите соседние срезы|Сосудистый остаток",
  "edema/artifact": "Неоднородное жироподавление|Сверьте с Т1 и STIR|Псевдоотёк у края поля",
  "edema/stir": "Сигнал на STIR|Сверьте время контрастирования|Изменение сигнала после контраста",
  "fractures/bruise": "Распределение ушиба|Механизм и парные зоны удара|Скрытая линия перелома",
  "fractures/reaction": "Периостальный и костный отёк|Ищите линию в кортикальном слое|Ранний стрессовый перелом",
  "fractures/fatigue": "Линия и периостальный отёк|Плоскость и сторона кортикального дефекта|Питающий канал",
  "fractures/runner": "Уровень поражения обеих голеней|Нагрузка и наличие линии|Разная степень с двух сторон",
  "fractures/sacrum": "Отёк крыльев крестца|Вертикальные линии и перемычка|Имитация метастазов",
  "fractures/neck": "Линия в шейке или впадине|Поле облучения и контур кости|Постлучевой перелом",
  "fractures/lesion": "Перелом в зоне очага|Солидная ткань вне гематомы|Кровь скрывает структуру",
  "subchondral/sifk": "Тёмная линия под пластинкой|Сигнал между линией и хрящом|По отёку размер некроза не оценить",
  "subchondral/root": "Линия перелома плато|Корень и экструзия мениска|Измерение от остеофита",
  "subchondral/sif-on": "Тёмная зона под хрящом на Т2 FS|Толщина зоны и контур плато|Ранний этап без коллапса",
  "subchondral/border": "Толщина тёмной зоны на Т2|Форма поверхности в динамике|Пограничный размер",
  "subchondral/cartilage": "Отёк под дефектом хряща|Ищите отдельную линию перелома|Артроз не исключает SIFK",
  "subchondral/systemic": "Несколько очагов с ободком|Жир в центре и распределение|Перелом на фоне некроза",
  "subchondral/hip": "Географический контур очага|Форма головки и субхондральная линия|Отёк скрывает границу",
  "subchondral/infarct": "Извитой ободок|Жир в центре и динамика|Хрящевой матрикс",
  "patterns/oa": "Субхондральный склероз|Потеря хряща и остеофиты|Сопутствующий перелом",
  "patterns/modic": "Отёк вдоль замыкательных пластинок|Диск и контур пластинок|Инфекционный процесс",
  "patterns/active": "Отёк у крестцово-подвздошного сустава|Эрозии и распределение|Механическая перегрузка",
  "patterns/postpartum": "Локализация отёка таза|Срок после родов|Имитация сакроилиита",
  "patterns/osteomalacia": "Зоны перестройки кости|Множественность и уровень фосфатов|Недостаточностные переломы",
  "patterns/brown": "Экспансивные очаги|Кальций и паратгормон|Опухолевый имитатор",
  "patterns/radiation": "Граница изменения сигнала|Соответствие полю облучения|Скрытый перелом",
  "patterns/response": "Остаточные очаги|Динамика Т1, DWI и ADC|Остаточный сигнал после лечения",
  "infection/acute": "Поражение мозга и надкостницы|Жидкость под надкостницей|Воспаление имитирует опухоль",
  "infection/heel": "Язва и прилежащая кость|Проследите ход до зоны потери Т1|Изолированный отёк",
  "infection/early": "Отёк под язвой|Сохранность жира на Т1|Ранний процесс при сохранном Т1",
  "infection/tract": "Канал через кортикальный слой|Связь с кожей|Слепое окончание хода",
  "infection/sequestrum": "Тёмный костный фрагмент|Кортикальный дефект на КТ|Послеоперационные изменения",
  "infection/cavity": "Полость с краевым усилением|Ищите солидный узел|Некроз опухоли",
  "infection/brodie": "Полость и внутренняя кайма на Т1|Склероз и отёк вокруг|Признак полутени неспецифичен",
  "infection/nidus": "Малый очаг на фоне отёка|Структура очага на КТ|Абсцесс или остеоид-остеома",
  "infection/ewing": "Мягкотканная масса и кость|Абсцесс, деструкция, клиника|Саркома имитирует инфекцию",
  "description/age": "Зрелость скелета|Состояние зоны роста|Возрастные исключения",
  "description/site": "Центр очага|Отдел кости и слой|Распространение смещает центр",
  "description/margin": "Чёткость контура|Ширина переходной зоны|Инфекция имитирует агрессию",
  "description/matrix": "Внутренняя структура|Тип минерализации на КТ|Тёмные перегородки на МРТ",
  "description/cortex": "Кортикальный слой|Вдавление или прорыв|Частичный объём",
  "description/soft": "Внекостное распространение|Узел или реактивный отёк|Гематома имитирует массу",
  "mimics/shoulder": "Разрежение большого бугорка|Жир и трабекулы на Т1|Проекционная псевдокиста",
  "mimics/triangle": "Участок в пяточной кости|Жир и рисунок трабекул|Псевдокиста или липома",
  "mimics/island": "Низкий сигнал на Т1 и Т2|Края и структура на КТ|Остеобластический метастаз",
  "mimics/typical": "Жировой компонент позвонка|Вертикальные трабекулы на КТ|Атипичные маложировые формы",
  "mimics/atypical": "Снижение Т1 в позвонке|Трабекулы, жир и динамика|Сходство с метастазом",
  "mimics/extension": "Выход за контур позвонка|Эпидуральный компонент|Компрессия нервных структур",
  "mimics/fat": "Сигнал как у жира|Подавление на жировой сатурации|Кровь тоже яркая на Т1",
  "mimics/heel": "Жировой очаг в пятке|Структура центра и динамика|Псевдокиста",
  "cysts/levels": "Уровни жидкости|Перегородки и солидные узлы|Уровни неспецифичны",
  "cysts/simple": "Центральная полость|Стенка и кортикальный слой|Кровь после перелома",
  "cysts/abc": "Расширение кости и уровни|Толщина перегородок и усиление|Телеангиэктатическая саркома",
  "cysts/danger": "Солидный узел среди полостей|Деструкция и матрикс на КТ|Уровни бывают и при саркоме",
  "cysts/knee": "Киста у прикрепления задней крестообразной связки|Связь с суставом и хрящ|Дегенеративная киста",
  "cysts/elbow": "Полость локтевого отростка|Края и кортикальный слой на КТ|Отёк имитирует агрессию",
  "cysts/defect": "Кортикальный дефект метафиза|Склеротический ободок|Зависимость от возраста",
  "cysts/nof": "Эксцентричный дефект метафиза|Остаточная толщина кортикального слоя|Риск перелома",
  "cysts/fd": "Матрикс на КТ|Контуры и деформация кости|Вариабельный сигнал МРТ",
  "cartilage/matrix": "Хрящевые дольки на Т2|У остеохондромы канал выроста продолжается в кость|Перегородки имитируют кальций",
  "cartilage/act": "Глубина эндостальных вдавлений|Сравните с толщиной кортикального слоя|Мелкие вдавления при энхондроме",
  "cartilage/grade": "Дольчатый хрящевой очаг|Прорыв кортикального слоя и масса|Степень по МРТ ненадёжна",
  "cartilage/follow": "Динамика хрящевого очага|Сопоставимые плоскости и оси|Разный наклон срезов",
  "cartilage/cap": "Толщина хрящевой шапочки|Отделите жидкость в сумке|Завышение толщины",
  "cartilage/rib": "Рост на поверхности ребра|Шапочка и мягкие ткани|Измерение вместе с жидкостью",
  "cartilage/pelvis": "Хрящевой очаг таза|Деструкция и внекостный рост|Критерии длинной кости",
  "cartilage/surface": "Поверхностный узел|Кортекс и костномозговой канал|Ошибка определения центра",
  "cartilage/epiphysis": "Очаг эпифиза|Возраст и зона роста|Выраженный реактивный отёк",
  "cartilage/cmf": "Эксцентричный дольчатый очаг|Граница и матрикс на КТ|Неспецифичный сигнал Т2",
  "primary/nidus": "Малый очаг в зоне отёка|Ищите нидус на тонких срезах КТ|Реактивный синовит",
  "primary/blastoma": "Очаг задних элементов позвонка|Матрикс и позвоночный канал|Отёк преувеличивает размер",
  "primary/central": "Центр деструкции в кости|Остеоидный матрикс на КТ|Отёк вокруг массы",
  "primary/surface": "Минерализованный вырост|Связь с костномозговым каналом|Сходство с остеохондромой",
  "primary/telangiectatic": "Полости с уровнями|Солидные узлы и матрикс|Сходство с кистой",
  "primary/giant": "Очаг у суставной поверхности|Закрытие зоны роста|Вторичные кистозные изменения",
  "primary/patella": "Очаг надколенника|Возраст и минерализация|Перекрытие МР-признаков",
  "primary/ankle": "Эпиметафизарный очаг|Сустав и субхондральная пластинка|Перелом на фоне очага",
  "primary/ewing": "Масса у диафиза|Протяжённость замещения на Т1|Сходство с остеомиелитом",
  "primary/tibia": "Агрессивный очаг голени|Отдел кости и матрикс|Перекрытие признаков сарком",
  "multiple/blastic": "Тёмные очаги на Т1 и Т2|КТ, анамнез и динамика|Эностозы имитируют метастазы",
  "multiple/intertrabecular": "Замещение жира на Т1|Распределение и Dixon|Малозаметные изменения на КТ",
  "multiple/response": "Склероз после лечения|Сравните с исходными очагами|Репарация имитирует рост",
  "multiple/dixon": "Остаточный жир|Падение сигнала в противофазе|Гиперплазия красного мозга",
  "multiple/patterns": "Тип распределения изменений|Фон и отдельные узлы|Диффузное замещение",
  "multiple/myeloma": "Число и размер очагов|Критерии IMWG и клинический контекст|Повторный подсчёт одного очага",
  "multiple/femur": "Изменение очага бедра|Жир и диффузия в динамике|Остаточный сигнал",
  "multiple/shine": "Высокий сигнал DWI|Сверьте с картой ADC|Просвечивание Т2",
  "multiple/lymphoma": "Внекостная масса|Сопоставьте с изменениями кортикального слоя|Малая деструкция при большой массе",
  "multiple/mimic": "Множественные очаги|Внекостные проявления|Саркоидоз имитирует метастазы",
  "spread/joint": "Граница опухоли и сустава|Проверьте хрящ и капсулу|Выпот не доказывает инвазию",
  "spread/periosteum": "Тип периостальной реакции|Непрерывность на КТ|Агрессивная реакция при инфекции",
  "spread/solid": "Деструкция и солидная ткань|Усиление узла и границы кости|Кровь и некроз",
  "spread/surface": "Центр поверхностной массы|Распространение в канал на Т1|Реактивный отёк",
  "spread/mass": "Внекостный компонент|Узел, жидкость или отёк|Воспалительный инфильтрат",
  "spread/compartment": "Границы по фасциям|Сосуды и нервы в двух плоскостях|Контакт не доказывает инвазию",
  "spread/flare": "Эпидуральные изменения|Сопоставьте с уровнем опухоли|Реактивные изменения",
  "spread/skip": "Отдельный очаг в той же кости|Промежуток нормального мозга|Неполный охват кости",
  "ssr/fat": "Макроскопический жир|Сравните с подкожным жиром|Кровь тоже яркая на Т1",
  "ssr/red": "Сигнал относительно мышцы|Химический сдвиг|Фокальный красный мозг",
  "ssr/matrix": "Матрикс и края|Уточнение на КТ или контроль|Недостающие серии",
  "ssr/history": "Онкологический анамнез|Тип опухоли и динамика|Сопутствующие доброкачественные очаги",
  "ssr/alarm": "Агрессивные признаки|Кортекс, перелом и мягкие ткани|Боль другого происхождения",
  "ssr/cyst": "Киста и истончение кости|Оцените риск перелома|Доброкачественная природа не исключает осложнений",
  "ssr/dense": "Склеротический очаг|Контуры и плотность на КТ|Один порог плотности",
  "ssr/cartilage": "Хрящевой матрикс|Узурация и локализация|Различия таза и длинных костей",
  "ssr/lucent": "Очаг разрежения|Жир и трабекулы на КТ|Сходная плотность разных очагов"
};
const relatedSets=[
 'subchondral/sifk subchondral/sif-on subchondral/cartilage subchondral/root subchondral/border patterns/oa edema/knee',
 'cartilage/matrix cartilage/act cartilage/grade subchondral/infarct cartilage/follow',
 'cartilage/cap cartilage/rib primary/surface cartilage/surface spread/surface',
 'mimics/typical mimics/atypical multiple/intertrabecular mimics/extension',
 'mimics/island multiple/blastic diffuse/dark multiple/response',
 'mimics/fat red/focal mimics/heel mimics/triangle mimics/shoulder',
 'edema/hip subchondral/hip fractures/neck subchondral/systemic',
 'fractures/reaction fractures/fatigue fractures/bruise fractures/runner',
 'fractures/sacrum patterns/radiation multiple/intertrabecular fractures/lesion',
 'edema/talus fractures/bruise cysts/knee edema/heel edema/disuse',
 'infection/heel infection/early edema/heel infection/tract infection/sequestrum',
 'infection/brodie primary/nidus infection/nidus infection/cavity',
 'infection/ewing primary/ewing infection/acute primary/tibia spread/mass',
 'cysts/levels cysts/danger primary/telangiectatic cysts/abc cysts/simple spread/solid',
 'primary/giant cartilage/epiphysis primary/ankle primary/patella',
 'cysts/defect cysts/nof cysts/fd cartilage/cmf',
 'diffuse/anemia diffuse/replacement red/gcsf diffuse/baseline normal/spine diffuse/patterns',
 'red/focal multiple/dixon multiple/intertrabecular red/dixon red/equivocal red/residual',
 'multiple/myeloma multiple/intertrabecular multiple/patterns multiple/mimic multiple/lymphoma multiple/femur',
 'multiple/shine patterns/response multiple/response',
 'patterns/active patterns/postpartum fractures/sacrum',
 'edema/child normal/foot edema/vessel edema/artifact edema/stir'
].map(set=>set.split(' '));
function compareLinks(page){
  const area=document.createElement('nav');
  area.setAttribute('aria-label','С чем сравнить');
  area.id='boneRelated';
  area.style.cssText='display:flex;flex-wrap:wrap;gap:5px;margin:6px 0';
  const screen=byId('screen');
  (screen.nextElementSibling?.matches('.controls')?screen.nextElementSibling:screen).after(area);
  return id=>{
    area.replaceChildren();
    const key=page+'/'+id;
    const set=relatedSets.find(s=>s.includes(key));
    const pool=set||Object.keys(cues).filter(k=>k.startsWith(page+'/'));
    for(const other of pool.filter(x=>x!==key).slice(0,2)){
      const [mod,slug]=other.split('/');
      const a=document.createElement('a');
      a.href='bone-'+mod+'.html'+location.search+'#'+slug;
      a.style.cssText='flex:1 1 124px;padding:7px;min-height:44px;background:#19303b;border:1px solid #33515f;border-radius:10px;font-size:13px;text-decoration:none;overflow-wrap:anywhere';
      const name=catalog.find(i=>i.url==='bone-'+mod+'.html#'+slug)?.title||cues[other].split('|')[0];
      a.textContent=(set?'Сравнить · ':'По теме · ')+name;
      area.append(a);
    }
  };
}
export function essentials(anchor) {
  const page=location.pathname.split('/').pop().slice(5,-5);
  const related=byId('screen')&&!['protocol','ssr'].includes(page)?compareLinks(page):null;
  const panel=document.createElement('details');
  panel.id='boneEssentials';
  panel.setAttribute('aria-label','Что проверить на снимке');
  const lead=document.createElement('summary'),full=document.createElement('div');
  panel.append(lead,full);
  anchor.after(panel);
  const css=document.createElement('style');
  css.textContent=`
    #boneEssentials{background:#122c31;border-left:3px solid #82ddcd;border-radius:8px;margin:4px 0;font:14px/1.3 system-ui;color:#e5edf5}
    #boneEssentials summary{padding:7px 9px;display:block;color:inherit;list-style:none}
    #boneEssentials summary::-webkit-details-marker{display:none}
    #boneEssentials summary:before{content:'＋';color:#82ddcd;float:right}
    #boneEssentials[open] summary:before{content:'−'}
    #boneEssentials b{color:#87ead6}
    #boneEssentials summary div:last-child,#boneEssentials summary div:last-child b{color:#ffdaaa}
    #boneEssentials>div{padding:6px 10px 10px;white-space:pre-line}
    .switch+#boneEssentials:not([open]) summary{height:116px;overflow:auto}
    body.boneQuick label[for="topic"]{position:absolute;clip-path:inset(100%);height:1px;width:1px;overflow:hidden}
    body.boneQuick h1{font-size:17px;line-height:1.15;margin-bottom:2px}
    body.boneQuick .steps{margin:4px 0}
    @media(orientation:portrait){body.boneQuick #screen{height:clamp(245px,47svh,510px)}}
  `;
  document.head.append(css);
  if(related)document.body.classList.add('boneQuick');
  return group=>{
    const key=(group.module||page)+'/'+group.id;
    const references=relatedSets.find(s=>s.includes(key))||[];
    const reference=references.filter(k=>k!==key).map(k=>{
      const [mod,id]=k.split('/');
      return comparisonFrames['bone-'+mod]?.[id];
    }).find(Boolean);
    diagnostic(document,{...fromGallery(reference,cues[key]?.split('|')[1],group.limit||group.pitfall),caseId:group.id,sign:cues[key]?.split('|')[0]||group.pattern});
    related?.(group.id);
    panel.open=false;
    lead.replaceChildren();
    const parts=cues[key]?.split('|')||[group.title,group.pattern,group.pitfall];
    ['Признак','Отличие','Ловушка'].forEach((label,i)=>{
      const line=document.createElement('div'),b=document.createElement('b');
      b.textContent=(i===0&&group.side?group.side+' · ':'')+label+' · ';
      line.append(b,parts[i]);lead.append(line);
    });
    lead.scrollTop=0;
    full.textContent=group.pattern+'\n\n'+group.pitfall;
  };
}
export function tools(page) {
  const nav=document.createElement('nav');
  nav.style.cssText='position:sticky;top:0;z-index:10;display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) 38px;gap:3px;padding:4px 0;background:#10171f';
  nav.setAttribute('aria-label','Быстрый переход');
  const guide=page==='guide';
  const actions=[['Снимки',guide?'comparison':'topic'],['Отличия','pattern'],['Описание','description'],['Вывод','conclusion']];
  for(const [label,id] of actions){
    const b=button(label,()=>{
      const el=byId(id);revealReview(el);
      const detail=el.closest('details'); if(detail)detail.open=true;
      const target=id==='topic'?byId('frame').parentElement:id==='comparison'?document.querySelector('.panels'):el.previousElementSibling||el;
      target.style.scrollMarginTop=nav.offsetHeight+6+'px';
      target.scrollIntoView({block:'start'});
    });
    if(id==='conclusion')b.setAttribute('aria-label','Заключение');
    nav.append(b);
  }
  let link;
  const star=button('☆',()=>{
    const list=readList('stars');
    if(!save('stars',list.includes(link)?list.filter(x=>x!==link):[link,...list])){star.title='Хранилище недоступно';return}
    sync();
  });
  function sync(){
    const on=readList('stars').includes(link);
    star.textContent=on?'★':'☆';star.setAttribute('aria-pressed',String(on));
    star.setAttribute('aria-label',on?'Убрать из избранного':'В избранное');
  }
  nav.append(star);
  for(const b of nav.children)b.style.cssText='padding:2px;min-width:0;font-size:clamp(11px,3.35vw,14px);overflow-wrap:anywhere';
  document.querySelector('h1').after(nav);
  const template=page==='guide'?'В [область и сторона] выявлено [изменение, распределение и размеры]. Сигнал на Т1 [характер], на Т2 с подавлением жира [характер]. Отличительные признаки [данные]. Сопутствующие находки [данные].':templates[page]||(['red','patterns','normal','multiple'].includes(page)?templates.diffuse:templates.focus);
  for(const id of ['description','conclusion']){
    const el=byId(id);
    const box=document.createElement('div');
    box.className='context';
    const draft=id==='description'?template:'МР-картина [изменения, сторона и локализация]. [Степень уверенности и дифференциальный ряд]. [Ограничения исследования и рекомендации по показаниям].';
    const out=document.createElement('textarea');
    out.readOnly=true;out.hidden=true;out.rows=5;out.style.width='100%';
    const status=document.createElement('div');status.setAttribute('role','status');
    async function copy(value){
      out.hidden=true;
      try{await navigator.clipboard.writeText(value);status.textContent='Скопировано'}
      catch{
        out.value=value;out.hidden=false;out.focus();out.select();
        try{if(document.execCommand('copy')){out.hidden=true;status.textContent='Скопировано';return}}catch{}
        status.textContent='Выделите текст и скопируйте вручную';
      }
    }
    const label=id==='description'?'Описание':'Заключение';
    box.append('Учебный пример. Сверьте все данные с исследованием.',document.createElement('br'),
      button('Копировать пример',()=>copy('Учебный пример · '+label+'\n'+el.textContent)),
      button('Пустой шаблон',()=>{out.hidden=!out.hidden;out.value=draft;status.textContent=''}),
      button('Копировать шаблон',()=>copy(draft)),out,status);
    el.after(box);
  }
  const practice=byId('practice');
  if(practice && !practice.contains(byId('conclusion'))) {
    const fold=document.createElement('details'); const summary=document.createElement('summary');
    summary.textContent='Самопроверка';fold.append(summary,practice);byId('conclusion').nextElementSibling.after(fold);

  }
  return id=>{
    const plate=byId('diagram')?.closest('section.box');
    if(plate&&byId('screen')){
      const extra=following(plate).filter(n=>n.matches('section.box,details'));
      foldCase(plate,plate,[byId('boneRelated'),byId('note'),byId('context'),...document.querySelectorAll('#screen ~ details'),...extra],id);
    }
    link='bone-'+page+'.html#'+id;
    save('recent',[link,...readList('recent').filter(x=>x!==link)].slice(0,5));sync();
    for(const box of nav.parentElement.querySelectorAll('textarea[readonly]'))box.hidden=true;
    for(const el of nav.parentElement.querySelectorAll('.context [role=status]'))el.textContent='';
  };
}
