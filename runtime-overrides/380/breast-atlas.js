import {kinetics} from './breast-station-ge-math.js';
const frames=[
 [
  "breast-birads/biopsy-1.webp",
  "breast-birads.html#biopsy"
 ],
 [
  "breast-birads/biopsy-2.webp",
  "breast-birads.html#biopsy"
 ],
 [
  "breast-birads/cancer-1.webp",
  "breast-birads.html#cancer"
 ],
 [
  "breast-birads/cysts-1.png",
  "breast-birads.html#cysts"
 ],
 [
  "breast-birads/cysts-2.png",
  "breast-birads.html#cysts"
 ],
 [
  "breast-birads/follow-up-1.webp",
  "breast-birads.html#follow-up"
 ],
 [
  "breast-birads/follow-up-control.png",
  "breast-birads.html#follow-up"
 ],
 [
  "breast-bpe/bpe-marked.png",
  "breast-bpe.html#levels"
 ],
 [
  "breast-bpe/bpe-mild.webp",
  "breast-bpe.html#levels"
 ],
 [
  "breast-bpe/bpe-minimal.png",
  "breast-bpe.html#levels"
 ],
 [
  "breast-bpe/bpe-moderate.png",
  "breast-bpe.html#levels"
 ],
 [
  "breast-bpe/fgt-a.png",
  "breast-bpe.html#fgt"
 ],
 [
  "breast-bpe/fgt-b.png",
  "breast-bpe.html#fgt"
 ],
 [
  "breast-bpe/fgt-c.webp",
  "breast-bpe.html#fgt"
 ],
 [
  "breast-bpe/fgt-d.png",
  "breast-bpe.html#fgt"
 ],
 [
  "breast-implants/extracapsular.jpg",
  "breast-implants.html#implant-extracapsular"
 ],
 [
  "breast-implants/intracapsular.jpg",
  "breast-implants.html#implant-intracapsular"
 ],
 [
  "breast-implants/normal.jpg",
  "breast-implants.html#implant-folds"
 ],
 [
  "breast-implants/seroma.jpg",
  "breast-implants.html#implant-seroma"
 ],
 [
  "breast-mimics/abscess-a.webp",
  "breast-mimics.html#abscess"
 ],
 [
  "breast-mimics/abscess-b.png",
  "breast-mimics.html#abscess"
 ],
 [
  "breast-mimics/abscess-c.webp",
  "breast-mimics.html#abscess"
 ],
 [
  "breast-mimics/adenosis-b.png",
  "breast-mimics.html#adenosis"
 ],
 [
  "breast-mimics/adenosis-c.png",
  "breast-mimics.html#adenosis"
 ],
 [
  "breast-mimics/adenosis-e.png",
  "breast-mimics.html#adenosis"
 ],
 [
  "breast-mimics/papilloma-c.png",
  "breast-mimics.html#papilloma"
 ],
 [
  "breast-mimics/papilloma-d.png",
  "breast-mimics.html#papilloma"
 ],
 [
  "breast-mimics/rim-cancer-a.png",
  "breast-mimics.html#rim-cancer"
 ],
 [
  "breast-postop/enhancing-fat-necrosis-b.webp",
  "breast-postop.html#enhancing-fat-necrosis"
 ],
 [
  "breast-postop/enhancing-fat-necrosis-c.webp",
  "breast-postop.html#enhancing-fat-necrosis"
 ],
 [
  "breast-postop/enhancing-fat-necrosis-d.webp",
  "breast-postop.html#enhancing-fat-necrosis"
 ],
 [
  "breast-postop/fat-necrosis-b.webp",
  "breast-postop.html#fat-necrosis"
 ],
 [
  "breast-postop/fat-necrosis-c.webp",
  "breast-postop.html#fat-necrosis"
 ],
 [
  "breast-postop/fat-necrosis-d.webp",
  "breast-postop.html#fat-necrosis"
 ],
 [
  "breast-postop/radiation-a.webp",
  "breast-real.html#background-comparison"
 ],
 [
  "breast-postop/radiation-b.png",
  "breast-postop.html#radiation"
 ],
 [
  "breast-postop/recurrence-a.webp",
  "breast-postop.html#recurrence"
 ],
 [
  "breast-postop/recurrence-b.webp",
  "breast-postop.html#recurrence"
 ],
 [
  "breast-postop/recurrence-c.webp",
  "breast-postop.html#recurrence"
 ],
 [
  "breast-postop/scar-a.png",
  "breast-postop.html#scar"
 ],
 [
  "breast-postop/scar-b.png",
  "breast-postop.html#scar"
 ],
 [
  "breast-postop/seroma-a.webp",
  "breast-postop.html#seroma"
 ],
 [
  "breast-postop/seroma-b.webp",
  "breast-postop.html#seroma"
 ],
 [
  "breast-postop/seroma-c.webp",
  "breast-postop.html#seroma"
 ],
 [
  "breast-postop/seroma-d.webp",
  "breast-postop.html#seroma"
 ],
 [
  "breast-real/clumped-ilc-adc.png",
  "breast-real.html#clumped-ilc"
 ],
 [
  "breast-real/clumped-ilc-dwi.png",
  "breast-real.html#clumped-ilc"
 ],
 [
  "breast-real/clumped-ilc-sub.webp",
  "breast-real.html#clumped-ilc"
 ],
 [
  "breast-real/fibroadenoma-adc.webp",
  "breast-real.html#fibroadenoma"
 ],
 [
  "breast-real/fibroadenoma-dce.webp",
  "breast-real.html#fibroadenoma"
 ],
 [
  "breast-real/fibroadenoma-dwi.webp",
  "breast-real.html#fibroadenoma"
 ],
 [
  "breast-real/fibroadenoma-t2.webp",
  "breast-real.html#fibroadenoma"
 ],
 [
  "breast-real/invasive-mass-adc.webp",
  "breast-real.html#invasive-mass"
 ],
 [
  "breast-real/invasive-mass-dce.webp",
  "breast-real.html#invasive-mass"
 ],
 [
  "breast-real/invasive-mass-dwi.webp",
  "breast-real.html#invasive-mass"
 ],
 [
  "breast-real/invasive-mass-t2.webp",
  "breast-real.html#invasive-mass"
 ],
 [
  "breast-real/linear-idc-adc.webp",
  "breast-real.html#linear-idc"
 ],
 [
  "breast-real/linear-idc-dwi.webp",
  "breast-real.html#linear-idc"
 ],
 [
  "breast-real/linear-idc-sub.webp",
  "breast-real.html#linear-idc"
 ],
 [
  "breast-real/linear-inflammation-adc.webp",
  "breast-real.html#linear-inflammation"
 ],
 [
  "breast-real/linear-inflammation-dwi.png",
  "breast-real.html#linear-inflammation"
 ],
 [
  "breast-real/linear-inflammation-sub.webp",
  "breast-real.html#linear-inflammation"
 ],
 [
  "breast-real/segmental-dcis-post.webp",
  "breast-real.html#segmental-dcis"
 ],
 [
  "breast-response/complete-a.webp",
  "breast-response.html#complete"
 ],
 [
  "breast-response/complete-b.webp",
  "breast-response.html#complete"
 ],
 [
  "breast-response/false-residual-a.png",
  "breast-response.html#false-residual"
 ],
 [
  "breast-response/false-residual-b.png",
  "breast-response.html#false-residual"
 ],
 [
  "breast-response/false-residual-d.png",
  "breast-response.html#false-residual"
 ],
 [
  "breast-response/partial-a.webp",
  "breast-response.html#partial"
 ],
 [
  "breast-response/partial-b.webp",
  "breast-response.html#partial"
 ],
 [
  "breast-response/partial-c.webp",
  "breast-response.html#partial"
 ],
 [
  "breast-response/residual-dcis-a.png",
  "breast-response.html#residual-dcis"
 ],
 [
  "breast-response/residual-dcis-b.png",
  "breast-response.html#residual-dcis"
 ],
 [
  "breast-response/residual-dcis-d.png",
  "breast-response.html#residual-dcis"
 ],
 [
  "breast-staging/extent-h3a.webp",
  "breast-staging.html#extent"
 ],
 [
  "breast-staging/extent-h3b.webp",
  "breast-staging.html#extent"
 ],
 [
  "breast-staging/nipple-h7a.webp",
  "breast-staging.html#nipple"
 ],
 [
  "breast-staging/nipple-h7b.webp",
  "breast-staging.html#nipple"
 ],
 [
  "breast-staging/nodes-h15a.webp",
  "breast-staging.html#nodes"
 ],
 [
  "breast-staging/nodes-h15c.webp",
  "breast-staging.html#nodes"
 ],
 [
  "breast-staging/nodes-h15d.webp",
  "breast-staging.html#nodes"
 ],
 [
  "breast-staging/nodes-k5f.png",
  "breast-staging.html#nodes"
 ],
 [
  "breast-staging/posterior-h14a.webp",
  "breast-staging.html#posterior"
 ],
 [
  "breast-staging/posterior-h14b.webp",
  "breast-staging.html#posterior"
 ],
 [
  "breast-staging/posterior-k5e.png",
  "breast-staging.html#posterior"
 ],
 [
  "breast-staging/skin-h11b.webp",
  "breast-staging.html#skin"
 ],
 [
  "breast-staging/skin-h12a.webp",
  "breast-staging.html#skin"
 ],
 [
  "breast-staging/skin-h12b.webp",
  "breast-staging.html#skin"
 ]
];
// The image index refers to the bundled publication panels, not DICOM slices.
// Each row keeps the teaching diagram separate from clinical evidence.
const topics={
mass:['Узел · форма и контур','Сначала оцените силуэт, затем весь край на ранней фазе. Даже короткий нечёткий участок важен.',
'Овал|Дольчатая|Круглая|Неправильная|Чёткий край|Нечёткий участок|Спикулы|Радиальный рубец',
'49 Дольчатый, граница чёткая|53 Неправильная форма|51 Фиброаденома · T2|55 Карцинома · T2|23 Спикулы при аденозе|28 Жировой некроз',
'Спикулы возможны и при доброкачественных изменениях. Радиальный рубец на схеме показан как деформация с лучами. Сопоставьте два случая радиального рубца с аденозом.',
'Узел [форма], края [характер], размеры [три оси] мм. На T2 [гиперинтенсивный / без равномерно высокого сигнала]. На участке [локализация] граница нечёткая.',9975519],
inside:['Узел · усиление','Проверьте, где сохраняется слабый сигнал внутри узла. Тёмная перегородка пересекает узел, при ободковом усилении слабее усиливается центр.',
'Однородное|Неоднородное|Тёмные перегородки|Толстый ободок',
'49 Перегородка · DCE|53 Неоднородное · DCE|27 Ободок при раке|21 Стенки абсцесса|19 Абсцесс · T2 FS|20 Абсцесс · T1 + КУ',
'Сопоставьте стенку и содержимое на T2, DWI и ИКД. В этой паре нет диффузионных серий. Ободок встречается при опухоли и воспалении.',
'Узел неправильной формы с толстым неравномерно усиливающимся ободком и менее интенсивно усиливающимся центром.',9975519],
distribution:['NME · распределение','Проследите всю зону на соседних срезах. Справа на схеме сосок. Треугольник с вершиной к соску указывает на сегментарное распределение.',
'Фокальное|Линейное|Сегментарное|Регионарное|Диффузное|Несколько областей¹',
'58 Линейное · рак|61 Линейное · воспаление|62 Сегментарное · DCIS|34 Асимметрия фона',
'Фокальное занимает менее квадранта, регионарное охватывает большой объём без протокового рисунка. При диффузном усилении особенно важно исключить BPE. ¹ Прежний термин multiple regions вынесен для чтения старых протоколов. В BI-RADS v2025 пять вариантов.',
'В [отдел] определяется [распределение] усиление без объёмного образования, протяжённость [ ] мм. Внутренний рисунок [ ].','nme'],
texture:['NME · внутренний рисунок','Сравнивайте участки одинакового размера. Ищите повторяющиеся тёмные центры внутри тонких ободков.',
'Однородный|Неоднородный|Clumped · глыбки|Clustered-ring · кольца',
'47 Clumped · субтракция|62 Смешанный рисунок · DCIS|58 Линейная зона · субтракция|46 Дольковый рак · DWI|45 Дольковый рак · ИКД',
'При неоднородном рисунке интенсивность меняется беспорядочно. При clumped выделяются отдельные глыбки. Пробелы между ними легко принять за центры колец. На DWI и ИКД тип усиления не определяют.',
'Сегментарная зона NME со сгруппированными мелкими кольцами усиления.','nme'],
background:['Фон и NME','Сначала сравните обе железы на первой постконтрастной фазе. Сопоставьте усиление с распределением железистой ткани.',
'Симметричный фон|Асимметричный фон|Регионарное NME|Сегментарное NME',
'34 После облучения слева|35 Та же асимметрия · SUB|62 Сегментарное NME|9 Минимальное BPE|8 Слабое|10 Умеренное|7 Выраженное',
'После облучения фон может быть слабее на стороне лечения. Уточните, формирует ли усиление самостоятельную область, отличимую от фона. Четыре степени BPE показаны на разных исследованиях.',
'Фоновое паренхиматозное усиление [степень], асимметричное, менее выражено слева.',9975519],
duct:['Проток · содержимое или узел','На T2 проследите проток. При высоком исходном T1-сигнале проверьте прирост на совмещённых pre/post и субтракции.',
'Эктазия · T2|Кровь / белок · T1|Содержимое · SUB|Узел · SUB',
'25 Папиллома · T2|26 Узел после контраста|58 Линейное NME|61 Воспаление',
'Кровь и белковый секрет могут быть яркими на T1. По одному сигналу разделить их нельзя. Проверьте, сохраняется ли усиливающийся пристеночный компонент на соседнем срезе.',
'В расширенном ретроареолярном протоке визуализируется пристеночный компонент [ ] мм с контрастным усилением.',8010557],
surface:['Сосок и кожа','Оцените расстояние до соска, непрерывность усиления, асимметрию самого соска и отдельно изменения кожи.',
'До соска есть зазор|Доходит до соска|Контакт с кожей|Отёк кожи',
'76 Сосковый комплекс · A|77 Сосковый комплекс · B|85 Зазор до кожи|86 Прилежание|87 Изменения кожи',
'Достижение основания соска само по себе не доказывает инвазию. При односторонней стойкой экземе соска учитывайте болезнь Педжета даже при отрицательной МРТ. Утолщение кожи требует клинической корреляции.',
'Зона усиления доходит до основания соска. Асимметричное усиление соска [есть / нет]. Кожа [описание].',8010557],
nodes:['Лимфоузлы · морфология','Сопоставьте толщину коры по окружности, сохранность жировых ворот и симметрию с противоположной стороной.',
'Тонкая кора|Диффузное утолщение|Локальное выбухание|Ворота не видны',
'78 Уровень I|79 Уровни I–II|80 Уровни II–III|81 Парастернальный узел',
'Равномерное утолщение возможно при реактивных изменениях. Фокальное выбухание и потеря ворот повышают подозрение. Сравните нормальный интрамаммарный узел и патологические аксиллярные узлы. Реактивный вариант показан на схеме.',
'Слева на уровне [ ] определяются [ ] узлов с [морфология коры и ворот].',9454572],
levels:['Аксилла и грудная стенка','На первой схеме слева латеральная сторона. Голубая полоса обозначает малую грудную мышцу. I латеральнее, II позади, III медиальнее её медиального края.',
'Латерально → медиально|Контакт|В мышце|Глубже мышцы',
'79 Малая грудная мышца|80 Уровни II и III|81 Вдоль грудины|82 Контакт с мышцей|83 Усиление мышцы|84 Грудная стенка',
'На схемах грудной стенки бирюзовая полоса обозначает большую грудную мышцу, серая — более глубокие структуры. Оцените глубину распространения. Изолированное вовлечение грудной мышцы не является основанием для T4a. Ищите распространение на рёбра, межрёберные мышцы или переднюю зубчатую мышцу.',
'Задний край опухоли прилежит к большой грудной мышце. Патологическое усиление мышцы [ ]. Глубжележащие структуры [ ].',8792128],
extent:['Размах опухоли','Измерьте индексный узел, промежуток между ближайшими краями и общий размах по крайним точкам. На схеме размеры условные.',
'Узел 22 мм|Зазор 8 мм|Размах 36 мм|Разные квадранты',
'74 Узел и отдельный очаг|75 Усиление до соска|62 Сегментарная зона',
'Пример на одной прямой — узел 22 мм, промежуток 8 мм, очаг 6 мм. В разных плоскостях измеряйте общий размах напрямую. Для мультифокальности и мультицентричности укажите квадранты, часы и расстояния. Сумма размеров не определяет T.',
'Основной узел [ ] мм. Отдельная находка [ ] мм на расстоянии [ ] мм от края. Общая протяжённость изменений [ ] мм.',8792128],
bed:['Ложе операции','Сравните нативную T1, жидкостно-чувствительную серию, субтракцию и предыдущее исследование. Обратите внимание на новый узловой компонент.',
'Серома|Гематома · T1|Грануляции по краю|Пристеночный узел',
'41 Серома · STIR|42 Серома · SUB|39 Рубец и клипса|40 Рубец после КУ|36 Рецидив · исходная T2|37 Исходная T1 + КУ|38 Позднее исследование|31 Жировой некроз · T1|32 STIR|33 SUB',
'Сигнал гематомы зависит от давности. Тонкое периферическое усиление возможно при заживлении. В данном случае рецидива после исчезновения полости появилось линейное усиление. Узловой вариант показан отдельно на схеме.',
'В ложе операции по сравнению с [дата] появился участок [морфология] усиления размером [ ] мм.',9975519],
implant:['Имплант · оболочка и капсула','Бирюзовый контур — капсула, тёмная линия — оболочка. Проследите её на соседних срезах и в другой плоскости.',
'Радиальная складка|Замочная скважина|Субкапсулярная линия|Лингвини|Вне капсулы|Жидкость',
'17 Целая оболочка|16 Внутрикапсульный разрыв|15 Силикон вне капсулы|18 Серома',
'При складке листки оболочки соприкасаются. При признаке замочной скважины между ними виден силикон. Одиночный сомнительный признак требует проверки. Внекапсульный силикон подтвердите на силикон-селективных сериях. Оцените стенку поздней серомы и узлы.',
'Спавшаяся оболочка определяется в виде волнистых линий внутри капсулы. Силикон за пределами фиброзной капсулы [ ].',3259319],
response:['После терапии · форма ответа','Сопоставьте одну область во всех исследованиях по клипсе и устойчивым ориентирам. Пунктир обозначает исходное ложе.',
'Исходная опухоль|Концентрическое уменьшение|Фрагментация|Остаточное NME|Нет видимого усиления|Позднее усиление',
'68 Частичный ответ · до|69 Промежуточное|70 После лечения|63 Полный МР-ответ · до|64 После лечения|71 DCIS · до лечения|72 DCIS · ранняя|73 DCIS · поздняя|66 Без остатка · ранняя|67 Без остатка · поздняя',
'При фрагментации измеряйте размах всех подозрительных фрагментов и отдельно крупнейший. Позднее усиление встречается при остаточном DCIS и доброкачественных изменениях. Полный МР-ответ не гарантирует pCR.',
'В ложе исходной опухоли [рисунок остаточного усиления]. Наибольший компонент [ ] мм, общий размах [ ] мм, положение клипсы [ ].',9739275],
risk:['BI-RADS · контроль или биопсия','Сопоставьте исходные изображения и контроль. Укажите конкретный признак, из-за которого меняется тактика.',
'Овал с чётким краем|Новый нечёткий край|Спикулы|Толстый ободок',
'5 Исходно · категория 3|6 Рост через два года|0 Категория 4A · аксиально|1 Тот же узел · сагиттально|2 Категория 5|3 Киста · T2|4 Киста · после КУ',
'Для BI-RADS 3 важны показания и исходный риск. Классическая ситуация — впервые выполненный скрининг высокого риска с типичным вероятно доброкачественным узлом. Рост или ухудшение морфологии требуют пересмотра.',
'По сравнению с [дата] узел увеличился, контур стал неровным. BI-RADS 4. Рекомендована морфологическая верификация.',9549780],
ge:['GE · от серии к ROI','Сначала сопоставьте T2, DCE, DWI и ИКД одного узла. Затем сравните клинические случаи и отдельно проверьте влияние ROI на учебной кривой.',
'Солидный компонент|Край и фон',
'55 Рак · T2|53 Рак · DCE|54 Рак · DWI|52 Рак · ИКД|51 Фиброаденома · T2|49 Фиброаденома · DCE|50 Фиброаденома · DWI|48 Фиброаденома · ИКД|23 Аденоз · SUB|24 Аденоз · карта кинетики',
'У карциномы высокий сигнал DWI совпадает со снижением ИКД. У фиброаденомы убедительного снижения нет. В случае аденоза подозрительная кинетика не определила гистологию. Карта из публикации не является картой GE этих двух узлов.',
'Ограничение диффузии [ ], начальная и отсроченная фазы усиления [ ]. Категорию обосновывают всей морфологией.',9975519]
};
const gold='#ffca85',aqua='#69daca',blue='#85caff',dark='#10202d',muted='#416076';
const path=(d,f='none',c=gold,w=3)=>`<path d="${d}" fill="${f}" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const oval=(x=80,y=46,rx=36,ry=25,f=gold,c='none',w=2)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}" stroke="${c}" stroke-width="${w}"/>`;
const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const spokes=loop(15,i=>`<g transform="rotate(${24*i} 80 46)">${path('M80 27L'+(78+i%6)+' '+(4+i%4*3),'none',gold,1.7)}</g>`);
const shell=path('M13 10Q100 1 135 40L147 46L135 52Q98 91 13 82Z','#183344',muted,2)+oval(145,46,3,3,gold);
const irregular='M43 37L65 32 71 16 88 29 116 25 105 45 121 59 89 62 71 75 61 58 39 56Z';
function glyph(key,i){
 const normal=oval(),dots=(n,sx,sy,dx,dy)=>loop(n,j=>oval(sx+((j*37+j*j*3)%dx),sy+((j*29+j*j*7)%dy),2+j%3,2+j%3,gold));
 const clouds=[oval(65,47,14,11),path('M27 55L90 48 126 38 M90 48L55 28'),loop(5,j=>loop(5-j,k=>oval(35+j*20,22+j*6+k*12,4,4))),dots(29,21,20,66,54),dots(42,20,19,83,55)+dots(6,105,35,26,22),oval(37,30,16,12)+oval(85,57,15,11)];
 if(key==='distribution')return shell+clouds[i];
 if(key==='background')return i>1?shell+clouds[i===2?3:2]:loop(2,j=>`<g transform="translate(${j*78} 21) scale(.5)">${shell+dots(i&&j?5:28,20,20,83,53)}</g>`);
 if(key==='mass')return [normal,path('M32 44Q31 17 62 25Q89 7 102 28Q137 31 119 59Q105 78 82 65Q56 78 49 61Q30 61 32 44',gold),oval(80,46,32,32),path(irregular,gold),normal+path('M41 58Q32 36 57 22','none',aqua),normal+loop(9,j=>oval(109+j%4*3,31+j*4,7-j%3,5,'#ffca8566')),spokes+oval(80,46,23,23),spokes+oval(80,46,21,21,muted,gold,1)+oval(80,46,12,10,dark)][i];
 if(key==='risk')return i===3?glyph('inside',3):glyph('mass',[0,5,6][i]);
 if(key==='inside')return [normal,normal+oval(66,42,14,15,'#996443')+oval(94,56,12,10,'#c08456'),normal+path('M62 23Q79 43 65 70 M91 21Q81 42 98 69','none',dark,4),path(irregular,gold)+oval(79,46,19,12,dark)][i];
 if(key==='texture')return [path('M27 44Q38 14 69 28Q123 7 130 48Q114 81 78 66Q35 80 27 44',gold),loop(22,j=>oval(31+j*23%99,28+j*17%38,7+j%6,5+j%7,[muted,gold,'#ae7652'][j%3])),...([false,true].map(r=>[[31,41,9],[54,31,12],[55,56,11],[79,43,12],[97,62,7],[105,31,11],[126,48,9]].map(([x,y,t])=>oval(x,y,t,t*.9,r?'none':gold,gold,2.4)).join('')))][i];
 if(key==='duct')return path('M19 23L68 46H143 M27 69L68 46','none',muted,21)+path('M19 23L68 46H143 M27 69L68 46','none',[blue,gold,dark,dark][i],16)+(i===3?oval(107,42,9,6):'');
 if(key==='surface')return shell+(i<2?oval(59,46,18,13)+path('M66 46H'+(i?145:115),'none',gold,7):i===2?oval(86,31,16,15):path('M31 14Q99 9 131 44','none',blue,7));
 if(key==='nodes')return oval(80,46,47,31,aqua)+[oval(80,46,39,23,gold),oval(80,46,29,15,gold),oval(80,46,38,22,gold)+oval(94,30,16,17,aqua),''][i];
 if(key==='levels')return !i?path('M57 12L91 12 109 78 75 78Z',aqua)+[30,83,133].map((x,j)=>oval(x,46,16,13,muted)+`<text x="${x}" y="51" text-anchor="middle" fill="white" font-size="15">${'I'.repeat(j+1)}</text>`).join(''):path('M23 7V85','none',muted,13)+path('M50 7V85','none',aqua,17)+oval(79,46,20,19)+(i===1?'':path('M65 46H'+(i===2?47:19),'none',gold,12));
 if(key==='extent')return i===3?shell+path('M65 10V80 M17 46H132','none',muted,2)+oval(39,28,12,10)+oval(98,60,7,7):oval(53,47,33,22)+oval(119,47,9,9)+path(['M20 20V11H86V20','M86 20V11H110V20','M20 20V11H128V20'][i],'none',aqua);
 if(key==='bed')return oval(80,46,43,28,i===1?'#bb7862':blue,gold,i===2?6:2)+(i===3?oval(111,33,11,10):i===1?path('M44 52H116Q81 88 44 52',gold,gold):'');
 if(key==='implant')return oval(77,45,61,38,i===5?blue:'#93a2be',aqua,3)+oval(77,45,i===5?45:57,i===5?26:34,'#93a2be',dark,2)+[path('M25 32Q92 41 23 36','none',dark),path('M26 31L48 39C77 12 78 72 48 42L24 36','none',dark),path('M31 66Q74 76 124 58','none',dark),loop(4,j=>path('M35 '+(27+j*10)+'q20 -16 38 0t43 0','none',dark,2)),oval(142,55,12,9,'#93a2be')+oval(139,74,5,5,'#93a2be'),''][i];
 if(key==='response')return '<ellipse cx="80" cy="46" rx="47" ry="32" stroke-dasharray="4 4" fill="none" stroke="#a8bccc"/>'+[oval(80,46,45,30),oval(80,46,20,14),oval(50,47,9,7)+oval(87,29,8,7)+oval(106,56,12,8),dots(16,54,30,58,34),'',path('M62 61L97 36')][i]+path('M74 42L80 49 87 42','none',aqua);
 if(key==='ge')return normal+oval(69,45,12,10,'#aa7557')+oval(i?116:95,45,10,10,'none',i?'#f76e87':aqua,3);
}
function tile(key,i){return `<svg viewBox="0 0 160 92" aria-hidden="true">${glyph(key,i)}</svg>`;}
export function chart(key){
 const labels=topics[key][2].split('|');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 340 ${Math.ceil(labels.length/2)*118}" role="img" aria-label="${labels.join(', ')}">${labels.map((label,i)=>`<g transform="translate(${i%2*170} ${Math.floor(i/2)*118})"><rect width="166" height="114" rx="10" fill="#10202d"/>${glyph(key,i)}<text x="83" y="104" font-size="${Math.min(13,260/label.length)}" font-family="sans-serif" text-anchor="middle" fill="white">${label}</text></g>`).join('')}</svg>`;
}
const routes={
 mass:'mass',fibro:'inside',cyst:'risk',fat:'bed',linear:'distribution',segment:'distribution',rings:'texture',bpe:'background',levels:'background',fgt:'background',duct:'duct',nodes:'nodes',infection:'inside',postop:'bed',extent:'extent',response:'response',folds:'implant',intra:'implant',extra:'implant',seroma:'bed',
 fibroadenoma:'mass','invasive-mass':'inside','segmental-dcis':'distribution','linear-idc':'distribution','linear-inflammation':'distribution','clumped-ilc':'texture',papilloma:'duct',adenosis:'mass',abscess:'inside','rim-cancer':'inside',nipple:'surface',skin:'surface',posterior:'levels',scar:'bed',radiation:'background','fat-necrosis':'bed','enhancing-fat-necrosis':'bed',recurrence:'bed',complete:'response',partial:'response','residual-dcis':'response','false-residual':'response',cysts:'risk','follow-up':'risk',biopsy:'risk',cancer:'risk',ge:'ge',birads:'risk'
};
export const topicFor=id=>id.startsWith('implant-')?'implant':routes[id];
const evidence=[
 [
  "pmc4841862-2.jpg",
  "texture distribution",
  "Clumped · субтракция B",
  "В левой железе на панели B между стрелками видны глыбки усиления разного размера. Сегментарное NME соответствует DCIS. На A показана отдельная инвазивная опухоль.",
  "Cho",
  2,
  "10.5812/iranjradiol.30909",
  "by-nc/4.0",
  "Copyright © 2016, Tehran University of Medical Sciences and Iranian Society of Radiology",
  [
   77,
   23,
   6,
   7
  ]
 ],
 [
  "pmc4841862-3.jpg",
  "texture distribution",
  "Clustered-ring · срезы B и C",
  "На двух соседних субтракциях в левой железе видны мелкие кольца с тёмными центрами. Фокальное NME соответствует DCIS. На A показан рак противоположной железы.",
  "Cho",
  3,
  "10.5812/iranjradiol.30909",
  "by-nc/4.0",
  "Copyright © 2016, Tehran University of Medical Sciences and Iranian Society of Radiology",
  [
   52,
   42,
   4,
   7
  ]
 ],
 [
  "pmc10959584-2.jpg",
  "texture distribution",
  "Кольца · увеличение на вставке",
  "Слева внизу на панели a — две субтракции. Во вставке увеличена группа колец. Сегментарное NME, инвазивная протоковая карцинома.",
  "Ahmadinejad",
  2,
  "10.1155/2024/6661849",
  "by/4.0",
  "Copyright © 2024 Nasrin Ahmadinejad et al.",
  [
   13,
   83,
   5,
   9
  ]
 ],
 [
  "pmc10959584-3.jpg",
  "texture distribution",
  "Глыбки · две плоскости",
  "Аксиальная и сагиттальная МРТ демонстрируют сегментарное глыбчатое усиление. Инвазивная протоковая карцинома с DCIS.",
  "Ahmadinejad",
  3,
  "10.1155/2024/6661849",
  "by/4.0",
  "Copyright © 2024 Nasrin Ahmadinejad et al.",
  null
 ],
 [
  "pmc10959584-1.jpg",
  "distribution texture background",
  "Фокальное NME",
  "Вверху на двух субтракциях отмечено неоднородное фокальное усиление. При верификации — фиброзно-кистозные изменения.",
  "Ahmadinejad",
  1,
  "10.1155/2024/6661849",
  "by/4.0",
  "Copyright © 2024 Nasrin Ahmadinejad et al.",
  null
 ],
 [
  "pmc9118420-2.jpg",
  "distribution background",
  "Регионарное NME · динамика",
  "A и B — исходное усиление. Через шесть месяцев на C и D оно менее выражено. Биопсия не проводилась.",
  "de Faria Castro Fleury",
  2,
  "10.1177/11782234221095897",
  "by-nc/4.0",
  "© The Author(s) 2022",
  null
 ],
 [
  "pmc8792128-1.jpg",
  "distribution background ge",
  "Диффузное NME · DCIS",
  "В левой железе диффузное усиление. Сопоставьте DCE, цветовую карту и MIP. Цветовая карта взята из публикации, её нельзя пересчитать по снимку.",
  "Sharma",
  1,
  "10.7759/cureus.20752",
  "by/3.0",
  "Copyright © 2021, Sharma et al.",
  null
 ],
 [
  "pmc9975519-7.jpg",
  "distribution duct background",
  "Линейное NME · мастит",
  "Поздняя T1 FS и соответствующая субтракция. В левой железе линейное усиление. Биопсия выявила фиброзно-кистозные изменения с перидуктальным маститом.",
  "Jones",
  7,
  "10.1259/bjr.20220280",
  "by/4.0",
  "© 2022 The Authors. Published by the British Institute of Radiology",
  null
 ],
 [
  "pmc13266119-1.jpg",
  "mass inside risk",
  "Нечёткий край и чёткий контур",
  "A — неправильная форма, нечёткие края и неоднородное усиление. B — дольчатый узел с чёткими краями и тёмными перегородками. Это разные образования.",
  "Kim",
  1,
  "10.3348/jksr.2026.0042",
  "by-nc/4.0",
  "Copyrights © 2026 The Korean Society of Radiology",
  null
 ],
 [
  "pmc13266119-2.jpg",
  "mass inside risk",
  "Спикулы и дольчатая форма",
  "A — лучи отходят от краёв карциномы. B — дольчатое образование с чётким контуром и однородным усилением.",
  "Kim",
  2,
  "10.3348/jksr.2026.0042",
  "by-nc/4.0",
  "Copyrights © 2026 The Korean Society of Radiology",
  null
 ],
 [
  "pmc13266119-3.jpg",
  "inside mass",
  "Толстый ободок · рак",
  "На ранней субтракции в правой железе на 12 часах виден узел неправильной формы с толстым усиливающимся ободком.",
  "Kim",
  3,
  "10.3348/jksr.2026.0042",
  "by-nc/4.0",
  "Copyrights © 2026 The Korean Society of Radiology",
  null
 ],
 [
  "pmc13266119-4.jpg",
  "risk inside mass",
  "Фиброаденома · T1 и T2",
  "A — чётко отграниченный овальный узел с неоднородным усилением. B — высокий сигнал на T2 FS. Диагноз установлен при биопсии.",
  "Kim",
  4,
  "10.3348/jksr.2026.0042",
  "by-nc/4.0",
  "Copyrights © 2026 The Korean Society of Radiology",
  null
 ],
 [
  "pmc9975519-11.jpg",
  "mass risk",
  "Радиальный рубец · два случая",
  "a–c — небольшой узел, заметный после контрастирования. На d у другой пациентки видна деформация с поздним усилением.",
  "Jones",
  11,
  "10.1259/bjr.20220280",
  "by/4.0",
  "© 2022 The Authors. Published by the British Institute of Radiology · d — Sarah Vinnicombe",
  null
 ],
 [
  "pmc9975519-6.jpg",
  "bed inside risk",
  "Киста с усилением стенки",
  "Сопоставьте жидкостный сигнал на T2, постконтрастную T1 и субтракцию. Оцените отдельно содержимое и стенку кисты.",
  "Jones",
  6,
  "10.1259/bjr.20220280",
  "by/4.0",
  "© 2022 The Authors. Published by the British Institute of Radiology",
  null
 ],
 [
  "pmc11933581-4.jpg",
  "duct",
  "Папиллома · проток на T1 и T2",
  "d — расширенный проток на T1. На e в жидкости лучше различим тёмный солидный компонент. На f и g ему соответствует линейное усиление.",
  "Pitarch",
  4,
  "10.1186/s13244-025-01947-1",
  "by/4.0",
  "© The Author(s) 2025",
  null
 ],
 [
  "pmc8792128-6.jpg",
  "surface extent",
  "Опухоль и кожа",
  "На панели a пунктирная стрелка показывает утолщение и усиление кожи над опухолью правой железы.",
  "Sharma",
  6,
  "10.7759/cureus.20752",
  "by/3.0",
  "Copyright © 2021, Sharma et al.",
  null
 ],
 [
  "pmc8792128-8.jpg",
  "surface background",
  "Воспалительный рак",
  "Панель a — увеличение левой железы, диффузный отёк и утолщение кожи на STIR. Сопоставьте с клиническими признаками.",
  "Sharma",
  8,
  "10.7759/cureus.20752",
  "by/3.0",
  "Copyright © 2021, Sharma et al.",
  null
 ],
 [
  "pmc9454572-3.jpg",
  "levels nodes",
  "Уровни I–III · T2",
  "Границы уровней показаны относительно малой грудной мышцы на аксиальном срезе.",
  "Di Paola",
  3,
  "10.3390/cancers14174270",
  "by/4.0",
  "© 2022 by the authors.",
  null
 ],
 [
  "pmc13266119-5.jpg",
  "nodes levels",
  "Ворота и группы лимфоузлов",
  "A и B — нормальный интрамаммарный узел. C и D — изменённые подмышечные узлы I и II уровней. E и F — поражение грудной стенки и парастернальный узел.",
  "Kim",
  5,
  "10.3348/jksr.2026.0042",
  "by-nc/4.0",
  "Copyrights © 2026 The Korean Society of Radiology",
  null
 ],
 [
  "pmc9454572-6.jpg",
  "nodes",
  "Кора, ворота и некроз",
  "Сравните форму и структуру узлов. На d — неоднородное усиление, на e — центральный некроз, на f — перифокальный отёк.",
  "Di Paola",
  6,
  "10.3390/cancers14174270",
  "by/4.0",
  "© 2022 by the authors.",
  null
 ],
 [
  "pmc9454572-7.jpg",
  "nodes ge",
  "Лимфоузел · DWI и ИКД",
  "Сопоставьте отмеченный стрелкой патологический узел на DWI и карте ИКД. Оцените морфологию на анатомических сериях.",
  "Di Paola",
  7,
  "10.3390/cancers14174270",
  "by/4.0",
  "© 2022 by the authors.",
  null
 ],
 [
  "pmc13266119-7.jpg",
  "extent ge",
  "Дополнительная находка",
  "Стрелкой показано дополнительное усиление рядом с известной опухолью. Сопоставьте его с общим размахом и планируемой зоной вмешательства.",
  "Kim",
  7,
  "10.3348/jksr.2026.0042",
  "by-nc/4.0",
  "Copyrights © 2026 The Korean Society of Radiology",
  null
 ],
 [
  "pmc4877348-6.jpg",
  "implant",
  "Радиальные складки",
  "a — корональная T2 FS. На b в режиме выделения силикона проследите складку от оболочки.",
  "Wong",
  6,
  "10.1007/s13244-016-0482-9",
  "by/4.0",
  "© The Author(s) 2016",
  null
 ],
 [
  "pmc4877348-9.jpg",
  "implant",
  "Субкапсулярная линия",
  "На силикон-селективной серии линия идёт почти параллельно фиброзной капсуле. Обратите внимание на стрелку.",
  "Wong",
  9,
  "10.1007/s13244-016-0482-9",
  "by/4.0",
  "© The Author(s) 2016",
  null
 ],
 [
  "pmc4877348-10.jpg",
  "implant",
  "Замочная скважина и капля",
  "Маленькая стрелка в левой железе — листки оболочки разделены силиконом. Большая стрелка справа — листки соприкасаются у входа в складку.",
  "Wong",
  10,
  "10.1007/s13244-016-0482-9",
  "by/4.0",
  "© The Author(s) 2016",
  null
 ],
 [
  "pmc4877348-11.jpg",
  "implant",
  "Лингвини",
  "Слева внутри импланта видны множественные волнистые линии спавшейся оболочки.",
  "Wong",
  11,
  "10.1007/s13244-016-0482-9",
  "by/4.0",
  "© The Author(s) 2016",
  null
 ],
 [
  "pmc4877348-13.jpg",
  "implant",
  "Силикон вне капсулы",
  "На силикон-селективной серии свободный силикон определяется за пределами капсулы справа.",
  "Wong",
  13,
  "10.1007/s13244-016-0482-9",
  "by/4.0",
  "© The Author(s) 2016",
  null
 ],
 [
  "pmc9739275-1.jpg",
  "response levels",
  "Сегментарное NME до и после",
  "До лечения усиление достигает грудной мышцы без признаков её инвазии. Сравните исходные a, b с контрольными c, d.",
  "Panico",
  1,
  "10.3390/cancers14235786",
  "by/4.0",
  "© 2022 by the authors.",
  null
 ],
 [
  "pmc9739275-2.jpg",
  "response surface",
  "Фрагментация после лечения",
  "a и b — исходная опухоль справа с втяжением кожи. На c и d после терапии сохраняются раздельные участки усиления. Оцените весь размах.",
  "Panico",
  2,
  "10.3390/cancers14235786",
  "by/4.0",
  "© 2022 by the authors.",
  null
 ],
 [
  "pmc8531154-2.jpg",
  "risk ge",
  "После BI-RADS 3 · на МРТ категория 2",
  "Исходно узел наблюдали как вероятно доброкачественный. На МРТ нет ограничения диффузии, усиление слабое. Сопоставьте T1, T2, ИКД, субтракции и карту накопления.",
  "Hernández",
  2,
  "10.1186/s13244-021-01098-z",
  "by/4.0",
  "© The Author(s) 2021",
  null
 ],
 [
  "pmc8531154-6.jpg",
  "risk ge",
  "BI-RADS 4 · растущий узел",
  "Нет ограничения диффузии, кривая с плато. Рост узла стал основанием для биопсии. Гистологически подтверждена фиброаденома.",
  "Hernández",
  6,
  "10.1186/s13244-021-01098-z",
  "by/4.0",
  "© The Author(s) 2021",
  null
 ],
 [
  "pmc8531154-8.jpg",
  "risk ge",
  "BI-RADS 5 · карцинома",
  "Оцените спикулы, снижение ИКД и вымывание на отсроченной фазе. В нижнем ряду — ранняя и поздняя субтракции и карта накопления. Подтверждён инвазивный протоковый рак.",
  "Hernández",
  8,
  "10.1186/s13244-021-01098-z",
  "by/4.0",
  "© The Author(s) 2021",
  null
 ],
 [
  "pmc9975519-1.jpg",
  "bed",
  "После операции и облучения",
  "Два случая после органосохраняющего лечения. В первом проследите жидкость в полости серомы, отёк и утолщение кожи, затем оцените контрастирование стенки.",
  "Jones",
  1,
  "10.1259/bjr.20220280",
  "by/4.0",
  "© 2022 The Authors. Published by the British Institute of Radiology",
  null
 ],
 [
  "pmc9975519-4.jpg",
  "bed",
  "Реконструкция лоскутом DIEP",
  "Два примера реконструкции лоскутом на перфорантах глубокой нижней надчревной артерии. На T1 FS после контрастирования сравните форму железы и распределение железистой ткани.",
  "Jones",
  4,
  "10.1259/bjr.20220280",
  "by/4.0",
  "© 2022 The Authors. Published by the British Institute of Radiology",
  null
 ]
];
const firstPanel=frames.length;
const credits=n=>{
 const [, , ,note,author,num,doi,lic,credit]=evidence[n-firstPanel];
 return `<p>${note}</p><details><summary>Источник и лицензия</summary><small>${author} и соавт. · рис. ${num} · ${credit}<br>Оригинальная иллюстрация, подпись на русском языке. <a href="https://doi.org/${doi}">DOI ${doi} ↗</a><br><a href="https://creativecommons.org/licenses/${lic}/">CC ${lic.toUpperCase().replace('/',' ')} ↗</a></small></details>`;
};
const reading={
 mass:[4115714,'Форма и спикулы · рис. 8–20'],
 inside:[4115714,'Однородное и неоднородное усиление · рис. 8 и 17'],
 duct:[8010557,'Содержимое расширенных протоков · рис. 2'],
 surface:[8010557,'Болезнь Педжета · рис. 7'],
 nodes:[9454572,'МР-признаки поражения узлов · рис. 6'],
 implant:[3259319,'Субкапсулярная линия и замочная скважина · рис. 7'],
 response:[9600236,'Варианты ответа на МРТ · рис. 2'],
 risk:['9549780/#F3','Стабильный узел · рис. 3'],
 bed:[5649274,'Гематома, серома и изменения после операции'],
 distribution:[13266119,'Изменения лексикона · таблица 2']
};
const related={mass:'inside',inside:'mass',nodes:'levels',levels:'nodes',texture:'distribution',distribution:'texture',background:'distribution',duct:'surface',surface:'duct',bed:'response',response:'bed',risk:'mass',extent:'levels',ge:'inside'};
const css=`
*{box-sizing:border-box}
dialog{color:#edf4fa;background:#0c1722;border:1px solid #39576d;border-radius:18px;width:880px;max-width:calc(100% - 8px);padding:0;max-height:94vh;max-height:94dvh;font:15px/1.45 system-ui;overscroll-behavior:contain}
dialog::backdrop{background:#000b}
header{position:sticky;top:0;z-index:2;background:#122738;padding:8px;display:flex;gap:6px}
button,select,a{color:#94ebdf;font:inherit}
button,select{border-radius:10px;border:1px solid #385367;background:#183042;padding:8px;min-height:42px}
select{flex:1;min-width:0;font-weight:600}button{cursor:pointer}
button[aria-pressed=true]{border-color:#75dbca;background:#204842;color:white}
main{padding:12px}p{margin:0 0 12px}h3{font-size:16px;color:#ffce94;margin:16px 0 8px}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
@media(min-width:650px){.tiles{grid-template-columns:repeat(4,minmax(0,1fr))}}
summary{cursor:pointer;color:#94ebdf;min-height:36px}details{overflow-wrap:anywhere}.ref p{margin-top:6px}figure:has(details[open]){grid-column:1/-1}figure{margin:0;background:#132535;border-radius:12px;overflow:hidden;padding-bottom:8px}
figcaption,.ref{display:block;padding:5px 7px;font-size:14px}
svg,img{display:block;width:100%}
.tiles figure{text-align:center}
.tiles svg{max-height:125px}
.mr{display:block;position:relative;padding:0;width:100%;overflow:hidden;background:black;border:0;border-radius:0}
.mr img{height:clamp(130px,40vw,300px);object-fit:contain}
.mr svg{position:absolute;inset:0;height:100%;pointer-events:none}
.off .mr svg{display:none}
.bar{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}
small{display:block;color:#b9ccda;font-size:13px;margin:6px 0}
aside{background:#173341;border-left:3px solid #77d9cb;padding:12px;margin:12px 0}
.large{overflow:auto;max-height:72dvh;background:black;touch-action:pan-x pan-y pinch-zoom}
.large>div{position:relative}.large svg{position:absolute;inset:0;height:100%;pointer-events:none}
:focus-visible{outline:3px solid #ffcb89}
`;
const host=document.createElement('div');
const root=host.attachShadow({mode:'open'});
root.innerHTML='<style>'+css+'</style><dialog aria-label="МРТ и схемы"><header><select aria-label="Сравнение"></select><button id="close">Закрыть</button></header><main></main></dialog>';
const q=s=>root.querySelector(s),box=q('dialog'),main=q('main'),menu=q('select');
for(const [id,t] of Object.entries(topics))menu.add(new Option(t[0],id));
let zooming=false,previous=0,mask=false;
const roi={49:[19,64,10,12],53:[81,51,10,13],47:[64,47,10,9],62:[46,57,15,17],27:[57,39,10,10],74:[51,43,18,19],25:[46,84,16,10],26:[47,86,12,9],41:[34,52,15,17],42:[34,52,15,17],78:[85,53,9,9],85:[32,73,14,11],71:[70,32,9,12],58:[16,47,10,13]};
for(const [file,keys,title,,,,,,,area] of evidence){
 const n=frames.push(['breast-evidence/'+file,null])-1;
 if(area)roi[n]=area;
}
function marker(n){
 if(!roi[n]||!mask)return '';
 const [x,y,w,h]=roi[n];
 return `<svg viewBox="0 0 100 100" preserveAspectRatio="none"><ellipse cx="${x}" cy="${y}" rx="${w}" ry="${h}" stroke="${aqua}" fill="#69daca16" stroke-width=".65" stroke-dasharray="2 1"/></svg>`;
}
function showImage(n,title){
 previous=box.scrollTop;zooming=true;
 main.hidden=true;menu.disabled=true;q('#close').textContent='Назад';
 const view=document.createElement('section');
 view.style.padding='10px';
 view.innerHTML=`<b>${title}</b><div class="bar">${[1,2,4].map(z=>`<button data-scale="${z}">×${z}</button>`).join('')}${roi[n]?'<button id="area">Зона поиска</button>':''}</div><div class="large"><div><img alt="${title}" src="${frames[n][0]}">${marker(n)}</div></div><small>Увеличенный кадр можно перемещать. ${roi[n]?'Пунктир обозначает область поиска.':''}</small>${n>=firstPanel?credits(n):'<a href="'+frames[n][1]+'">Исходная карточка и публикация</a>'}`;
 box.append(view);box.scrollTop=0;
 const pan=view.querySelector('.large'),wrap=pan.firstChild;
 function scale(z){wrap.style.width=z*100+'%';const [x,y]=roi[n]||[50,50];pan.scrollLeft=pan.scrollWidth*x/100-pan.clientWidth/2;pan.scrollTop=pan.scrollHeight*y/100-pan.clientHeight/2}
 view.querySelectorAll('[data-scale]').forEach(b=>b.onclick=()=>scale(+b.dataset.scale));
 const b=view.querySelector('#area');
 if(b)b.onclick=()=>{mask=!mask;wrap.querySelector('svg')?.remove();wrap.insertAdjacentHTML('beforeend',marker(n));b.setAttribute('aria-pressed',mask)};
 if(n===firstPanel+2)pan.style.maxHeight='39dvh';const initial=()=>scale(n===firstPanel+2?4:roi[n]?2:1);
 if(wrap.firstChild.complete)initial();else wrap.firstChild.onload=initial;
}
function back(){
 if(!zooming){box.close();return}
 zooming=false;box.lastElementChild.remove();main.hidden=false;menu.disabled=false;q('#close').textContent='Закрыть';box.scrollTop=previous;
}
q('#close').onclick=back;
box.oncancel=e=>{if(zooming){e.preventDefault();back()}};
function lesson(){
 const target=q('#practice');
 target.innerHTML='<h3>Учебная динамика · независимые данные</h3><p>Выберите раннюю фазу и положение второй ROI. Первая ROI остаётся в усиливающемся компоненте.</p><div class="bar"><button id="early"></button><button id="mix"></button></div><div id="plot"></div>';
 let early=1,mix=true;
 function update(){
  q('#early').textContent='Ранняя фаза · '+early*60+' с';
  q('#mix').textContent=mix?'ROI 2 · край и фон':'ROI 2 · фон';
  const times=[0,60,120,180,300],a=[100,210,194,176,156],b=[100,118,134,143,160],curves=[a,mix?a.map((v,i)=>v*.3+b[i]*.7):b];
  q('#plot').innerHTML='<svg viewBox="0 0 320 140">'+path('M15 10V115H307','none',muted,1)+path('M'+(16+early*56)+' 8v106','none',muted,1)+curves.map((arr,j)=>path(arr.map((v,i)=>(i?'L':'M')+(16+times[i]*.93)+' '+(110-(v-100)*.85)).join(' '),'none',j?gold:aqua)).join('')+''+times.map((v,i)=>'<text x="'+(16+v*.93)+'" y="134" font-size="11" text-anchor="middle" fill="white">'+(i?v+' с':'Pre')+'</text>').join('')+'</svg>'+curves.map((arr,j)=>{
    const r=kinetics(arr,times,early,4);
    return `<p style="color:${j?gold:aqua}">ROI ${j+1} · ${arr.map(v=>Math.round(v)).join(' → ')}<br>SUB +${Math.round(arr[early]-arr[0])} · MSI ${r.MSI.toFixed(2)} · PEI ${Math.round(r.PEI)} · SER ${r.SER.toFixed(2)}</p>`
  }).join('')+'<small>SUB — post минус pre. MSI — максимальная скорость прироста, PEI — площадь над исходным уровнем за 300 с, SER — отношение раннего прироста к позднему. Условные единицы сигнала, время в секундах. Модель не воспроизводит закрытый алгоритм GE.</small><p>Примесь фона сглаживает пик. Перед интерпретацией проверьте совмещение фаз, положение ROI и исходные серии. Цвет карты сам по себе не определяет категорию.</p>';
 }
 q('#early').onclick=()=>{early=3-early;update()};q('#mix').onclick=()=>{mix=!mix;update()};update();
}
function render(key){
 const [title,lead,labels,photos,note,report,source]=topics[key];
 const url=source==='nme'?'https://www.uclahealth.org/departments/radiology/education/breast-imaging-teaching-resources/birads/breast-mri-findings-non-mass-enhancement-nme':'https://pmc.ncbi.nlm.nih.gov/articles/PMC'+source+'/';
 menu.value=key;
 const extra=reading[key],peer=related[key];
 const local=evidence.flatMap((row,i)=>row[1].split(' ').includes(key)?[(firstPanel+i)+' '+row[2]]:[]);
 const gallery=local.concat(photos.split('|'));
 main.innerHTML=`<div class="bar"><button id="toPhotos">К снимкам ↓</button>${key==='ge'?'<button id="toPractice">К ROI ↓</button>':''}${peer?'<button id="toPeer">'+topics[peer][0]+'</button>':''}</div><p>${lead}</p><div class="grid tiles">${labels.split('|').map((s,i)=>`<figure>${tile(key,i)}<figcaption>${s}</figcaption></figure>`).join('')}</div>
 <h3 id="photos" style="scroll-margin-top:70px">МРТ · нажмите для увеличения</h3><div class="grid">${gallery.map(pair=>{
 const n=parseInt(pair),label=pair.slice(pair.indexOf(' ')+1);
 return `<figure><button class="mr" data-img="${n}"><img alt="${label}" src="${frames[n][0]}"></button><figcaption>${label}</figcaption>${n>=firstPanel?'<details class="ref"><summary>Разбор</summary>'+credits(n)+'</details>':'<a class="ref" href="'+frames[n][1]+'">Разбор и источник</a>'}</figure>`
 }).join('')}</div><h3>Как различить</h3><p>${note}</p><div id="practice"></div><aside><b>Пример описания</b><br>${report}</aside>
 <details><summary>Литература и рекомендации</summary>
 ${extra?'<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC'+extra[0]+(key==='risk'?'':'/')+'">'+extra[1]+' ↗</a></p>':''}
 ${key==='mass'?'<p><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC9975519/">Радиальный рубец · рис. 11 ↗</a></p>':''}
 <p><a href="${url}">${source==='nme'?'UCLA · примеры NME (редакция 2013)':'Клиническая публикация с иллюстрациями'} ↗</a></p>
 <a href="https://www.radiologyofindiana.com/wp-content/uploads/2026/02/BI-RADS-Summary-Form-MRI.pdf">ACR BI-RADS v2025 · лексикон МРТ ↗</a><small>Схемы условные. Серии разных случаев нельзя сопоставлять как фазы одного исследования. Для перехода к публикациям нужен интернет. Снимки хранятся в приложении.</small></details>`;
 main.querySelectorAll('[data-img]').forEach(b=>b.onclick=()=>showImage(+b.dataset.img,b.firstChild.alt));
 if(key==='texture'){
  const sample=document.createElement('button');
  sample.type='button';sample.id='textureExample22';sample.textContent='Описание и заключение';
  sample.onclick=async()=>{
   const {pageExamples,openForms}=await import('./report-forms18.js');
   if(!box.open||!sample.isConnected)return;
   const rows=pageExamples('breast-mri').filter(r=>r.id==='nme'||r.id==='v22-3');
   openForms(rows,sample,new URLSearchParams(location.search).get('finding22')==='ring'?'v22-3':'nme');
  };
  q('#toPhotos').after(sample);
 }
 q('#toPhotos').onclick=()=>q('#photos').scrollIntoView({block:'start'});
 if(peer)q('#toPeer').onclick=()=>render(peer);
 if(key==='ge'){
  lesson();q('#practice').style.scrollMarginTop='70px';
  q('#toPractice').onclick=()=>q('#practice').scrollIntoView({block:'start'});
 }
 box.scrollTop=0;
}
box.addEventListener('click',event=>{
 const a=event.target.closest('a');
 if(!a||a.origin!==location.origin)return;
 if(zooming)back();
 box.close();
 if(a.href===location.href)document.getElementById(a.hash.slice(1))?.scrollIntoView();
});
menu.onchange=()=>render(menu.value);
export function openNme(which){
 openAtlas('texture');
 const n=firstPanel+which;
 showImage(n,evidence[which][2]);
}
export function openAtlas(key){
 if(!topics[key])return;
 if(!host.isConnected)document.body.append(host);
 if(zooming)back();
 render(key);if(!box.open)box.showModal();
}
export function entry(node,key){
 if(!node||!key)return;
 const b=document.createElement('button');b.type='button';b.className='breastAtlasEntry';
 b.style.cssText='display:block;width:100%;white-space:normal;padding:10px 8px;background:#153442;color:#9ce9da;border:1px solid #38716f;border-radius:11px;font:600 14px/1.4 system-ui;margin:8px 0';
 b.textContent='Сравнить · '+topics[key][0];b.onclick=()=>openAtlas(key);node.after(b);
}
if(location.pathname.endsWith('/breast-station.html')){
 entry(document.querySelector('.geStart'),'ge');
 entry(document.querySelector('#geTrain'),'ge');
 entry(document.querySelector('#geCourses'),'ge');
 const start=document.querySelector('.geStart');
 const sync=()=>{start.nextElementSibling.style.display=getComputedStyle(start).display==='none'?'none':'block'};
 new MutationObserver(sync).observe(document.querySelector('main'),{subtree:true,attributes:true,attributeFilter:['hidden']});sync();
}

// Use stable filenames for direct access. The panel order changes as the atlas grows.
export const atlasExamples=evidence.map(([file,keys,title],index)=>{
 const key=keys.split(' ')[0];
 return {file,title,topic:topics[key][0],open(){
  openAtlas(key);
  showImage(firstPanel+index,title);
 }};
});
