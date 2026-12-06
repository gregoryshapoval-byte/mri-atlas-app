import {mountViewer,revealLinkedDetails} from './neuro-viewer.js';
import {nfCases,nfConditions,stage8Featured} from './brain-stage8-console.js';
const buttons = [...document.querySelectorAll('[data-filter]')];
const cases = [...document.querySelectorAll('#case-grid article')];
const count = document.querySelector('#case-count');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const group = button.dataset.filter;
    for (const item of cases) item.hidden = group !== 'all' && group !== item.dataset.group;
    for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
    count.textContent = 'Показано примеров: ' + cases.filter(item => !item.hidden).length;
  });
}

const zoom = document.querySelector('#nf-zoom');
if (typeof zoom.showModal === 'function') {
  const zoomImage = zoom.querySelector('img');
  const zoomTitle = zoom.querySelector('h2');
  let opener;
  for (const link of document.querySelectorAll('[data-zoom]')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      zoomTitle.textContent = link.closest('article').querySelector('h3').textContent;
      zoomImage.src = link.href;
      zoomImage.alt = link.querySelector('img').alt;
      zoom.showModal();
    });
  }
  document.querySelector('#zoom-close').addEventListener('click', () => zoom.close());
  zoom.addEventListener('close', () => opener?.focus());
}

try {
 const legacy=document.getElementById('case-grid');
 const host=document.createElement('div');host.id='neuro306';
 legacy.before(host);
 try{
  mountViewer(host,'neurofibromatosis',{conditions:nfConditions,cases:nfCases,featuredCases:stage8Featured.neurofibromatosis});
  legacy.hidden=true;legacy.style.display='none';
  document.querySelector('.nf-filters').hidden=true;count.hidden=true;
  document.querySelector('.nf-filters').style.display='none';
  revealLinkedDetails();
 }catch(e){host.remove();throw e;}
}catch(e){console.warn('Common viewer unavailable; using original gallery.',e);}
