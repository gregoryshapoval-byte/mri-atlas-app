// These drawings explain anatomy and imaging signs. Their geometry is schematic.
const rectal = {
  stages:['reach','Глубина выхода за мышечную оболочку и отношение к соседним структурам'],
  mrf:['fascia','Мышечная стенка, мезоректальная фасция и минимальный зазор'],
  sphincter:['sphincter','Внутренний сфинктер, межсфинктерное пространство и наружный сфинктер'],
  emvi:['vessel','Опухолевая ткань в экстрамуральной вене'],
  lateral:['nodes','Мезоректальная и боковая лимфатическая станции'],
  reactive:['node','Гладкий узел: оценивают также контур и внутреннюю структуру'],
  deposit:['deposits','Неровный депозит в мезоректальной клетчатке'],
  sto:['takeoff','Переход прямой кишки в сигмовидную у точки её отклонения кпереди'],
  mucin:['mucin','Дольчатые жидкостные участки в зоне опухоли'],
  fibrosis:['scar','Тёмный рубец в исходном ложе'],
  complete:['scar','Рубец без убедительного очага рестрикции'],
  'residual-dwi':['residual','Узел в рубце, высокий сигнал DWI и низкий ADC'],
  incomplete:['residual','Остаточный солидный компонент на фоне фиброза'],
  'mucin-post':['mucin','Сохраняющийся муцинозный компонент по T2'],
  shine:['shine','Светлый очаг на DWI с повышенным ADC'],
  dark:['dark','Плотный рубец с низким ADC без яркого сигнала DWI'],
  edema:['edema','Протяжённый отёк стенки вне исходного ложа'],
  'growth-08':['growth','Увеличение узла в прежнем ложе при сравнении с предыдущей МРТ'],
  'rec-02':['anastomosis','Новый узел у анастомоза'],
  'rec-03':['mucin','Увеличение муцинозного компонента при сравнении в динамике'],
  'rec-04':['lateral','Узел у боковой стенки таза'],
  'rec-05':['growth','Новый узел среди послеоперационного рубца'],
  'rec-06':['lateral','Переднебоковое распространение и соседние мягкие ткани'],
  'rec-07':['posterior','Пресакральный узел и распространение к крестцу и отверстиям'],
  'rec-08':['flap','Массообразный сальниковый лоскут и жир в ложе операции'],
  'rec-09':['collection','Стабильная кистозная зона у анастомоза без убедительного растущего узла'],
  'rec-10':['mucin','Муцинозное образование, напоминающее хроническую коллекцию'],
  'rec-11':['reach','Внепросветный узел после локальной резекции'],
  'rec-12':['posterior','Задний рецидив с распространением в пресакральные ткани'],
  'anatomy-14':['anastomy','Положение пузыря, анастомоза и ложа резекции'],
  'anatomy-15':['scar','Фиброз в ложе после экстирпации'],
  'comp-04':['collection','Сообщение анастомоза с внепросветной полостью'],
  'comp-05':['sinus','Послеоперационный ход от кишки к пресакральным тканям'],
};

const perianal = {
  'vo-low':['low','Низкий уровень пересечения наружного сфинктера'],
  'vo-high':['high','Высокий уровень пересечения наружного сфинктера'],
  'aly-5':['supra','Ход выше тазового дна или через леватор'],
  'aly-6':['skin','Подкожный ход в межъягодичной складке'],
  'arkenbosch-1':['abscess','Полость в клетчатке и связь с ходом'],
  'arkenbosch-2':['seton','Сетон в ходе и прилегающий остаточный фиброз'],
  'arkenbosch-3':['nodule','Солидный узел вдоль хронического хода'],
  'arkenbosch-4':['healed','Фиброзная полоска по направлению закрытого хода'],
  'maps-26':['horseshoe','Подкова с распространением на обе стороны'],
  'maps-27':['blind','Слепое окончание хода'],
};

