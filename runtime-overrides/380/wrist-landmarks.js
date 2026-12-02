const axial = '667-contraste_dpfs';
const coronal = '668-contraste_dpfs';
const sagittal = '669-contraste_dpfs';

export const wristLandmarks = {
  tfcc: {
    title:'Диск и оба локтевых прикрепления · коронально',
    series:coronal, frame:36, structures:[912703,912704,912706,912707]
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
    series:sagittal, frame:47, structures:[912706,912707,913007,1126]
  },
  'ulnotriquetral': {
    title:'Локтево-трёхгранная связка · сагиттально',
    series:sagittal, frame:50, structures:[913008,1149,1150]
  },
  'intercarpal-coronal': {
    title:'Межкостные связки · коронально',
    series:coronal, frame:37, structures:[912701,912702,1146,1148,1149]
  },
  'intercarpal-axial': {
    title:'Ладонные и тыльные пучки · аксиально',
    series:axial, frame:9, structures:[913003,913004,913005,913006]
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
  'median-inlet': {
    title:'Карпальный канал · вход',
    series:axial, frame:11, structures:[7334,2247,1146,1150]
  },
  'median-outlet': {
    title:'Карпальный канал · выход',
    series:axial, frame:16, structures:[7334,2247,1152,1156]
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
  1106:'Лучевая', 1126:'Локтевая', 1146:'Ладьевидная', 1148:'Полулунная',
  1149:'Трёхгранная', 1150:'Гороховидная', 1154:'Головчатая', 1163:'III пястная',
  1152:'Бугорок трапеции',1156:'Крючок',4557:'Лучевая артерия',
  9296:'Поверхностная ветвь',9299:'Глубокая ветвь',
  2247:'Удерживатель сгибателей', 4571:'Локтевая артерия',
  7334:'Срединный нерв', 7343:'Локтевой нерв',
  2400:'Канал I', 2401:'Канал II', 2402:'Канал III', 2403:'Канал IV', 2404:'Канал V', 2405:'Канал VI',
  912703:'Диск ТФХК', 912704:'Лучевое прикрепление', 912706:'Фовеа', 912707:'Шиловидное прикрепление',
  912701:'Мембрана ЛПС', 912702:'Мембрана ПТС',
  913001:'Ладонная лучелоктевая', 913002:'Тыльная лучелоктевая',
  913003:'Ладонный пучок ЛПС', 913004:'Тыльный пучок ЛПС',
  913005:'Ладонный пучок ПТС', 913006:'Тыльный пучок ПТС',
  913007:'Удерживающее влагалище', 913008:'Локтево-трёхгранная'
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
