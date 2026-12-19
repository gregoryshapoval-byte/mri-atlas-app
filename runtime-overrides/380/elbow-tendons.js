const ccBy = 'https://creativecommons.org/licenses/by/4.0/';
const ccBySa = 'https://creativecommons.org/licenses/by-sa/3.0/';
const ccByNc = 'https://creativecommons.org/licenses/by-nc/4.0/';
const ccByNcNd = 'https://creativecommons.org/licenses/by-nc-nd/4.0/';
const editor = 'elbow-tendons/';
const patternUrl = id => 'elbow-clinical.html?pattern240=' + id;
const elbowGallery = 'biceps-elbow.html?from=elbow';
const t2FatSat = 'Т2-взвешенная серия с подавлением жира';
const bookFigure = number => 'https://www.ncbi.nlm.nih.gov/books/NBK570155/figure/ch3.Fig' + number + '/';

export const posteriorCases = {
  'triceps-partial': {
    title: 'Частичный разрыв дистального сухожилия трицепса',
    button: 'Трицепс · частичный разрыв',
    frames: [
      [editor + 'triceps-partial.jpg', 'Сагиттальная серия с подавлением жира коротким временем инверсии (STIR)',
        'Буква T отмечает сухожилие трицепса. У прикрепления виден частичный дефект. Поверхностнее сухожилия растянута локтевая сумка с жидкостью и утолщённой синовиальной оболочкой.'],
    ],
    source: {label: 'Anderson и Chung, 2021 · рис. 3.15', url: bookFigure(15), license: ccBy},
    report: 'Частичный разрыв дистального сухожилия трёхглавой мышцы у прикрепления к локтевому отростку. Указать повреждённый слой, размеры дефекта и ретракцию. Описать непрерывность сохранного слоя, латеральное апоневротическое расширение и состояние локтевой сумки.',
    visibility: 'На сагиттальных и аксиальных срезах отдельно проследите поверхностное сухожилие длинной и латеральной головок и глубокий компонент медиальной головки. На схеме показан вариант с повреждением поверхностного слоя. Протяжённость дефекта по ширине оценивают по серии аксиальных срезов.',
    links: [[patternUrl('triceps-full'), 'Сравнить с полным разрывом →'], [patternUrl('olecranon'), 'Сравнить с локтевым бурситом →']],
  },
  'triceps-full': {
    title: 'Полный разрыв дистального сухожилия трицепса',
    button: 'Трицепс · полный разрыв',
    frames: [
      [editor + 'triceps-full.jpg', 'Сагиттальная МРТ', 'Двусторонняя стрелка отмечает промежуток между культёй трицепса и прикреплением к локтевому отростку. Подписи на оригинале: Triceps brachii muscle — трёхглавая мышца плеча, Olecranon tip — верхушка локтевого отростка.'],
    ],
    source: {label: 'Lappen и соавт., 2020 · рис. 5', url: 'https://doi.org/10.1007/s11678-020-00601-0', license: ccBy},
    report: 'Полный разрыв обоих слоёв дистального сухожилия трёхглавой мышцы у прикрепления к локтевому отростку. Ретракция культи — ___ мм. Описать латеральное апоневротическое расширение и отрывной костный фрагмент при их повреждении.',
    visibility: 'На сагиттальных срезах измерьте расстояние от культи до ожидаемого места прикрепления. На аксиальных срезах проверьте, остались ли непрерывные глубокие или краевые волокна. При подозрении на небольшой костный отрыв сопоставьте с рентгенограммой.',
    links: [[patternUrl('triceps-partial'), 'Сравнить с частичным разрывом →']],
  },
  olecranon: {
    title: 'Бурсит подкожной сумки локтевого отростка',
    button: 'Локтевой бурсит',
    frames: [
      [editor + 'olecranon-bursa.jpg', 'Аксиальная серия по протонной плотности с подавлением жира и косая сагиттальная Т1-взвешенная серия',
        'Слева и справа наконечники стрелок указывают на жидкость в подкожной сумке локтевого отростка. Справа стрелка отмечает фрагментированный энтезофит у прикрепления трицепса.'],
    ],
    source: {
      label: 'Lombardi и соавт., 2020 · рис. 24А–Б',
      url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC7509698/figure/F24/',
      license: ccByNcNd,
      licenseLabel: 'Лицензия с указанием авторства, для некоммерческого использования, без переработки',
    },
    report: 'Скопление жидкости в подкожной сумке локтевого отростка размером ___ мм. Стенка ___, содержимое ___, прилежащая клетчатка ___. Дистальное сухожилие трёхглавой мышцы ___.',
    visibility: 'Сопоставьте аксиальные и сагиттальные жидкостно-чувствительные срезы. Подкожная сумка лежит поверхностнее сухожилия. Задний суставной заворот расположен глубже, в области ямки локтевого отростка.',
    links: [[patternUrl('triceps-partial'), 'Проверить прикрепление трицепса →']],
  },
};

