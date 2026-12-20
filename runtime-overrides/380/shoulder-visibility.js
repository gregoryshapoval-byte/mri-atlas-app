import { levels, references, sections } from './shoulder-visibility-data.js';

function node(tag, value) {
  const element = document.createElement(tag);
  if (value) element.textContent = value;
  return element;
}

function link(href, label) {
  const anchor = node('a', label);
  anchor.href = href;
  return anchor;
}

const topics = document.getElementById('visibility-topics');
const content = document.getElementById('visibility-content');
const categories = [['all', 'Все повреждения'], ...Object.entries(sections).map(([id, group]) => [id, group.title])];
const choices = new Map();
for (const [id, title] of categories) {
  const choice = link(id === 'all' ? '#visibility-content' : '#' + id, title);
  choices.set(id, choice);
  topics.append(choice);
}

function renderRank(id) {
  const selected = Object.prototype.hasOwnProperty.call(sections, id) ? id : 'all';
  const groups = selected === 'all' ? Object.values(sections) : [sections[selected]];
  for (const [key, choice] of choices) {
    if (key === selected) choice.setAttribute('aria-current', 'true');
    else choice.removeAttribute('aria-current');
  }
  content.replaceChildren();
  content.id = selected === 'all' ? 'visibility-content' : selected;
  for (const [rank, level] of ['visible', 'conditional', 'limited'].entries()) {
    const entries = groups.flatMap(group => group.rows.filter(row => row.level === level).map(row => ({ group, row })));
    if (!entries.length) continue;
    const section = node('section');
    section.className = 'shoulder-case';
    section.dataset.visibilityRank = String(rank + 1);
    section.append(node('h2', (rank + 1) + '. ' + levels[level]));
    for (const { group, row } of entries) {
      const card = node('article');
      card.className = 'visibility-row';
      const context = link(group.url, group.title + ' · МР-примеры');
      context.className = 'visibility-context';
      card.append(node('h3', row.name), context, node('p', row.sign));
      if (row.limit) card.append(node('p', row.limit));
      section.append(card);
    }
    content.append(section);
  }
  for (const group of groups) {
    if (!group.note) continue;
    const note = node('section');
    note.className = 'shoulder-case';
    note.append(node('h2', 'Измерения для оценки нестабильности'), node('p', group.note), link(group.url, 'Hill–Sachs и glenoid track'));
    content.append(note);
  }
  const bibliography = node('details');
  bibliography.className = 'shoulder-case';
  bibliography.append(node('summary', 'Источники'));
  for (const key of new Set(groups.flatMap(group => group.refs))) {
    const [label, url] = references[key];
    const reference = node('p');
    reference.append(link(url, label));
    bibliography.append(reference);
  }
  content.append(bibliography);
}

function revealTopic() {
  const id = location.hash.slice(1);
  renderRank(id);
  if (Object.prototype.hasOwnProperty.call(sections, id) && !topics.contains(document.activeElement)) {
    requestAnimationFrame(() => content.scrollIntoView());
  }
}
for (const [id, choice] of choices) {
  choice.addEventListener('click', event => {
    event.preventDefault();
    const hash = id === 'all' ? '' : '#' + id;
    if (location.hash !== hash) history.pushState(null, '', location.pathname + location.search + hash);
    renderRank(id);
  });
}
window.addEventListener('hashchange', revealTopic);
revealTopic();
