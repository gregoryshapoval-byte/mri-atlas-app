import {APP_VERSION} from './app-version-data.js';

document.querySelector('[data-app-version]').textContent = APP_VERSION;

const selectedCase = new URLSearchParams(location.search).get('wristCase');
if (/^[a-z][a-z0-9-]*$/.test(selectedCase ?? '')) {
  const back = document.querySelector('.viewerBack, header a[href="region.html?area=wrist"]');
  back.href = 'wrist-clinical.html#'+selectedCase;
  back.textContent = '‹ К примеру';
  back.setAttribute('aria-label','Вернуться к клиническому примеру');
}
