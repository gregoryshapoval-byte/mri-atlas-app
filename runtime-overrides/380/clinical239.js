import {photoEntry268} from './labrum-entry268.js';
import {modules,figures} from './clinical239-data.js';
import {track} from './glenoid239-math.js';

const m=modules[document.body.dataset.clinical],app=document.querySelector('#app');
const h=(tag,content,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el};
const lead=h('div');lead.append(h('span','ПРАКТИЧЕСКИЙ МР-СПРАВОЧНИК','eyebrow'),h('h1',m.title),h('p',m.lead,'lead'));app.append(lead);
if(document.body.dataset.clinical==='shoulder')lead.append(photoEntry268());
const labels=['Признаки и схемы','Классификации / измерения','Протокол / ловушки','Описание','Модели и связи','Источники'];const nav=h('nav',undefined,'tabs');nav.setAttribute('role','tablist');const panels=[];
for(let i=0;i<labels.length;i++){const b=h('button',labels[i]);b.id='tab'+i;b.dataset.tab=i;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel'+i);b.setAttribute('aria-selected',i===0);b.tabIndex=i===0?0:-1;b.classList.toggle('active',i===0);nav.append(b);const panel=h('section',undefined,'panel');panel.id='panel'+i;panel.hidden=i!==0;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);panels.push(panel)}app.append(nav,...panels);
function selectTab(n,focus=false){[...nav.children].forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1;b.classList.toggle('active',i===n);panels[i].hidden=i!==n});if(focus)nav.children[n].focus()}
[...nav.children].forEach((b,i)=>{b.onclick=()=>selectTab(i);b.onkeydown=e=>{let n;if(e.key==='ArrowRight')n=(i+1)%6;if(e.key==='ArrowLeft')n=(i+5)%6;if(e.key==='Home')n=0;if(e.key==='End')n=5;if(n!==undefined){e.preventDefault();selectTab(n,true)}}});
panels[0].append(h('p',m.notice,'note'));const picker=h('div',undefined,'patterns');panels[0].append(picker);const article=h('article',undefined,'card patternView');article.innerHTML='<div id="patternFigure"></div><div><h2 id="patternTitle"></h2><p id="patternSigns"></p><p class="note" id="patternKey"></p><p class="note warn" id="patternTrap"></p><div id="patternLinks" class="shoulder-choices"></div></div>';panels[0].append(article,h('p','Схемы условные: показывают локализацию и морфологию, а не МР-сигнал или точную геометрию пациента. Нажмите для увеличения.','foot'));
function choose(n){const p=m.patterns[n];document.querySelector('#patternFigure').innerHTML='<button class="figurebtn" data-figure="'+p.figure+'" aria-label="Увеличить схему">'+figures[p.figure]+'</button>';for(const [id,k]of [['patternTitle','label'],['patternSigns','signs'],['patternKey','key'],['patternTrap','trap']])document.getElementById(id).textContent=p[k];const links=document.getElementById('patternLinks');links.replaceChildren();for(const [text,url] of p.links||[]){const link=h('a',text);link.href=url;links.append(link);}[...picker.children].forEach((b,i)=>{b.classList.toggle('active',i===n);b.setAttribute('aria-pressed',i===n)})}
m.patterns.forEach((p,i)=>{const b=h('button',p.label);b.dataset.pattern=i;b.onclick=()=>choose(i);picker.append(b)});choose(0);
panels[1].innerHTML=m.classifications;panels[2].innerHTML=m.protocol;
panels[3].append(h('p','Заготовки требуют заполнения, проверки и удаления неприменимых фраз. Пропуски не должны попадать в итоговый протокол.','note'));
m.templates.forEach(([title,text])=>{const c=h('article',undefined,'card');c.append(h('h2',title),h('div',text,'example'));const b=h('button','Копировать','copy');b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{}if(!ok){const a=h('textarea',undefined,'fallback');a.value=text;c.append(a);a.focus();a.select();try{ok=document.execCommand('copy')}catch{}if(ok)a.remove();else a.setAttribute('aria-label','Текст для ручного копирования')}document.querySelector('#copyStatus').textContent=ok?'Скопировано. Заполните и проверьте текст.':'Выделите текст и скопируйте вручную.'};c.append(b);panels[3].append(c)});
const status=h('p','','status');status.id='copyStatus';status.setAttribute('role','status');panels[3].append(status);const checks=h('article',undefined,'card');checks.append(h('h2','Перед завершением'));m.checklist.forEach(t=>{const l=h('label',undefined,'check'),input=h('input');input.type='checkbox';l.append(input,document.createTextNode(t));checks.append(l)});panels[3].append(checks);
panels[4].append(h('h2','Модели и связанные разделы'),h('p','Исходные 3D-модели и реальные анатомические серии доступны по ссылкам.'));m.models.forEach(([title,url])=>{const a=h('a',title+' →','modelLink');a.href=url;panels[4].append(a)});
panels[5].append(h('h2','Источники и границы'),h('p','Содержание сверено 23.10.2026. Независимая врачебная валидация не выполнена. Основной профиль — нативные структуры; послеоперационные изменения требуют соответствующего отдельного алгоритма. Исторические классификации и технические рекомендации датированы ниже.'));m.sources.forEach(s=>{const a=h('a',s.name+' ↗','sourceLink');a.href=s.url;a.target='_blank';a.rel='noopener';panels[5].append(a)});panels[5].append(h('p','Методические ограничения и различия между МРТ, рентгенографией, КТ и артроскопией указаны в соответствующих разделах. Число или схема не выбирают лечение автоматически.','foot'));
const zoom=document.querySelector('#zoom');let opener;document.addEventListener('click',e=>{const b=e.target.closest('[data-figure]');if(b){opener=b;document.querySelector('#zoomFigure').innerHTML=figures[b.dataset.figure];zoom.showModal()}});document.querySelector('#closeZoom').onclick=()=>zoom.close();zoom.addEventListener('close',()=>opener?.focus());
if (document.querySelector('#gD')) {
 const inputs = ['gD', 'gd', 'gH'].map(id => document.getElementById(id));
 const uncertainty = document.getElementById('trackUncertainty');
 const result = document.getElementById('trackResult');
 function update() {
  if (inputs.some(input => input.value.trim() === '')) {
   result.textContent = 'Введите три измерения.';
   return;
  }
  const calculation = track(...inputs.map(input => input.valueAsNumber));
  if (!calculation) {
   result.textContent = 'Проверьте числа: D > 0, 0 ≤ d < D, HSI ≥ 0, GT > 0.';
   return;
  }
  const {GT, delta, percent, kind} = calculation;
  const tolerance = uncertainty.valueAsNumber;
  const close = Number.isFinite(tolerance) && tolerance >= 0 && Math.abs(delta) <= tolerance;
  const category = kind === 'borderline' ? 'Граница: HSI = GT.' : kind === 'on-track' && delta < 8 ? 'On-track · near-track (DTD < 8 мм, опубликованный прогностический порог).' : kind + '.';
  const nearCaveat = Number.isFinite(tolerance) && tolerance >= 0 && kind === 'on-track' && Math.abs(delta - 8) <= tolerance ? ' DTD близок к условному порогу 8 мм с учётом погрешности.' : '';
  const caveat = close && kind !== 'borderline'
   ? ' Близко к границе: модуль DTD не больше указанной погрешности.'
   : '';
  result.textContent = `GT ${GT.toFixed(2)} мм · DTD ${delta.toFixed(2)} мм · линейная потеря ширины ${percent.toFixed(1)}%. ${category}${caveat}${nearCaveat}`;
 }
 for (const input of [...inputs, uncertainty]) input.addEventListener('input', update);
 const onExample = document.querySelector('[data-track-example="30,4,12"]');
 if (onExample) {
  const nearExample = document.createElement('button');
  nearExample.type = 'button';
  nearExample.dataset.trackExample = '30,4,16';
  nearExample.textContent = 'Учебный near-track';
  onExample.after(nearExample);
 }
 for (const example of document.querySelectorAll('[data-track-example]')) {
  example.onclick = () => {
   example.dataset.trackExample.split(',').forEach((value, index) => { inputs[index].value = value; });
   update();
   result.scrollIntoView({block: 'nearest'});
  };
 }
 function showTrackExample() {
  if (location.hash !== '#glenoid-track-example') return;
  selectTab(1);
  const example = document.getElementById('glenoid-track-example');
  example.open = true;
  requestAnimationFrame(() => example.scrollIntoView({block: 'start'}));
 }
 window.addEventListener('hashchange', showTrackExample);
 showTrackExample();

}
