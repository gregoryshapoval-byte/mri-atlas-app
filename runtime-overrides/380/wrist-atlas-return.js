import {APP_VERSION} from './app-version-data.js';

document.querySelector('[data-app-version]').textContent = APP_VERSION;

const selectedCase = new URLSearchParams(location.search).get('wristCase');
if (/^[a-z][a-z0-9-]*$/.test(selectedCase ?? '')) {
  const back = document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
  const href = 'wrist-clinical.html#' + selectedCase;
  back.href = href;
  const clinical = document.querySelector('.quickLinks a[href="wrist-clinical.html"]');
  if (clinical) {
    clinical.href = href;
    clinical.textContent = 'Открыть выбранный пример ↗';
    const info = document.querySelector('.viewerInfo .infoContent');
    if (info) info.prepend(clinical);
  }
  back.textContent = '‹ К примеру';
  back.setAttribute('aria-label','Вернуться к клиническому примеру');
}

const tfccNormal = new URLSearchParams(location.search).get('tfccNormal');
const tfccTopics = ['disc','styloid','fovea','volar','dorsal','meniscus','ul','ut','ecu','recess'];
if (tfccTopics.includes(tfccNormal)) {
  const back = document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
  if (back) {back.href='wrist-tfcc-normal.html#'+tfccNormal;back.textContent='‹ К анатомии ТФХК';back.setAttribute('aria-label','Вернуться к выбранной структуре ТФХК');}
}
