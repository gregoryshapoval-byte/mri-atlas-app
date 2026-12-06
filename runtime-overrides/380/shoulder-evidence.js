import { figures } from './clinical239-data.js';
import { levels, hillVisibility, labrumVisibility } from './shoulder-visibility-data.js';
import { cases } from './labrum267-data.js';
import {modelCases,framesFor,showFrames,normalLink,reportFor,modeLabel} from './labrum-stage4.js';

const shoulder = document.querySelector('[data-shoulder-evidence]');
const mode = shoulder.dataset.shoulderEvidence;
const selections = {
  normal: { caseId: 'normal', sign: 'Губа прилежит к краю гленоида. Оцените верхнюю губу и прикрепление длинной головки бицепса.' },
  bankart: { caseId: 'bankart-conventional', diagram: 's-bankart' },
  bony: { caseId: 'bony-bankart', diagram: 's-bony' },
  reverse: { caseId: 'reverse-bankart', diagram: 's-posterior' },
  perthes: { caseId: 'perthes', diagram: 's-perthes' },
  alpsa: { caseId: 'alpsa', diagram: 's-alpsa' },
  glad: { caseId: 'glad-conventional', diagram: 's-glad' },
  slap1: { caseId: 'slap1-example', hours: [11, 1], sign: 'Разволокнение свободного края верхней губы. Зона прикрепления якоря сохранена.' },
  slap2: { caseId: 'slap-detachment', diagram: 's-slap' },
  slap3: { caseId: 'slap3', hours: [10, 2], sign: 'Смещённый фрагмент по типу ручки лейки. Якорь бицепса сохранён.' },
  slap4: { caseId: 'slap4', hours: [10, 2], sign: 'Разрыв верхней губы продолжается в сухожилие длинной головки бицепса.' },
  recess: { caseId: 'recess-compare', hours: [11, 1], sign: 'Гладкая щель идёт медиально между губой и гленоидом.' },
  buford: { caseId: 'buford-pd', diagram: 's-buford' },
  foramen: { caseId: 'foramen-mra', hours: [1, 3], sign: 'Локальное неприкрепление передневерхней губы. Сама губа прослеживается.' },
  meniscoid: { caseId: 'meniscoid-example', hours: [11, 1], sign: 'Свободный край верхней губы выступает в сустав. Оцените её прикрепление.' },
  cord: { hours: [1, 3], sign: 'Шнуровидная MGHL. Передневерхняя губа сохранена.' },
  hagl: { caseId: 'hagl', diagram: 's-hagl' },
  gagl: { caseId: 'gagl-example', diagram: 's-gagl' },
  kim: { caseId: 'kim-example', reference: 'https://link.springer.com/chapter/10.1007/978-3-032-17040-8_1#Fig6', hours: [7, 9], sign: 'Глубокая задненижняя отслойка с небольшой краевой щелью.' },
  polpsa: { caseId: 'polpsa-example', hours: [6, 9], sign: 'Задний комплекс смещён медиально. Надкостничный рукав остаётся связанным с губой.', reference: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11068713/#Fig8' },
  cyst: { caseId: 'cyst', hours: [9.5, 12], sign: 'Киста прилежит к задневерхней губе. Проследите связь с хондролабральным дефектом.' },
  combined: { caseId: 'combined-example', hours: [10, 6], sign: 'Разрыв верхней губы продолжается вдоль переднего края к нижней губе.' }
};
const hill = {
  normal: { frame: ['shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg', 'Аксиальная PD-SPIR · нормальный контур головки'], sign: 'Суставной контур головки непрерывен.' },
  hill: { frame: ['shoulder380/hill.jpg', 'Аксиальная GRE MEDIC T2 · задневерхняя импрессия'], diagram: 's-hs', source: ['Jana и соавт. · рис. 11', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3137866/#F11', 'CC BY-NC-SA 3.0', 'https://creativecommons.org/licenses/by-nc-sa/3.0/'] },
  reverse: { frame: ['shoulder-followup-mri/posterior-reduced-b.png', 'Аксиальная МРТ после вправления · переднемедиальная импрессия'], diagram: 's-reverse', link: 'shoulder-instability.html?condition306=posterior&case306=reverse-reduced#instability-mri' }
};

function element(tag, text) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  return node;
}

function link(url, label) {
  const a = element('a', label);
  a.href = url;
  return a;
}

const dialog = shoulder.querySelector('dialog');
const photo = shoulder.querySelector('[data-case-photo]');
const diagram = shoulder.querySelector('[data-case-diagram]');
dialog.querySelector('button').onclick = () => dialog.close();

function addFrame(src, caption) {
  const figure = element('figure');
  const button = element('button');
  button.type = 'button';
  button.setAttribute('aria-label', 'Увеличить: ' + caption);
  const image = element('img');
  image.src = src;
  image.alt = caption;
  image.loading = 'lazy';
  button.append(image);
  button.onclick = () => {
    const full = dialog.querySelector('img');
    full.src = src;
    full.alt = caption;
    dialog.querySelector('p').textContent = caption;
    dialog.showModal();
  };
  figure.append(button, element('figcaption', caption));
  photo.append(figure);
}

function drawSector(hours, side, kind) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 350 220');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', 'Учебная схема сектора гленоида');
  svg.innerHTML = '<ellipse cx="175" cy="106" rx="61" ry="76" fill="#20384a" stroke="#88bcce" stroke-width="9"/><g fill="#c9dbe6" font-size="14" text-anchor="middle"><text x="175" y="17">12 · верх</text><text x="175" y="215">6 · низ</text><text x="52" y="112"></text><text x="297" y="112"></text></g>';
  const left = side === 'left';
  const labels = svg.querySelectorAll('text');
  labels[2].textContent = left ? '9 · зад' : '3 · перед';
  labels[3].textContent = left ? '3 · перед' : '9 · зад';
  if (hours) {
    const [start, finish] = hours;
    const length = (finish - start + 12) % 12;
    const point = h => [175 + (left ? 1 : -1) * 61 * Math.sin(h * Math.PI / 6), 106 - 76 * Math.cos(h * Math.PI / 6)];
    const path = document.createElementNS(svg.namespaceURI, 'path');
    path.setAttribute('d', 'M ' + point(start).join(' ') + ' A 61 76 0 ' + Number(length > 6) + ' ' + Number(left) + ' ' + point(start + length).join(' '));
    path.setAttribute('stroke', ['recess','foramen','meniscoid','cord'].includes(kind) ? '#85dfba' : '#ffae8f');
    path.setAttribute('stroke-width', '12');
    path.setAttribute('stroke-linecap', 'round');
    path.setAttribute('fill', 'none');
    svg.append(path);
  }
  diagram.append(svg);
}

