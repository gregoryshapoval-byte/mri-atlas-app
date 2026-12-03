import {reportExamples} from './perianal-report-examples.js';

const el = id => document.getElementById(id);
const tabs = [...document.querySelectorAll('[data-section]')];
for (const tab of tabs) {
  tab.onclick = () => {
    for (const item of tabs) {
      const active = item === tab;
      item.setAttribute('aria-pressed', String(active));
      el(item.dataset.section).hidden = !active;
    }
  };
}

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
  el('reportExampleTitle').textContent = example.title;
  el('reportDescription').textContent = example.description;
  el('reportImpression').textContent = example.impression;
}

select.addEventListener('change', renderExample);
renderExample();

const comparisonTabs = new Set(['vaginal', 'followup']);
const smartTargets = new Set(['smart2024', 'smart-rifil', 'smart-hope', 'smart-garg']);
const diagnosticTargets = new Set(['fistula-diagnostic-pairs', 'fistula-pair-opening', 'fistula-pair-high', 'fistula-pair-levator']);
function revealReport() {
  const id = location.hash.slice(1);
  if (id !== 'report' && !smartTargets.has(id) && !comparisonTabs.has(id) && !diagnosticTargets.has(id)) return;
  const section = diagnosticTargets.has(id) ? 'guide' : comparisonTabs.has(id) ? id : 'report';
  tabs.find(tab => tab.dataset.section === section).click();
  if (smartTargets.has(id)) el('smart2024').open = true;
  requestAnimationFrame(() => el(id)?.scrollIntoView({block:'start'}));
}
window.addEventListener('hashchange', revealReport);
revealReport();
