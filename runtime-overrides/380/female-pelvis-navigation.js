export const femalePelvisGroups = [
  {direct: true, urls: ['female-pelvis-mri.html']},
  {direct: true, urls: ['perianal-mri.html?fistula=parks-1']},
  {direct: true, urls: ['perianal-cases.html#cases']},
  {direct: true, urls: ['perianal-cases.html#followup']},
  {direct: true, urls: ['perianal-cases.html#vaginal']},
  {
    title: 'Матка и придатки',
    description: 'O-RADS MRI, эндометриоз, аденомиоз, миомы и аномалии развития',
    urls: ['orads-mri.html', 'endometriosis.html', 'adenomyosis.html', 'fibroids.html', 'mullerian-anomalies.html', 'female-pelvis-clinical.html#cysts'],
  },
  {
    title: 'Онкогинекология',
    description: 'МР-стадирование шейки матки и эндометрия',
    urls: ['cervical-cancer.html', 'endometrial-cancer.html'],
  },
  {
    title: 'Тазовое дно и промежность',
    description: 'Пролапс, перианальная анатомия и ЭКХ',
    urls: ['pelvic-prolapse.html', 'pilonidal-sinus.html?from=pelvis', 'perianal-mri.html'],
  },
  {
    title: 'Мочевой пузырь и уретра',
    description: 'Анатомия и VI-RADS',
    urls: ['bladder-urethra.html', 'virads.html'],
  },
  {
    title: 'Прямая кишка и пространства таза',
    description: 'Стадирование, контроль после лечения, фасции и пресакральная область',
    urls: ['rectal-cancer.html', 'rectal-post-treatment.html', 'peritoneum-spaces.html', 'presacral-masses.html'],
  },
  {
    title: 'Кости и крестцово-подвздошные суставы',
    description: 'Сакроилиит, костный мозг и недостаточностные переломы',
    urls: ['sacroiliitis.html?from=pelvis', 'bone-marrow.html?from=pelvis', 'bone-lesions.html?from=pelvis', 'pelvis-stress.html'],
  },
];

const femalePages = new Set([
  'female-pelvis-mri.html', 'orads-mri.html', 'endometriosis.html', 'adenomyosis.html',
  'fibroids.html', 'fibroids-model.html', 'mullerian-anomalies.html',
  'cervical-cancer.html', 'endometrial-cancer.html', 'pelvic-prolapse.html',
]);
const sharedPages = new Set(femalePelvisGroups.flatMap(group => group.urls).map(url => url.split('?')[0]));
sharedPages.add('perianal-cases.html');
const returnUrl = 'region.html?area=female-pelvis';

export function withFemalePelvisOrigin(href) {
  const [destination, fragment] = href.split('#');
  const [path, query] = destination.split('?');
  if (!sharedPages.has(path) && !femalePages.has(path)) return href;
  const params = new URLSearchParams(query);
  params.set('pelvisOrigin', 'female');
  return path + '?' + params + (fragment === undefined ? '' : '#' + fragment);
}

export function setFemalePelvisBreadcrumbs() {
  const context = new URLSearchParams(location.search).get('pelvisOrigin');
  const currentPage = location.pathname.split('/').pop();
  if (context !== 'female' && !femalePages.has(currentPage)) return;
  const update = a => {
    const href = a.getAttribute('href');
    if (href === 'region.html?area=pelvis') {
      a.setAttribute('href', returnUrl);
      if (!a.childElementCount) {
        a.textContent = a.textContent.replace(/(?:Малый таз|Таз и промежность|\bТаз\b)/u, 'Женский таз');
        if (/^[‹←]\s*Таз$/u.test(a.textContent)) a.textContent = '‹ Женский таз';
      }
      return;
    }
    const scoped = withFemalePelvisOrigin(href);
    if (scoped !== href) a.setAttribute('href', scoped);
  };
  document.querySelectorAll('a[href]').forEach(update);
  document.addEventListener('click', event => {
    const a = event.target.closest('a[href]');
    if (a) update(a);
  }, {capture: true});
}
