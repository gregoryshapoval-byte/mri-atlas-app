export const malePelvisGroups = [
  {direct: true, urls: ['male-pelvis-mri.html']},
  {direct: true, urls: ['perianal-mri.html?fistula=parks-1']},
  {direct: true, urls: ['perianal-cases.html#cases']},
  {direct: true, urls: ['perianal-cases.html#followup']},
  {
    title: 'Простата',
    description: 'PI-RADS, клинические сравнения и контроль после лечения',
    urls: ['prostate-cancer.html', 'prostate-recurrence.html'],
  },
  {
    title: 'Мочевой пузырь и уретра',
    description: 'Анатомия, VI-RADS и изменения мужской уретры',
    urls: ['bladder-urethra.html', 'virads.html', 'male-urethra.html'],
  },
  {
    title: 'Прямая кишка и промежность',
    description: 'Стадирование, контроль после лечения и перианальная анатомия',
    urls: ['rectal-cancer.html', 'rectal-post-treatment.html', 'perianal-mri.html',
      'pilonidal-sinus.html?from=pelvis'],
  },
  {
    title: 'Мошонка, тазовые пространства и кости',
    description: 'Образования, костный мозг и крестцово-подвздошные суставы',
    urls: ['testis-benign.html', 'presacral-masses.html', 'peritoneum-spaces.html',
      'sacroiliitis.html?from=pelvis', 'bone-marrow.html?from=pelvis',
      'bone-lesions.html?from=pelvis', 'pelvis-stress.html'],
  },
];

const malePelvisPages = new Set([
  ...malePelvisGroups.flatMap(group => group.urls).map(url => url.split('?')[0]),
  'prostate-comparisons.html', 'prostate-adt.html', 'perianal-cases.html',
]);

export function withMalePelvisOrigin(href) {
  const [destination, fragment] = href.split('#');
  const [path, query] = destination.split('?');
  if (!malePelvisPages.has(path)) return href;
  const params = new URLSearchParams(query);
  params.set('pelvisOrigin', 'male');
  return path + '?' + params + (fragment === undefined ? '' : '#' + fragment);
}

export function setMalePelvisBreadcrumbs() {
  if (new URLSearchParams(location.search).get('pelvisOrigin') !== 'male') return;
  for (const a of document.querySelectorAll('a[href]')) {
    const href = a.getAttribute('href');
    if (href === 'region.html?area=pelvis') {
      a.href = 'region.html?area=male-pelvis';
      if (a.childElementCount === 0) a.textContent = a.textContent.replace('Малый таз', 'Мужской таз').replace('Таз и промежность', 'Мужской таз');
    } else {
      const contextual = withMalePelvisOrigin(href);
      if (contextual !== href) a.href = contextual;
    }
  }
}
