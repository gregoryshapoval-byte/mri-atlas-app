import {installNavigatorMode} from './navigator-common.js';
import {guides} from './navigator252-data.js';

const key = location.pathname.split('/').pop().replace('.html','');
const data = guides[key];
const node = (tag,text,className) => {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
};

function openBranch(branch) {
  if (branch.tab) document.querySelector('[data-tab="'+branch.tab+'"]')?.click();
  let target;
  if (branch.target.startsWith('#') || branch.target.startsWith('.')) {
    target = document.querySelector(branch.target);
  } else {
    const feature = document.querySelector('[data-feature="'+branch.target+'"]');
    feature?.click();
    target = document.querySelector('[data-title="'+branch.tab+'"]') ||
      document.getElementById('featureTitle') || document.getElementById(branch.target) || feature;
  }
  if (target?.tagName === 'DETAILS') target.open = true;
  target?.scrollIntoView({block:'center'});
}

if (data) {
  const routeData = document.getElementById('liver-navigator-routes');
  const routes = routeData ? JSON.parse(routeData.textContent) : null;
  const root = node('section',null,'diagnosticNavigator');
  root.id = 'diagnosticNavigator252';
  const title = node('h2','Диагностический навигатор');
  title.id = 'navigator252Title';
  root.setAttribute('aria-labelledby',title.id);
  root.append(title);
  if (!routes) {
    root.append(node('p','Ведущий паттерн → уточняющий признак → дифференциальный поиск. Категории и диагноз не назначаются автоматически.'));
  }
  const pattern = node('select');
  const clue = node('select');
  pattern.id = 'navigator252Pattern';
  clue.id = 'navigator252Clue';
  const label = (text,id) => {
    const element = node('label',text);
    element.htmlFor = id;
    return element;
  };
  const question = label('2. Уточняющий признак',clue.id);
  const result = node('div');
  result.id = 'navigator252Result';
  result.setAttribute('aria-live','polite');
  pattern.add(new Option('— Выберите паттерн —',''));
  for (const p of data.patterns) pattern.add(new Option(p.title,p.id));
  const reset = node('button','Сбросить выбор');
  reset.type = 'button';
  root.append(label('1. Ведущий МР-паттерн',pattern.id),pattern,question,clue,result,reset);
  const sources = node('details');
  const source = node('a',data.source);
  source.href = data.url;
  source.target = '_blank';
  source.rel = 'noopener';
  sources.append(node('summary','Источники и ограничения'),source,node('p',
    'При нескольких находках разберите каждый паттерн. Учитывайте возраст, контекст, качество серий и область применения классификации. Полные источники и оговорки — в действующем модуле.'));
  const main = document.querySelector('main');
  const sourceSlot = main.querySelector('[data-diagnostic-navigator-sources]') || root;
  sourceSlot.append(sources);
  const slot = main.querySelector('[data-diagnostic-navigator-slot]');
  if (slot) slot.append(root);
  else (main.querySelector('.lead,.intro') || main.querySelector('h1')).after(root);

  const catalog=node('div',null,'navigator-catalog');
  catalog.append(node('h3','Все паттерны и уточнения'));
  for(const p of data.patterns){
    const section=node('details'),summary=node('summary',p.title);section.append(summary);
    p.branches.forEach((b,i)=>{const button=node('button',b.label);button.type='button';button.onclick=()=>{pattern.value=p.id;choose();clue.value=String(i);render();save();result.scrollIntoView({block:'start'});};section.append(button);});
    catalog.append(section);
  }
  root.append(catalog);
  const mode=installNavigatorMode(root.querySelector('label'),{key:'embedded:'+key,onChange:value=>catalog.hidden=!value});catalog.hidden=!mode.catalog;
  function choose() {
    const selected = data.patterns.find(p => p.id === pattern.value);
    clue.replaceChildren(new Option('— Выберите признак —',''));
    clue.disabled = !selected;
    question.textContent = selected ? '2. '+selected.question : '2. Уточняющий признак';
    selected?.branches.forEach((b,index) => clue.add(new Option(b.label,String(index))));
    render();
  }

  function render() {
    const selected = data.patterns.find(p => p.id === pattern.value);
    const branch = clue.value === '' ? null : selected?.branches[Number(clue.value)];
    result.replaceChildren();
    if (routes) {
      reset.hidden = !selected;
      question.hidden = clue.hidden = !selected;
    }
    if (!branch) {
      if (!routes || selected) result.append(node('p','Выберите уточняющий признак.','navigatorHint'));
      return;
    }
    const button = node('button', routes ? 'Признаки и схема →' : key === 'orads-mri'
      ? 'Открыть критерии и схемы →' : 'Открыть подробный разбор →');
    button.type = 'button';
    button.onclick = () => openBranch(branch);

    const cards = [
      ['Срочность',branch.urgent,'navigatorUrgent'],
      ['Дифференциальный ориентир',branch.lead,''],
      ['Что проверить',branch.check,''],
      ['Диагностическая ловушка',branch.trap,'navigatorTrap']
    ].filter(([,body]) => body).map(([caption,body,className]) => {
      const article = node('article',null,className);
      article.append(node('h3',caption),node('p',body));
      return article;
    });
    if (!routes) {
      result.append(...cards,button);
      return;
    }

    const actions = node('div',null,'liver-navigator-actions');
    const [comparison, comparisonUrl, criteria, criteriaUrl] = routes[branch.target] || [];
    const link = (text,url) => {
      const anchor = node('a',text+' →');
      anchor.href = url;
      return anchor;
    };
    if (comparison) actions.append(link(comparison,comparisonUrl));
    if (criteria) actions.append(link(criteria,criteriaUrl));
    actions.append(button);
    if (branch.urgent) result.append(cards.shift());
    const orient = cards.shift();
    result.append(node('p',orient.lastElementChild.textContent),actions);
    const support = node('details',null,'navigator-support');
    support.append(node('summary','Что проверить и диагностическая ловушка'),...cards);
    result.append(support);
  }

  function save() {
    if (!routes) return;
    const url = new URL(location.href);
    for (const [name,value] of [['lead252',pattern.value],['clue252',clue.value]]) {
      if (value) url.searchParams.set(name,value);
      else url.searchParams.delete(name);
    }
    history.replaceState(history.state,'',url);
  }

  pattern.onchange = () => { choose(); save(); };
  clue.onchange = () => { render(); save(); };
  reset.onclick = () => {
    pattern.value = '';
    choose();
    save();
    pattern.focus();
  };
  const params = new URLSearchParams(location.search);
  if (routes && data.patterns.some(p => p.id === params.get('lead252'))) pattern.value = params.get('lead252');
  choose();
  if (routes && [...clue.options].some(option => option.value === params.get('clue252'))) {
    clue.value = params.get('clue252');
    render();
  }
}
