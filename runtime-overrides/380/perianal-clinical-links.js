import {reportExampleId} from './perianal-report-examples.js';
export const clinicalFistulaLinks = {
  'vo-low': {
    label:'Низкий транссфинктерный ход',
    model:'parks-2',
    target:{series:'perianal-314', annotation:'8186'},
    landmark:'На корональном срезе найдите нижнюю часть наружного сфинктера. Сопоставьте с уровнем пересечения на снимках пациента.',
  },
  'vo-high': {
    label:'Высокий транссфинктерный ход',
    model:'parks-2',
    target:{series:'perianal-314', annotation:'8186'},
    landmark:'На корональном срезе проследите верхнюю часть наружного сфинктера и отношение к puborectalis. Высокое пересечение сфинктера само по себе не означает распространение выше леватора.',
  },
  'aly-1': {
    label:'Межсфинктерный ход',
    target:{series:'perianal-314', annotation:'8186'},
    model:'parks-1',
    landmark:'Сравните внутренний и наружный сфинктеры и пространство между ними на корональном срезе.',
  },
  'maps-25': {
    label:'Передний транссфинктерный ход',
    target:{series:'perianal-314', annotation:'8186'},
    model:'parks-2',
    landmark:'На корональном срезе найдите наружный сфинктер и седалищно-анальную ямку. Уровень пересечения определяют по серии пациента.',
  },
  'aly-4': {
    label:'Транссфинктерный ход с межсфинктерной ветвью',
    model:'parks-2',
    target:{series:'perianal-312', annotation:'8029'},
    landmark:'На аксиальном срезе найдите наружный сфинктер и межсфинктерное пространство. При описании отдельно оценивают высоту пересечения и пространство ветви.',
  },
  'maps-26': {
    label:'Подковообразное распространение',
    target:{series:'perianal-312', annotation:'8029'},
    model:'james-4',
    landmark:'Найдите обе седалищно-анальные ямки. В этом клиническом случае правая и левая части хода соединяются спереди от канала.',
  },
  'aly-5': {
    label:'Супралеваторное и транслеваторное распространение',
    target:{series:'perianal-314', annotation:'8186'},
    model:'james-5',
    landmark:'На корональном срезе найдите леватор и puborectalis. Оцените положение хода пациента относительно тазового дна.',
  },
};

const clinicalOrigin = new URLSearchParams(location.search).get('pelvisOrigin');
function queryUrl(page,parameters,hash='') {
  const query = new URLSearchParams(parameters);
  if(['male','female'].includes(clinicalOrigin))query.set('pelvisOrigin',clinicalOrigin);
  return page+'?'+query+hash;
}

export function clinicalCaseUrl(id, section = 'cases') {
  return queryUrl('perianal-cases.html',section === 'report' ? {example:reportExampleId(id)} : {case252:id},'#'+section);
}
export function anatomyCaseUrl(id) {
  return queryUrl('perianal-mri.html',{clinicalCase:id});
}

export function fistulaSectionUrl(section, caseId, context) {
  const params = caseId ? {case252:caseId} : {};
  if (context) {
    params.lessonType = context.type;
    params.lessonVariant = context.variant;
    if (context.series) params.lessonSeries = context.series;
    if (Number.isSafeInteger(context.frame)) params.lessonFrame = context.frame;
    if (context.visible === false) params.lessonOverlay = 'off';
  }
  return queryUrl('perianal-cases.html',params,'#'+section);
}

export function fistulaModelUrl(caseId, params = new URLSearchParams(location.search)) {
  const savedVariant = params.get('lessonVariant');
  const savedType = params.get('lessonType');
  if (savedType && savedVariant && (!caseId || caseId === savedVariant)) {
    const target = {fistula:savedType, variant:savedVariant};
    for (const key of ['lessonSeries','lessonFrame','lessonOverlay']) {
      if (params.has(key)) target[key] = params.get(key);
    }
    return queryUrl('perianal-mri.html',target);
  }
  const model = Object.hasOwn(clinicalFistulaLinks,caseId) && clinicalFistulaLinks[caseId].model;
  return queryUrl('perianal-mri.html',model ? {fistula:model, variant:caseId} : {fistula:'parks-1'});
}

export const heightSource = {
  short:'Vo et al., 2023', title:'Preoperative MRI of anal fistulas with scrotal extension',
  url:'https://doi.org/10.3389/fsurg.2023.1224931', year:2023,
};
export const heightCases = [
  {
    id:'vo-low', file:'vo-low.jpg', source:'vo', figure:4,
    title:'Низкий транссфинктерный ход', group:'Типы ходов',
    series:'AX T1 FS после контраста и SAG T2',
    question:'В какой части наружного сфинктера проходит основной ход?',
    finding:'Основной ход выходит к левой половине мошонки. На SAG T2 авторы отметили уровень пересечения в нижней половине анального канала.',
    check:'Сверить уровень пересечения наружного сфинктера на ортогональных T2. Отдельно описать положение внутреннего отверстия, ход и мошоночное распространение.',
    trap:'В публикации низкий и высокий ход разделены по половинам анального канала. При описании укажите фактический уровень пересечения и не переносите порог автоматически на другую классификацию.',
  },
  {
    id:'vo-high', file:'vo-high.jpg', source:'vo', figure:5,
    title:'Высокий транссфинктерный ход', group:'Типы ходов',
    series:'Два уровня AX T1 FS после контраста с сагиттальными вставками',
    question:'Чем уровень этого хода отличается от низкого транссфинктерного?',
    finding:'Изогнутый ход идёт от задней стенки анального канала к правой половине мошонки. Пересечение наружного сфинктера в верхней половине канала по классификации авторов.',
    check:'Оценить уровень пересечения и положение верхней границы хода относительно puborectalis и леватора по всей серии.',
    trap:'Высота пересечения наружного сфинктера и распространение выше леватора описываются отдельно.',
  },
];
export const heightLayouts = {
  'perianal-cases/vo-low.jpg':{width:750,height:331,panels:[
    {box:[0,0,370,331],label:'A · AX T1 FS после контраста: ход и его распространение'},
    {box:[370,0,380,331],label:'B · SAG T2: жёлтая линия отмечает уровень пересечения EAS'},
  ]},
  'perianal-cases/vo-high.jpg':{width:750,height:296,panels:[
    {box:[0,0,385,296],label:'A · AX T1 FS после контраста: ход у правой половины мошонки'},
    {box:[385,0,365,296],label:'B · AX T1 FS после контраста: заднее внутреннее отверстие'},
  ]},
};
