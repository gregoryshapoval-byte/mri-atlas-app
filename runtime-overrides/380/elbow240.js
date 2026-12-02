import {modules,figures} from './elbow240-data.js';
import {lateralCases, mountLateralGallery} from './elbow-lateral.js';

const m=modules[document.body.dataset.clinical],app=document.querySelector('#app');
const h=(tag,content,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el};
const lead=h('div');lead.append(h('span','ПРАКТИЧЕСКИЙ МР-СПРАВОЧНИК','eyebrow'),h('h1',m.title),h('p',m.lead,'lead'));app.append(lead);
const labels=['Признаки и схемы','Классификации / измерения','Протокол / ловушки','Описание','Анатомия и связи','Источники'];const nav=h('nav',undefined,'tabs');nav.setAttribute('role','tablist');const panels=[];
for(let i=0;i<labels.length;i++){const b=h('button',labels[i]);b.id='tab'+i;b.dataset.tab=i;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel'+i);b.setAttribute('aria-selected',i===0);b.tabIndex=i===0?0:-1;b.classList.toggle('active',i===0);nav.append(b);const panel=h('section',undefined,'panel');panel.id='panel'+i;panel.hidden=i!==0;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);panels.push(panel)}app.append(nav,...panels);
function selectTab(n,focus=false){[...nav.children].forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1;b.classList.toggle('active',i===n);panels[i].hidden=i!==n});if(focus)nav.children[n].focus()}
[...nav.children].forEach((b,i)=>{b.onclick=()=>selectTab(i);b.onkeydown=e=>{let n;if(e.key==='ArrowRight')n=(i+1)%6;if(e.key==='ArrowLeft')n=(i+5)%6;if(e.key==='Home')n=0;if(e.key==='End')n=5;if(n!==undefined){e.preventDefault();selectTab(n,true)}}});
panels[0].append(h('p',m.notice,'note'));
const picker = h('div', undefined, 'patterns');
picker.id = 'elbow-lateral';
panels[0].append(picker);

const article = h('article', undefined, 'card patternView');
const gallery = h('div', undefined, 'elbow-lateral-gallery');
const figure = h('div');
figure.id = 'patternFigure';
const description = h('div');
description.innerHTML = '<h2 id="patternTitle"></h2><p id="patternSigns"></p><p class="note" id="patternKey"></p><p class="note warn" id="patternTrap"></p>';
const title = description.querySelector('h2');
const notes = h('div', undefined, 'elbow-lateral-notes');
article.append(gallery, figure, description, notes);
panels[0].append(article,h('p','Условные схемы показывают локализацию и морфологию. Нажмите для увеличения.','foot'));

const renderLateralCase = mountLateralGallery(gallery);
function diagramButton(id) {
  return `<button type="button" class="figurebtn" data-figure="${id}" aria-label="Увеличить схему">${figures[id]}</button>`;
}

function choose(pattern) {
  const lateral = lateralCases[pattern.figure];
  article.classList.toggle('has-lateral', Boolean(lateral));
  renderLateralCase(pattern.figure);
  const heading = lateral ? '<h3>2D-схема</h3>' : '';
  const tendonDiagram = pattern.figure === 'lcl' ? diagramButton('lateral-partial') : '';
  figure.innerHTML = heading + tendonDiagram + diagramButton(pattern.figure);
  notes.hidden = !lateral;
  notes.replaceChildren();
  if (lateral) {
    notes.append(h('h3', 'Вариант заключения'), h('p', lateral.report),
      h('h3', 'На рутинной 1,5 Т'), h('p', lateral.visibility));
  }
  for (const [id, key] of [['patternSigns','signs'], ['patternKey','key'], ['patternTrap','trap']]) {
    document.getElementById(id).textContent = pattern[key];
  }
  (lateral ? article : description).prepend(title);
  title.textContent = lateral?.title ?? pattern.label;
  for (const button of picker.children) {
    const active = m.patterns[Number(button.dataset.pattern)] === pattern;
    button.classList.toggle('active', active);
    button.setAttribute('aria-pressed', active);
  }
}

