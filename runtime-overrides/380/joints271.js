import {appendPelvicDiagram} from './pelvic-case-diagrams.js';
import {getScopeData} from './joints271-data.js';
const s=getScopeData(document.body.dataset.scope271),root=document.querySelector('#local271');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const photo=(file,label)=>`<figure><button class="photo269" data-image271="${esc(file)}" data-label271="${esc(label)}" aria-label="Увеличить: ${esc(label)}"><img src="${esc(file)}" loading="lazy" alt="${esc(label)}"></button><figcaption>${esc(label)} · нажмите для увеличения</figcaption></figure>`;
if(s){
 const wristNerves = document.body.dataset.scope271 === 'wrist-nerves';
 const compare=s.kind==='sif'?`<section class="sif269" id="compare271"><h2>На PD FS: линия или зона?</h2><div class="compareImages269"><article><h3>SIFK: линия</h3>${photo('stress269/knee-fig4-a.png','SIFK · корональная PD FS · Ochi, рис. 4a')}<p>Тонкая тёмная линия на фоне яркого отёка. Оцените ткань между линией и суставной поверхностью.</p></article><article><h3>Подозрение SIF-ON: зона</h3>${photo('sif271/knee-fig5-a.png','Широкая субхондральная зона · корональная PD FS · Ochi, рис. 5a')}<p>Тёмная зона непосредственно под пластинкой. Авторы описывают SIFK; этот признак требует оценки вторичного ON.</p></article></div><p class="hint">Разные пациенты. Оба кадра — подлинные PD FS, CC BY 4.0. Одна тёмная линия не доказывает некроз.</p><div class="measure269"><strong>SIF-ON не всегда выглядит одинаково</strong><p>В начале поверхность может быть сохранена. На PD FS и T2 FS ищите низкосигнальную субхондральную зону на фоне отёка. Позже возможны яркая жидкостная щель, кисты, дефект и коллапс.</p><p>Измеряйте зону, а не весь отёк. Толщина &gt;4 мм или длина &gt;14 мм — прогностические ориентиры из исследований на T2-взвешенных изображениях; это не обязательные критерии диагноза и не отдельные валидированные пороги для любой PD FS. Зона 2–4 мм требует оценки динамики. На опубликованных картинках без DICOM измерения не выполняются.</p></div><p><strong>Описание:</strong> кость и поверхность → линия → размеры субхондральной зоны → сохранность контура / депрессия → мениск, корень, экструзия и хрящ.</p></section>`:'';
 root.innerHTML=`<nav class="quick269"><a href="#topics271">Краткие признаки →</a>${s.gallery.length?'<a href="#photos271">Реальные снимки →</a>':''}${s.kind==='sif'?'<a href="#compare271">Сравнение на PD FS →</a>':''}</nav>${compare}${s.gallery.length?`<section id="photos271"><h2>Реальные МР-снимки</h2><p class="hint">Опубликованные учебные примеры. Каждая последовательность и срок подписаны; оригинальные стрелки сохранены.</p><div id="filters271" class="filters269"><button data-filter271="all" aria-pressed="true">Все</button><button data-filter271="pd" aria-pressed="false">С PD FS</button>${s.kind==='sif'?'<button data-filter271="on" aria-pressed="false">SIF-ON / подозрение</button>':''}</div><p id="count271" role="status"></p>${s.gallery.map(c=>`<article class="case269" id="case271-${c.id}" data-case271="${c.id}"><h3>${esc(c.title)}</h3><div class="frames269">${c.frames.map(f=>photo(f.file,c.title+' · '+f.label)).join('')}</div><p><strong>Признак.</strong> ${esc(c.sign)}</p><p class="trap269"><strong>Ловушка.</strong> ${esc(c.trap)}</p><p class="context269">${esc(c.context)}</p><a class="source269" href="${esc(c.original)}" target="_blank" rel="noopener">Исходная иллюстрация ↗</a></article>`).join('')}</section>`:''}<section id="topics271"><h2>Краткие признаки и описание</h2>${s.cards.map(c=>`<article class="case269"${s.kind==='nerve'?` id="topic271-${esc(c.id)}"`:''}><h3>${esc(c.label||c.title)}</h3>${c.site?`<p><strong>Где искать.</strong> ${esc(c.site)}</p>`:''}<p><strong>МР-признаки.</strong> ${esc(c.signs)}</p>${c.muscles||c.check?`<p><strong>Что проверить.</strong> ${esc(c.muscles||c.check)}</p>`:''}<p class="trap269">${esc(c.pitfall||c.trap)}</p>${c.report?`<button type="button" data-example271="${esc(c.id)}">Примеры раздела</button>`:''}</article>`).join('')}</section><footer><details><summary>Источники и общий справочник</summary><p>Редакция 30.10.2026. Снимки доступны офлайн; отдельные кадры не заменяют полное исследование. Независимая клиническая проверка не выполнена.</p><ul>${s.sources.map(([t,u])=>wristNerves ? `<li>${esc(t)}</li>` : `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a></li>`).join('')}</ul>${s.kind==='sif'?'<p>Дополнительные снимки: Ochi et al., 2022, рис. 5–6; Malghem et al., 2023, рис. 15 и 18. CC BY 4.0. Оригиналы и координаты выделения панелей: sif271/sources.json и panels.json.</p>':''}<a href="${esc(s.reference)}">Общий справочник по всем локализациям →</a></details></footer>`;
 const count=document.querySelector('#count271');
 if (document.body.dataset.scope271 === 'pelvis-stress') {
  for (const c of s.gallery) {
   const article = document.getElementById('case271-'+c.id);
   if(appendPelvicDiagram(article,'fracture',c.id))article.querySelector('.frames269').after(article.lastElementChild);
  }
 }
 function filter(key){let shown=[];for(const c of s.gallery){const on=key==='all'||key==='pd'&&c.frames.some(f=>f.label.includes('PD FS'))||key==='on'&&['pd-zone','pd-progression','early-on','on-evolution','sif-on'].includes(c.id);document.querySelector('#case271-'+c.id).hidden=!on;if(on)shown.push(c);}if(count)count.textContent=shown.length+' примеров · '+shown.reduce((n,c)=>n+c.frames.length,0)+' МР-кадров';document.querySelectorAll('[data-filter271]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter271===key)));}
 filter('all');document.querySelectorAll('[data-filter271]').forEach(b=>b.onclick=()=>filter(b.dataset.filter271));
 const dialog=document.querySelector('#zoom269'),img=document.querySelector('#zoomImage269'),range=document.querySelector('#scale269');let opener;
 function scale(){img.style.width=range.value+'%';document.querySelector('#scaleValue269').textContent=range.value+'%';}range.oninput=scale;
 document.addEventListener('click',async e=>{const b=e.target.closest('[data-image271]');if(b){opener=b;img.src=b.dataset.image271;img.alt=b.dataset.label271;document.querySelector('#zoomTitle269').textContent=b.dataset.label271;range.value=100;scale();dialog.showModal();}});
 const section=document.body.dataset.scope271;
 const keys={'elbow-nerves':{cubital:'ulnar',pronator:'v221-pron',pin:'pin'},
  'wrist-nerves':{carpal:'median',guyon:'v22-119'},'foot-nerves':{morton:'morton',tarsal:'tars'},
  'hip-stress':{neck:'neckfx','hip-sif':'v22-84'},'pelvis-stress':{sacrum:'sacrum'},
  'foot-stress':{reaction:'v22-91',foot:'footstress'},'spine-stress':{reaction:'v22-63'}};
 for(const button of root.querySelectorAll('[data-example271]')){
  const id=keys[section]?.[button.dataset.example271];
  if(!id){button.remove();continue}
  button.textContent='Пример описания и заключения';
  button.onclick=async()=>{
   const {openForms,pageExamples}=await import('./report-forms18.js');
   openForms(pageExamples(section),button,id);
  };
 }
 document.querySelector('#close269').onclick=()=>dialog.close();dialog.addEventListener('close',()=>opener?.focus());
 if (wristNerves) {
  for (const [topic,example] of [['carpal','carpal-tunnel'],['guyon','guyon-canal']]) {
   const link = document.createElement('a');
   link.href = 'wrist-clinical.html#'+example;
   link.textContent = 'Сравнить МР-срезы нормы и компрессии →';
   document.getElementById('topic271-'+topic)?.append(link);
  }
 }
 if (s.kind==='nerve' && location.hash.startsWith('#topic271-')) {
  window.addEventListener('pageshow', () => {
   requestAnimationFrame(() => {
    const topic = document.getElementById(location.hash.slice(1));
    if (!topic) return;
    topic.style.scrollMarginTop = '4rem';
    topic.scrollIntoView({behavior:'instant',block:'start'});
   });
  }, {once:true});
 }
 const id=new URLSearchParams(location.search).get('case271');if(s.gallery.some(c=>c.id===id))requestAnimationFrame(()=>document.querySelector('#case271-'+id).scrollIntoView());
}
