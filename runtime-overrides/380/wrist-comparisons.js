import {deck} from './visual-links.js';
import {boneJointPhotos,boneJointComparisons} from './wrist-bone-joint.js';
import {softPhotos,softComparisons} from './wrist-soft-tissues.js';
import {softTissueLegends} from './wrist-soft-tissue-diagrams.js';
import {comparisonDiagram} from './wrist-comparison-diagrams.js';
import {tfccStage4Photos,tfccStage4Patches,tfccAssessment} from './wrist-tfcc-injuries.js';

const bour = 'https://doi.org/10.1007/s00256-026-05219-x';
const cerezal = 'https://doi.org/10.1186/s13244-026-02356-8';
const gote = 'https://doi.org/10.1007/s00330-025-11656-4';
const ng = 'https://doi.org/10.21037/qims.2017.07.01';
const photoSizes = {
  'kienbock.jpg':[1544,1420],
  'triquetral.jpg':[1545,898],
  'carpal-cartilage.jpg':[1541,851],
  'scaphoid-occult.webp':[430,452],
  'scaphoid-viability.webp':[1200,446],
  'hamate.webp':[1400,380],
  'wrist-slac.webp':[1200,539],
  'wrist-snac.webp':[1200,393],
  'effusion-synovitis.webp':[1002,1114],
  'radiocarpal-synovitis.webp':[950,680],
  'carpal-erosions.webp':[880,386],
  'ulnocarpal-cyst.webp':[902,966],
  'de-quervain-septum.jpg':[800,600],
  'proximal-intersection.webp':[544,358],
  'ulnar-denervation.webp':[517,673],
  'thenar-denervation.webp':[1034,363],
  'epl-rupture.webp':[986,688],
  'guyon-compression.webp':[1200,677],
  'de-quervain.jpg':[946,821],
  'ecu-split.webp':[609,305],
  'ecu-pose.jpg':[946,1364],
  'ecu-subsheath.webp':[309,304],
  'distal-intersection.jpg':[946,710],
  'median-compression.jpg':[2683,2095],
  'dorsal-ganglion.webp':[1200,448],
  'volar-ganglion.jpeg':[651,323],
  'lunate-ganglia.webp':[1250,802],
  'complete-ulnar.webp':[271,293],
  'degenerative-impaction.webp':[822,271],
  'lt-disruption.jpeg':[1996,1144],
  'volar-tilt-radiographs.jpeg':[852,385],
  'deep-bursa.webp':[405,489],
  'distal-avulsion.png':[1000,840],
  'dorsal-capsule.webp':[371,363],
  'druj-axial.webp':[643,498],
  'impaction-wear.jpg':[946,854],
  'lt-volar-normal.webp':[490,480],
  'mixed-disc.webp':[271,291],
  'radial-avulsion.webp':[1637,2069],
  'secondary-stabilizer.jpg':[946,734],
  'sl-dorsal-disrupted.webp':[587,458],
  'sl-dorsal-intact.webp':[599,378],
  'sl-dorsal-subtle.webp':[573,402],
  'sl-tilt.jpg':[1626,1407],
};

const native = 'Нативная МРТ';
const arthrogram = 'Прямая МР-артрография · контраст в суставе';
const pd = 'протонная плотность с подавлением жира';
const highRes = 'Нативная МРТ 3 Т · трёхмерная серия по протонной плотности';
const image = (name,title,method,sign,author,source,panel)=>({name,title,method,sign,author,source,panel});