export const anteriorCases = {
  'biceps-tend': {
    title: 'Тендинопатия дистального сухожилия бицепса',
    button: 'Бицепс · тендинопатия',
    frames: [
      [editor + 'biceps-tend-axial.jpg', 'Аксиальная ' + t2FatSat, 'Утолщение сухожилия и повышение сигнала около прикрепления к бугристости лучевой кости.'],
      [editor + 'biceps-tend-sagittal.jpg', 'Сагиттальная ' + t2FatSat, 'Тот же случай. На продольном срезе сопоставьте толщину и непрерывность сухожилия.'],
    ],
    source: {
      label: 'Kim и соавт., 2023 · рис. 1А–Б',
      url: 'https://doi.org/10.5397/cise.2023.00164',
      license: ccByNc,
      licenseLabel: 'Лицензия с указанием авторства, для некоммерческого использования',
      adaptation: 'Выделены отдельные панели.',
    },
    report: 'МР-признаки тендинопатии дистального сухожилия двуглавой мышцы плеча. Непрерывность до бугристости лучевой кости сохранена. Убедительного жидкостного дефекта нет.',
    visibility: 'При повышении сигнала на серии с коротким временем эхо проверьте морфологию на Т2-взвешенных срезах с подавлением жира. Обратите внимание на жидкость в прилежащей сумке и оцените её отдельно.',
    links: [[elbowGallery + '#biceps-case-6', 'Сравнить с частичными разрывами в галерее →']],
  },
  'biceps-partial': {
    title: 'Частичный разрыв дистального сухожилия бицепса',
    button: 'Бицепс · частичный разрыв',
    frames: [
      ['biceps-mri/6-1.jpg', 'Сагиттальная МРТ', 'Повреждён компонент длинной головки. Сравните с сохранным компонентом короткой головки.'],
      ['biceps-mri/6-2.jpg', 'Аксиальная МРТ', 'Тот же случай. На соседних уровнях прослеживают оба пучка до бугристости лучевой кости.'],
    ],
    source: {
      label: 'Boyle и MacLean, 2023 · рис. 1',
      url: 'https://doi.org/10.5397/cise.2023.00458',
      license: ccByNc,
      licenseLabel: 'Лицензия с указанием авторства, для некоммерческого использования',
      adaptation: 'Выделены отдельные панели.',
    },
    report: 'Частичный разрыв дистального сухожилия двуглавой мышцы плеча у бугристости лучевой кости. Указать повреждённый пучок, если он различим, размеры дефекта, ретракцию и непрерывность оставшихся волокон.',
    visibility: 'Сопоставьте тонкие аксиальные и продольные срезы через всю бугристость лучевой кости. При сомнительной визуализации полезна дополнительная серия со сгибанием локтя, отведением плеча и супинацией предплечья.',
    links: [
      [elbowGallery + '#biceps-case-6', 'Разрыв пучка длинной головки →'],
      [elbowGallery + '#biceps-case-7', 'Разрыв пучка короткой головки →'],
      [elbowGallery + '#biceps-case-9', 'Частичное отслоение у прикрепления →'],
      [elbowGallery + '#biceps-case-8', 'Комбинированное повреждение пучков →'],
    ],
  },
  'biceps-full': {
    title: 'Полный разрыв дистального сухожилия бицепса',
    button: 'Бицепс · полный разрыв',
    frames: [
      [editor + 'biceps-full.jpg', 'Сагиттальная и аксиальная МРТ, 1,5 Т', 'Вверху сагиттальный срез: разорванное сухожилие окружено гематомой. Внизу аксиальный срез: стрелка отмечает апоневроз бицепса, который частично сохранён.'],
    ],
    source: {
      label: '© RSatUSZ, 2011 · Wikimedia Commons',
      url: 'https://commons.wikimedia.org/wiki/File:MRI._tear_of_the_distal_biceps_tendon..jpg',
      license: ccBySa,
      licenseLabel: 'Лицензия с указанием авторства и сохранением лицензии',
    },
    report: 'Полный разрыв дистального сухожилия двуглавой мышцы плеча на уровне ___. Культя расположена на ___ мм проксимальнее прикрепления. Локтевой апоневроз бицепса ___, двуглаволучевая сумка ___.',
    visibility: 'Проверьте оба компонента, бугристость лучевой кости и проксимальную культю. При сохранённом локтевом апоневрозе ретракция может быть небольшой. Если культя за границей поля обзора, укажите ограничение измерения.',
    links: [[elbowGallery + '#biceps-case-8', 'Сравнить с разрывом одного пучка и частичным повреждением второго →']],
  },
  'biceps-bursa': {
    title: 'Двуглаволучевой бурсит',
    button: 'Двуглаволучевой бурсит',
    frames: [
      [editor + 'bicipitoradial-bursa.jpg', 'Аксиальная ' + t2FatSat, 'Стрелка отмечает жидкость в двуглаволучевой сумке, наконечник стрелки — в межкостной сумке. В этом случае жидкость сопутствует повреждению дистального бицепса.'],
    ],
    source: {
      label: 'Anderson и Chung, 2021 · рис. 3.14Б',
      url: bookFigure(14),
      license: ccBy,
      adaptation: 'Выделена нижняя панель.',
    },
    report: 'Растяжение двуглаволучевой сумки жидкостью до ___ мм. Стенка и содержимое ___. Сухожилие двуглавой мышцы у бугристости лучевой кости ___.',
    visibility: 'Ищите жидкость спереди вокруг дистального сухожилия у бугристости лучевой кости. Волокна оцените отдельно в двух плоскостях. При выраженном растяжении сумки проверьте прилежащий лучевой нерв и его глубокую ветвь.',
    links: [[elbowGallery + '#biceps-case-6', 'Открыть примеры разрывов бицепса →']],
  },
};

