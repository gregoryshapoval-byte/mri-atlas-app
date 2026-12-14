import {switcher,palette} from './visual-links.js';
import {femaleLandmarkUrl} from './female-pelvis-landmarks.js';

const endometriosis = {
  ovary: ['Геморрагическое содержимое и стенка эндометриомы.', 'ovaries'],
  tube: ['Трубный компонент и его отношение к яичнику.', 'tube'],
  usl: ['Правая крестцово-маточная связка и ретроцервикальная область.', 'usl'],
  kissing: ['Медиализация яичников и ретроцервикальная бляшка.', 'culDeSac'],
  rectum: ['Сопоставьте наружный аденомиоз с отдельным поражением мышечной стенки прямой кишки.', 'rectum'],
  mushroom: ['Узел в мышечной стенке и относительно сохранённый внутренний слой кишки.', 'rectum'],
  anterior: ['Узел в пузырно-маточном углублении и соседний детрузор.', 'vesicouterine'],
  ureter: ['Параметрий, зона сужения и мочеточник выше неё.', 'distalUreter'],
  adenomyosis: ['Внутренний компонент у эндометрия и наружный компонент миометрия.', 'myometrium'],
  contraction: ['Проверьте, сохраняется ли фокальное изменение миометрия при повторной T2-съёмке.', 'myometrium'],
  scar: ['Связь с послеоперационным рубцом и глубина поражения брюшной стенки.'],
  nerve: ['Седалищный нерв и распространение процесса к боковой стенке таза.', 'sciatic'],
};

const uterine = {
  'ec-1': ['axial', ['cavity'], 'Очаг в эндометрии. Зона миометрия вокруг полости сохранена.', 'endometrium'],
  'ec-2': ['sagittal', ['shallow','measureShallow'], 'Глубину инвазии и толщину миометрия измеряют на одном участке. Здесь инвазия занимает менее половины толщины.', 'myometrium'],
  'ec-3': ['coronal', ['coronalCavity','ovaryLeft'], 'Эндометрий и отдельный очаг в левом яичнике. Критерии IA3 включают данные патологии.', 'ovaries'],
  'ec-4': ['sagittal', ['deep','measureDeep'], 'Инвазия достигает половины толщины миометрия или глубже. Обе величины берут на одной линии.', 'myometrium'],
  'ec-5': ['sagittal', ['sagittalCavity'], 'Очаг ограничен полостью. Агрессивный гистотип в этом случае установлен патологически.', 'endometrium'],
  'ec-6': ['sagittal', ['sagittalCavity','cervicalStroma'], 'Опухоль выходит в строму шейки. Оцените строму вокруг канала.', 'cervix'],
  'ec-7': ['axial', ['wallInvasion'], 'Миометрий вовлечён. Агрессивный гистотип указан по результату патологии.', 'myometrium'],
  'ec-8': ['axial', ['cavity','axialOvaryRight'], 'Маточный очаг и отдельное поражение правого яичника.', 'ovaries'],
  'ec-9': ['axial', ['wallInvasion','axialAdnexaRight'], 'Маточный очаг и опухолевая ткань в правых придатках.', 'ovaries'],
  'ec-10': ['sagittal', ['deep','serosa'], 'Отметьте выход опухоли к наружной поверхности матки.', 'myometrium'],
  'ec-11': ['sagittal', ['douglas'], 'Отдельные импланты тазовой брюшины расположены позади матки.', 'culDeSac'],
  'ec-12': ['retroperitoneum', ['aorticNode'], 'Парааортальный узел оценивают отдельно от местного распространения.', 'uterineBody'],
  'ec-13': ['axial', ['rectalMucosa'], 'Схема показывает непрерывное распространение от матки к слизистой прямой кишки.', 'rectum'],
  'ec-14': ['abdomen', ['abdominalImplant'], 'Перитонеальный имплант расположен за пределами таза.', 'culDeSac'],
  'ec-nodes': ['axial', ['cavity','pelvicNodes'], 'Очаг в матке и отдельно подозрительные тазовые узлы. Размер опухолевого депозита установлен патологически.', 'parametrium'],
  'ec-distant': ['sagittal', ['sagittalCavity'], 'Первичный очаг на МРТ показан отдельно от лёгочных метастазов на КТ.', 'uterineBody', 'lungs'],
  'cc-3': ['axialCervix', ['centralCervix'], 'Опухоль ограничена шейкой, стромальное кольцо окружает её.', 'cervix'],
  'cc-4': ['axialCervix', ['largerCervix'], 'Опухоль занимает больший объём, наружное стромальное кольцо сохранено.', 'cervix'],
  'cc-5': ['sagittal', ['bulkyCervix'], 'Объёмная опухоль шейки. Задняя стенка влагалища в этом случае сохранена.', 'posteriorFornix'],
  'cc-6': ['axialCervix', ['parametrial'], 'Двустороннее узловое распространение за стромальное кольцо в параметрий.', 'parametrium'],
  'cc-7': ['sagittal', ['vaginalLowerThird'], 'Опухоль достигает нижней трети влагалища.', 'posteriorFornix'],
  'cc-8': ['axialCervix', ['leftParametrium','ureterObstruction'], 'Опухолевое поражение левого параметрия сопровождается обструкцией мочеточника.', 'distalUreter'],
  'cc-9': ['axialCervix', ['obturatorNode'], 'Левый запирательный узел показан отдельно. Данный кадр иллюстрирует узловой признак.', 'parametrium'],
  'cc-10': ['retroperitoneum', ['aorticNode','preaorticNode'], 'Парааортальные и преаортальные узлы оценивают отдельно от местной картины в шейке.', 'cervix'],
  'cc-12': ['coronal', ['boneLesions'], 'Очаги в левой вертлужной впадине и крестце показаны отдельно от первичной опухоли.', 'cervix'],
  'cc-bladder': ['sagittal', ['bladderMucosa'], 'Непрерывное распространение до слизистой мочевого пузыря в опубликованном случае.', 'vesicouterine'],
  'cc-edema': ['sagittal', ['bladderEdema'], 'Буллёзный отёк стенки пузыря сам по себе не доказывает инвазию слизистой.', 'vesicouterine'],
  'cc-vagina': ['sagittal', ['anteriorVaginalWall'], 'Инвазия передней стенки влагалища. Полная стадия случая по одной схеме не определяется.', 'posteriorFornix'],
};

