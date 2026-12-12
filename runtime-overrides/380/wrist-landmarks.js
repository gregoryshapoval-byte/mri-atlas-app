import {wristTendonLandmarks} from './wrist-tendon-landmarks.js';
const axial = '667-contraste_dpfs';
const coronal = '668-contraste_dpfs';
const sagittal = '669-contraste_dpfs';

export const wristLandmarks = {
  "overview-bones-667": {"title":"Кости запястья · аксиальный","series":"667-contraste_dpfs","frame":9,"structures":[1106,1146,1148,1149,1150],"group":"Обзор · Аксиальный"},
  "overview-joints-667": {"title":"Суставные ориентиры · аксиальный","series":"667-contraste_dpfs","frame":9,"structures":[1125,1647],"group":"Обзор · Аксиальный"},
  "overview-tendons-667": {"title":"Сухожилия разгибателей · дистальное предплечье · аксиальный","series":"667-contraste_dpfs","frame":1,"structures":[9388,9389,9390,9391,9392,9393,9394,9395,9882,9886,9884,9885],"group":"Обзор · Аксиальный"},
  "overview-flexors-667": {"title":"Сухожилия сгибателей · дистальное предплечье · аксиальный","series":"667-contraste_dpfs","frame":1,"structures":[9383,9888,9887,9386,9875,9878,9877,9876,9879,9880,9883,9881],"group":"Обзор · Аксиальный"},
  "overview-sheaths-667": {"title":"Сухожильные влагалища · аксиальный","series":"667-contraste_dpfs","frame":9,"structures":[2396,2397,2398,2400,2401,2402,2403,2404,2405],"group":"Обзор · Аксиальный"},
  "overview-nerves-667": {"title":"Нервы · аксиальный","series":"667-contraste_dpfs","frame":13,"structures":[7334,9409,9293,9295,9296,9299,9302],"group":"Обзор · Аксиальный"},
  "overview-vessels-667": {"title":"Артерии и вены · дистальное предплечье · аксиальный","series":"667-contraste_dpfs","frame":1,"structures":[4557,4571,4578,4580,5149,5152,5164,5165,5166,5167],"group":"Обзор · Аксиальный"},
  "overview-spaces-667": {"title":"Карпальный канал и канал Гийона · аксиальный","series":"667-contraste_dpfs","frame":9,"structures":[1651,1652],"group":"Обзор · Аксиальный"},
  "overview-muscles-667": {"title":"Мышцы · дистальное предплечье · аксиальный","series":"667-contraste_dpfs","frame":1,"structures":[2182,2185,2188,2189,2190,2194],"group":"Обзор · Аксиальный"},
  "overview-bones-668": {"title":"Кости запястья · корональный","series":"668-contraste_dpfs","frame":34,"structures":[1106,1126,1146,1148,1149,1151,1153,1154,1155],"group":"Обзор · Корональный"},
  "overview-joints-668": {"title":"Суставные ориентиры · корональный","series":"668-contraste_dpfs","frame":35,"structures":[1125,1141,1632,1647],"group":"Обзор · Корональный"},
  "overview-tendons-668": {"title":"Сухожилия разгибателей · корональный","series":"668-contraste_dpfs","frame":39,"structures":[9388,9389,9390,9391,9394,9395,9882,9886,9884,9885],"group":"Обзор · Корональный"},
  "overview-flexors-668": {"title":"Сухожилия сгибателей · корональный","series":"668-contraste_dpfs","frame":29,"structures":[2247,9383,9887,9386,9875,9878,9877,9876,9879,9880,9883,9881],"group":"Обзор · Корональный"},
  "overview-sheaths-668": {"title":"Сухожильные влагалища · корональный","series":"668-contraste_dpfs","frame":39,"structures":[2400,2401,2402,2404,2405],"group":"Обзор · Корональный"},
  "overview-nerves-668": {"title":"Нервы · корональный","series":"668-contraste_dpfs","frame":28,"structures":[7334,9409,7343,9296,9299],"group":"Обзор · Корональный"},
  "overview-vessels-668": {"title":"Артерии и вены · корональный","series":"668-contraste_dpfs","frame":37,"structures":[4557,4578,5149,5152,5165,5166,5167],"group":"Обзор · Корональный"},
  "overview-spaces-668": {"title":"Карпальный канал и канал Гийона · корональный","series":"668-contraste_dpfs","frame":27,"structures":[1651,1652],"group":"Обзор · Корональный"},
  "overview-muscles-668": {"title":"Мышцы · корональный","series":"668-contraste_dpfs","frame":26,"structures":[2182,2185,2188,2206,2210,2214],"group":"Обзор · Корональный"},
  "overview-bones-669": {"title":"Кости запястья · сагиттальный","series":"669-contraste_dpfs","frame":53,"structures":[1106,1126,1148,1149,1155,1156],"group":"Обзор · Сагиттальный"},
  "overview-joints-669": {"title":"Суставные ориентиры · сагиттальный","series":"669-contraste_dpfs","frame":53,"structures":[1125,1141,1157,1632],"group":"Обзор · Сагиттальный"},
  "overview-tendons-669": {"title":"Сухожилия разгибателей · сагиттальный","series":"669-contraste_dpfs","frame":67,"structures":[9388,9392,9393,9394,9395,9882],"group":"Обзор · Сагиттальный"},
  "overview-flexors-669": {"title":"Сухожилия сгибателей · сагиттальный","series":"669-contraste_dpfs","frame":58,"structures":[2247,9888,9875,9878,9877,9879,9880],"group":"Обзор · Сагиттальный"},
  "overview-sheaths-669": {"title":"Сухожильные влагалища · сагиттальный","series":"669-contraste_dpfs","frame":62,"structures":[2396,2397,2398,2401,2402],"group":"Обзор · Сагиттальный"},
  "overview-nerves-669": {"title":"Нервы · сагиттальный","series":"669-contraste_dpfs","frame":51,"structures":[7343,9296,9299],"group":"Обзор · Сагиттальный"},
  "overview-vessels-669": {"title":"Артерии и вены · сагиттальный","series":"669-contraste_dpfs","frame":51,"structures":[4571,4578,5164,5166],"group":"Обзор · Сагиттальный"},
  "overview-spaces-669": {"title":"Каналы и завороты · сагиттальный","series":"669-contraste_dpfs","frame":53,"structures":[1633,1651,1652],"group":"Обзор · Сагиттальный"},
  "overview-muscles-669": {"title":"Мышцы · сагиттальный","series":"669-contraste_dpfs","frame":48,"structures":[2182,2188,2190,2214],"group":"Обзор · Сагиттальный"},
  ...wristTendonLandmarks,
  tfcc: {
    title:'Диск и оба локтевых прикрепления · коронально',
    series:coronal, frame:36, structures:[912703,912704,912706,912707,912701,912702]
  },
  radioulnar: {
    title:'Лучелоктевые связки и удерживающее влагалище · аксиально',
    series:axial, frame:6, structures:[913001,913002,913007,1106,1126]
  },
  'distal-radioulnar': {
    title:'Дистальный лучелоктевой сустав · аксиально',
    series:axial, frame:6, structures:[1106,1126]
  },
  'ulnar-sagittal': {
    title:'Локтевые прикрепления комплекса · сагиттально',
    series:sagittal, frame:47, structures:[912706,912707,146110,913007,1126]
  },
  'ulnotriquetral': {
    title:'Локтево-трёхгранная связка · сагиттально',
    series:sagittal, frame:50, structures:[913008,1149,1150]
  },
  'intercarpal-coronal': {
    title:'Ладьевидно-полулунная и полулунно-трёхгранная · коронально',
    series:coronal, frame:37, structures:[912701,912702,1146,1148,1149]
  },
  'intercarpal-axial': {
    title:'Ладонные и тыльные пучки двух межкостных связок · аксиально',
    series:axial, frame:9, structures:[913003,913004,913005,913006]
  },
  'intercarpal-volar': {
    title:'Ладонные пучки двух межкостных связок · коронально',
    series:coronal, frame:33, structures:[913003,913005], group:'Межзапястные связки'
  },
  'intercarpal-dorsal': {
    title:'Тыльные пучки двух межкостных связок · коронально',
    series:coronal, frame:40, structures:[913004,913006,146106], group:'Межзапястные связки'
  },
  'radiocarpal-volar': {
    title:'Ладонные лучезапястные связки · коронально',
    series:coronal, frame:32, structures:[146101,146102,146103], group:'Лучезапястные и локтезапястные связки'
  },
  'radioscapholunate': {
    title:'Лучеладьевидно-полулунная связка (Тестю) · коронально',
    series:coronal, frame:33, structures:[146104], group:'Лучезапястные и локтезапястные связки'
  },
  'radiocarpal-dorsal': {
    title:'Тыльная лучезапястная и тыльная межзапястная · коронально',
    series:coronal, frame:40, structures:[1636,146105], group:'Лучезапястные и локтезапястные связки'
  },
  'ulnocarpal-volar': {
    title:'Ладонные локтезапястные связки · коронально',
    series:coronal, frame:32, structures:[913008,913009,146109], group:'Лучезапястные и локтезапястные связки'
  },
  'pisotriquetral': {
    title:'Гороховидно-трёхгранные связки · аксиально',
    series:axial, frame:12, structures:[390101,390102,1650], group:'Лучезапястные и локтезапястные связки'
  },
  'pisiform-distal': {
    title:'Гороховидно-крючковидная и гороховидно-пястная · аксиально',
    series:axial, frame:13, structures:[1649,1650], group:'Лучезапястные и локтезапястные связки'
  },
  'midcarpal-ulnar': {
    title:'Трёхгранно-головчатая и трёхгранно-крючковидная · аксиально',
    series:axial, frame:12, structures:[155104,155105], group:'Межзапястные связки'
  },
  'midcarpal-radial': {
    title:'Ладьевидно-трапециальный комплекс · коронально',
    series:coronal, frame:32, structures:[156201,146107], group:'Межзапястные связки'
  },
  'midcarpal-scaphocapitate': {
    title:'Ладьевидно-головчатая связка · коронально',
    series:coronal, frame:33, structures:[155103], group:'Межзапястные связки'
  },
  'midcarpal-capsule': {
    title:'Ладонная и тыльная капсула ладьевидно-трапециального комплекса · сагиттально',
    series:sagittal, frame:64, structures:[156202,156203], group:'Межзапястные связки'
  },
  'midcarpal-distal': {
    title:'Связки дистального ряда запястья · аксиально',
    series:axial, frame:16, structures:[155106,156221,156222,156223,156224,156225], group:'Межзапястные связки'
  },
  'midcarpal-deep': {
    title:'Глубокая головчато-трапециевидная · коронально',
    series:coronal, frame:37, structures:[156226], group:'Межзапястные связки'
  },
  'thumb-cmc-sagittal': {
    title:'I сустав · передняя косая и тыльная лучевая · сагиттально',
    series:sagittal, frame:67, structures:[156211,156212], group:'Запястно-пястные суставы'
  },
  'thumb-cmc-dorsal': {
    title:'I сустав · тыльная центральная · сагиттально',
    series:sagittal, frame:68, structures:[156213], group:'Запястно-пястные суставы'
  },
  'thumb-cmc-axial': {
    title:'I сустав · задняя косая и первая тыльная трапецие-пястная · аксиально',
    series:axial, frame:18, structures:[156214,156217], group:'Запястно-пястные суставы'
  },
  'thumb-cmc-ulnar': {
    title:'I сустав · ладонная локтевая · коронально',
    series:coronal, frame:32, structures:[156216], group:'Запястно-пястные суставы'
  },
  'cmc-ii': {
    title:'II сустав · ладонные и тыльные связки · сагиттально',
    series:sagittal, frame:63, structures:[156235,156231,1153,1162], group:'Запястно-пястные суставы'
  },
  'cmc-iii': {
    title:'III сустав · ладонные и тыльные связки · сагиттально',
    series:sagittal, frame:57, structures:[156236,156232,1154,1163], group:'Запястно-пястные суставы'
  },
  'cmc-iv': {
    title:'IV сустав · ладонные и тыльные связки · сагиттально',
    series:sagittal, frame:53, structures:[156237,156233,1155,1164], group:'Запястно-пястные суставы'
  },
  'cmc-v': {
    title:'V сустав · ладонные и тыльные связки · сагиттально',
    series:sagittal, frame:48, structures:[156238,156234,1155,1165], group:'Запястно-пястные суставы'
  },
  'cmc-collateral': {
    title:'II–V суставы · лучевая и локтевая краевые связки · коронально',
    series:coronal, frame:36, structures:[390111,390112], group:'Запястно-пястные суставы'
  },
  'cmc-deep': {
    title:'III–IV суставы · глубокие связки · коронально',
    series:coronal, frame:37, structures:[390113,156239], group:'Запястно-пястные суставы'
  },
  'imc-i-ii': {
    title:'I–II основания · межпястная связка большого пальца · аксиально',
    series:axial, frame:19, structures:[156215], group:'Межпястные связки между основаниями'
  },
  'imc-ii-iii': {
    title:'II–III основания · ладонная, межкостная и тыльная · аксиально',
    series:axial, frame:19, structures:[390121,390122,390123,1162,1163], group:'Межпястные связки между основаниями'
  },
  'imc-iii-iv': {
    title:'III–IV основания · ладонная, межкостная и тыльная · аксиально',
    series:axial, frame:19, structures:[390124,390125,390126,1163,1164], group:'Межпястные связки между основаниями'
  },
  'imc-iv-v': {
    title:'IV–V основания · ладонная, межкостная и тыльная · аксиально',
    series:axial, frame:19, structures:[390127,390128,390129,1164,1165], group:'Межпястные связки между основаниями'
  },
  alignment: {
    title:'Карпальное выравнивание · сагиттально',
    series:sagittal, frame:56, structures:[1106,1148,1154,1163]
  },
  tendons: {
    title:'Шесть каналов разгибателей · аксиально',
    series:axial, frame:9, structures:[2400,2401,2402,2403,2404,2405]
  },
  nerves: {
    title:'Срединный нерв и локтевой пучок · аксиально',
    series:axial, frame:12, structures:[7334,7343,4571,2247,1150]
  },
  'nerve-radial-4': {title:'Поверхностная ветвь лучевого нерва · предплечье',series:axial,frame:4,structures:[9302,9392,9393],group:'Нервы'},
  'nerve-radial-9': {title:'Поверхностная ветвь лучевого нерва · запястье',series:axial,frame:9,structures:[9302,9392,9393],group:'Нервы'},
  'median-inlet': {
    title:'Карпальный канал · вход',
    series:axial, frame:11, structures:[7334,2247,1146,1150]
  },
  'median-outlet': {
    title:'Карпальный канал · выход',
    series:axial, frame:16, structures:[7334,2247,1151,1156]
  },
  'guyon-outlet': {
    title:'Канал Гийона · выход и ветви',
    series:axial, frame:16, structures:[9296,9299,4571,1156]
  },
  'radial-volar': {
    title:'Ладонная лучевая область · артерия',
    series:axial, frame:11, structures:[4557,1146,2247]
  }
};