// Append to the numeric index only after the previously published cases.
anteriorCases.brachialis={
 title:'Плечевая мышца · ориентиры нормы',button:'Плечевая мышца',
 frames:[
  ['elbow-images/pd-ax1-020.jpg','Аксиальная PD с подавлением жира · норма','Найдите мышцу непосредственно кпереди от плечевой кости, глубже бицепса.'],
  ['elbow-images/pd-ax2-007.jpg','Аксиальная PD с подавлением жира · норма','Проследите дистальное сухожилие к локтевой кости. Сухожилие двуглавой мышцы направляется к лучевой кости.']
 ],
 source:{label:'IMAIOS e-Anatomy · анатомическая серия MRIAtlas. Клинического снимка разрыва в этой карточке нет.'},
 signs:'При травме проверьте мышечное брюшко, мышечно-сухожильный переход и прикрепление. Ищите отёк вдоль волокон, их прерывание и гематому.',
 key:'Проверьте непрерывность дистального бицепса отдельно. Проследите плечевую мышцу к венечному отростку и бугристости локтевой кости.',
 trap:'Изолированный отёк мышцы неспецифичен. Сопоставьте с травмой и распределением изменений в других мышцах.',
 visibility:'Проверьте аксиальные и продольные срезы. Если край отёка выше поля обзора, укажите ограничение оценки протяжённости.',
 report:'Плечевая мышца, уровень ___, характер сигнала ___, непрерывность волокон ___, гематома ___, дистальное сухожилие ___.',
 links:[[patternUrl('biceps-partial'),'Частичный разрыв бицепса →']]
};
export const muscleDiagram=`<svg viewBox="0 0 360 224" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Прикрепление бицепса к лучевой и плечевой мышцы к локтевой кости">
<rect width="360" height="224" rx="14" fill="#102535"/>
<g fill="none" stroke="#7993a6" stroke-width="24" stroke-linecap="round"><path d="M119 130 L110 191 M109 125H130"/><path d="M218 108L210 189 M207 124L228 131"/></g>
<path d="M95 38Q60 64 106 88L132 156L116 90Q142 55 95 38" fill="#69e6e2"/>
<path d="M220 38Q170 53 198 96L206 147L217 100Q251 51 220 38" fill="#ffbf73"/>
<g font-family="sans-serif" font-size="14" text-anchor="middle" fill="#effaff"><text x="96" y="24">Бицепс</text><text x="247" y="24">Плечевая мышца</text><text x="92" y="219">Лучевая кость</text><text x="248" y="219">Локтевая кость</text></g></svg>`;

