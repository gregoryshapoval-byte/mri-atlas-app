const outline = '#a5c7dc';
const tissue = '#345368';
const cavity = '#8ddcff';
const focus = '#f0a86f';

const path = (d, fill = 'none', stroke = outline, width = 2) =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const oval = (x, y, rx, ry, fill = tissue, stroke = outline) =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const spot = (x, y, rx, ry) => oval(x, y, rx, ry, focus, focus);
const label = (x, y, value) => `<text x="${x}" y="${y}" fill="#e5eef7" font-size="13">${value}</text>`;
const highlight = d => path(d, focus, focus);
const lumen = d => path(d, 'none', cavity, 3);

const cystSagittal = path('M47 58 Q72 40 105 53 Q124 68 109 91 Q92 108 63 95 Q45 86 47 58Z', tissue)
  + path('M94 99 Q90 135 87 188 L96 188 Q99 133 103 96Z', tissue)
  + path('M171 62 L190 68 L185 89 L164 85Z M169 86 Q183 85 192 103 L224 192 L207 197 L171 105Z', tissue)
  + lumen('M178 90 L215 192')
  + `<path d="M59 167 H263" stroke="${outline}" stroke-width="2" stroke-dasharray="5 5"/>`
  + label(46,42,'Мочевой пузырь') + label(25,128,'Уретра') + label(195,75,'Шейка')
  + label(206,110,'Влагалище') + label(122,158,'Промежностная мембрана')
  + label(20,225,'Спереди') + label(255,225,'Сзади');
const cystAxial = oval(166,116,105,78,'none') + oval(166,89,13,14)
  + oval(166,139,47,20) + lumen('M130 139 H202')
  + label(145,26,'Спереди') + label(181,92,'Уретра') + label(107,177,'Влагалище')
  + label(145,213,'Сзади');

const uterus = path('M74 76 Q96 36 160 42 Q214 45 230 88 Q241 111 244 144 L257 169 L233 181 L212 157 Q196 133 181 124 Q125 135 91 118 Q69 108 74 76Z', tissue);
const uterineCavity = lumen('M95 85 Q130 63 171 78 Q205 89 214 120 L241 165');
const uterineLabels = label(90,32,'Миометрий') + label(31,148,'Полость матки') + path('M109 138 L133 86') + label(248,190,'Шейка');
const uterine = uterus + uterineCavity + uterineLabels;
const broadFundus = path('M66 60 Q149 43 238 60 Q232 116 194 137 L179 153 V190 H131 V154 L114 138 Q76 112 66 60Z', tissue);
const lowerTract = label(126,211,'Влагалище');

const pelvicFloor = path('M57 106 L78 117 L72 146 L52 139Z M254 91 Q268 108 276 134 L270 142 L249 109Z', tissue)
  + oval(106,94,30,20) + path('M147 81 L170 83 L183 109 L168 123 L152 104Z', tissue)
  + path('M169 118 L181 116 L160 161 L150 159Z', tissue)
  + path('M235 81 Q257 100 240 126 L219 168 L205 162 L227 119 Q240 99 223 86Z', tissue)
  + `<path d="M72 145 L268 139" stroke="${cavity}" stroke-width="2" stroke-dasharray="6 4"/>`
  + label(80,64,'Пузырь') + label(140,71,'Шейка') + label(219,69,'Прямая кишка')
  + label(276,145,'PCL') + label(24,195,'Спереди') + label(257,195,'Сзади');

const cervix = oval(164,111,58,42) + oval(164,111,41,29,'#152c3e')
  + lumen('M160 111 H168') + label(113,51,'Строма шейки') + label(122,174,'Цервикальный канал');

