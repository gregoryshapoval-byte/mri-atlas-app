import {pelvicCase} from './pelvis-console.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';
import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import {comparisons, urethra, adt, sources, figureSizes} from './pelvis-clinical-data.js';

const pages = {comparisons, urethra, adt};
const topics = pages[document.body.dataset.pelvisPage];
const navigation = document.querySelector('#clinicalSections');
const content = document.querySelector('#clinicalCases');
const dialog = document.querySelector('#caseZoom');
const enlarged = dialog.querySelector('img');
const zoomCaption = dialog.querySelector('p');
const zoomToggle = dialog.querySelector('#zoomToggle');

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

const licenses = {
  'CC BY 4.0':'https://creativecommons.org/licenses/by/4.0/',
  'CC BY-NC 4.0':'https://creativecommons.org/licenses/by-nc/4.0/',
  'CC BY-NC-ND 4.0':'https://creativecommons.org/licenses/by-nc-nd/4.0/',
};

let opener;
for (const topic of topics) {
  const link = element('a', topic.title);
  link.href = '#' + topic.id;
  navigation.append(link);

  const section = element('section', null, 'clinicalTopic');
  section.id = topic.id;
  section.append(element('h2', topic.title), element('p', topic.read));
  const gallery = element('div', null, 'clinicalGallery');

  for (const item of topic.cases) {
    const article = element('article', null, 'clinicalExample');
    article.append(element('h3', item.title), element('p', item.finding));
    article.append(element('p', item.sequences, 'series'));
    if (item.source !== 'qual') article.append(element('p', 'Поле · ' + (item.field || 'Для этой иллюстрации не указано'), 'field'));

    for (const [index, file] of item.files.entries()) {
      const figure = element('figure');
      const image = element('img');
      const button = element('button');
      button.type = 'button';
      const label = item.title + (item.files.length > 1 ? ' · часть ' + (index + 1) : '');
      button.setAttribute('aria-label', 'Увеличить · ' + label);
      image.src = 'pelvis-clinical/' + file;
      image.alt = label;
      const [width, height] = figureSizes[file];
      image.width = width;
      image.height = height;
      image.loading = 'lazy';
      image.decoding = 'async';
      button.append(image);
      button.onclick = () => {
        opener = button;
        enlarged.src = image.src;
        enlarged.alt = label;
        zoomCaption.textContent = item.sequences;
        enlarged.classList.remove('enlarged');
        zoomToggle.setAttribute('aria-pressed','false');
        dialog.showModal();
      };
      figure.append(button);
      article.append(figure);
    }

    const family = item.files[0].startsWith('urethral-')?'urethra':'prostate';
    appendPelvicDiagram(article,family,item.files[0]);
    const [authors, doi, license] = sources[item.source];
    const citation = element('p', null, 'source');
    const articleLink = element('a', authors + ' · рис. ' + item.figure);
    articleLink.href = 'https://doi.org/' + doi;
    citation.append(articleLink, ' · ');
    if (licenses[license]) {
      const licenseLink = element('a', license);
      licenseLink.href = licenses[license];
      citation.append(licenseLink);
    } else {
      citation.append(license);
    }
    article.append(citation);
    gallery.append(article);
  }
  section.append(gallery);
  if(document.body.dataset.pelvisPage==='comparisons'){
   const [first,second]=topic.cases;
   const kind=topic.id==='rp'?'rp':topic.id==='rt'?'rt':topic.id==='quality'?'quality':'primary';
   const sectionHint=section.querySelector('p');
   const label=section.querySelector('h2');
   label.hidden=sectionHint.hidden=true;
   pelvicCase(section,{id:topic.id,title:topic.title,sign:topic.read,check:first.title+' · '+(second?.title||first.sequences),trap:'Сравниваемые примеры могут относиться к разным пациентам.'},kind,{image:gallery,picker:navigation,report:[first.finding,topic.read]});
  }
  content.append(section);
}

zoomToggle.onclick = () => {
  const active = enlarged.classList.toggle('enlarged');
  zoomToggle.setAttribute('aria-pressed', String(active));
};
dialog.addEventListener('close', () => opener?.focus({preventScroll:true}));
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

// Menu entry into comparisons, ADT and urethra must preserve the selected area.
if (new URLSearchParams(location.search).get('pelvisOrigin') === 'male') {
  setMalePelvisBreadcrumbs();
  const header = document.querySelector('header');
  if (header && !header.querySelector('a[href="region.html?area=male-pelvis"]')) {
    const back = element('a', '‹ Мужской таз');
    back.href = 'region.html?area=male-pelvis';
    header.prepend(back);
  }
}
