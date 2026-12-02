import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import { schemes } from './case-schemes341-data.js';

export function appendCaseScheme(parent, family, caseKey, page) {
  if (family === 'neuro' && page === 'vascular-malformations' && caseKey === 'cavernoma') return false;
  const items = family === 'neuro' ? schemes.neuro[page] : schemes[family];
  if (!items || !Object.hasOwn(items, caseKey)) return appendPelvicDiagram(parent, family, caseKey);
  const [file, caption] = items[caseKey];

  const doc = parent.ownerDocument;
  ensureStyles(doc);

  const figure = doc.createElement('figure');
  figure.className = 'case-scheme';
  const image = doc.createElement('img');
  image.src = file;
  image.alt = caption;
  image.loading = 'lazy';
  const label = doc.createElement('figcaption');
  label.textContent = caption.startsWith('Схема') ? caption : 'Схема · ' + caption;
  figure.append(image, label);
  parent.append(figure);
  return true;
}

function ensureStyles(doc) {
  if (!doc.querySelector('link[data-case-schemes]')) {
    const styles = doc.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = 'case-schemes341.css';
    styles.dataset.caseSchemes = '';
    doc.head.append(styles);
  }
}


export function appendCaseReview(parent, rows, {fold = false, panelTexts = [], target} = {}) {
  const doc = parent.ownerDocument;
  const normalize = text => text.normalize('NFC').trim().replace(/[.!?]+$/, '')
    .replace(/\s+/g, ' ').toLocaleLowerCase('ru');
  const seen = new Set(panelTexts.filter(Boolean).map(normalize));
  const list = doc.createElement('dl');
  list.className = 'case-review-rows';
  for (const [label, text] of rows) {
    if (!text?.trim()) continue;
    const key = normalize(text);
    if (seen.has(key)) continue;
    seen.add(key);
    const term = doc.createElement('dt');
    term.textContent = label;
    const description = doc.createElement('dd');
    description.textContent = text;
    const row = doc.createElement('div');
    row.append(term, description);
    list.append(row);
  }
  if (!list.childElementCount && !target) return;
  ensureStyles(doc);
  const block = target || doc.createElement(fold ? 'details' : 'section');
  block.classList.add('case-review');
  const heading = doc.createElement(fold ? 'summary' : 'h4');
  heading.textContent = fold ? 'Показать разбор' : 'Разбор';
  block.append(heading, list);
  parent.append(block);
  return block;
}