export const extraPhotos = {
  ...tfccStage4Photos,
  ...softPhotos,
  ...boneJointPhotos,
  'lt-disruption':image('lt-disruption.jpeg','Разрыв полулунно-трёхгранной связки',
    arthrogram+' · корональная T1',
    'Два пациента. Слева тонкий дефект без тракции, справа дефект растянут контрастом при тракции. Стрелки указывают на место разрыва.',
    'Dallaudière и соавт., 2016, рис. 3','https://doi.org/10.5334/jbr-btr.918','Фигура из публикации'),
  'volar-tilt-radiographs':{
    ...image('volar-tilt-radiographs.jpeg','Статический ладонный наклон полулунной кости',
      'Рентгенография · прямая и боковая проекции',
      'На прямом снимке видна ступенька на уровне полулунно-трёхгранного сочленения. На боковом показан ладонный наклон. Жёлтым измерен ладьевидно-полулунный угол, красным лучеполулунный, синим головчато-полулунный.',
      'Panagopoulos, Allom и Compson, 2013, рис. 1','https://doi.org/10.4172/2168-9784.1000129','Фигура из публикации'),
    licenseLabel:'CC BY, версия в публикации не указана'
  },
  'degenerative-impaction':{
    ...image('degenerative-impaction.webp','Дегенеративный разрыв при локтезапястной импакции',
      'Нативная МРТ · три корональные серии',
      'Стрелки показывают отёк и склероз полулунной кости. Наконечник отмечает дегенеративный разрыв диска. Состояние полулунно-трёхгранной связки и критерии полного 2D или 2E по этой фигуре оценить нельзя.',
      'Watanabe и соавт., 2010, рис. 10','https://doi.org/10.1007/s00256-009-0842-3','Фигура переведена в формат WebP'),
    license:'https://creativecommons.org/licenses/by-nc/2.0/',licenseLabel:'CC BY-NC 2.0'
  },
  'distal-avulsion':{
    ...image('distal-avulsion.png','Дистальные локтезапястные повреждения',native+' · корональные срезы B–D',
      'B — внутрисвязочный частичный дефект локтево-трёхгранной связки, C — локтево-полулунной, D — отрывной костный фрагмент у прикрепления к трёхгранной кости. L — полулунная кость, T — трёхгранная.',
      'Ng и соавт., рис. 11',ng,'Полная фигура издателя'),
    license:'https://creativecommons.org/licenses/by-nc-nd/4.0/',licenseLabel:'CC BY-NC-ND 4.0'
  },
  'impaction-wear':{
    ...image('impaction-wear.jpg','Истончение диска и локтезапястная импакция',native+' · корональная T2 с подавлением жира',
      'Стрелка отмечает субхондральные изменения на локтевой стороне полулунной кости. Диск значительно истончён, перфорация в публикации не описана.',
      'Vassa, Garg и Omar, рис. 15','https://doi.org/10.5114/pjr.2020.99034','Оригинальная фигура'),
    license:'https://creativecommons.org/licenses/by-nc-nd/4.0/',licenseLabel:'CC BY-NC-ND 4.0'
  },
  'sl-tilt':{
    ...image('sl-tilt.jpg','Разрыв с тыльным наклоном полулунной кости',native+' · корональная, сагиттальная и аксиальная T2 с подавлением жира',
      'Корональный кадр показывает дефект мембранозной части и расширение интервала. На сагиттальном виден тыльный наклон полулунной кости. На аксиальном авторы описывают выраженное повреждение тыльного и ладонного пучков.',
      'Vassa, Garg и Omar, рис. 18','https://doi.org/10.5114/pjr.2020.99034','Оригинальная фигура'),
    license:'https://creativecommons.org/licenses/by-nc-nd/4.0/',licenseLabel:'CC BY-NC-ND 4.0'
  },
  'secondary-stabilizer':{
    ...image('secondary-stabilizer.jpg','Тыльная межзапястная связка',native+' · аксиальная T2 с подавлением жира',
      'Стрелка показывает отёк и нечёткость тыльной межзапястной связки у её трёхгранного прикрепления. Это отдельный пациент.',
      'Vassa, Garg и Omar, рис. 19','https://doi.org/10.5114/pjr.2020.99034','Оригинальная фигура'),
    license:'https://creativecommons.org/licenses/by-nc-nd/4.0/',licenseLabel:'CC BY-NC-ND 4.0'
  },
  'lt-volar-normal':image('lt-volar-normal.webp','Ладонный пучок полулунно-трёхгранной связки в норме',
    arthrogram+' · аксиальная T1 с подавлением жира',
    'Стрелка отмечает непрерывный ладонный пучок и его прилежание к костям.',
    'Okoro и соавт., рис. 24a','https://doi.org/10.3390/life13071426','Выделена панель a'),
  'dr-axial':image('druj-axial.webp','Дистальный лучелоктевой сустав','Прямая МР-артрография · аксиальная серия по '+pd,
    'Белая стрелка отмечает тыльное смещение головки локтевой кости относительно сигмовидной вырезки. Это тот же случай, что на корональном кадре фовеального отрыва.',
    'H. Bouredoucen, рис. 9a',bour,'Выделена аксиальная панель'),
  bursa:image('deep-bursa.webp','Нормальная глубокая сумка',arthrogram+' · сагиттальная серия по '+pd,
    'Оранжевая стрелка отмечает сумку глубже места прикрепления ладонной локтево-трёхгранной связки. Наконечники указывают на её сохранные волокна. T — трёхгранная кость.',
    'H. Bouredoucen, рис. 9c',bour,'Выделена сагиттальная панель'),
  'complete-ulnar':image('complete-ulnar.webp','Полный отрыв локтевого комплекса',native+' · корональная серия по '+pd,
    'Стрелка отмечает полный отрыв локтевого прикрепления. У головки локтевой кости находится смещённый фрагмент диска, который виден и в соседних плоскостях оригинала. Случай сочетанный.',
    'Cerezal и соавт., рис. 12a',cerezal,'Выделена корональная панель'),
  'mixed-disc':image('mixed-disc.webp','Дегенеративная перфорация в сочетанном случае',native+' · корональная серия по '+pd,
    'В центре диска определяется перфорация. В публикации этот случай отнесён к сочетанному повреждению с дегенеративным компонентом Palmer 2C и продольным разрывом локтевого прикрепления на отдельном сагиттальном кадре.',
    'Cerezal и соавт., рис. 12e',cerezal,'Выделена корональная панель'),
  'radial-avulsion':image('radial-avulsion.webp','Лучевой отрыв после перелома лучевой кости','Нативная МРТ 3 Т · корональный срез',
    'В публикации описан отрыв от лучевого прикрепления при относительно сохранных локтевом и дистальном отделах. Сопутствует перелом дистального отдела лучевой кости.',
    'J Clin Med, 2022, рис. 3B','https://doi.org/10.3390/jcm11206168','Выделена МР-панель'),
  'sl-dorsal-intact':image('sl-dorsal-intact.webp','Тыльный пучок сохранён',highRes+' · аксиальная реконструкция',
    'Наконечники указывают на непрерывный тыльный пучок между костями. S — ладьевидная кость, L — полулунная.',
    'Götestrand и соавт., рис. 4d',gote,'Выделена панель 3 Т'),
  'sl-dorsal-subtle':image('sl-dorsal-subtle.webp','Тонкий дефект тыльного пучка',highRes+' · аксиальная реконструкция',
    'Наконечники отмечают локальный дефект тыльного пучка. Авторы подчёркивают роль прицельного переформатирования. S — ладьевидная кость, L — полулунная.',
    'Götestrand и соавт., рис. 3d',gote,'Выделена панель 3 Т'),
  'sl-dorsal-disrupted':image('sl-dorsal-disrupted.webp','Выраженный межкостный дефект',highRes+' · аксиальная реконструкция',
    'Наконечники отмечают хорошо различимый дефект ладьевидно-полулунной связки. S — ладьевидная кость, L — полулунная.',
    'Götestrand и соавт., рис. 2d',gote,'Выделена панель 3 Т'),
  'dorsal-capsule':image('dorsal-capsule.webp','Тыльное капсулярное повреждение',native+' · аксиальная серия по '+pd,
    'Стрелка указывает на дефект в месте капсулярного прикрепления тыльной лучелоктевой связки. Это отдельный пример повреждения локтевой стабилизирующей цепи.',
    'Cerezal и соавт., рис. 9d',cerezal,'Выделена аксиальная панель')
};

