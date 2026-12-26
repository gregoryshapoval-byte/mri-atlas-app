import './atlas-navigation.js';
import { APP_VERSION } from './app-version-data.js';

const brainHome = 'region.html?area=brain';
const searchUrl = 'index.html#globalSearch252';
const glossaryUrl = 'neuro-glossary299.html';

function makeLink(text, href) {
  const link = document.createElement('a');
  link.textContent = text;
  link.href = href;
  return link;
}

const header = document.querySelector('body > header');
if (header) {
  document.body.classList.add('brainModule');
  const oldLinks = [...header.querySelectorAll('a')];
  const navigation = document.createElement('nav');
  navigation.setAttribute('aria-label', 'Навигация по разделу мозга');
  navigation.append(oldLinks.find(link => link.getAttribute('href') === brainHome)
    || makeLink('‹ Головной мозг', brainHome));
  const used = new Set([brainHome, searchUrl, glossaryUrl]);
  for (const link of oldLinks) {
    const href = link.getAttribute('href');
    if (used.has(href)) continue;
    used.add(href);
    navigation.append(link);
  }
  navigation.append(makeLink('Сокращения', glossaryUrl));
  if (!document.querySelector('.atlasTools251 .atlasSearchLink252')) {
    navigation.append(makeLink('Поиск', searchUrl));
  }
  const version = document.createElement('span');
  version.className = 'brainModuleVersion';
  version.textContent = 'Версия ' + APP_VERSION;
  header.replaceChildren(navigation, version);
}

const detailed = document.getElementById('details306');
if (detailed?.matches('details.n306-details')) {
  detailed.querySelector(':scope > summary').textContent = 'Подробный справочник';
  const practical = document.getElementById('oncology247');
  if (practical?.matches('details')) {
    detailed.append(practical);
    document.querySelector('a.oncologyJump[href="#oncology247"]')?.remove();
  }
}

function openSection(target) {
  for (let node = target; node && node !== document.body; node = node.parentElement) {
    if (node.tagName === 'DETAILS') node.open = true;
    if (node.hidden && node.getAttribute('role') === 'tabpanel') {
      const tab = document.getElementById(node.getAttribute('aria-labelledby'));
      tab?.click();
    }
  }
}

function openLinkedSection() {
  if (!location.hash) return;
  let id = location.hash.slice(1);
  try { id = decodeURIComponent(id); } catch {}
  const target = document.getElementById(id);
  if (target) {
    const wasHidden = !target.getClientRects().length;
    openSection(target);
    if (wasHidden) requestAnimationFrame(() => target.scrollIntoView());
  }
}
window.addEventListener('hashchange', openLinkedSection);
openLinkedSection();

// These two modules keep their existing condition-specific viewers and reference sections.
const file = location.pathname.split('/').pop();
const nativeFlow = {
  'chiari.html': [['Измерение', 'measure'], ['Критерии', 'criteria'], ['Протокол МРТ', 'protocol'], ['Описание и заключение', 'report']],
  'dural-av-fistula.html': [['Признаки', 'recognize'], ['Классификация', 'classify'], ['Протокол МРТ', 'protocol'], ['Описание и заключение', 'report']]
};
if (nativeFlow[file]) {
  const section = document.getElementById(file === 'chiari.html' ? 'real' : 'cases');
  if (section) {
    const nav = document.createElement('nav');
    nav.className = 'brainModuleSections';
    nav.setAttribute('aria-label', 'Разбор и описание');
    for (const [label, id] of nativeFlow[file]) {
      const target = document.getElementById(id);
      if (!target) continue;
      const link = makeLink(label, '#' + id);
      link.addEventListener('click', () => openSection(target));
      nav.append(link);
    }
    section.after(nav);
  }
}