const schemes = {
  gartner: [cystSagittal + spot(174,103,8,9), 'Киста в верхней переднебоковой стенке влагалища, выше промежностной мембраны.'],
  bartholin: [cystAxial + spot(211,154,15,13), 'Аксиальный уровень преддверия ниже мембраны. Киста расположена заднебоково от входа во влагалище.'],
  skene: [cystSagittal + spot(104,182,8,8), 'Киста прилежит к дистальной уретре у меатуса.'],
  diverticulum: [cystAxial + highlight('M152 90 Q147 104 163 110 Q181 108 180 94 L192 93 Q197 123 166 124 Q137 121 140 90Z') + path('M166 109 V102','none',focus,4), 'Аксиальный уровень средней уретры. Седловидный дивертикул частично огибает её; короткая линия обозначает шейку.'],
  inclusion: [cystSagittal + spot(205,208,10,8), 'Вульварный пример. Киста поверхностная, ниже промежностной мембраны.'],
  mullerian: [cystAxial + spot(117,128,15,13) + label(35,118,'Справа') + label(253,118,'Слева'), 'Аксиальная схема. Киста в правой переднебоковой стенке влагалища. Тип эпителия устанавливают морфологически.'],
  nabothian: [cystSagittal + spot(178,73,6,6), 'Киста лежит в строме шейки матки, выше влагалища.'],
  obstruction: [cystSagittal + highlight('M177 100 Q191 97 197 122 L214 175 L200 180 L178 127Z') + path('M197 183 L218 175',cavity,4), 'Цвет показывает содержимое расширенного просвета. У нижнего края скопления ищут уровень обструкции.'],
  'adenomyosis-diffuse': [uterus + path('M96 88 Q137 59 173 77 Q203 87 213 114','none',focus,15) + spot(135,82,3,3) + spot(167,83,3,3) + spot(187,92,3,3) + uterineCavity + uterineLabels, 'Протяжённое утолщение переходной зоны с мелкими миометриальными включениями.'],
  'adenomyosis-focal': [uterine + highlight('M117 108 Q123 96 136 97 Q152 90 166 97 Q178 101 167 110 Q150 124 127 118Z') + oval(143,105,3,3,cavity,cavity) + oval(156,101,2,2,cavity,cavity), 'Локальный участок с неровной границей и мелкими включениями в миометрии.'],
  'adenomyosis-contraction': [`<g transform="translate(0 5) scale(.52)">${uterus}${uterineCavity}${highlight('M114 55 Q143 43 171 50 Q156 70 129 72Z')}</g><g transform="translate(167 5) scale(.52)">${uterus}${uterineCavity}</g>` + label(27,128,'Первая T2') + label(186,128,'Повторная T2'), 'Локальное утолщение на первой T2 исчезает на повторной серии в той же плоскости.'],
  'fibroids-submucosal': [uterine + spot(153,84,21,15), 'Узел прилежит к эндометрию и деформирует полость матки.'],
  'fibroids-intramural': [uterine + spot(151,105,21,15), 'Узел расположен в толще миометрия. По МРТ оцените его контакт с обеими границами миометрия.'],
  'fibroids-subserosal': [uterine + highlight('M105 53 L111 44 L121 44 L119 50Z') + spot(114,33,24,19), 'Узел выступает за наружный контур матки; показана его связь с миометрием.'],
  'fibroids-degeneration': [uterine + spot(145,103,35,24) + oval(145,104,17,11,'#233b4f',cavity), 'Изменённый участок внутри узла. Сигнал и усиление оценивают на исходных сериях.'],
  'anomalies-septate': [broadFundus + lumen('M82 74 Q127 90 146 113 L155 181 M221 74 Q176 90 165 113 L155 181') + highlight('M146 80 L165 80 L155 120Z') + label(186,38,'Контур дна') + lowerTract, 'Фронтальная схема. Перегородка разделяет полость при сохранённом наружном контуре дна.'],
  'anomalies-bicornuate': [path('M62 60 Q110 48 151 100 Q190 48 241 60 Q235 105 204 129 L177 150 V190 H132 V150 L106 129 Q73 103 62 60Z',tissue) + lumen('M81 74 Q115 77 143 112 L154 148 V179 M221 74 Q189 77 166 112 L154 148') + path('M117 64 Q137 77 151 100 Q169 78 193 64','none',focus,4) + lowerTract, 'Фронтальная схема. Наружная выемка разделяет рога, которые сближаются книзу.'],
  'anomalies-mrkh': [oval(66,67,24,15) + oval(247,67,24,15) + spot(111,112,13,8) + spot(201,112,13,8) + path('M143 160 H171 V190 H143Z',tissue) + label(33,43,'Яичники') + label(96,139,'Маточные рудименты') + lowerTract, 'Пример с парными маточными рудиментами и коротким нижним отделом влагалища.'],
  'anomalies-ohvira': [path('M50 62 Q93 51 132 64 L131 102 L117 136 V186 H97 V136 L75 112Z M173 64 Q212 51 257 62 L234 112 L213 136 V186 H192 V136 L177 104Z',tissue) + lumen('M68 73 L104 118 L107 178 M239 73 L202 116') + highlight('M194 119 Q205 114 216 122 L219 168 Q203 181 192 168Z') + path('M182 134 V185',outline,2) + label(68,43,'Две полости матки') + lowerTract, 'Удвоение матки и одностороннее расширение обструктивной гемивагины. На обзорных сериях проверяют почки.'],
  'prolapse-anterior': [pelvicFloor + path('M102 117 V169','none',focus,3) + spot(103,169,19,7) + label(94,214,'Дно мочевого пузыря'), 'При эвакуации измеряют положение дна пузыря относительно пубококцигеальной линии PCL.'],
  'prolapse-middle': [pelvicFloor + path('M164 122 V172','none',focus,3) + spot(164,172,11,7) + label(119,214,'Шейка или свод'), 'Относительно PCL оценивают положение шейки матки или свода влагалища.'],
  'prolapse-posterior': [pelvicFloor + highlight('M224 123 Q210 132 189 131 Q177 142 198 151 Q210 153 216 151Z') + label(139,214,'Ректоцеле'), 'Ректоцеле — выпячивание стенки прямой кишки. На эвакуации оценивают его глубину и опорожнение.'],
  'cervix-fibrosis': [cervix, 'После полного ответа восстанавливается низкосигнальный рисунок стромы шейки на T2.'],
  'cervix-edema': [cervix + oval(164,111,16,8,'none',cavity) + spot(187,116,12,8), 'Голубой контур показывает отёк слизистой, оранжевый очаг — отдельную остаточную опухоль. Сопоставьте их на DWI и ADC.'],
  'cervix-residual': [cervix + spot(144,113,18,12), 'Фокус в исходном ложе опухоли. Сопоставьте T2, высокое b и ADC.'],
  'cervix-recurrence': [cervix + spot(161,77,17,12) + label(141,23,'Спереди'), 'Новый узел в передней части шейки прерывает стромальное кольцо. Сравните с исходной МРТ и исследованием после ответа.'],
};

export function drawScheme(id) {
  const [drawing, description] = schemes[id];
  const figure = document.createElement('figure');
  figure.className = 'case-scheme';
  figure.dataset.caseScheme = id;
  figure.innerHTML = `<svg viewBox="0 0 320 240" role="img" aria-label="${description}">${drawing}</svg>`;
  const caption = document.createElement('figcaption');
  caption.textContent = 'Учебная схема · ' + description;
  figure.append(caption);
  return figure;
}
