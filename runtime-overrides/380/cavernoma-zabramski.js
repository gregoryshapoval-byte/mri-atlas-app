const section = document.getElementById('zabramski-photos');
const type = document.getElementById('zabramski-type');
const articles = [...section.querySelectorAll('[data-zabramski-type]')];
const viewer = document.getElementById('z284-viewer');
const viewport = viewer.querySelector('.z284-viewport');
const image = viewer.querySelector('img');
const scale = document.getElementById('z284-scale');
const brightness = document.getElementById('z284-brightness');
let opener;

function selectType() {
  for (const article of articles) article.hidden = article.dataset.zabramskiType !== type.value;
}

function readType() {
  const requested = new URLSearchParams(location.search).get('zabramski');
  type.value = articles.some(article => article.dataset.zabramskiType === requested) ? requested : 'I';
  selectType();
}

type.addEventListener('change', () => {
  selectType();
  const url = new URL(location.href);
  url.searchParams.set('zabramski', type.value);
  history.replaceState(history.state, '', url);
});
window.addEventListener('popstate', readType);
readType();

function updateViewer() {
  image.style.width = Number(scale.value) * 100 + '%';
  image.style.filter = `brightness(${brightness.value}%)`;
}

function resetViewer() {
  scale.value = scale.defaultValue;
  brightness.value = brightness.defaultValue;
  updateViewer();
  viewport.scrollTo(0, 0);
}

for (const input of [scale, brightness]) input.addEventListener('input', updateViewer);
viewer.querySelector('.z284-reset').addEventListener('click', resetViewer);
viewer.querySelector('.z284-close').addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => opener?.focus());

section.addEventListener('click', event => {
  const button = event.target.closest('[data-z284-image]');
  if (!button) return;
  opener = button;
  image.src = button.dataset.z284Image;
  image.alt = button.querySelector('img').alt;
  viewer.querySelector('p').textContent = image.alt;
  viewer.showModal();
  resetViewer();
});

function showForPattern(pattern) {
  const controls = document.querySelector('#neuro306 .neuro-view-controls');
  if (controls && controls.nextElementSibling !== section) controls.after(section);
  section.hidden = pattern !== 'cavernoma';
}

window.addEventListener('neuro306change', event => {
  if (event.detail.page === 'vascular-malformations') showForPattern(event.detail.condition);
});
const pattern = document.getElementById('condition306');
if (pattern) showForPattern(pattern.value);