function render(id) {
  const entry = (mode === 'hill' ? hill : selections)[id];
  if (!entry) return;
  shoulder.dataset.case = id;
  photo.replaceChildren();
  diagram.replaceChildren();
  const assessment = (mode === 'hill' ? hillVisibility : labrumVisibility)[id];
  if (assessment) {
    const box = element('div');
    box.className = 'visibility-row';
    const badge = element('span', 'Нативная МРТ 1,5 Т · ' + levels[assessment.level]);
    badge.className = 'visibility-level';
    badge.dataset.level = assessment.level;
    box.append(badge, element('p', assessment.sign));
    if (assessment.limit) box.append(element('p', assessment.limit));
    box.append(link('shoulder-visibility.html#' + (mode === 'hill' ? 'bone' : 'labrum'), 'Сравнить с другими повреждениями'));
    photo.append(box);
  }
  const record = cases.find(c => c.id === entry.caseId);
  const reportBox = element('div');
  if (mode === 'labrum' && modelCases(id).length) {
    const records = modelCases(id), available = ['mri','mra','mixed'].filter(m=>framesFor(records,m).length);
    const chooser = element('select');chooser.setAttribute('aria-label','Метод МР-исследования');
    for(const m of available){const o=element('option',modeLabel[m]);o.value=m;chooser.append(o);}
    const viewer=element('div'),normal=link('shoulder-mri.html','Норма →'),gallery=link('shoulder-labrum.html','Клинический разбор и источники →');
    photo.append(chooser,viewer,normal,element('p',''),gallery);
    const update=()=>showFrames(viewer,framesFor(records,chooser.value),(f,i)=>{
      const l=normalLink(id,f);normal.href=l.url;normal.textContent=l.same?'Норма · та же плоскость PD-SPIR · точки →':'Норма · ближайшая информативная плоскость · точки →';
      gallery.href='shoulder-labrum.html?labrum267='+f.record.id+'&mode='+chooser.value;
      const r=reportFor(f.record,f);reportBox.replaceChildren(element('p','Учебное описание: '+r[0]),element('p','Заключение: '+r[1]));
    });
    chooser.onchange=update;update();
  } else if (entry.frame) {
    addFrame(...entry.frame);
    if (entry.source) {
      const [name, url, license, licenseUrl] = entry.source;
      photo.append(link(url, name), document.createTextNode(' · '), link(licenseUrl, license));
    }
    if (entry.link) photo.append(link(entry.link, 'Другие кадры и источник'));
  } else {
    photo.append(element('p', 'Для этого варианта нет отдельного офлайн МР-примера.'));
    if (entry.reference) photo.append(link(entry.reference, 'МР-пример в публикации'));
  }
  if (entry.diagram) {
    diagram.innerHTML = figures[entry.diagram];
  } else if (mode === 'hill') {
    diagram.innerHTML = '<svg viewBox="0 0 350 190" role="img" aria-label="Гладкий контур головки"><path d="M175 12c62 0 102 55 87 108-10 36-47 59-87 59s-77-23-87-59c-15-53 25-108 87-108Z" fill="#384e63" stroke="#b7d6e4" stroke-width="6"/></svg>';
  } else {
    drawSector(entry.hours, document.getElementById('shoulder-side')?.value, id);
    const crossSection = document.getElementById('section');
    if (entry.hours && crossSection?.childElementCount) {
      const details = element('details');
      const slice = crossSection.cloneNode(true);
      slice.removeAttribute('id');
      details.append(element('summary', 'Сечение через выбранный участок'), slice);
      diagram.append(details);
    }
  }
  if (mode === 'labrum' && modelCases(id).length) diagram.append(reportBox);
  if (entry.sign) diagram.append(element('p', entry.sign));
  else if (record) diagram.append(element('p', record.sign));
}

const query = new URLSearchParams(location.search);
const initial = mode === 'hill' ? query.get('case') || 'hill' : query.get('lesion') || 'bankart';
const activeModel = mode === 'hill' ? window.hill3D : window.labrum3D;
render(activeModel?.lesion.id || ((mode === 'hill' ? hill : selections)[initial] ? initial : mode === 'hill' ? 'hill' : 'bankart'));
document.addEventListener('shoulder-model-case', event => render(event.detail));
document.getElementById('shoulder-side')?.addEventListener('change', () => render(shoulder.dataset.case));