const discBaseline = ['normal'];
const deep = 'Фовеальный и поверхностный компоненты тонкие. Оценивайте их отдельно в корональной и аксиальной плоскостях. Если результат нативной МРТ сомнителен, а находка изменит тактику, обсуждают прямую МР-артрографию.';
const intrinsic = 'Тонкий или частичный дефект легко пропустить. Прослеживайте пучок на соседних срезах, по возможности в двух плоскостях. При сохраняющемся клиническом подозрении учитывайте возможности прямой МР-артрографии.';
const degeneration = 'На рутинной 1,5 Т выраженные субхондральные изменения заметнее мелкого хрящевого дефекта. Диск, хрящ и полулунно-трёхгранную связку оценивайте по отдельности.';

export const comparisons = {
  ...softComparisons,
  ...boneJointComparisons,
  normal:{photos:['normal','recess','styloid'],diagram:['disc','normal','recess','styloid'],
    visibility:'Проследите сохранные волокна у кармана и промежуточный сигнал между двумя локтевыми прикреплениями. Уточняйте видимость тонких деталей на соседних срезах.',
    report:'Диск и оба локтевых прикрепления прослеживаются. Жидкость в предшиловидном кармане лежит вне волокон связки.'},
  recess:{photos:['recess','styloid'],diagram:['disc','recess','styloid'],
    visibility:deep,report:'Предшиловидный карман с ровным контуром. Поверхностное прикрепление непрерывно на доступных срезах.'},
  central:{photos:['central','mixed-disc'],diagram:['disc','central','impaction'],
    visibility:'Крупная жидкостная щель через диск обычно видна лучше тонкого периферического отрыва. Оцените истончение диска и сопряжённые изменения хряща и субхондральной кости.',
    report:'Перфорация центральной части диска. Отдельно укажите толщину диска, состояние хряща и локализацию субхондральных изменений.'},
  'ulnar-attachment':{photos:['styloid','fovea','complete-ulnar'],diagram:['disc','styloid','fovea','both'],
    visibility:deep,report:'Укажите повреждение поверхностного, глубокого или обоих локтевых прикреплений, полноту дефекта и сопутствующий отрывной перелом, если он имеется.'},
  styloid:{photos:['styloid','recess'],diagram:['disc','styloid','recess'],
    visibility:deep,report:'Частичный дефект у шиловидного прикрепления. Глубокие фовеальные волокна [сохранены / повреждены / оценка ограничена].'},
  fovea:{photos:['fovea','dr-axial','dorsal-capsule'],diagram:['disc','normal','fovea'],
    visibility:deep+' Тыльная позиция головки зависит от ротации. При подозрении на нестабильность дистального лучелоктевого сустава вопрос решают по клиническим данным и при необходимости КТ в нейтральной ротации, пронации и супинации.',
    report:'Отрыв глубокого фовеального прикрепления. Укажите состояние поверхностного компонента и конгруэнтность дистального лучелоктевого сустава в положении исследования.'},
  'palmer-1c':{photos:['bursa','distal-avulsion'],diagram:['attachment','bursa','avulsion'],
    visibility:'Сопоставьте корональные и сагиттальные срезы. Костный отрыв и отёк выраженнее тонкого дефекта волокон. Оценивайте локтево-полулунную и локтево-трёхгранную связки у их дистальных прикреплений.',
    report:'Дистальное повреждение ладонной [указать связку] у прикрепления к [указать кость], с [указать степень дефекта и наличие костного фрагмента].'},
  split:{photos:['bursa','split'],diagram:['attachment','bursa','split'],
    visibility:'Продольная щель может теряться на стандартных срезах. Проследите её вдоль волокон. Нормальная сумка имеет локальное расположение глубже непрерывного прикрепления.',
    report:'Продольный дефект волокон ладонной локтево-трёхгранной связки. Отдельно оцените дистальное прикрепление.'},
  'palmer-1d':{photos:['normal','radial-avulsion'],diagram:['disc','normal','radial'],
    visibility:'Ищите жидкость между диском и сигмовидной вырезкой. Сверьте её с нормальным сигналом суставного хряща. Укажите перелом или костный фрагмент при их наличии.',
    report:'Дефект лучевого прикрепления диска к сигмовидной вырезке. Локтевые прикрепления [описать].'},
  'palmer-2a':{photos:[...discBaseline,'impaction-wear'],diagram:['disc','normal','wear'],visibility:degeneration,
    report:'Изнашивание или истончение диска без доказанной перфорации. Подтвердите сохранность поверхности на соседних срезах.',
    scope:'Для сравнения показаны норма и истончение в примере импакции с костными изменениями. Пример изолированного 2A дан на схеме.'},
  'palmer-2b':{photos:['impaction-wear'],diagram:['disc','wear','cartilage'],visibility:degeneration,
    report:'Истончение диска без перфорации и сопряжённая хондропатия. Укажите поверхность и степень поражения.',
    scope:'На МР-кадре иллюстрированы истончение без перфорации и субхондральные изменения при импакции.'},
  'palmer-2c':{photos:['impaction-wear','mixed-disc'],diagram:['disc','cartilage','impaction'],visibility:degeneration,
    report:'Дегенеративная перфорация диска с хондропатией. Оцените локтевой край полулунной, трёхгранную кость и головку локтевой.'},
  'palmer-2d':{photos:['degenerative-impaction','lt-disruption'],diagram:['disc','impaction','intercarpal'],visibility:degeneration,
    report:'Перфорация диска и локтезапястная хондропатия сочетаются с перфорацией полулунно-трёхгранной связки.',
    scope:'Два разных клинических примера: дегенеративный разрыв при импакции и разрыв полулунно-трёхгранной связки. Сочетание находок для 2D показано на схеме.'},
  'palmer-2e':{photos:['degenerative-impaction','mixed-disc'],diagram:['disc','intercarpal','arthrosis'],visibility:degeneration,
    report:'Дегенеративная перфорация диска, перфорация полулунно-трёхгранной связки и признаки локтезапястного артроза. Укажите вовлечённые поверхности.',
    scope:'Два разных клинических примера показывают компоненты дегенеративного поражения. Совокупность критериев 2E, включая локтезапястный артроз, показана на схеме.'},
  'sl-normal':{photos:['sl-normal','sl-dorsal-intact'],diagram:['ligaments','intact'],visibility:intrinsic,
    report:'Тыльный и ладонный пучки, мембранозная часть и ширина интервала описываются отдельно.'},
  'sl-tear':{photos:['sl-normal','sl-tear'],diagram:['ligaments','intact','membrane'],visibility:intrinsic,
    report:'Дефект мембранозной части ладьевидно-полулунной связки. Состояние тыльного и ладонного пучков оценивается по аксиальным срезам.'},
  'sl-dorsal':{photos:['sl-dorsal-intact','sl-dorsal-subtle','sl-dorsal-disrupted'],diagram:['ligaments','intact','partial','dorsal'],
    visibility:intrinsic,report:'Дефект тыльного пучка [частичный / на всю толщину]. Укажите состояние ладонного пучка, мембранозной части, вторичных стабилизаторов и карпальное выравнивание.',
    scope:'Три разных пациента. Протяжённость дефекта оценивается по серии, а в примере тонкого повреждения особенно важны реконструкции.'},
  'lt-ligament':{photos:['lt-volar-normal','lt-disruption'],diagram:['ligaments','intact','volar'],
    scope:'Нормальный ладонный пучок на аксиальном кадре и два корональных случая разрыва. Для локализации по пучкам сопоставляют аксиальные и корональные срезы.',
    visibility:intrinsic,report:'Повреждение [ладонного / тыльного / мембранозного] компонента. Укажите карпальное выравнивание и состояние вторичных стабилизаторов.'},
  'sl-disi':{photos:['sl-tilt','secondary-stabilizer'],diagram:['alignment','neutral','dorsal'],
    visibility:'Выраженный статический наклон виден на подходящем срединном сагиттальном срезе. Оцените оси лучевой, полулунной и головчатой костей. Для оценки динамической нестабильности используют нагрузочные рентгенограммы или динамическую рентгеноскопию.',
    report:'Тыльный наклон полулунной кости и [описать межкостные связки, расширение интервала и вторичные стабилизаторы].'},
  'lt-visi':{photos:['volar-tilt-radiographs','lt-disruption'],diagram:['alignment','neutral','volar'],
    scope:'Ладонный наклон показан на боковой рентгенограмме. Разрыв связки показан на МР-артрограммах других пациентов.',
    visibility:'На подходящем срединном сагиттальном срезе оцените оси лучевой, полулунной и головчатой костей. Ладонный наклон требует оценки ладонного пучка и вторичных стабилизаторов. При необходимости количественного измерения используйте строго боковую рентгенограмму.',
    report:'Ладонный наклон полулунной кости и [указать состояние полулунно-трёхгранной связки и вторичных стабилизаторов].'}
};

