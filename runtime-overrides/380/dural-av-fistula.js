import { createFigures, element, fold, panelLabel, revealLinkedDetails } from './neuro-viewer.js';
(()=>{'use strict';const $=s=>document.querySelector(s);const cases=window.DAVF_CASES;let branch=new URLSearchParams(location.search).get('branch')==='spine'?'spine':'brain';
const patterns={brain:[
['Отёк и расширенные корковые вены','Подозрение на венозную гипертензию при шунте.','Проверить TOF, SWAN, ASL при наличии. Исключить тромбоз синусов / вен и АВМ. Отёк и кровь повышают срочность; направление потока и классификацию уточняют по ДСА.'],
['Двусторонний таламический или стволовой отёк','Проверить глубокий венозный отток.','Сравнить с тромбозом глубоких вен / прямого синуса, ишемическими, метаболическими и воспалительными процессами. Оценить DWI / ADC, венографию и глубокие вены.'],
['Пульсирующий шум, рутинная МРТ без причины','Нормальная рутинная МРТ не исключает dAVF.','Проверить поперечный / сигмовидный синус и исходные TOF-срезы. При сохраняющемся обоснованном подозрении нужна профильная оценка с выбором динамической МРА / КТА и ДСА.'],
['Экзофтальм и расширенная верхняя глазная вена','Искать шунт в кавернозной области.','Оценить кавернозные синусы, орбитальные вены и мышцы. Прямую каротидно-кавернозную и дуральную фистулу по обычной МРТ надёжно не разделить. Ухудшение зрения требует срочной оценки.'],
['Кровоизлияние без ясной причины','Исключить сосудистый источник.','Проверить топографию крови, поверхностные вены и венозный застой. Отрицательная МРА не исключает малую фистулу. Нужна срочная нейрососудистая оценка.']
],spine:[
['Длинный отёк конуса и поверхностные вены','Типичное сочетание для венозной миелопатии при фистуле.','Добавить аксиальную T2 и T1 после контраста. Обсудить динамическую спинальную МРА и ДСА. Максимум отёка не определяет уровень шунта.'],
['Длинный отёк, видимых сосудов нет','Фистула остаётся в дифференциальном ряду.','Пересмотреть тонкие срезы и контрастные серии, качество и охват. Сравнить с миелитом, опухолью и ишемией. При прогрессирующей необъяснимой миелопатии нужна профильная оценка даже при неубедительной МРТ.'],
['Интрамедуллярное контрастное усиление','Усиление не доказывает миелит или опухоль.','Искать поверхностные вены, вовлечение конуса и missing-piece sign — участок отсутствующего усиления внутри длинной усиливающейся зоны. Признак поддерживающий, не самостоятельный.'],
['Извитые структуры только над стенозом','Возможен локальный имитатор.','Проверить скученные корешки, ограниченную протяжённость сосудов и конус. Стеноз не исключает сопутствующую фистулу, если клиника или изменения ткани ему не соответствуют.'],
['Стволовой и шейный отёк с поверхностными венами','Рассмотреть краниоцервикальную / внутричерепную фистулу.','Внутричерепная фистула может дренироваться в спинальные вены — Cognard V. Не ограничивать поиск грудопоясничным отделом; план ангиографии определяет нейрососудистая команда.']
]};
function renderPattern(){const p=patterns[branch][+$('#pattern').value||0],a=$('#patternResult');a.replaceChildren();const h=document.createElement('h3'),t=document.createElement('p');h.textContent=p[1];t.textContent=p[2];a.append(h,t)}
const { figure, zoom } = createFigures();
let selectedSource;
const desk=element('style',`
body.cranialShunt main{display:flex;flex-direction:column;gap:4px;padding:6px 10px}
body.cranialShunt header{padding:4px;position:static}
body.cranialShunt main>h1,body.cranialShunt .switch,body.cranialShunt #cases{order:-1;margin:0;font-size:17px}
body.cranialShunt #cases{padding:5px;min-width:0}
body.cranialShunt #cases h2{display:none}
body.cranialShunt #gallery .neuro-view-controls{display:block;padding:0;margin:0}
body.cranialShunt #gallery label{font-size:0;gap:0}
body.cranialShunt #davf-case{font-size:14px;min-height:42px;width:100%;margin:0}
.shuntBrief{display:grid;gap:4px;font:14px/1.26 system-ui;padding:7px;background:#142b36}
.shuntBrief b{color:#8fdfd2}
.shuntActions{display:flex;gap:4px}
.shuntActions button{flex:1;min-width:0;font-size:13px;padding:3px;min-height:42px;overflow-wrap:anywhere}
body.cranialShunt .neuro-view-series{display:flex;flex-wrap:nowrap;overflow-x:auto}
body.cranialShunt .neuro-view-series button{flex:none}
body.cranialShunt>header nav{flex-wrap:nowrap;overflow-x:auto;white-space:nowrap;max-width:100%}
body.cranialShunt>header .brainModuleVersion{display:none}
body.cranialShunt .switch button{min-height:40px;padding:4px;font-size:13px}
body.cranialShunt #cases .check{margin:0;font:13px/1.2 system-ui}
body.cranialShunt #cases .neuro-view-controls,body.cranialShunt #cases .neuro-view-series{margin:0;padding:0}
body.cranialShunt .shuntBrief{font:13px/1.22 system-ui;padding:5px}
body.cranialShunt .shuntActions button{margin:0}
body.cranialShunt #gallery .shuntFrame>figure{margin:4px 0}
@media(min-width:700px) and (orientation:landscape){
 body.cranialShunt #gallery{display:grid;grid-template-columns:45% minmax(0,1fr);gap:4px;align-items:start}
 body.cranialShunt #gallery>*{min-width:0;grid-column:1}
 body.cranialShunt #gallery .shuntFrame{display:contents}
 body.cranialShunt #gallery .shuntFrame>figure{grid-column:2;grid-row:1/7}
 body.cranialShunt #gallery .shuntFrame>figure img{max-height:58dvh;object-fit:contain}
}
`);
document.head.append(desk);
function gallery() {
  const host = $('#gallery');
  document.body.classList.toggle('cranialShunt',branch==='brain');
  host.className = 'neuro-view-viewer';
  const entries = Object.entries(cases.sources).flatMap(([key, source]) => {
    const panels = cases.panels.filter(panel => panel.source === key && panel.branch === branch
      && ($('#showDsa').checked || !panel.sequence.startsWith('ДСА')));
    return panels.length ? [{ key, source, panels }] : [];
  });
  const controls = element('div', '', 'neuro-view-controls');
  const label = element('label', 'Случай');
  const menu = element('select');
  menu.id = 'davf-case';
  for (const { key, source } of entries) {
    const option = element('option', source.patient);
    option.value = key;
    menu.append(option);
  }
  label.append(menu);
  controls.append(label);
  const rail = element('div', '', 'neuro-view-series');
  rail.setAttribute('role', 'group');
  rail.setAttribute('aria-label', 'Серии и кадры');
  const shot = element('div','','shuntFrame');
  const credit = element('div');
  host.replaceChildren(controls, rail, shot, credit);
  function renderCase() {
    const entry = entries.find(item => item.key === menu.value);
    if (!entry) return;
    const { key, source, panels } = entry;
    selectedSource = key;
    const choices = panels.map(({ image, sequence, panel, caption }) => ({
      file: image, label: sequence + ' · панель ' + panel, note: caption, sequence
    }));
    const buttons = choices.map((panel, index) => {
      const button = element('button', panelLabel(panel, index) + ' · ' + panels[index].panel);
      button.type = 'button';
      button.addEventListener('click', () => show(index));
      return button;
    });
    rail.replaceChildren(...buttons);
    function show(index) {
      buttons.forEach((button, n) => button.setAttribute('aria-pressed', String(index === n)));
      shot.replaceChildren(figure(choices[index]));
      if(branch==='brain'){
       const brief=element('section','','shuntBrief'),actions=element('div','','shuntActions');
       for(const [name,value] of [['Признак',choices[index].note],['Отличие','Сопоставьте отёк с ходом расширенных вен.'],['Ловушка','По отёку нельзя установить тип венозного дренажа.']]){
        const line=element('div');line.append(element('b',name+' · '),value);brief.append(line)
       }
       for(const [label,id] of [['Сравнить','neuro353-davf'],['Описание','report'],['Заключение','generate']]){
        const button=element('button',label);button.type='button';button.onclick=()=>{
         const target=document.getElementById(id);
         for(let el=target;el;el=el.parentElement)if(el.tagName==='DETAILS')el.open=true;
         target.scrollIntoView({block:'start'})
        };actions.append(button)
       }
       shot.prepend(brief,actions)
      }
    }
    const publication = element('a', source.authors + ' · ' + source.year + ' · рис. ' + source.figure);
    publication.href = source.url;
    const details = fold('Полный разбор', element('p',source.patient), publication, element('p', source.license + ' · ' + source.changes));
    const original = element('button', 'Открыть исходную фигуру');
    original.type = 'button';
    original.addEventListener('click', () =>
      zoom({ file: 'davf/originals/' + source.file, label: source.patient }, original, element('p', source.patient)));
    details.append(original);
    const findings=element('div');
    for(const panel of panels)if(panel.caption)findings.append(element('p',panel.sequence+' · '+panel.caption));
    details.querySelector('summary').after(findings);
    credit.replaceChildren(details);
    show(0);
  }
  if (entries.some(entry => entry.key === selectedSource)) menu.value = selectedSource;
  menu.addEventListener('change', renderCase);
  renderCase();
}
function resetOutput(){$('#output').value='';$('#copyStatus').textContent=''}
function setBranch(v){if(v!==branch)for(const id of ['site','vessels','tissue','complications'])$('#'+id).value='';branch=v;document.querySelectorAll('[data-branch]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.branch===v)));document.querySelectorAll('[data-content]').forEach(e=>e.hidden=e.dataset.content!==v);$('#pattern').replaceChildren();patterns[v].forEach((p,i)=>{const o=document.createElement('option');o.value=i;o.textContent=p[0];$('#pattern').append(o)});renderPattern();gallery();resetOutput()}
document.querySelectorAll('[data-branch]').forEach(b=>b.addEventListener('click',()=>setBranch(b.dataset.branch)));$('#showDsa').addEventListener('change',gallery);$('#pattern').addEventListener('change',renderPattern);
$('#generate').addEventListener('click',()=>{const ids=['site','vessels','tissue','complications'],labels=['Локализация','Сосудистые изменения','Изменения ткани','Осложнения'],vs=ids.map(id=>$('#'+id).value.trim());if(!vs.some(Boolean)){$('#output').value='Заполните хотя бы одно поле. Заключение требует оценки снимков.';return}const lines=vs.map((v,i)=>labels[i]+': '+(v||'[не указано — требует оценки]')+'.');lines.push('\nВозможное заключение при подтверждении описанных сосудистых признаков врачом: '+(branch==='brain'?'МР-картина подозрительна на дуральную артериовенозную фистулу.':'МР-картина подозрительна на венозную миелопатию, возможно обусловленную спинальной дуральной артериовенозной фистулой.')+' Рекомендована профильная нейрососудистая оценка с решением вопроса о катетерной ангиографии для подтверждения и уточнения дренажа.');$('#output').value=lines.join('\n')});for(const id of ['site','vessels','tissue','complications'])$('#'+id).addEventListener('input',resetOutput);
$('#copy').addEventListener('click',async()=>{if(!$('#output').value)return;try{await navigator.clipboard.writeText($('#output').value);$('#copyStatus').textContent='Скопировано'}catch{$('#output').focus();$('#output').select();$('#copyStatus').textContent='Текст выделен. Скопируйте вручную.'}});setBranch(branch);

const comparison = document.getElementById('neuro353-davf');
const comparisonFold = fold('Сравнить FLAIR, ИКД, КТА и ДСА', comparison);
comparisonFold.dataset.content = 'brain';
comparisonFold.hidden = branch !== 'brain';
document.getElementById('cases').append(comparisonFold);
revealLinkedDetails();
})();