const prostate = {
  'normal-8':['cz','Центральная зона у семявыбрасывающих протоков'],
  'normal-9':['stroma','Передняя фибромышечная строма'],
  'pirr-3':['rt','Узел в ранее облучённой железе'],
  'pirr-4':['rt-two','Два раздельных очага в облучённой железе'],
  'pirr-5':['vua','Узел в ложе у пузырно-уретрального анастомоза'],
  'pirr-6':['vua','Фокальное усиление у анастомоза при малозаметном DWI'],
  'bph-a.jpg':['bph','Частично инкапсулированный узел переходной зоны'],
  'tz-a.jpg':['tz','Линзовидный очаг с нечётким контуром в TZ'],
  'prostatitis.jpg':['diffuse','Диффузные изменения периферической зоны'],
  'pz-cancer.jpg':['pz','Фокальная опухоль периферической зоны'],
  'prostatitis-focal-a.jpg':['pz-two','Фокальное воспаление может имитировать опухоль'],
  'epe-grades.jpg':['epe','Широкий контакт внутри контура и уверенный выход за его пределы'],
  'epe-esur.jpg':['epe','Сопоставьте контур железы и ткань за его пределами'],
  'svi.jpg':['svi','Непрерывное распространение от основания к семенному пузырьку'],
  'svi-hemorrhage.jpg':['svi-blood','Кровь в просвете пузырька без показанной непрерывной опухолевой ткани'],
  'rp-scar.jpg':['vua-scar','Тонкое кольцо рубца у шейки пузыря после РПЭ'],
  'rp-recurrence.jpg':['vua','Локальный узел у пузырно-уретрального анастомоза'],
  'rp-dce.jpg':['vua','Фокальное усиление у анастомоза'],
  'rt-before.jpg':['rt-scar','Снижение контрастности и объёма железы после ЛТ'],
  'rt-recurrence.jpg':['rt','Фокальный рецидив в ранее облучённой железе'],
  'adt-response.jpg':['adt','Уменьшение объёма железы и очага после начала АДТ'],
};

const urethra = {
  'urethral-stricture.jpg':['narrow','Короткий стеноз бульбарной уретры и периуретральный рубец'],
  'urethral-trauma.jpg':['false','Истинный просвет и обходящий его ложный ход'],
  'urethral-anastomosis.jpg':['vua-narrow','Кольцевое сужение у пузырно-уретрального анастомоза'],
  'urethral-abscess.jpg':['abscess','Полость вдоль губчатого тела уретры'],
};

const presacral = {
  tailgut:['unilocular','Жидкостная киста позади прямой кишки и кпереди от крестца'],
  epidermoid:['restriction','Тонкостенная киста, высокий DWI и низкий ADC'],
  meningocele:['neck','Ликворный мешок сообщается со спинальным каналом'],
  'comp-04':['collection','Послеоперационная коллекция с сообщением у анастомоза'],
  'comp-05':['sinus','Свищевой ход от зоны операции в пресакральные ткани'],
  'rec-07':['solid','Пресакральная солидная ткань распространяется к крестцу'],
};

const testis = {
  epidermoid:['internal','Внутритестикулярная киста и слоистое строение'],
  spermatocele:['epididymis','Киста рядом с головкой придатка и отдельно расположенное яичко'],
  fibrous28:['tunica-two','Фиброзные узлы влагалищной оболочки вне паренхимы яичка'],
  fibrous53:['tunica-two','Фиброзные паратестикулярные узлы'],
  adenomatoid:['epididymal-solid','Солидный узел придатка и отделённая паренхима яичка'],
  leiomyoma:['wall','Узел в стенке мошонки вне оболочек яичка'],
};

const virads = {
  extra1dce:['intact','Усиление небольшого очага с сохранённым мышечным слоем'],
  pitfall3:['uncertain','Сомнительная граница с детрузором требует сопоставления серий'],
};

const pilonidal = {
  cyst:['cyst','Подкожная киста в межъягодичной складке'],
  tract:['tract','Трубчатый ход в задней подкожной клетчатке'],
  branches:['branch','Отходящая вбок ветвь от срединного хода'],
  cranial:['cranial','Краниальное направление хода позади крестца'],
  abscess:['cyst','Подкожная коллекция с воспалением окружающих тканей'],
  sphincter:['deep','Ход приближается к сфинктерному комплексу'],
  coccyx:['bone','Проверьте контакт хода с копчиком и изменения костного мозга'],
  'anal-fistula':['anal','Ход от анального канала в межсфинктерном пространстве'],
};

const si = Object.fromEntries(Object.entries({
  bme:'Субхондральный отёк костного мозга',
  typical:'Очаги на суставных поверхностях',
  fat:'Субхондральная жировая перестройка',
  soft:'Распространение на окружающие мягкие ткани',
  erosion:'Краевой дефект суставной поверхности',
  inactive:'Структурные изменения без показанного активного отёка',
  sclerosis:'Субхондральный склероз',
  ankylosis:'Костный мост через сустав',
  mechanical:'Передний участок механической нагрузки',
  degeneration:'Краевая деформация и сужение щели',
  nonspecific:'Небольшой участок изменения сигнала у сустава',
  oci:'Треугольный склероз с подвздошной стороны',
  postpartum:'Изменения в зонах нагрузки после родов',
  infection:'Односторонние изменения сустава и окружающих тканей',
  fracture:'Линия перелома в крыле крестца',
  variant:'Вариант строения суставной поверхности',
}).map(([key,val])=>[key,[key,val]]));

