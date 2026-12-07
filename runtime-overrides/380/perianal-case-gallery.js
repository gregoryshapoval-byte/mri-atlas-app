import {lessonCases,lessonSources,lessonLayouts} from './perianal-stage8-data.js';
import {createPanelGallery} from './case-panels.js';
import {cases as publishedCases, sources as publishedSources} from './perianal-cases-data.js';
import {heightCases, heightLayouts, heightSource} from './perianal-clinical-links.js';
import {layouts} from './perianal-panel-layouts.js';

export const cases = [...publishedCases, ...heightCases, ...lessonCases];
export const sources = {...publishedSources, vo:heightSource, ...lessonSources};

export function perianalLayout(c) {
  const path = 'perianal-cases/' + c.file;
  return layouts[path] || heightLayouts[path] || lessonLayouts[path];
}

export function perianalGallery(c, indices) {
  const path = 'perianal-cases/' + c.file;
  const layout = perianalLayout(c);
  if (!indices) return createPanelGallery(path, c.title, layout);
  const gallery = createPanelGallery(path, c.title, {...layout, panels:indices.map(index => layout.panels[index])});
  gallery.querySelector('.caseOriginal')?.remove();
  return gallery;
}

export function perianalCredit(c) {
  const source = sources[c.source];
  const credit = document.createElement('p');
  credit.className = 'caseCredit';
  const article = document.createElement('a');
  article.textContent = source.short + ' · Fig. ' + c.figure;
  article.href = source.url;
  const license = document.createElement('a');
  license.textContent = source.license || 'CC BY 4.0';
  license.href = source.licenseUrl || 'https://creativecommons.org/licenses/by/4.0/';
  for (const link of [article, license]) {
    link.target = '_blank';
    link.rel = 'noopener';
  }
  credit.append(article, ' · ', license, ' · © Авторы' + (source.copyrightYear || source.year ? ', ' + (source.copyrightYear || source.year) : '') +
    (source.license?.includes('ND') ? '. Исходная композиция целиком, без изменений. Русский разбор — MRIAtlas.' : '. Исходный файл без изменений; панели показаны отдельно. Русский разбор — MRIAtlas.'));
  return credit;
}
