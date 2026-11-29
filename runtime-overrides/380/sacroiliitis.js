import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import {data} from './sacroiliitis-data.js';
import {cases, terms} from './sacroiliitis-cases.js';
const $=s=>document.querySelector(s),tabs=[...document.querySelectorAll('[data-tab]')],selections={},groups=['features','mimics','assessment'],labels=Object.fromEntries(groups.flatMap(g=>data[g]).map(f=>[f.id,f.label]));
function tab(id,focus=false){for(const b of tabs){const on=b.dataset.tab===id;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;document.getElementById(b.dataset.tab).hidden=!on;if(on&&focus)b.focus()}}
for(const b of tabs){b.onclick=()=>tab(b.dataset.tab);b.onkeydown=e=>{let i=tabs.indexOf(b);if(e.key==='ArrowRight')i=(i+1)%tabs.length;else if(e.key==='ArrowLeft')i=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();tab(tabs[i].dataset.tab,true)}}
function select(group,f){selections[group]=f;const im=$('[data-figure="'+group+'"] img');im.src='sacroiliitis/'+f.id+'.svg';im.alt=f.title;document.querySelector('[data-title="'+group+'"]').textContent=f.title;$('[data-good="'+group+'"]').textContent=f.good;$('[data-trap="'+group+'"]').textContent=f.trap;const ol=$('[data-legend="'+group+'"]');ol.replaceChildren(...f.legend.map(t=>{const li=document.createElement('li');li.textContent=t;return li}));for(const b of document.querySelectorAll('[data-choices="'+group+'"] button'))b.setAttribute('aria-pressed',String(b.dataset.feature===f.id));renderMri(group,f);}
function openZoom(image, title, caption) {
  $('#zoomTitle').textContent = title;
  $('#zoomImage').src = image;
  $('#zoomImage').alt = title;
  $('#zoomCaption').textContent = caption;
  $('#zoom').showModal();
}

function renderMri(group, feature) {
  const target = $('[data-mri="' + group + '"]');
  target.replaceChildren();
  const example = cases[feature.id];
  if (!example) return;

  const article = document.createElement('article');
  article.className = 'card sijMri';
  const title = document.createElement('h3');
  title.textContent = 'Клинический пример на МРТ';
  article.append(title);
  if (feature.id === 'soft') {
    const context = document.createElement('p');
    context.className = 'hint';
    context.textContent = 'Этот пример показывает распространение воспаления на мягкие ткани при инфекции.';
    article.append(context);
  }

  const frames = document.createElement('div');
  frames.className = 'sijFrames';
  for (const panel of example.panels) {
    const figure = document.createElement('figure');
    const button = document.createElement('button');
    const image = document.createElement('img');
    const caption = document.createElement('figcaption');
    const series = document.createElement('strong');
    button.type = 'button';
    button.className = 'figureButton';
    button.setAttribute('aria-label', 'Увеличить МРТ: ' + panel.series);
    image.src = panel.image;
    image.alt = panel.series;
    image.loading = 'lazy';
    button.append(image);
    button.onclick = () => openZoom(panel.image, panel.series, panel.note);
    series.textContent = panel.series;
    caption.append(series, document.createTextNode(panel.note));
    figure.append(button, caption);
    frames.append(figure);
  }

  const credit = document.createElement('p');
  const source = document.createElement('a');
  const license = document.createElement('a');
  credit.className = 'figureNote';
  source.href = example.source.url;
  source.textContent = example.source.authors + ', рис. ' + example.figure
    + ' (' + example.panels.map(panel => panel.originalPanel).join(', ') + ')';
  license.href = 'https://creativecommons.org/licenses/by/4.0/';
  license.textContent = 'CC BY 4.0';
  credit.append(source, ' · ', license, ' · выделены отдельные кадры из рисунка.');
  article.append(frames);
  appendPelvicDiagram(article,'si',feature.id);
  article.append(credit);
  target.append(article);
}

for (const [name, definition] of terms) {
  const term = document.createElement('dt');
  const description = document.createElement('dd');
  term.textContent = name;
  description.textContent = definition;
  $('#sijTerms').append(term, description);
}

for(const group of groups){for(const f of data[group]){const b=document.createElement('button');b.type='button';b.dataset.feature=f.id;b.textContent=labels[f.id];b.onclick=()=>select(group,f);$('[data-choices="'+group+'"]').append(b)}select(group,data[group][0]);$('[data-figure="'+group+'"]').onclick=()=>{const f=selections[group];openZoom('sacroiliitis/'+f.id+'.svg',f.title,f.legend.map((t,i)=>(i+1)+'. '+t).join(' '))};}
$('#closeZoom').onclick=()=>$('#zoom').close();$('#zoom').addEventListener('click',e=>{if(e.target!==$('#zoom'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()});
function rows(id,items,headers){for(const row of items){const tr=document.createElement('tr');row.forEach((v,i)=>{const td=document.createElement(i?'td':'th');if(i===0)td.scope='row';else td.dataset.label=headers[i];td.textContent=v;tr.append(td)});document.getElementById(id).append(tr)}}
rows('scanRows',data.scan,['Роль','Серии / покрытие','Задача и ограничения']);
for(const text of data.checks){const label=document.createElement('label'),c=document.createElement('input');c.type='checkbox';label.append(c,document.createTextNode(text));$('#checklist').append(label)}
for(const[title,text]of data.reports){const card=document.createElement('article');card.className='card';const h=document.createElement('h3'),p=document.createElement('p'),b=document.createElement('button');h.textContent=title;p.textContent=text;p.className='reportText';b.type='button';b.className='copy';b.textContent='Копировать';b.onclick=async()=>{try{await navigator.clipboard.writeText(text);$('#copyStatus').textContent='Скопировано';$('#copyFallback').hidden=true;$('#fallbackLabel').hidden=true;}catch{$('#copyFallback').value=text;$('#copyFallback').hidden=false;$('#fallbackLabel').hidden=false;$('#copyFallback').focus();$('#copyFallback').select();$('#copyStatus').textContent='Выделено для ручного копирования';}};card.append(h,p,b);$('#reportCards').append(card)}

const origin=new URLSearchParams(location.search).get('from')==='spine'?'spine':'pelvis';$('#originBack').href='region.html?area='+origin;$('#originBack').textContent=origin==='spine'?'‹ Позвоночник':'‹ Малый таз';$('#marrowLink').href='bone-marrow.html?from='+origin;
