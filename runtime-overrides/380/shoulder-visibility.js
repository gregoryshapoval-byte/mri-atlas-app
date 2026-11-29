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
for (const [id, group] of Object.entries(sections)) {
  topics.append(link('#' + id, group.title));
  const section = node('section');
  section.className = 'shoulder-case';
  section.id = id;
  section.append(node('h2', group.title));
  for (const row of group.rows) {
    const card = node('article');
    card.className = 'visibility-row';
    const level = node('span', levels[row.level]);
    level.className = 'visibility-level';
    level.dataset.level = row.level;
    card.append(node('h3', row.name), level, node('p', row.sign));
    if (row.limit) card.append(node('p', row.limit));
    section.append(card);
  }
  const related = node('p');
  related.append(link(group.url, 'МР-примеры и схемы'));
  section.append(related);
  const bibliography = node('details');
  bibliography.append(node('summary', 'Источники'));
  for (const key of group.refs) {
    const [label, url] = references[key];
    const reference = node('p');
    reference.append(link(url, label));
    bibliography.append(reference);
  }
  section.append(bibliography);
  content.append(section);
}

function revealTopic() {
  const section = document.getElementById(location.hash.slice(1));
  if (section?.parentElement === content) requestAnimationFrame(() => section.scrollIntoView());
}
window.addEventListener('hashchange', revealTopic);
revealTopic();