const fracture = {acetabulum:['acetabulum','Линия недостаточностного перелома в вертлужной впадине']};
const bone = {
  'red-marrow':['marrow','Красномозговой фокус. Сохранённый жир даёт падение сигнала в противофазе'],
  'metastasis-csi':['mass','Опухолевое замещение. Сигнал очага в противофазе может снижаться слабо'],
  'axial-chondrosarcoma':['cartilage','Дольчатый хрящевой очаг в подвздошной кости с изменением внутреннего контура коры'],
  'enostosis-ct':['enostosis','Компактный склеротический очаг в губчатой кости'],
};
const diagrams = {rectal,perianal,prostate,urethra,presacral,testis,virads,pilonidal,si,fracture,bone};
const names = {
  rectal:'Стенка кишки и клетчатка', perianal:'Сфинктеры и тазовое дно',
  prostate:'Простата и окружающие ткани', urethra:'Пузырь и уретра',
  presacral:'Прямая кишка, крестец и пресакральное пространство',
  testis:'Яичко, придаток и оболочки', virads:'Стенка мочевого пузыря',
  pilonidal:'Копчик и межъягодичная складка', si:'Крестец и подвздошные кости', fracture:'Вертлужная впадина и головка бедренной кости', bone:'Костный мозг и кортикальный слой',
};

const wall = '#75c9c2', outline = '#a9c6d7', accent = '#ff9b76', amber = '#ffd977', muted = '#7f98ac';
const fill = '#182b3a', zone = '#35566a';
const path = (d,stroke=outline,width=3,inside='none',dash='') =>
  '<path d="'+d+'" stroke="'+stroke+'" stroke-width="'+width+'" fill="'+inside+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
const ellipse = (x,y,rx,ry,color=accent,inside=color) =>
  '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" stroke="'+color+'" stroke-width="2" fill="'+inside+'"/>';
const rect = (x,y,w,h,color) => '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="4" fill="'+color+'"/>';
const label = (x,y,value) => '<text x="'+x+'" y="'+y+'" fill="#e2eef4" font-family="system-ui,sans-serif" font-size="11">'+value+'</text>';

function anorectum(type) {
  if(type==='horseshoe')return ellipse(194,80,31,29,outline,fill)
   +ellipse(194,80,20,18,wall,zone)
   +path('M106 85 Q119 133 193 136 Q264 133 282 85',accent,6)
   +label(159,25,'Анальный канал')+label(172,158,'Сзади');

  const anatomy = path('M52 52 L127 75 Q165 86 184 70 M206 70 Q231 87 266 75 L339 52',muted,5)
    + path('M179 44 Q180 65 171 81 L170 144 M211 44 Q209 65 218 81 L220 144',wall,7)
    + path('M158 78 Q153 109 154 142 M230 78 Q236 109 236 142',outline,9);
  const marks = {
    low:path('M186 113 L166 116 Q144 123 117 139',accent,5),
    high:path('M186 81 L168 82 Q146 88 126 115 L116 136',accent,5),
    supra:path('M186 113 L165 111 Q161 76 133 62 Q112 74 105 132',accent,5),
    skin:path('M108 138 Q90 120 68 123',accent,5),
    abscess:path('M186 105 L165 104 L133 119',accent,5)+ellipse(113,121,16,11,accent,'#993f39'),
    seton:path('M184 112 Q149 112 116 135 Q135 150 171 140',amber,4),
    nodule:path('M184 104 L169 107 L119 138',amber,4)+ellipse(136,128,12,9),
    healed:path('M184 104 L166 111 L124 134',muted,5,'none','6 4'),
    blind:path('M184 109 L162 106 L158 88',accent,5)+ellipse(157,86,4,4),
    anal:path('M186 108 L168 108 L164 138',accent,5),
  };
  return anatomy+(marks[type]||'')+label(51,43,'Леватор')+label(242,136,'Наружный сфинктер');
}