export const wristShortNames = {
  9383:"Лучевой сгибатель запястья",
  9887:"Локтевой сгибатель запястья",
  9888:"Длинная ладонная мышца",
  9386:"Длинный сгибатель большого пальца",
  9388:"Длинный лучевой разгибатель запястья",
  9389:"Короткий лучевой разгибатель запястья",
  9390:"Собственный разгибатель мизинца",
  9391:"Локтевой разгибатель запястья",
  9392:"Длинная мышца, отводящая большой палец",
  9393:"Короткий разгибатель большого пальца",
  9394:"Длинный разгибатель большого пальца",
  9395:"Собственный разгибатель указательного пальца",
  9875:"Поверхностный сгибатель II пальца",
  9878:"Поверхностный сгибатель III пальца",
  9877:"Поверхностный сгибатель IV пальца",
  9876:"Поверхностный сгибатель V пальца",
  9879:"Глубокий сгибатель II пальца",
  9880:"Глубокий сгибатель III пальца",
  9883:"Глубокий сгибатель IV пальца",
  9881:"Глубокий сгибатель V пальца",
  9882:"Общий разгибатель II пальца",
  9886:"Общий разгибатель III пальца",
  9884:"Общий разгибатель IV пальца",
  9885:"Общий разгибатель V пальца",
  2396:"Влагалище длинного сгибателя большого пальца",
  2397:"Влагалище лучевого сгибателя запястья",
  2398:"Общее влагалище сухожилий сгибателей",

  1106:'Лучевая', 1126:'Локтевая', 1146:'Ладьевидная', 1148:'Полулунная',
  1149:'Трёхгранная', 1150:'Гороховидная', 1154:'Головчатая', 1163:'III пястная',
  1152:'Бугорок трапеции',1156:'Крючок',4557:'Лучевая артерия',
  9296:'Поверхностная ветвь локтевого нерва',9299:'Глубокая ветвь локтевого нерва',
  2247:'Удерживатель сгибателей', 4571:'Локтевая артерия',
  7334:'Срединный нерв', 7343:'Локтевой нерв',
  2400:'Канал I', 2401:'Канал II', 2402:'Канал III', 2403:'Канал IV', 2404:'Канал V', 2405:'Канал VI',
  912703:'Диск треугольного фиброзно-хрящевого комплекса', 912704:'Лучевое прикрепление', 912706:'Фовеа', 912707:'Шиловидное прикрепление',
  912701:'Ладьевидно-полулунная · мембранозная часть', 912702:'Полулунно-трёхгранная · мембранозная часть',
  913001:'Ладонная лучелоктевая', 913002:'Тыльная лучелоктевая',
  913003:'Ладьевидно-полулунная · ладонный пучок', 913004:'Ладьевидно-полулунная · тыльный пучок',
  913005:'Полулунно-трёхгранная · ладонный пучок', 913006:'Полулунно-трёхгранная · тыльный пучок',
  146110:'Гомолог мениска', 913007:'Футляр локтевого разгибателя запястья', 913008:'Локтево-трёхгранная',
  913009:'Локтево-полулунная', 146109:'Локтево-головчатая', 1636:'Тыльная лучезапястная',
  146101:'Лучеладьевидно-головчатая', 146102:'Длинная лучеполулунная',
  146103:'Короткая лучеполулунная', 146104:'Лучеладьевидно-полулунная (Тестю)',
  146105:'Тыльная межзапястная', 146106:'Тыльная ладьевидно-полулунная капсулярная перегородка',
  1153:'Трапециевидная', 1155:'Крючковидная', 1162:'II пястная', 1164:'IV пястная', 1165:'V пястная',
  156231:'Тыльные II', 156232:'Тыльные III', 156233:'Тыльные IV', 156234:'Тыльные V',
  156235:'Ладонные II', 156236:'Ладонные III', 156237:'Ладонные IV', 156238:'Ладонные V',
  390101:'Лучевая гороховидно-трёхгранная', 390102:'Локтевая гороховидно-трёхгранная',
  390111:'Лучевая краевая', 390112:'Локтевая краевая', 390113:'Головчато-пястная III',
  390121:'Ладонная II–III', 390122:'Межкостная II–III', 390123:'Тыльная II–III',
  390124:'Ладонная III–IV', 390125:'Межкостная III–IV', 390126:'Тыльная III–IV',
  390127:'Ладонная IV–V', 390128:'Межкостная IV–V', 390129:'Тыльная IV–V'
};