const ovarian = {
  endo: ['ovaryAxial', ['blood'], 'T1 и T1 FS. Яркость геморрагического содержимого сохраняется после жироподавления.', 'ovaries'],
  inclusion: ['ovarySagittal', ['inclusion'], 'Жидкость повторяет контуры таза и огибает структуры. Проверьте, находится ли яичник внутри скопления.', 'ovaries'],
  collision: ['ovaryCoronal', ['fatAndCyst'], 'Локализуйте отдельно жировой компонент и крупную кисту. Жир проверяйте на паре T1 и T1 FS.', 'ovaries'],
  mucinous: ['ovaryCoronal', ['multilocular'], 'Тонкие перегородки делят кисты на камеры. Оцените обе стороны и сопоставьте нативную и постконтрастную T1.', 'ovaries'],
  fibroma: ['ovaryAxial', ['fibrous'], 'Отметьте тёмную на T2 солидную ткань. Само наличие усиления не исключает фиброму.', 'ovaries'],
  metastasis: ['ovaryCoronal', ['cystAndSolid'], 'Оцените раздельно жидкость и солидную ткань. Метастатическое происхождение указано по данным опубликованного случая.', 'ovaries'],
};

const outline='#89b6c9', soft='#2b4858', cavity='#acccdb', hot=palette.defect, cool='#97d6fa';
const path=(d,fill=soft,stroke=outline,width=2)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linejoin="round"/>`;
const ellipse=(x,y,rx,ry,fill=soft,stroke=outline)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const text=(x,y,value,color='#e4f2f8')=>`<text x="${x}" y="${y}" fill="${color}" font-size="12" text-anchor="middle">${value}</text>`;
const line=(d,color=cavity)=>path(d,'none',color,1.5);
const vagina=path('M192 132 L211 144 L185 211 L164 202Z');
const bladder=path('M52 99 Q72 78 113 86 Q142 88 148 112 Q140 137 119 143 Q75 146 56 127Z');
const rectum=path('M279 75 Q302 102 280 144 L262 199 L244 196 L258 140 Q275 103 261 81Z');
const sagittalUterus=path('M133 54 Q173 32 197 57 Q221 83 207 117 L217 134 L202 147 L181 137 Q184 110 169 102 Q123 99 124 74Z');
const sagittal=bladder+rectum+vagina+sagittalUterus+line('M141 71 Q183 67 193 99 L204 133')+
  text(99,112,'Пузырь')+text(164,53,'Матка')+text(286,215,'Прямая кишка')+text(142,213,'Влагалище');
const axialBody=ellipse(188,112,146,85,'none')+ellipse(188,65,36,19)+ellipse(188,174,22,15)+ellipse(188,113,47,30)+line('M169 113 Q188 104 207 113')+
  text(188,69,'Пузырь')+text(188,95,'Матка');
const axialCervix=ellipse(188,112,146,85,'none')+ellipse(188,62,36,19)+ellipse(188,175,22,15)+ellipse(188,117,37,28)+ellipse(188,117,28,20,'#142533',cavity)+
  text(188,65,'Пузырь')+text(188,205,'Прямая кишка')+text(188,83,'Шейка');
const coronal=path('M118 68 Q187 91 258 68 Q252 101 226 121 L206 147 L209 191 L166 191 L170 147 L149 121 Q123 101 118 68Z')+
  line('M133 80 Q188 104 244 79 M188 98 L188 174')+ellipse(78,128,23,15)+ellipse(297,128,23,15)+text(188,65,'Матка')+
  text(77,156,'Правые придатки')+text(299,156,'Левые придатки');
const retroperitoneum=ellipse(188,122,126,71,'none')+ellipse(188,147,30,24)+ellipse(174,105,12,12,'#a86d69')+
  ellipse(204,105,11,11,'#517d98')+text(162,81,'Аорта')+text(222,81,'НПВ')+text(188,185,'Позвонок');
const views={
  sagittal:['Сагиттальная схема',sagittal],
  axial:['Аксиальная схема',axialBody+text(45,116,'R')+text(332,116,'L')],
  axialCervix:['Аксиальная схема на уровне шейки',axialCervix+text(45,117,'R')+text(332,117,'L')],
  coronal:['Фронтальная схема',coronal],
  retroperitoneum:['Аксиальная схема · забрюшинное пространство',retroperitoneum],
  abdomen:['Аксиальная схема · брюшная полость',ellipse(188,124,145,72,'none')+ellipse(188,161,27,16)+ellipse(130,116,31,19)+ellipse(224,115,39,22)+text(188,190,'Позвонок')+text(183,114,'Петли кишки')],
  lungs:['КТ · схема локализации отдалённых очагов',ellipse(119,120,64,76)+ellipse(255,120,64,76)+ellipse(129,91,8,7,hot)+ellipse(272,149,8,7,hot)+text(188,216,'Лёгкие')],
  ovarySagittal:['Сагиттальная схема',sagittal],
  ovaryAxial:['Аксиальная схема',axialBody+ellipse(90,120,26,18)+ellipse(287,120,26,18)],
  ovaryCoronal:['Фронтальная схема',coronal],
};
const mark=(x,y,rx,ry)=>ellipse(x,y,rx,ry,hot,hot);
const lesion=d=>path(d,hot,hot);
const glow=d=>path(d,'none',hot,4);
const measures=(inner)=>line(`M168 47 V71 M163 47 H173 M163 71 H173 M168 ${inner} H178`,cool)+
  line(`M176 ${inner} V71 M173 71 H179`,hot)+text(114,228,'Толщина стенки',cool)+text(237,228,'Глубина инвазии',hot);
const findings={
  shallow:lesion('M152 68 Q166 55 178 69 L176 74Z'), deep:lesion('M150 68 Q157 49 175 48 Q187 58 185 74Z'),
  measureShallow:measures(61), measureDeep:measures(50),
  sagittalCavity:lesion('M142 70 Q165 62 184 80 Q178 87 167 81Z'),
  cavity:mark(183,112,12,5),
  coronalCavity:mark(187,109,16,8), ovaryLeft:mark(297,128,12,9),
  cervicalStroma:lesion('M189 111 Q203 109 208 131 L207 143 L193 135Z'),
  wallInvasion:lesion('M174 111 Q186 98 205 92 L210 106 Q199 118 181 117Z'),
  axialOvaryRight:ellipse(104,121,22,15)+mark(104,121,12,9),
  axialAdnexaRight:ellipse(103,121,25,17)+mark(87,124,12,8)+mark(112,115,12,8),
  serosa:glow('M145 49 Q168 43 180 46'),
  douglas:mark(246,126,8,5)+mark(237,135,5,4),
  pelvicNodes:mark(113,137,8,5)+mark(264,133,8,5),
  aorticNode:mark(149,111,8,6), preaorticNode:mark(177,85,7,5),
  rectalMucosa:lesion('M177 124 Q196 137 193 153 L188 174 L176 173 L175 146Z'),
  abdominalImplant:mark(262,83,13,5),
  centralCervix:mark(184,119,11,7), largerCervix:mark(188,116,22,13),
  bulkyCervix:mark(192,119,24,19),
  parametrial:lesion('M155 114 L134 107 L123 111 L134 124 L154 127 Q180 134 204 128 L229 126 L246 114 L236 107 L218 114 Q180 94 155 114Z'),
  vaginalLowerThird:lesion('M187 118 Q213 130 201 154 L183 206 L170 202 L188 153 Q181 138 187 118Z'),
  leftParametrium:lesion('M198 106 Q222 107 243 129 L234 144 Q225 133 202 128Z'),
  ureterObstruction:line('M277 142 Q252 141 242 133 L236 132',cool)+mark(241,132,4,4),
  obturatorNode:mark(263,126,10,7)+text(267,152,'Запирательный узел'),
  boneLesions:mark(313,182,10,7)+mark(192,48,9,7)+text(188,32,'Крестец')+text(295,206,'Левая впадина'),
  bladderMucosa:lesion('M185 125 Q163 132 139 128 L126 119 L131 112 Q147 118 179 113Z'),
  bladderEdema:path('M117 136 Q121 122 126 130 Q129 113 135 122 Q143 119 144 127','none',cool,4),
  anteriorVaginalWall:glow('M190 143 Q182 163 177 177'),
  blood:ellipse(91,120,20,14,'#85555f',hot)+path('M73 123 Q89 117 109 123 Q95 137 76 131Z','#543f5a',hot,1),
  inclusion:path('M147 95 Q164 82 208 90 Q247 90 256 117 Q238 138 215 133 Q190 123 166 137 Q149 142 145 114Z','#427d9b',cool)+ellipse(231,110,13,10,soft,cavity),
  fatAndCyst:ellipse(97,127,31,36,'#427d9b',cool)+ellipse(119,111,10,12,'#e7bf78',hot),
  multilocular:ellipse(77,124,33,34,'#427d9b',cool)+ellipse(299,124,38,36,'#427d9b',cool)+line('M49 128 Q77 114 106 126 M74 90 Q84 121 74 156 M266 117 Q294 138 336 123 M296 89 Q309 120 290 155'),
  fibrous:ellipse(90,120,20,14,'#0b1a27',hot)+ellipse(287,120,20,14,'#0b1a27',hot),
  cystAndSolid:ellipse(79,124,25,22,'#427d9b',cool)+mark(79,117,12,9)+ellipse(299,124,37,34,'#427d9b',cool)+lesion('M273 116 Q290 96 308 106 L299 121 Q318 128 317 142 L294 144 Q286 135 272 133Z'),
};

function plot(view, keys) {
  const [title, body] = views[view];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 376 236" role="img" aria-label="${title}">
    <rect width="376" height="236" rx="10" fill="#101c27"/>
    ${text(188,18,title)}${body}${keys.map(key=>findings[key]).join('')}
  </svg>`;
}