for (const [id,patch] of Object.entries(tfccStage4Patches)) comparisons[id]={...comparisons[id],...patch};

function textNode(tag,text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

export function wristPhotoButton(photo) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'wrist-photo-button';
  button.setAttribute('aria-label','Увеличить изображение · '+photo.alt);
  button.append(photo);
  button.onclick = ()=>{
    const dialog = document.getElementById('wrist-image-zoom');
    dialog.querySelector('h2').textContent = photo.alt;
    const image = dialog.querySelector('img');
    image.src = photo.src;
    image.alt = photo.alt;
    dialog.showModal();
    dialog.addEventListener('close',()=>button.focus(),{once:true});
  };
  return button;
}

export function buildPhoto(entry) {
  const card = document.createElement('article');
  const figure = document.createElement('figure');
  const photo = document.createElement('img');
  photo.src = entry.asset ?? 'wrist-comparisons/'+entry.name;
  photo.alt = entry.title;
  [photo.width,photo.height] = entry.width ? [entry.width,entry.height] : photoSizes[entry.name];
  const caption = document.createElement('figcaption');
  caption.append(textNode('strong',entry.method),textNode('p',entry.sign));
  const cite = entry.source.replace('https://doi.org/','DOI ');
  const license = entry.asset ? null : entry.licenseLabel ?? 'CC BY 4.0';
  caption.append(textNode('small',[entry.author,cite,license,entry.panel].filter(Boolean).join(' · ')));
  if(entry.kind && entry.license){
    const link=document.createElement('a');link.href=entry.license;link.textContent='Лицензия';link.target='_blank';link.rel='noopener noreferrer';caption.append(document.createTextNode(' · '),link);
  }
  figure.append(wristPhotoButton(photo),caption);
  card.append(textNode('h3',entry.title),figure);
  return card;
}