function sagittalRectum(type) {
  const anatomy=path('M146 28 Q186 53 173 90 Q166 120 145 149 M170 27 Q210 57 197 97 Q187 130 167 151',wall,5)
    +path('M258 27 Q283 79 263 129 L251 148',outline,9)
    +path('M207 34 Q236 73 219 120',muted,2,'none','4 4')
    +label(58,43,'Прямая кишка')+label(276,38,'Крестец');
  const marks={
    unilocular:ellipse(224,98,19,23,amber,'#584935'),
    restriction:ellipse(223,96,22,28,amber,'#584935'),
    neck:ellipse(223,100,23,30,wall,'#275f6e')+path('M241 86 Q262 77 271 63',wall,7),
    collection:ellipse(222,104,18,14,accent,'#7a4241')+path('M189 102 L207 105',accent,4),
    sinus:path('M177 123 Q198 110 229 98 L245 88',accent,4),
    solid:path('M207 100 Q221 75 253 87 L272 91 L264 117 Q233 132 209 118 Z',accent,2,'#8b5352'),
    posterior:path('M207 100 Q221 75 253 87 L275 91 L265 117 Q233 132 209 118 Z',accent,2,'#8b5352'),
    takeoff:path('M149 31 Q135 38 118 48',accent,5)+ellipse(150,32,6,6),
    lateral:ellipse(237,96,21,18,accent,'#8b5352'),
    flap:path('M203 100 Q228 79 250 99 L244 121 L206 125 Z',amber,2,'#64563e'),
    anastomy:path('M162 92 L204 100',amber,4,'none','5 3'),
    anastomosis:path('M162 92 L204 100',amber,4,'none','5 3')+ellipse(203,103,9,10),
  };
  return anatomy+(marks[type]||'');
}

function diffusion(type) {
  const dark = '#394b5b', light = '#e1e9ee', medium = '#87a4b5';
  const dwi=type==='dark'?dark:light,adc=type==='shine'?light:dark;
  return rect(21,39,158,83,zone)+rect(210,39,158,83,zone)
   +ellipse(100,81,30,24,medium,dwi)+ellipse(289,81,30,24,medium,adc)
   +label(88,143,'DWI')+label(278,143,'ADC');
}

function rectum(type) {
  if(['residual','dark','shine'].includes(type))return diffusion(type);
  if(['posterior','anastomy','anastomosis','collection','sinus','takeoff','lateral','flap'].includes(type))return sagittalRectum(type);
  if(type==='sphincter')return anorectum('');
  const anatomy=ellipse(176,86,103,59,muted,fill)+ellipse(176,86,43,34,wall,zone)
   +ellipse(176,86,27,20,wall,fill)+label(255,146,'Мезоректум');
  const marks={
    reach:path('M145 97 Q137 109 118 115 L100 111',accent,6),
    fascia:path('M112 93 L138 93',amber,4)+ellipse(141,91,9,12),
    vessel:path('M216 101 Q253 110 263 96',outline,9)+path('M216 101 Q242 108 253 103',accent,5),
    nodes:ellipse(230,62,7,6)+ellipse(297,87,10,7),
    node:ellipse(236,78,11,10,amber,'#514c37'),
    deposits:path('M224 87 L234 76 L246 88 L241 100 L229 100 Z',accent,2,accent),
    mucin:ellipse(142,97,13,12,amber,'#82593a')+ellipse(125,103,9,10,amber,'#82593a'),
    scar:path('M153 64 Q140 72 139 91',muted,6),
    growth:path('M152 64 Q141 72 139 91',muted,5)+ellipse(138,90,14,11),
    edema:path('M148 64 Q138 81 149 102',amber,7,'none','5 3'),
  };
  return anatomy+(marks[type]||'');
}

function maleOutlet(mode) {
  const bladder=path('M152 38 Q160 18 194 18 Q226 18 238 39 Q245 66 210 76 Q194 81 182 76 Q142 66 152 38 Z',wall,3,zone);
  const urethra=path('M194 76 L194 119 Q190 138 151 140 L85 140',wall,5);
  const body=ellipse(194,99,29,18,outline,fill);
  let marks='';
  if(mode==='narrow')marks=path('M178 130 L159 138',accent,7);
  if(mode==='false')marks=path('M190 117 Q220 107 248 77',accent,5,'none','6 4')+ellipse(148,145,18,10,amber,'#635441');
  if(mode==='vua-scar')marks=ellipse(194,78,13,5,muted,'none');
  if(mode==='vua')marks=ellipse(209,79,10,7,accent,'#a85b50');
  if(mode==='vua-narrow')marks=ellipse(194,78,12,6,accent,'none')+path('M194 75 L194 84',amber,2);
  if(mode==='abscess')marks=ellipse(150,151,21,9,accent,'#a85b50');
  return bladder+(mode.startsWith('vua')?'':body)+urethra+marks+label(247,40,'Мочевой пузырь')+label(78,128,'Уретра');
}