// Question, specific discriminator, matched comparison, teaching example.
export const tendonReview={
 'biceps-tend':['Волокна доходят до бугристости?','Ищите утолщение и неоднородность без убедительной жидкостной щели. Проверьте обе порции.','biceps-partial','Сухожилие утолщено, неоднородно, прослеживается до бугристости лучевой кости. Убедительных признаков разрыва нет.'],
 'biceps-partial':['Какая часть прикрепления сохранена?','Проследите каждую порцию на соседних срезах. Один компонент может быть полностью оторван при сохранности второго.','biceps-full','У прикрепления дистального сухожилия бицепса дефект 6 × 3 мм. Часть волокон непрерывно прослеживается до бугристости лучевой кости. МР-признаки частичного разрыва.'],
 'biceps-full':['Есть ли хотя бы один непрерывный компонент?','Отдельно проверьте обе порции и апоневроз. При сохранном апоневрозе выраженной ретракции может не быть.','biceps-partial','Оба компонента оторваны от бугристости лучевой кости. Расстояние от места прикрепления до культи вдоль оси сухожилия 38 мм. Апоневроз отчётливо не дифференцируется.'],
 'biceps-bursa':['Жидкость окружает сухожилие или прерывает его?','Сопоставьте содержимое сумки с сигналом в самом сухожилии и отдельно проверьте прикрепление.','biceps-tend','Двуглаволучевая сумка расширена жидкостью до 8 мм в поперечнике. Непрерывность сухожилия бицепса сохранена.'],
 'triceps-partial':['Какой слой непрерывен до локтевого отростка?','Отдельно проследите поверхностную порцию и глубокие волокна медиальной головки.','triceps-full','У локтевого отростка дефект поверхностной порции протяжённостью 9 мм, глубокие волокна сохранены. Частичный разрыв сухожилия трицепса.'],
 'triceps-full':['Подтверждён ли перерыв обоих слоёв?','Проверьте глубокую порцию на аксиальных кадрах, локтевой отросток и возможный отрывной фрагмент.','triceps-partial','Обе порции сухожилия трицепса прерваны у прикрепления. Культя смещена проксимально на 24 мм.'],
 olecranon:['Скопление лежит поверх трицепса?','Определите границы сумки, толщину стенок, перегородки и состояние прилежащих тканей. Проверьте сухожилие.','triceps-partial','В подкожной сумке локтевого отростка жидкость 24 × 16 × 7 мм, стенки утолщены. Сухожилие трицепса непрерывно.'],
 lateral:['Есть ли жидкостный дефект у начала разгибателей?','Сопоставьте утолщение с сохранностью волокон на двух плоскостях.','lateral-partial','Общее сухожилие разгибателей утолщено у начала, сигнал неоднороден. Убедительного дефекта волокон нет.'],
 'lateral-partial':['Что повреждено глубже разгибателей?','Укажите глубину и протяжённость дефекта. Отдельно проследите латеральный связочный комплекс.','lateral','У латерального надмыщелка дефект глубоких волокон общего сухожилия разгибателей 5 × 2 мм. Поверхностные волокна сохранены.'],
 medial:['Непрерывно ли общее начало сгибателей?','Разграничьте изменения сухожилия и лежащей глубже локтевой коллатеральной связки.','medial-partial','Общее сухожилие сгибателей неоднородно утолщено у медиального надмыщелка, непрерывно.'],
 'medial-partial':['Дефект ограничен сухожилием?','Оцените оставшиеся волокна, передний пучок локтевой коллатеральной связки и локтевой нерв.','medial','У начала общего сухожилия сгибателей жидкостный дефект 7 × 3 мм с сохранением части волокон.'],
 brachialis:['К какой кости идёт сухожилие?','На снимках показана норма. Идите от мышцы под бицепсом к проксимальному отделу локтевой кости.','biceps-tend','В дистальной части плечевой мышцы отёк на протяжении 32 мм, без убедительного дефекта волокон и гематомы.']
};
const anterior=[[2165,'Мышца у перехода'],[2168,'Апоневроз'],[9310,'Сухожилие'],[932001,'≈ Длинная головка'],[932002,'≈ Короткая головка'],[1112,'Бугристость'],[2390,'Сумка'],[2170,'Плечевая мышца'],[9375,'Её сухожилие']];
const posterior=[[9269,'Медиальная головка'],[9311,'Сухожилие'],[1127,'Локтевой отросток'],[2387,'Подкожная сумка']];
const outside=[[8255,'Разгибатели'],[1627,'Лучевая коллатеральная'],[146204,'≈ Латеральная локтевая']];
const inside=[[8256,'Сгибатели'],[146201,'≈ Передний пучок'],[7343,'Локтевой нерв']];
const bicepsGuide=[
 ['От мышцы до прикрепления','Начните с нижней трети плеча. На аксиальных кадрах проследите переход мышцы в сухожилие, медиально отходящий апоневроз и обе порции до бугристости. На продольных срезах проверьте длину дефекта. Если культя уходит выше поля обзора, укажите видимый минимум и необходимость захватить проксимальный отдел.'],
 ['Две порции и апоневроз','На бугристости компонент длинной головки обычно лежит проксимальнее, короткой — дистальнее. Раздельное строение бывает нормальным. Назовите головку, только если удалось проследить её ход. Апоневроз (lacertus fibrosus) идёт медиально в фасцию предплечья. Его сохранность не доказывает непрерывность сухожилия.'],
 ['Когда добавить FABS','При сомнительном частичном отрыве или косом ходе сухожилия, если укладка переносима. Плечо отведено над головой, локоть согнут примерно на 90°, предплечье супинировано. По локализатору проведите продольную жидкостно-чувствительную серию вдоль сухожилия от перехода до бугристости. Сохраните стандартные аксиальные срезы. FABS помогает оценить протяжённость повреждения. Преимущество по чувствительности над обычной МРТ не установлено.']
];
export function tendonGroup(id){
 return id.startsWith('biceps')||id==='brachialis'?anterior:id.startsWith('triceps')||id==='olecranon'?posterior:id.startsWith('lateral')?outside:inside;
}
const el=(tag,text)=>{const n=document.createElement(tag);if(text)n.textContent=text;return n};
function link(label,url){const a=el('a',label);a.href=url;return a}
function block(parent,title,body){parent.append(el('h3',title),el('p',body))}
function reportBox(host,template,example){
 const box=el('section'),area=el('textarea'),load=el('button','Вставить шаблон'),copy=el('button','Копировать текст'),status=el('small');
 box.className='tendonTools';
 block(box,'Учебный пример · размеры условные',example);
 box.append(el('h3','Редактируемое описание'));
 area.rows=6;area.placeholder='Введите описание или вставьте пустой шаблон';area.setAttribute('aria-label','Описание находки');area.autocomplete='off';
 load.type=copy.type='button';copy.disabled=true;status.setAttribute('role','status');
 area.oninput=()=>{load.disabled=!!area.value.trim();copy.disabled=!area.value.trim();status.textContent=''};
 load.onclick=()=>{if(!area.value.trim()){area.value=template;area.oninput();area.focus()}};
 copy.onclick=async()=>{try{await navigator.clipboard.writeText(area.value);status.textContent='Скопировано'}catch{area.focus();area.select();status.textContent='Текст выделен для ручного копирования'}};
 box.append(area,load,copy,status);host.append(box);
}
export function tendonNotes(host,id,item,landmarkURL){
 const review=tendonReview[id],group=tendonGroup(id);
 const bursa=['biceps-bursa','olecranon'].includes(id);
 const template=bursa?'Сумка ___, размеры ___ × ___ × ___ мм. Содержимое ___. Стенки ___. Окружающие ткани ___. Прилежащее сухожилие ___.':id==='brachialis'?item.report:
 'Структура и уровень ___. Сигнал и толщина ___. Непрерывность волокон ___. Порция и размеры дефекта (если есть) ___. Ретракция при отрыве ___. Сопутствующие изменения ___.';
 reportBox(host,template,review[3]);
 block(host,'Как измерить',bursa?'Измерьте скопление в трёх осях. Укажите неоднородность, утолщение стенок и окружающий отёк. По одному виду содержимого инфекционную природу установить нельзя.':
 id==='brachialis'?'Измерьте протяжённость отёка вдоль мышцы. Отдельно укажите размеры дефекта и гематомы при наличии.':
 'Для частичного разрыва измерьте протяжённость вдоль волокон и глубину поперёк них. Опишите сохранную порцию. По одному косому срезу процент повреждения не определяйте. При отрыве измерьте расстояние от анатомического прикрепления до конца культи вдоль хода сухожилия. Укажите положение локтя, если известно.');
 if(group===anterior){
  for(const [title,text] of bicepsGuide)block(host,title,text);
  if(id==='brachialis')block(host,'Повреждение мышцы','Сопоставьте направление отёка и волокон на аксиальных и продольных изображениях. Отдельно оцените мышечно-сухожильный переход, внутримышечную гематому, сохранность прикрепления к локтевой кости и соседний бицепс.');
 }
 if(group===posterior)block(host,'Слои трицепса','Поверхностный слой преимущественно образован длинной и латеральной головками, глубокий — медиальной. На сагиттальной серии найдите культю, на аксиальной оцените оставшиеся волокна по ширине. Если слои сливаются, укажите пределы их дифференцировки.');
 block(host,'Ловушки на 1,5 Т','При коротком времени эхо волокна под углом около 55° к основному полю могут выглядеть ярче. Проверьте сигнал на Т2 с длинным временем эхо и морфологию в другой плоскости. Косой срез и частичный объём могут имитировать перерыв.');
 block(host,'Ограничения',item.visibility);
 host.append(el('h3','Ориентиры на нормальной МРТ'));
 const nav=el('div');nav.className='tendonTools';
 for(const [key,title] of group)nav.append(link(title,landmarkURL(key,id)));
 host.append(nav);
 const refs=el('details');refs.append(el('summary','Источники · обзоры и исследования'));
 refs.append(link('МРТ локтя · обзор, 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7509698/'));
 if(group===anterior)refs.append(link('FABS · сравнительное исследование, 2020','https://pubmed.ncbi.nlm.nih.gov/32868013/'),link('Дистальный бицепс · обзор, 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8167284/'),link('Плечевая мышца · клинический случай, 2015','https://pmc.ncbi.nlm.nih.gov/articles/PMC4499689/'));
 if(group===posterior)refs.append(link('Разрывы трицепса · МР-исследование, 2022','https://pubmed.ncbi.nlm.nih.gov/35081601/'));
 refs.className='tendonTools';host.append(refs);

}

