import {reportExamples} from './perianal-report-examples.js';

const el = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('[data-section]')];
function showSection(section) {
  for (const tab of tabs) {
    const active = tab.dataset.section === section;
    tab.setAttribute('aria-pressed', String(active));
    el(tab.dataset.section).hidden = !active;
  }
}
for (const tab of tabs) tab.onclick = () => {
  const section = tab.dataset.section;
  showSection(section);
  history.replaceState(history.state,'','#'+section);
};

const select = el('reportExample');
const examples = new Map(reportExamples);
for (const [id, example] of reportExamples) {
  const option = document.createElement('option');
  option.setAttribute('value', id);
  option.textContent = example.title;
  select.append(option);
}
const requested = new URLSearchParams(location.search).get('example');
if (examples.has(requested)) select.value = requested;

function renderExample() {
  const example = examples.get(select.value);
  select.dataset.example423=select.value;
  select.sample423={id:'lesson-'+select.value,title:example.title,description:example.description,conclusion:example.impression,notice:'Условный учебный пример.'};
  el('reportExampleTitle').textContent = example.title;
  el('reportDescription').textContent = example.description;
  el('reportImpression').textContent = example.impression;
}

select.addEventListener('change', renderExample);
renderExample();

const smartTargets = new Set(['smart2024', 'smart-rifil', 'smart-hope', 'smart-garg']);
const diagnosticTargets = new Set(['stage8Classification','fistula-diagnostic-pairs', 'fistula-pair-opening', 'fistula-pair-high', 'fistula-pair-levator']);
function revealReport() {
  const id = location.hash.slice(1);
  const direct = tabs.some(tab => tab.dataset.section === id);
  if (id==='stage8Followup') {document.querySelector('[data-section=followup]')?.click();document.getElementById(id)?.scrollIntoView();return;}
  if (!direct && !smartTargets.has(id) && !diagnosticTargets.has(id)) return;
  const section = direct ? id : diagnosticTargets.has(id) ? 'guide' : 'report';
  showSection(section);
  if (smartTargets.has(id)) el('smart2024').open = true;
  requestAnimationFrame(() => el(id)?.scrollIntoView({block:'start'}));
}
window.addEventListener('hashchange', revealReport);
revealReport();
