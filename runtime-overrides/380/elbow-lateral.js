const kim = {
  label: 'Kim и соавт., 2021 · рис. 1А',
  url: 'https://doi.org/10.1371/journal.pone.0254037.g001',
  license: 'https://creativecommons.org/licenses/by/4.0/',
  detail: '3 Т. Выделена отдельная панель.',
};
const qi = number => ({
  label: `Qi и соавт., 2013 · рис. ${number}`,
  url: `https://doi.org/10.1371/journal.pone.0079498.g00${number}`,
  detail: '3 Т. Выделены отдельные панели.',
});
const pd = 'Корональная серия по протонной плотности с подавлением жира';
const t2 = 'Корональная Т2-взвешенная серия с быстрым спиновым эхом и подавлением жира';

export const lateralCases = {
  normal: {
    title: 'Латеральный отдел · норма',
    button: 'Норма',
    frames: [
      ['elbow-images/pd-cor-019.jpg', pd, 'Общее сухожилие разгибателей начинается у латерального надмыщелка и лежит поверхностнее лучевой коллатеральной связки.'],
      ['elbow-images/pd-cor-021.jpg', pd, 'На более заднем срезе ориентиры латеральной локтевой коллатеральной связки оценивают рядом с головкой лучевой кости и прослеживают на соседних срезах.'],
    ],
    source: {label: 'Анатомическая серия MRIAtlas · IMAIOS e-Anatomy, кадры 19 и 21'},
    anatomy: 'elbow-mri.html?series=643-contraste_dpfs&frame=84',
    anatomyLabel: 'Открыть серию нормы на уровне латерального надмыщелка →',
    report: 'Общее сухожилие разгибателей у латерального надмыщелка обычной толщины, волокна непрерывны. Убедительных МР-признаков повреждения латерального связочного комплекса нет.',
    visibility: 'На корональных срезах хорошо оценивается общее начало разгибателей. Латеральную локтевую и лучевую коллатеральные связки прослеживайте на соседних корональных и аксиальных срезах.',
  },
  lateral: {
    title: 'Латеральная тендинопатия',
    button: 'Тендинопатия разгибателей',
    frames: [
      ['elbow-lateral/tendinosis.webp', t2, 'Панель А. Внутрисухожильный сигнал у латерального надмыщелка повышен. Отчётливой жидкостной щели с прерыванием волокон нет.'],
    ],
    source: kim,
    report: 'МР-признаки тендинопатии общего сухожилия разгибателей у латерального надмыщелка. Убедительного дефекта волокон не выявлено.',
    visibility: 'Утолщение и неоднородность сухожилия обычно различимы при хорошем качестве исследования. Изолированное повышение сигнала на серии с коротким временем эхо перепроверьте на Т2-взвешенной серии с подавлением жира, учитывая эффект магического угла.',
  },
  'lateral-partial': {
    title: 'Частичный разрыв общего сухожилия разгибателей',
    button: 'Частичный разрыв разгибателей',
    frames: [
      ['elbow-lateral/partial-1a.webp', t2, 'Панель А. Стрелка указывает на жидкостный дефект у начала сухожилия. Часть волокон сохранена.'],
      ['elbow-lateral/partial-1b.webp', t2, 'Панель Б. Второй корональный срез того же случая. По оценке авторов дефект занимает около половины толщины сухожилия.'],
    ],
    source: qi(1),
    report: 'Частичный разрыв общего сухожилия разгибателей у латерального надмыщелка. Дефект [размеры], занимает ориентировочно [доля толщины]. Сохраняются [указать волокна].',
    visibility: 'Жидкостную щель и остаточный мостик волокон оценивайте в двух плоскостях. Долю толщины указывайте ориентировочно, особенно при малом дефекте и частичном объёмном усреднении.',
  },
  lcl: {
    title: 'Сочетанное повреждение разгибателей и латеральной локтевой коллатеральной связки',
    button: 'Разгибатели и латеральная связка',
    diagramIds: ['lateral-partial', 'lcl'],
    frames: [
      ['elbow-lateral/combined-2a.webp', t2, 'Панель А. Обширный жидкостный дефект общего сухожилия разгибателей, более 80% толщины по оценке авторов.'],
      ['elbow-lateral/combined-2c.webp', t2, 'Панель C. Истончение и линейный жидкостный сигнал у начала латеральной локтевой коллатеральной связки.'],
      ['elbow-lateral/combined-2d.webp', t2, 'Панель D. В этом же случае отсутствуют проксимальные волокна лучевой коллатеральной связки.'],
    ],
    source: qi(2),
    report: 'Частичный разрыв высокой степени общего сухожилия разгибателей. Сочетанное повреждение проксимального отдела латеральной локтевой коллатеральной связки. Проксимальный разрыв лучевой коллатеральной связки.',
    visibility: 'Выраженный дефект волокон и отрыв обычно заметнее небольшого проксимального повреждения латеральной локтевой коллатеральной связки. Если отдельный пучок прослеживается неполностью, укажите ограничение. Динамическая заднелатеральная ротационная нестабильность требует клинической оценки.',
  },
};

export function galleryCredit(source) {
  if (!source.url) return source.label;
  const licenseLabel = source.licenseLabel ?? 'Лицензия с указанием авторства';
  const license = source.license ? `<a href="${source.license}">${licenseLabel}</a>` : licenseLabel;
  return [`<a href="${source.url}">${source.label}</a>`, license, source.detail ?? source.adaptation]
    .filter(Boolean).join(' · ');
}

export function mountElbowGallery(container) {
  const viewer = document.getElementById('elbow-lateral-viewer');
  const enlarged = viewer.querySelector('img');
  const caption = viewer.querySelector('p');
  let opener;
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.addEventListener('close', () => opener?.focus());

  container.addEventListener('click', event => {
    const button = event.target.closest('.elbow-lateral-photo');
    if (!button) return;
    opener = button;
    const image = button.querySelector('img');
    enlarged.src = image.src;
    enlarged.alt = image.alt;
    caption.textContent = button.closest('figure').querySelector('.elbow-frame-caption').textContent;
    viewer.showModal();
  });

  return function renderElbowCase(item, firstFrameHint) {
    container.hidden = !item;
    if (!item) {
      container.replaceChildren();
      return;
    }

    const credit = item.source ? `<p class="foot">${galleryCredit(item.source)}</p>` : '';
    container.innerHTML = `
      <div class="elbow-lateral-grid">
        ${item.frames.map(([src, series, note, source], index) => `
          <figure>
            <button type="button" class="elbow-lateral-photo" aria-label="Увеличить снимок. ${series}. ${note}">
              <img src="${src}" alt="${series}. ${note}" loading="${index === 0 ? 'eager' : 'lazy'}" decoding="async">
            </button>
            <figcaption><span class="elbow-frame-caption"><strong>${series}.</strong> ${note}</span>${source ? `<div class="foot">${galleryCredit(source)}</div>` : ''}</figcaption>
          </figure>`).join('')}
      </div>
      ${credit}`;
    container.querySelector('figcaption').prepend(firstFrameHint);
  };
}