function gland(mode) {
  if(mode.startsWith('vua'))return maleOutlet(mode);
  const body=path('M79 83 Q89 47 146 47 Q184 46 202 83 Q210 113 173 133 Q142 148 105 131 Q74 115 79 83 Z',wall,3,zone)
   +ellipse(140,88,34,26,outline,fill)+ellipse(140,85,4,4,outline,muted)
   +label(96,29,'Перед')+label(95,157,'Назад');
  const marks={
    cz:ellipse(142,111,16,7,amber,'#8e7748'),
    stroma:path('M107 65 Q141 48 176 66',amber,7),
    bph:ellipse(126,87,12,13,amber,'#8e7748'),
    tz:path('M148 74 Q168 77 171 99 Q153 97 143 87 Z',accent,2,accent),
    diffuse:path('M93 93 Q105 135 144 133 Q178 133 193 105',amber,7,'none','6 4'),
    pz:ellipse(112,113,10,8),
    'pz-two':ellipse(105,103,7,6)+ellipse(163,111,9,6),
    'rt-scar':path('M101 76 Q132 116 180 106',muted,5,'none','5 3'),
    rt:ellipse(166,111,10,8),
    'rt-two':ellipse(166,111,10,8)+ellipse(115,107,8,6),
    adt:ellipse(140,93,45,35,muted,'none')+ellipse(166,109,6,5),
    epe:path('M109 125 Q130 137 154 135',amber,5)
      +ellipse(266,85,54,40,wall,zone)+path('M276 110 Q304 99 314 111 L334 129 L310 133 L289 129 Z',accent,2,accent)
      +label(106,150,'Контакт')+label(247,150,'Выход за контур'),
    svi:path('M170 106 Q213 84 238 65 L259 58',accent,7)+ellipse(267,55,29,13,wall,'none'),
    'svi-blood':ellipse(263,60,31,14,wall,fill)+ellipse(260,61,14,6,accent,amber),
  };
  return body+(marks[mode]||'')+(mode.startsWith('svi')?label(235,39,'Семенной пузырёк'):'');
}

function scrotal(mode) {
  const anatomy=ellipse(168,84,81,60,outline,fill)+ellipse(170,85,58,47,wall,zone)
   +path('M198 36 Q232 45 240 72 Q244 102 223 127',outline,8)
   +label(121,91,'Яичко')+label(254,46,'Придаток');
  const marks={
    internal:ellipse(189,98,16,15,accent,'#664b4a')+ellipse(189,98,10,9,amber,'none')+ellipse(189,98,4,4,amber,'none'),
    epididymis:ellipse(232,36,16,13,wall,'#377486'),
    tunica:ellipse(113,101,13,9),
    'tunica-two':ellipse(118,108,12,9)+ellipse(110,79,9,7),
    'epididymal-solid':ellipse(237,60,11,10),
    wall:ellipse(243,116,16,10),
  };
  return anatomy+marks[mode];
}

function bladder(mode) {
  return path('M49 113 Q124 90 195 109 Q263 130 336 103',outline,12)
   +path('M49 103 Q124 80 195 99 Q263 120 336 93',wall,4)
   +path('M153 93 Q151 69 168 53 Q181 46 195 56 Q207 62 208 103 Z',accent,2,'#784a48')
   +(mode==='uncertain'?path('M157 112 L202 117',amber,4,'none','5 4'):'')
   +label(220,138,'Детрузор')+label(219,69,'Образование');
}

function natalCleft(type) {
  if(type==='anal')return anorectum('anal');
  const base=sagittalRectum('')+path('M322 35 Q300 81 330 142',wall,3)+label(307,153,'Кожа');
  const marks={
    cyst:ellipse(295,112,15,13,accent,'#7c4341'),
    tract:path('M321 128 Q287 111 292 78',accent,4),
    branch:path('M321 128 Q286 107 292 80 M292 100 L273 87',accent,4),
    cranial:path('M321 128 Q291 98 299 53',accent,4),
    deep:path('M321 128 Q276 132 208 130',accent,4),
    bone:path('M321 130 L273 123',accent,4)+ellipse(263,124,7,7),
  };
  return base+marks[type];
}