const bundleExamples={"bundle7":{"title":"Изолированный разрыв дистального пучка короткой головки","frames":[["biceps-mri/7-1.jpg","МРТ · сагиттальный срез","Сагиттальная и аксиальная МРТ: изолированный разрыв с выраженной ретракцией."],["biceps-mri/7-2.jpg","МРТ · аксиальный срез","Сагиттальная и аксиальная МРТ: изолированный разрыв с выраженной ретракцией."]],"source":{"label":"Boyle & MacLean, 2023 · рис. 2","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC10698130/figure/f2-cise-2023-00458/","license":"https://creativecommons.org/licenses/by-nc/4.0/","licenseLabel":"CC BY-NC 4.0"},"href":"biceps-elbow.html?from=elbow#biceps-case-7"},"bundle8":{"title":"Полный разрыв длинной + частичный короткой","frames":[["biceps-mri/8-1.jpg","МРТ · сагиттальный срез","Комбинированное поражение двух пучков дистального сухожилия."],["biceps-mri/8-2.jpg","МРТ · аксиальный срез","Комбинированное поражение двух пучков дистального сухожилия."]],"source":{"label":"Boyle & MacLean, 2023 · рис. 3","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC10698130/figure/f3-cise-2023-00458/","license":"https://creativecommons.org/licenses/by-nc/4.0/","licenseLabel":"CC BY-NC 4.0"},"href":"biceps-elbow.html?from=elbow#biceps-case-8"},"bundle9":{"title":"Частичное отслоение у бугристости лучевой кости","frames":[["biceps-mri/9-1.jpg","МРТ · сагиттальный срез","Частичное отслоение латеральных волокон от бугристости лучевой кости при сохранении медиальных волокон."],["biceps-mri/9-2.jpg","МРТ · аксиальный срез","Частичное отслоение латеральных волокон от бугристости лучевой кости при сохранении медиальных волокон."]],"source":{"label":"Boyle & MacLean, 2023 · рис. 4","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC10698130/figure/f4-cise-2023-00458/","license":"https://creativecommons.org/licenses/by-nc/4.0/","licenseLabel":"CC BY-NC 4.0"},"href":"biceps-elbow.html?from=elbow#biceps-case-9"},"bundle10":{"title":"Полный разрыв короткой + частичный длинной","frames":[["biceps-mri/10-1.jpg","МРТ · сагиттальная серия по протонной плотности с подавлением жира","Сагиттальная серия по протонной плотности с подавлением жира и аксиальные срезы на разных уровнях бугристости лучевой кости."],["biceps-mri/10-2.jpg","МРТ · аксиальный срез, проксимальная часть энтеза","Сагиттальная серия по протонной плотности с подавлением жира и аксиальные срезы на разных уровнях бугристости лучевой кости."],["biceps-mri/10-3.jpg","МРТ · аксиальный срез, дистальная часть энтеза","Сагиттальная серия по протонной плотности с подавлением жира и аксиальные срезы на разных уровнях бугристости лучевой кости."]],"source":{"label":"Boyle & MacLean, 2023 · рис. 5","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC10698130/figure/f5-cise-2023-00458/","license":"https://creativecommons.org/licenses/by-nc/4.0/","licenseLabel":"CC BY-NC 4.0"},"href":"biceps-elbow.html?from=elbow#biceps-case-10"}};
export function tendonPair(box,id,cases,credit){
 const [question,sign]=tendonReview[id];
 const normal={source:{label:'IMAIOS e-Anatomy · анатомическая серия MRIAtlas'},title:'Норма · дистальный бицепс',frames:[['elbow-images/pd-ax2-013.jpg','Аксиальная PD с подавлением жира','Сухожилие у бугристости лучевой кости.']]};
 const tri={source:normal.source,title:'Норма · трицепс',frames:[['elbow-images/pd-sag-023.jpg','Сагиттальная PD с подавлением жира','Сухожилие кзади от плечевой кости над локтевым отростком.']]};
 cases={...cases,...bundleExamples,'biceps-normal':normal,'triceps-normal':tri};
 const choice=el('select'),grid=el('div'),heading=el('h3',question);
 const normKey=id.startsWith('biceps')?'biceps-normal':id.startsWith('triceps')||id==='olecranon'?'triceps-normal':id.startsWith('medial')?'medial-normal':'normal';
 const closeCases={
  'biceps-tend':['biceps-partial','biceps-bursa'],
  'biceps-partial':['biceps-tend','biceps-full','bundle7'],
  'biceps-full':['biceps-partial','bundle8','bundle10'],
  'biceps-bursa':['biceps-tend','biceps-partial'],
  'triceps-partial':['triceps-full','olecranon'],
  'triceps-full':['triceps-partial'],olecranon:['triceps-partial'],
  lateral:['lateral-partial'],'lateral-partial':['lateral'],
  medial:['medial-partial'],'medial-partial':['medial']
 };
 const keys=closeCases[id]||[];
 box.className='tendonTools';grid.className='tendonAB';
 choice.setAttribute('aria-label','Похожая находка');
 for(const k of keys)choice.add(new Option(cases[k].title,k));
 choice.value=keys[0]||'';
 const diff=el('button','С чем перепутать?');
 diff.type='button';diff.hidden=!keys.length;
 let normalMode=true;
 diff.onclick=()=>{normalMode=!normalMode;draw()};
 function draw(){
  grid.replaceChildren();
  diff.textContent=normalMode?'С чем перепутать?':'Норма / Патология';
  choice.hidden=normalMode||keys.length<2;
  choice.style.display=choice.hidden?'none':'block';
  for(const [label,k] of (normalMode?[['Норма',normKey],['Находка',id]]:[['Находка',id],['Похожий вариант',choice.value]])){
   const item=cases[k],other=k===id?(normalMode?normKey:choice.value):id;
   const index=k.startsWith('bundle')?(['biceps-tend','biceps-bursa'].includes(other)?1:0):(k==='medial'||(k==='biceps-partial'&&['biceps-normal','biceps-tend','biceps-bursa','brachialis'].includes(other)))?1:0;
   const [src,series,note,source]=item.frames[index],fig=el('figure'),photo=el('button'),img=el('img'),cap=el('figcaption');
   photo.type='button';photo.className='elbow-lateral-photo';photo.setAttribute('aria-label','Увеличить · '+item.title);
   img.src=src;img.alt=item.title+' · '+series;photo.append(img);
   const desc=el('span',series+'. '+note);desc.className='elbow-frame-caption';
   const by=el('div');by.className='foot';by.innerHTML=credit(source||item.source);
   cap.append(desc,by);fig.append(el('strong',k===normKey?item.title:label+' · '+item.title),photo,cap);
   if(k!==id&&k!==normKey)fig.append(link('Открыть пример',item.href||patternUrl(k)));
   grid.append(fig);
  }
 }
 choice.onchange=draw;
 const close=el('button','Закрыть сравнение');close.type='button';
 close.onclick=()=>{const btn=box.closest('article').querySelector('.elbow-case-jumps [aria-expanded]');btn?.click();btn?.focus()};
 box.append(close,diff,heading,el('p',sign),choice,el('small','Разные случаи. Плоскость и масштаб могут отличаться. Нажмите снимок для увеличения.'),grid);draw();
}

