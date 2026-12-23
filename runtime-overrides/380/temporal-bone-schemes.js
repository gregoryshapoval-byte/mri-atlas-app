// Topographic teaching diagrams. Shapes are schematic and do not trace patient images.
const ear = {
  meatus: ['Наружный слуховой проход', '<path d="M14 90c21 -7 37 -7 58 0v21c-22 -6 -40 -6 -58 0z"/>', 37, 82],
  middle: ['Барабанная полость / операционная зона', '<path d="M71 69q28 -20 54 3v45q-26 17 -54 -1z"/><path d="M82 83l11 -12 12 11 10 -4"/>', 107, 119],
  mastoid: ['Сосцевидные ячейки', '<path d="M43 128q28 -17 60 2l-8 40H48z"/><path d="M53 145l9 -10 12 10 10 -10 10 10m-40 13l11 -8 12 9 14 -7"/>', 66, 131],
  tegmen: ['Костная крыша барабанной полости и антрума', '<path d="M53 62q44 -24 83 -6"/>', 76, 50],
  posterior: ['Заушные мягкие ткани', '<ellipse cx="29" cy="147" rx="15" ry="25"/>', 18, 171],
  cochlea: ['Улитка', '<path d="M183 89c25 -26 57 -3 44 16 -9 13 -30 7 -28 -4 1 -6 11 -7 15 -3"/>', 222, 78],
  vestibule: ['Преддверие', '<ellipse cx="161" cy="106" rx="15" ry="13"/>', 163, 119],
  canal: ['Полукружные каналы', '<path d="M151 100c-24 -4 -23 -32 -8 -39 13 -6 27 14 20 33m-16 -2c-16 -14 6 -41 18 -39 18 3 18 27 3 44m-21 -6c-19 8 -27 -12 -12 -18 15 -6 29 0 27 23"/>', 149, 57],
  superior: ['Верхний (передний) полукружный канал', '<path d="M135 87C128 54 154 33 170 58Q184 75 168 96"/>', 155, 48],
  cochlearAqueduct: ['Водопровод улитки · от базального завитка к задней черепной ямке', '<path d="M189 105Q197 126 222 136L265 152M252 144L265 152L250 152"/>', 236, 142],
  aqueduct: ['Водопровод преддверия', '<path d="M156 116q-3 18 -22 29l-7 9"/>', 126, 145],
  sac: ['Задняя поверхность пирамиды / эндолимфатический мешок', '<path d="M120 149q-9 20 12 22 17 -9 14 -29 -17 2 -26 7z"/>', 127, 168],
  apex: ['Верхушка пирамиды', '<path d="M236 100l37 -14 31 15 -32 31 -33 -10z"/>', 278, 108],
  vii: ['Внутрикостный ход VII нерва', '<path d="M212 62l-21 -8 -39 18 -35 14 -4 52"/>', 117, 126],
  geniculate: ['Коленчатый узел', '<path d="M207 62l-16 -8 -19 10"/><circle cx="191" cy="54" r="7"/>', 200, 49],
  iac: ['Внутренний слуховой проход', '<path d="M191 57q23 -12 58 -7l17 15 -20 10q-31 -6 -60 3z"/>', 244, 56],
  abscess: ['Прилежащий абсцесс или внутричерепное распространение', '<path d="M108 36q14 -17 29 -5 17 12 3 22 -22 15 -32 -17z"/>', 131, 29],
};
// The marks indicate a region in the diagram, not a measured extent of bone loss.
const boneFindings = {
  mastoid: ['Эрозия перегородок и кортикального слоя', '<path stroke-dasharray="4 3" d="M47 140l2 18 18 -13 9 10"/>', 44, 153],
  apex: ['Эрозия верхушки пирамиды', '<path stroke-dasharray="4 3" d="M258 125l15 6 31 -30"/>', 292, 120],
  geniculate: ['Перестройка кости в коленчатой ямке', '<circle stroke-dasharray="4 3" cx="191" cy="54" r="13"/>', 173, 55],
  vii: ['Эрозия стенок лицевого канала', '<path stroke-dasharray="4 3" d="M161 72l-28 13 -9 5"/>', 147, 80],
  sac: ['Ретролабиринтная костная деструкция', '<path stroke-dasharray="4 3" d="M116 154q9 -17 29 -15l4 14"/>', 148, 143],
};
const cpa = {
  stem: ['Ствол мозга', '<path d="M38 44c40 -27 72 -18 86 25s-7 89 -43 97c-12 3 -29 -1 -43 -8z"/>', 64, 87],
  iac: ['Внутренний слуховой проход', '<path d="M234 81h86v46h-86z"/>', 274, 126],
  nerve: ['Ход нерва', '<path d="M118 113C170 95 220 97 299 103"/>', 266, 97],
  bend: ['Отклонение хода VII нерва', '<path d="M118 113C161 104 168 131 193 127S228 101 299 103"/>', 207, 132],
  vessel: ['Сосудистая петля у нерва', '<path d="M198 22C210 62 159 65 170 93C176 103 187 105 196 87L214 52"/>', 177, 68],
  compressing: ['Сосуд у места деформации', '<path d="M186 17C203 43 153 66 173 101C182 120 201 116 207 92L218 53"/>', 176, 77],
  koos1: ['Koos I · внутриканальный компонент', '<ellipse cx="272" cy="104" rx="25" ry="13"/>', 273, 99],
  koos2: ['Koos II · выход в цистерну, с промежутком до ствола', '<path d="M295 104q-16 -23 -58 -15 -40 -27 -58 4 -13 28 9 38 24 10 49 -12 34 5 58 -15z"/>', 210, 106],
  koos3: ['Koos III · контакт со стволом', '<path d="M295 104l-61 -22Q177 33 130 84q-12 34 14 59 48 33 91 -19z"/>', 166, 105],
  koos4: ['Koos IV · компрессия или смещение ствола', '<path d="M294 103l-53 -25Q176 15 121 68q-40 42 -2 86 61 58 124 -27z"/>', 145, 101],
};
const cross = {
  vii: ['VII · лицевой нерв', '<circle cx="127" cy="76" r="15" style="stroke:#61d9ff"/>', 128, 76],
  cochlear: ['Улитковый нерв', '<circle cx="127" cy="127" r="15"/>', 128, 127],
  sup: ['Верхний вестибулярный нерв', '<circle cx="211" cy="76" r="15"/>', 211, 76],
  inf: ['Нижний вестибулярный нерв', '<circle cx="211" cy="127" r="15"/>', 211, 127],
};
const colors = ['#63dfcb', '#ffc773', '#f7a5bf', '#aeb7ff'];
const earContext = ['meatus','middle','mastoid','cochlea','vestibule','canal','iac','apex'];
const nerveDiagrams = {
  'vii-contact': ['VII нерв и контакт AICA', ['nerve','vessel']],
  'vii-deform': ['VII нерв и деформация позвоночной артерией', ['bend','compressing']],
  'viii-contact': ['VIII нерв и контакт AICA', ['nerve','vessel']],
};