function appendScheme(container, id, svg, description, landmark, legend, baseline, extraView) {
  const doc=container.ownerDocument;
  if (!doc.querySelector('link[data-female-case-schemes]')) {
    const styles=doc.createElement('link');
    styles.rel='stylesheet';
    styles.href='female-case-schemes.css';
    styles.dataset.femaleCaseSchemes='';
    doc.head.append(styles);
  }
  const figure=doc.createElement('figure');
  figure.className='case-scheme female-case-scheme';
  figure.dataset.caseScheme=id;
  figure.innerHTML=svg;
  const caption=doc.createElement('figcaption');
  const title=doc.createElement('strong');
  title.textContent='Учебная схема. ';
  caption.append(title,description);
  if (legend?.length) {
    const list=doc.createElement('ol');
    for (const label of legend) {
      const item=doc.createElement('li');
      item.textContent=label;
      list.append(item);
    }
    caption.append(list);
  }
  if (landmark) {
    const link=doc.createElement('a');
    link.className='female-scheme-anatomy';
    link.href=femaleLandmarkUrl(landmark);
    link.textContent='Ориентир на МРТ нормальной анатомии';
    caption.append(doc.createElement('br'),link);
  }
  if(baseline){
    const labels=['Норма','Патология'],plots=[baseline,svg];
    if(extraView){labels.push(views[extraView][0]);plots.push(plot(extraView,[]))}
    const note=title.nextSibling;
    figure.prepend(switcher(labels,1,i=>{
      figure.querySelector('svg').outerHTML=plots[i];
      note.textContent=i?description:'Анатомические ориентиры без наложения изменений.';
    }));
  }
  figure.append(caption);
  container.append(figure);
}

export function appendEndometriosisScheme(container, clinicalCase, svg, legend) {
  const [description,landmark]=endometriosis[clinicalCase.id];
  appendScheme(container,clinicalCase.id,svg,description,landmark,legend);
}

export function appendOvarianScheme(container, clinicalCase) {
  const [view,keys,description,landmark]=ovarian[clinicalCase.id];
  appendScheme(container,clinicalCase.id,plot(view,keys),description,landmark,null,keys.length&&plot(view,[]));
}

export function appendUterineScheme(container, clinicalCase) {
  const [view,keys,description,landmark,extraView]=uterine[clinicalCase.id];
  const svg=plot(view,keys);
  appendScheme(container,clinicalCase.id,svg,description,landmark,null,keys.length&&plot(view,[]),extraView);
}