export const normalDiagrams={
  "biceps-normal": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 500\" role=\"img\" aria-label=\"Бицепс · норма\"><rect width=\"600\" height=\"500\" rx=\"20\" fill=\"#101d2a\"/><text x=\"24\" y=\"32\" fill=\"#edf5ff\" font-size=\"20\"><tspan x=\"24\" dy=\"0\">Бицепс · норма</tspan></text><text x=\"24\" y=\"58\" fill=\"#94aabe\" font-size=\"13\"><tspan x=\"24\" dy=\"0\">Сагиттальная проекция · ход к лучевой кости</tspan></text><path d=\"M295 100L295 190\" fill=\"none\" stroke=\"#556779\" stroke-width=\"48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M365 216Q324 244 328 295L340 424\" fill=\"none\" stroke=\"#556779\" stroke-width=\"48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M225 279L218 422\" fill=\"none\" stroke=\"#556779\" stroke-width=\"48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M270 218Q300 254 330 220\" fill=\"none\" stroke=\"#73d9c3\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M202 251Q225 241 249 253\" fill=\"none\" stroke=\"#73d9c3\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"24\" y=\"106\" fill=\"#c6d7e9\" font-size=\"13\"><tspan x=\"24\" dy=\"0\">Спереди</tspan></text><text x=\"440\" y=\"106\" fill=\"#c6d7e9\" font-size=\"13\"><tspan x=\"440\" dy=\"0\">Сзади</tspan></text><path d=\"M143 119Q143 228 211 326\" fill=\"none\" stroke=\"#f5c276\" stroke-width=\"18\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M30 365L206 316\" stroke=\"#c6d7e9\" fill=\"none\"/><text x=\"30\" y=\"360\" fill=\"#c6d7e9\" font-size=\"15\"><tspan x=\"30\" dy=\"0\">Непрерывное сухожилие</tspan></text><path d=\"M28 148L143 160\" stroke=\"#c6d7e9\" fill=\"none\"/><text x=\"28\" y=\"143\" fill=\"#c6d7e9\" font-size=\"15\"><tspan x=\"28\" dy=\"0\">Дистальный бицепс</tspan></text><text x=\"24\" y=\"475\" fill=\"#c6d7e9\" font-size=\"13\"><tspan x=\"24\" dy=\"0\">Кость · хрящ · сухожилия/связки</tspan></text></svg>",
  "triceps-normal": "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 600 500\" role=\"img\" aria-label=\"Трицепс · норма\"><rect width=\"600\" height=\"500\" rx=\"20\" fill=\"#101d2a\"/><text x=\"24\" y=\"32\" fill=\"#edf5ff\" font-size=\"20\"><tspan x=\"24\" dy=\"0\">Трицепс · норма</tspan></text><text x=\"24\" y=\"58\" fill=\"#94aabe\" font-size=\"13\"><tspan x=\"24\" dy=\"0\">Сагиттальная проекция · задняя поверхность</tspan></text><path d=\"M295 100L295 190\" fill=\"none\" stroke=\"#556779\" stroke-width=\"48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M365 216Q324 244 328 295L340 424\" fill=\"none\" stroke=\"#556779\" stroke-width=\"48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M225 279L218 401\" fill=\"none\" stroke=\"#556779\" stroke-width=\"48\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M270 218Q300 254 330 220\" fill=\"none\" stroke=\"#73d9c3\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M202 251Q225 241 249 253\" fill=\"none\" stroke=\"#73d9c3\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"24\" y=\"106\" fill=\"#c6d7e9\" font-size=\"13\"><tspan x=\"24\" dy=\"0\">Спереди</tspan></text><text x=\"440\" y=\"106\" fill=\"#c6d7e9\" font-size=\"13\"><tspan x=\"440\" dy=\"0\">Сзади</tspan></text><path d=\"M390 116L383 223\" fill=\"none\" stroke=\"#f5c276\" stroke-width=\"9\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M408 116L394 219\" fill=\"none\" stroke=\"#f5c276\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M401 291L382 213\" stroke=\"#c6d7e9\" fill=\"none\"/><text x=\"401\" y=\"286\" fill=\"#c6d7e9\" font-size=\"15\"><tspan x=\"401\" dy=\"0\">Глубокий слой</tspan></text><path d=\"M430 149L405 153\" stroke=\"#c6d7e9\" fill=\"none\"/><text x=\"430\" y=\"144\" fill=\"#c6d7e9\" font-size=\"15\"><tspan x=\"430\" dy=\"0\">Трицепс</tspan></text><path d=\"M27 353L364 223\" stroke=\"#c6d7e9\" fill=\"none\"/><text x=\"27\" y=\"348\" fill=\"#c6d7e9\" font-size=\"15\"><tspan x=\"27\" dy=\"0\">Локтевой отросток</tspan></text><text x=\"24\" y=\"475\" fill=\"#c6d7e9\" font-size=\"13\"><tspan x=\"24\" dy=\"0\">Кость · хрящ · сухожилия/связки</tspan></text></svg>"
};