export function renderComparison(item,diagram,notes,caseId) {
  diagram.replaceChildren();
  notes.replaceChildren();
  const [type,...variants] = item.diagram;
  const base={disc:'normal',attachment:'bursa',ligaments:'intact',alignment:'neutral'}[type];
  if(base&&!variants.includes(base))variants.unshift(base);
  const panels = document.createElement('div');
  panels.className = 'wrist-comparison-diagrams';
  for (const variant of variants) {
    const panel = document.createElement('button');
    panel.type = 'button';
    panel.className = 'figurebtn';
    panel.setAttribute('aria-label','Увеличить схему сравнения');
    const svg = comparisonDiagram(type,[variant]);
    panel.innerHTML = svg;
    panel.onclick = ()=>{
      const zoom = document.getElementById('zoom');
      document.getElementById('zoomFigure').innerHTML = svg;
      zoom.showModal();
      zoom.addEventListener('close',()=>panel.focus(),{once:true});
    };
    panels.append(panel);
  }
  diagram.append(textNode('h3','Двухмерная схема сравнения'),panels);
  const baseline=v=>['normal','bursa','intact','neutral'].includes(v)||v.endsWith('-normal');
  const twin=variants.length===2&&baseline(variants[0])&&variants[1]!=='recess';
  const labels=variants.map((v,i)=>baseline(v)?'Норма':twin?'Патология':
    panels.children[i].querySelector('text')?.textContent||'Вариант '+(i+1));
  // The final drawing in the Palmer and dorsal SL comparisons is the selected stage.
  const selected=/^palmer-2[b-e]$/.test(caseId)||caseId==='sl-dorsal'?variants[variants.length-1]:
    caseId==='ulnar-attachment'?'styloid':caseId;
  const active=variants.indexOf(selected);
  deck(panels,[...panels.children],labels,active>=0?active:twin?1:0);
  if (type==='disc' || type==='attachment') diagram.append(textNode('p',type==='disc'
    ? 'Пл — полулунная кость, Тр — трёхгранная, ПТС — полулунно-трёхгранная связка.'
    : 'Тр — трёхгранная кость.'));
  if (type==='ligaments') diagram.append(textNode('p','Пл — полулунная кость. Соседняя кость — ладьевидная или трёхгранная, в зависимости от выбранной связки.'));
  if (type==='alignment') diagram.append(textNode('p','На срединном сагиттальном срезе сопоставьте оси головчатой и полулунной костей. Пунктир показывает ориентир оси головчатой кости, оранжевая линия — ось полулунной. Ладьевидно-полулунный угол требует отдельного среза через продольную ось ладьевидной кости. Углы для оценки нестабильности измеряют на строго боковой рентгенограмме.'));
  if (softTissueLegends[type]) diagram.append(textNode('p',softTissueLegends[type]));
  if (item.scope && !tfccAssessment[caseId]) notes.append(textNode('p',item.scope));
  if(tfccAssessment[caseId]) {
    const [direct,pitfall]=tfccAssessment[caseId];
    notes.append(textNode('h3','МР-признаки на 1,5 Т'),textNode('p',direct),textNode('h3','Ловушки и ограничения'),textNode('p',pitfall));
  }
  const report = textNode('h3','Вариант описания');
  report.id = 'wrist-case-report';
  notes.append(textNode('h3','На рутинной 1,5 Т'),textNode('p',item.visibility),report,textNode('p',item.report));
  return report;
}
