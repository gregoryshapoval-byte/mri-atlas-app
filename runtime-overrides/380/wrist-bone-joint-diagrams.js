const bone = '#526a7c';
const edge = '#8ea6b8';
const blue = '#73bde8';
const orange = '#ffae73';
const pink = '#ed8aa3';
const red = '#ee8d80';

const box = (x,y,w,h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${bone}" stroke="${edge}"/>`;
const outline = d => `<path d="${d}" fill="${bone}" stroke="${edge}"/>`;
const line = (d,color,width=4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
const dot = (x,y,r,color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`;
const text = (y,caption) => `<text x="106" y="${y}" text-anchor="middle" fill="#f3f8fd" font-size="12">${caption}</text>`;

const scaphoid = outline('M53 119 Q48 91 69 75 L127 56 Q153 54 156 78 Q159 99 133 109 L78 138 Q59 140 53 119Z');
const fracture = 'M97 66 L100 87 L115 98 L116 116';
const triquetral = outline('M61 74 Q89 67 131 80 L155 96 Q140 118 105 132 Q80 137 61 113Z');
const hamate = outline('M64 68 H139 Q151 72 146 93 L130 107 L123 124 Q119 139 106 133 Q96 130 102 121 L112 105 H65 Q51 100 54 81Z');
const lunate = outline('M72 68 Q105 73 133 67 L140 103 Q107 136 65 103Z');
const radius = box(55,123,96,23);
const joint = box(64,58,87,36)+radius;
const cartilage = 'M72 98 H143 M64 119 H142';
const scaphoidCor = outline('M44 76 Q64 63 77 84 L91 109 Q88 127 72 127 L51 110 Q36 96 44 76Z');
const lunateCor = box(106,83,42,38);
const capitateCor = box(104,49,46,26);
const ulna = box(163,123,30,23);
const aligned = scaphoidCor+lunateCor+capitateCor+radius;
const earlyWear = line('M63 120 Q69 125 82 122',orange,5);

const panels = {
  'scaphoid-normal':['Целая ладьевидная','Косая плоскость вдоль кости',scaphoid],
  'scaphoid-fracture':['Линия перелома','Низкий сигнал на T1',scaphoid+line(fracture,orange,3)],
  'scaphoid-gap':['Щель несращения','Оценить проксимальный фрагмент',scaphoid+line(fracture,'#15222d',9)+line(fracture,orange,2)],
  'triquetral-normal':['Трёхгранная кость','Сагиттально · тыл справа',triquetral],
  'triquetral-fracture':['Тыльный отрыв','Малый кортикальный фрагмент',triquetral+outline('M156 79 L175 81 L170 94 L155 90Z')+line('M154 94 L157 85',orange)],
  'hamate-normal':['Целый крючок','Аксиально · ладонь сверху',hamate],
  'hamate-fracture':['Перелом крючка','Линия у основания крючка',hamate+line('M110 109 L129 112',orange,3)],
  kienbock:['Болезнь Кинбека','Изменён весь костный мозг',lunate+radius+'<path d="M75 73 Q102 80 129 72 L135 102 Q107 128 70 102Z" fill="#ad725c"/>'],
  impaction:['Локтезапястная импакция','Изменения на контактном крае',lunate+radius+ulna+dot(129,105,6,orange)+line('M133 120 L158 113 L175 117',blue,3)],
  'joint-normal':['Ровный хрящ','Две суставные поверхности',joint+line(cartilage,blue,3)],
  cartilage:['Участок истончения','Тонкий хрящ над костью',joint+line('M72 98 H143 M64 119 H97 M121 119 H142',blue,3)+line('M98 122 H120',orange,2)],
  slac:['Артроз после диссоциации','Расширен межкостный интервал',aligned+earlyWear+line('M90 95 H105',orange,2)],
  snac:['Артроз после несращения','Щель в ладьевидной кости',aligned+earlyWear+line('M46 96 L83 89',orange,3)],
  effusion:['Суставная жидкость','Жидкость растягивает заворот',joint+'<path d="M62 105 H153 Q175 106 170 114 Q168 121 150 117 H63 Q51 115 52 110 Q53 106 62 105Z" fill="'+blue+'"/>'],
  synovitis:['Утолщение синовии','Усиление после контраста',joint+line('M57 99 Q42 109 55 120 M149 101 Q171 108 154 120',pink,6)],
  erosion:['Краевая эрозия','Дефект кортикального слоя',joint+dot(70,126,9,'#142331')+line('M61 130 Q70 143 79 130',red,2)],
  cyst:['Субхондральная киста','Контур кости сохранён',joint+dot(91,134,6,blue)]
};

export function boneJointPanel(variant) {
  const [title,caption,art] = panels[variant];
  return text(27,title)+(variant.startsWith('hamate')?'<g transform="translate(0 200) scale(1 -1)">'+art+'</g>':art)+text(166,caption);
}
