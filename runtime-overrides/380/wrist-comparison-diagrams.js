import {boneJointPanel} from './wrist-bone-joint-diagrams.js';
import {tendonPanel,nervePanel,ganglionPanel} from './wrist-soft-tissue-diagrams.js';

const bone = '#526a7c';
const edge = '#8ea6b8';
const tissue = '#72d4c8';
const defect = '#ffae73';
const label = (x,y,text) => `<text x="${x}" y="${y}" fill="#f3f8fd" text-anchor="middle" font-size="${Math.min(16,Math.floor(340/text.length))}">${text}</text>`;
const path = (d,stroke=tissue,width=5,extra='') => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" ${extra}/>`;

const disc = {
  normal:['Норма','M52 114 Q91 104 123 99 L147 91 M123 100 L133 111',''],
  recess:['Предшиловидный карман','M52 114 Q91 104 123 99 L147 91 M123 100 L133 111','M138 85 Q147 77 156 85'],
  central:['Центральная перфорация','M52 114 Q66 105 82 104 M96 102 L123 99 L147 91 M123 100 L133 111','M89 94 L89 113'],
  styloid:['Поверхностный отрыв','M52 114 Q91 104 123 99 L134 95 M123 100 L133 111','M139 94 L147 91'],
  fovea:['Глубокий отрыв','M52 114 Q91 104 123 99 L147 91 M123 100 L126 104','M130 107 L133 111'],
  both:['Отрыв обоих прикреплений','M52 114 Q91 104 123 99 L132 96 M123 100 L126 104','M139 94 L147 91 M130 107 L133 111'],
  radial:['Лучевой отрыв','M66 105 Q91 104 123 99 L147 91 M123 100 L133 111','M53 103 L59 114'],
  wear:['Износ диска','M52 114 Q91 104 123 99 L147 91 M123 100 L133 111','M68 104 Q89 103 110 101'],
  cartilage:['Износ и хондропатия','M52 114 Q91 104 123 99 L147 91 M123 100 L133 111','M98 78 L113 78'],
  impaction:['Дегенеративная перфорация','M52 114 L81 104 M96 102 L123 99 L147 91 M123 100 L133 111','M89 94 L89 113 M98 78 L113 78'],
  intercarpal:['Дополнительный дефект ПТС','M52 114 L81 104 M96 102 L123 99 L147 91 M123 100 L133 111','M89 94 L89 113 M98 78 L111 78 M118 59 L118 76'],
  arthrosis:['Локтезапястный артроз','M52 114 L81 104 M96 102 L123 99 L147 91 M123 100 L133 111','M89 94 L89 113 M96 78 L113 78 M118 59 L118 76 M134 76 L152 76 M133 111 L149 112']
};

function discPanel(id) {
  const [title, fibers, mark] = disc[id];
  return `${label(105,27,title)}
    <rect x="14" y="115" width="91" height="45" rx="8" fill="${bone}" stroke="${edge}"/>
    <path d="M119 151 L119 126 Q116 109 133 109 L141 109 147 91 153 94 150 151Z" fill="${bone}" stroke="${edge}"/>
    <rect x="70" y="46" width="44" height="32" rx="10" fill="${bone}" stroke="${edge}"/>
    <rect x="123" y="44" width="41" height="34" rx="9" fill="${bone}" stroke="${edge}"/>
    ${path(fibers)}${mark ? path(mark,defect,4) : ''}
    ${label(60,144,'Лучевая')}${label(145,176,'Локтевая')}
    ${label(92,67,'Пл')}${label(143,66,'Тр')}`;
}

function attachmentPanel(variant) {
  const titles = {bursa:'Нормальная сумка',split:'Продольный разрыв',avulsion:'Дистальное повреждение'};
  const mark = variant==='bursa' ? '<ellipse cx="145" cy="111" rx="11" ry="5" fill="#70a9ea"/>' : variant==='split'
    ? path('M82 108 Q111 105 132 102',defect,3) : path('M141 99 L141 115',defect,4);
  return `${label(105,28,titles[variant])}
    <rect x="129" y="55" width="54" height="40" rx="12" fill="${bone}" stroke="${edge}"/>
    ${label(156,80,'Тр')}${path(variant==='avulsion'?'M30 130 Q70 105 131 103':'M30 130 Q70 105 151 99')}
    ${mark}${label(105,160,'Ладонная локтево-трёхгранная')}`;
}

function ligamentsPanel(variant) {
  const titles = {intact:'Три компонента',membrane:'Дефект мембранозной части',partial:'Частичный дефект',dorsal:'Разрыв тыльного пучка',volar:'Разрыв ладонного пучка'};
  const band = (y,broken) => broken ? path(`M80 ${y} H91 M120 ${y} H131`) + path(`M100 ${y-4} L112 ${y+4}`,defect,3) : path(`M80 ${y} H131`);
  return `${label(105,28,titles[variant])}${label(105,51,'Ладонь')}
    <rect x="26" y="62" width="53" height="70" rx="17" fill="${bone}" stroke="${edge}"/>
    <rect x="132" y="62" width="53" height="70" rx="17" fill="${bone}" stroke="${edge}"/>
    ${label(52,101,'Соседняя')}${label(160,101,'Пл')}
    ${band(70,variant==='volar')}${band(96,variant==='membrane')}${band(123,variant==='dorsal')}
    ${variant==='partial'?path('M98 120 L108 122',defect,3):''}${label(105,158,'Тыл')}`;
}

function alignmentPanel(variant) {
  const tilt = variant==='dorsal' ? 23 : variant==='volar' ? -23 : 0;
  const title = variant==='dorsal'?'Тыльный наклон':variant==='volar'?'Ладонный наклон':'Нейтральное положение';
  return `${label(105,27,title)}
    <rect x="83" y="130" width="44" height="43" rx="9" fill="${bone}" stroke="${edge}"/>
    <rect x="86" y="44" width="39" height="36" rx="11" fill="${bone}" stroke="${edge}"/>
    <g transform="rotate(${tilt} 105 106)">
      <path d="M82 114 Q85 89 105 87 Q126 89 128 114 Q104 126 82 114" fill="${bone}" stroke="${edge}"/>
      ${path('M105 82 V127',defect,2)}
    </g>
    ${path('M105 43 V170',tissue,2,'stroke-dasharray="4 5"')}
    ${label(49,104,'Ладонь')}${label(161,104,'Тыл')}`;
}

const makers = {disc:discPanel,attachment:attachmentPanel,ligaments:ligamentsPanel,alignment:alignmentPanel,tendon:tendonPanel,nerve:nervePanel,ganglion:ganglionPanel,'bone-joint':boneJointPanel};

export function comparisonDiagram(type, variants) {
  const width = 216*variants.length;
  const panels = variants.map((variant,index)=>`<g transform="translate(${index*216} 0)">
    <rect x="2" y="2" width="210" height="181" rx="12" fill="#142331" stroke="#435a70"/>
    ${makers[type](variant)}</g>`).join('');
  return `<svg viewBox="0 0 ${width} 185" role="img" aria-label="Учебная двухмерная схема сравнения">
    ${panels}</svg>`;
}