function joints(mode) {
  const anatomy=path('M53 38 Q99 40 114 78 L121 131 L144 146 L151 81 L127 34 Z',outline,2,zone)
   +path('M338 38 Q292 40 277 78 L270 131 L247 146 L240 81 L264 34 Z',outline,2,zone)
   +path('M158 40 L232 40 L224 89 L201 145 L189 145 L165 91 Z',wall,2,fill)
   +label(168,32,'Крестец')+label(22,156,'Подвздошная')+label(280,156,'Подвздошная');
  const marks={
    oci:path('M110 69 L129 94 L118 123 Q103 105 110 69 Z',amber,2,'#8e7748'),
    fracture:path('M174 53 L170 69 L176 83 L171 104 L176 125',accent,4),
    erosion:path('M156 56 L147 68 L155 74 L162 72',accent,4),
    ankylosis:path('M137 90 L171 91',amber,10),
    infection:ellipse(151,96,25,31,accent,'#784a48')+ellipse(119,126,24,11,accent,'#784a48'),
    soft:ellipse(112,122,25,13,accent,'#784a48'),
    fat:ellipse(146,87,13,24,amber,'#8e7748'),
    inactive:path('M148 63 L155 82 L151 102',muted,5),
    typical:ellipse(149,81,12,17,accent,'#784a48')+ellipse(244,101,9,15,accent,'#784a48'),
    mechanical:ellipse(149,63,7,11,amber,'#8e7748'),
    postpartum:ellipse(149,63,8,11,amber,'#8e7748')+ellipse(242,67,9,13,amber,'#8e7748'),
    nonspecific:ellipse(145,91,5,9,accent,'#784a48'),
    sclerosis:path('M141 59 L150 86 L146 113',muted,9),
    degeneration:path('M151 73 L144 81 L149 87',amber,5),
    variant:ellipse(234,109,8,9,wall,zone),
  };
  return anatomy+(marks[mode]||ellipse(146,90,12,20,accent,'#784a48'));
}

function boneFocus(mode) {
  if(mode==='marrow'||mode==='mass'){
    return rect(28,40,144,84,zone)+rect(218,40,144,84,zone)
      +ellipse(101,82,23,18,outline,'#adbdc8')
      +ellipse(289,82,23,18,outline,mode==='marrow'?'#263543':'#adbdc8')
      +label(82,145,'В фазе')+label(253,145,'В противофазе');
  }
  return path('M72 111 Q81 57 148 51 L288 52 Q328 56 322 105 Q295 128 252 126 L120 128 Z',wall,5,zone)
    +(mode==='enostosis'?ellipse(185,87,13,9,amber,'#c2b07a'):
      ellipse(155,83,21,15,accent,'#784a48')+ellipse(187,75,23,17,accent,'#784a48')+ellipse(212,91,21,15,accent,'#784a48'));
}

const draw = {
  rectal:rectum, perianal:anorectum, prostate:gland, urethra:maleOutlet,
  presacral:mode=>mode==='restriction'?diffusion('residual'):sagittalRectum(mode),
  testis:scrotal, virads:bladder, pilonidal:natalCleft, si:joints, bone:boneFocus,
  fracture:()=>path('M79 120 Q74 56 130 39 Q170 26 206 59 L227 88',wall,9)
   +ellipse(153,106,40,40,outline,zone)
   +path('M94 61 Q113 70 121 53 L140 48',accent,5)
   +label(219,49,'Вертлужная впадина')+label(208,132,'Головка'),

};

export function appendPelvicDiagram(parent,family,caseId) {
  const selected = diagrams[family]?.[caseId];
  if(!selected)return false;
  const [variant,description] = selected;
  const doc = parent.ownerDocument;
  if(!doc.querySelector('link[data-case-schemes]')){
    const styles = doc.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = 'case-schemes341.css';
    styles.dataset.caseSchemes = '';
    doc.head.append(styles);
  }
  const figure = doc.createElement('figure');
  figure.className = 'case-scheme pelvic-case-scheme';
  const svg = doc.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('viewBox','0 0 390 168');
  svg.setAttribute('width','390');
  svg.setAttribute('role','img');
  svg.setAttribute('aria-label',names[family]+'. '+description);
  svg.style.cssText='display:block;width:min(100%,460px);height:auto;margin:auto;border-radius:8px';
  svg.innerHTML = rect(0,0,390,168,'#102030')+draw[family](variant);
  const legend = doc.createElement('figcaption');
  legend.textContent = 'Учебная схема · '+description;
  figure.append(svg,legend);
  parent.append(figure);
  return true;
}