const patternButtons = m.patterns.map((pattern, index) => {
  const button = h('button', lateralCases[pattern.figure]?.button ?? pattern.label);
  button.dataset.pattern = index;
  button.dataset.patternId = pattern.figure;
  button.onclick = () => choose(pattern);
  return button;
});
picker.append(...patternButtons.filter(b => Object.hasOwn(lateralCases, b.dataset.patternId)),
  ...patternButtons.filter(b => !Object.hasOwn(lateralCases, b.dataset.patternId)));
const requested = new URLSearchParams(location.search).get('pattern240');
choose(m.patterns.find(pattern => pattern.figure === requested) ?? m.patterns[0]);
const lateralLink = h('a','Латеральный отдел · МРТ и схемы ↓');
lateralLink.href = '#elbow-lateral';
lateralLink.onclick = event => {
  event.preventDefault();
  selectTab(0);
  choose(m.patterns[0]);
  const details = picker.closest('details');
  if (details) details.open = true;
  picker.scrollIntoView({block:'start'});
  picker.firstElementChild.focus({preventScroll:true});
};
lead.append(lateralLink);
panels[1].innerHTML=m.classifications;panels[2].innerHTML=m.protocol;
panels[3].append(h('p','Заготовки требуют заполнения, проверки и удаления неприменимых фраз. Пропуски не должны попадать в итоговый протокол.','note'));
m.templates.forEach(([title,text])=>{const c=h('article',undefined,'card');c.append(h('h2',title),h('div',text,'example'));const b=h('button','Копировать','copy');b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{}if(!ok){const a=h('textarea',undefined,'fallback');a.value=text;c.append(a);a.focus();a.select();try{ok=document.execCommand('copy')}catch{}if(ok)a.remove();else a.setAttribute('aria-label','Текст для ручного копирования')}document.querySelector('#copyStatus').textContent=ok?'Скопировано. Заполните и проверьте текст.':'Выделите текст и скопируйте вручную.'};c.append(b);panels[3].append(c)});
const status=h('p','','status');status.id='copyStatus';status.setAttribute('role','status');panels[3].append(status);const checks=h('article',undefined,'card');checks.append(h('h2','Перед завершением'));m.checklist.forEach(t=>{const l=h('label',undefined,'check'),input=h('input');input.type='checkbox';l.append(input,document.createTextNode(t));checks.append(l)});panels[3].append(checks);
panels[4].append(h('h2','Анатомия и связанные разделы'),h('p','Реальный МР-атлас и дополнительные справочники доступны по ссылкам.'));m.models.forEach(([title,url])=>{const a=h('a',title+' →','modelLink');a.href=url;panels[4].append(a)});
panels[5].append(h('h2','Источники и границы'),h('p','Содержание сверено 23.10.2026. Независимая врачебная валидация не выполнена. Основной профиль — нативные структуры; послеоперационные изменения требуют соответствующего отдельного алгоритма. Исторические классификации и технические рекомендации датированы ниже.'));m.sources.forEach(s=>{const a=h('a',s.name+' ↗','sourceLink');a.href=s.url;a.target='_blank';a.rel='noopener';panels[5].append(a)});panels[5].append(h('p','Методические ограничения и различия между МРТ, рентгенографией, КТ и артроскопией указаны в соответствующих разделах. Число или схема не выбирают лечение автоматически.','foot'));
const zoom=document.querySelector('#zoom');let opener;document.addEventListener('click',e=>{const b=e.target.closest('[data-figure]');if(b){opener=b;document.querySelector('#zoomFigure').innerHTML=figures[b.dataset.figure];zoom.showModal()}});document.querySelector('#closeZoom').onclick=()=>zoom.close();zoom.addEventListener('close',()=>opener?.focus());