const caseLandmarks = {
  'palmer-1c':'ulnotriquetral', split:'ulnotriquetral',
  'sl-dorsal':'intercarpal-axial', 'sl-normal':'intercarpal-coronal', 'sl-tear':'intercarpal-coronal',
  'lt-ligament':'intercarpal-coronal', 'sl-disi':'alignment', 'lt-visi':'alignment',
  'extensor-compartments':'tendons','de-quervain':'tendons','intersection-proximal':'tendons',
  'intersection-distal':'tendons',ecu:'radioulnar','tendon-tear':'tendons',
  'carpal-tunnel':'median-inlet','guyon-canal':'nerves','dorsal-ganglion':'intercarpal-axial',
  'volar-ganglion':'radial-volar','intraosseous-ganglion':'alignment',
  'scaphoid-occult':'intercarpal-coronal','scaphoid-nonunion':'intercarpal-coronal',
  'triquetral-fracture':'ulnotriquetral','hamate-hook-fracture':'guyon-outlet',
  kienbock:'intercarpal-coronal','ulnocarpal-impaction':'tfcc',
  'wrist-cartilage':'alignment','wrist-slac':'intercarpal-coronal','wrist-snac':'intercarpal-coronal',
  'wrist-synovitis':'distal-radioulnar','wrist-erosions':'intercarpal-coronal'
};

export function wristAnatomyLink(id, landmark = caseLandmarks[id] ?? 'tfcc') {
  const {series,frame} = wristLandmarks[landmark];
  return 'wrist-mri.html?'+new URLSearchParams({series,frame,landmark,wristCase:id});
}

for(const key of ['nerve-radial-4','nerve-radial-9','median-inlet','median-outlet','guyon-outlet','nerves']){
 const preset=wristLandmarks[key];
 wristLandmarks[key+'-t1']={...preset,series:'667-contraste_',group:'Нервы · T1',title:preset.title+' · T1'};
}