function layout(code) {
  if (code === 'iac-cross') return {
    shapes: cross, keys: Object.keys(cross), title: 'Кососагиттальный срез ВСП',
    background: '<ellipse cx="168" cy="101" rx="106" ry="71"/><path stroke-dasharray="4 5" d="M168 33v135m-101 -67h203"/>',
    labels: '<text x="105" y="19">Спереди</text><text x="190" y="19">Сзади</text>',
  };
  if (code in nerveDiagrams) {
    const [title, keys] = nerveDiagrams[code];
    return {shapes:cpa, context:['stem','iac'], title, keys};
  }
  if (Object.prototype.hasOwnProperty.call(cpa, code) && code.startsWith('koos')) {
    return {shapes:cpa, context:['stem','iac'], title:'ВСП и мостомозжечковый угол', keys:[code]};
  }
  const [regions, state] = code.split('-');
  const keys = regions === 'labyrinth' ? ['cochlea','vestibule','canal'] : regions.split('+');
  const shapes = keys.includes('erosion') ? {...ear, erosion:boneFindings[keys[0]]} : ear;
  return {shapes, context:earContext, title:'Топография височной кости', keys, state};
}

function draw(target) {
  const {shapes, keys, context=[], title, state, background='', labels=''} = layout(target.dataset.scheme);
  const legend = [];
  let active = '';
  keys.forEach((key, i) => {
    const [name, shape, x, y] = shapes[key];
    const fill = colors[i];
    active += `<g stroke="${fill}" ${state==='loss'?'stroke-dasharray="5 4"':''}>${shape}</g>
      <circle cx="${x}" cy="${y}" r="9" fill="${fill}"/><text x="${x}" y="${y+3.5}" fill="#0e1821" text-anchor="middle">${i+1}</text>`;
    legend.push(name);
  });
  const base = context.filter(k => !keys.includes(k)).map(k => shapes[k][1]).join('');
  const figure = document.createElement('div');
  figure.className = 'tb-scheme-board';
  figure.innerHTML = `<svg viewBox="0 0 336 190" role="img" aria-label="${title}" xmlns="http://www.w3.org/2000/svg">
    <g fill="none" stroke="#667b88" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${background}${base}</g>
    <g fill="none" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">${active}</g>
    <g fill="#bdccda">${labels}</g>
  </svg><ol>${legend.map(name => `<li>${name}</li>`).join('')}</ol>`;
  const note = document.createElement('small');
  note.textContent = ({loss:'Пунктиром отмечена зона утраты жидкостного сигнала.',
    normal:'Цветом отмечена зона для сравнения со второй стороной или с другим исследованием.',
    clear:'Цветом отмечена область, где соответствующего яркого фокуса нет.'})[state] || 'Схема показывает расположение ориентиров.';
  figure.append(note);
  target.append(figure);
}

for (const target of document.querySelectorAll('.tb-scheme[data-scheme]')) draw(target);

const koosViewer = document.querySelector('.tb-koos #neuro306');
if (koosViewer) {
  const addToActivePanel = () => {
    const image = koosViewer.querySelector('figure img[src*="neuro300/koos-"]');
    const match = image?.getAttribute('src').match(/koos-([0-3])\.jpg$/);
    const caption = image?.closest('figure').querySelector('figcaption');
    if (!match || !caption || caption.querySelector('.tb-scheme')) return;
    const details = document.createElement('details');
    details.className = 'tb-scheme';
    details.dataset.scheme = 'koos' + (Number(match[1]) + 1);
    const summary = document.createElement('summary');
    summary.textContent = 'Схема ориентиров';
    details.append(summary);
    draw(details);
    caption.append(details);
  };
  new MutationObserver(addToActivePanel).observe(koosViewer, {childList:true, subtree:true});
  addToActivePanel();
}
