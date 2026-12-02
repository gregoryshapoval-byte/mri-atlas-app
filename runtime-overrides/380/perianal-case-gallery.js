import {createPanelGallery} from './case-panels.js';
import {cases as publishedCases, sources as publishedSources} from './perianal-cases-data.js';
import {heightCases, heightLayouts, heightSource} from './perianal-clinical-links.js';
import {layouts} from './perianal-panel-layouts.js';

export const cases = [...publishedCases, ...heightCases];
export const sources = {...publishedSources, vo:heightSource};

export function perianalGallery(c) {
  const path = 'perianal-cases/' + c.file;
  return createPanelGallery(path, c.title, layouts[path] || heightLayouts[path]);
}

export function perianalCredit(c) {
  const source = sources[c.source];
  const credit = document.createElement('p');
  credit.className = 'caseCredit';
  const article = document.createElement('a');
  article.textContent = source.short + ' · Fig. ' + c.figure;
  article.href = source.url;
  const license = document.createElement('a');
  license.textContent = 'CC BY 4.0';
  license.href = 'https://creativecommons.org/licenses/by/4.0/';
  for (const link of [article, license]) {
    link.target = '_blank';
    link.rel = 'noopener';
  }
  credit.append(article, ' · ', license, ' · © Авторы, ' + (source.copyrightYear || source.year) +
    '. Исходный файл без изменений; панели показаны отдельно. Русский разбор — MRIAtlas.');
  return credit;
}
