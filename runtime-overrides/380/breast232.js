import {cases} from './breast-quick.js';
import {categoryExamples} from './breast-birads-examples.js';
import {data} from './breast-mri-data.js';
import {classifyKinetics} from './breast232-math.js';
const $=s=>document.querySelector(s),tabs=[...document.querySelectorAll('[data-tab]')];
function tab(id,focus=false){for(const b of tabs){const on=b.dataset.tab===id;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;$('#'+b.dataset.tab).hidden=!on;if(on&&focus)b.focus()}}
for(const b of tabs){b.onclick=()=>{tab(b.dataset.tab);if(b.dataset.tab==='patterns')$('#patterns').scrollIntoView({block:'start'})};b.onkeydown=e=>{let i=tabs.indexOf(b);if(e.key==='ArrowRight')i=(i+1)%tabs.length;else if(e.key==='ArrowLeft')i=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();tab(tabs[i].dataset.tab,true)}}
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const txt=(t,x,y,size=21,color='#dbe8ed',anchor='middle')=>`<text x="${x}" y="${y}" font-family="sans-serif" font-size="${size}" text-anchor="${anchor}" fill="${color}">${esc(t)}</text>`;
const circle=(x,y,r,fill,stroke='none',w=1)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const path=(d,fill,stroke='none',w=1)=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
function svg(content,label,w=560,h=450){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}"><rect width="${w}" height="${h}" rx="20" fill="#0c1821"/>${content}</svg>`}
function breast(){return path('M105 75 L105 370','#233d4b','#87a8b6',8)+path('M110 85 C235 62 348 95 412 180 L463 216 L473 230 L453 241 L417 263 C347 354 234 383 110 361Z','#284a50','#8cc6c0',3)+path('M150 124 Q270 101 369 197 M155 319 Q275 352 369 257 M153 220 L380 229','none','#527d7e',2)+circle(450,230,9,'#dda996')}
function nmeDiagram(){
 const cells=[[50,110,16],[84,89,22],[120,112,18],[160,86,12],[177,124,24],[77,154,20],[117,157,15],[146,178,13],[209,160,10]];
 let drawing=path('M280 18V251','none','#39505d',2);
 for(const ring of [false,true]){
  const x=ring?280:0;
  drawing+=txt(ring?'Clustered-ring':'Clumped',x+140,38,27);
  cells.forEach(([cx,cy,r],i)=>{
   const w=ring?5:1;
   drawing+=`<ellipse cx="${cx+x+10}" cy="${cy}" rx="${r}" ry="${r*(i % 2 ? .82 : 1.09)}" transform="rotate(${i*29} ${cx+x+10} ${cy})" fill="${ring?'none':'#ffd49b'}" stroke="#ffd49b" stroke-width="${w}"/>`;
  });
  drawing+=txt(ring?'Яркий ободок':'Яркая глыбка',x+140,226,24,'#ffd49b');
 }
 return svg(drawing,'Слева глыбки усиления, справа тонкие кольца с тёмными центрами',560,256);
}

function nmeExamples(show){
 let panel=$('#nmeExamples');
 if(!show){panel?.remove();return}
 if(panel)return;
 panel=document.createElement('section');
 panel.id='nmeExamples';
 panel.innerHTML=`<div class="nmePair">
 <a href="breast-real.html?quickPhoto=1#clumped-ilc"><strong>Clumped</strong>
 <span><img src="breast-real/clumped-ilc-sub.webp" alt="Аксиальная T1-субтракция, дольковая карцинома" style="transform:scale(4.2);transform-origin:69% 46%"></span>Сливающиеся глыбки разного размера</a>
 <a href="breast-real.html?quickPhoto=1#segmental-dcis"><strong>Clustered-ring</strong>
 <span><img src="breast-real/segmental-dcis-post.webp" alt="Сагиттальная T1 с подавлением жира после контрастирования, DCIS" style="transform:scale(3.45);transform-origin:46% 63%"></span>Мелкие кольца рядом с глыбками</a>
 </div><p class="hint">Нажмите на снимок для увеличения и разбора. Слева аксиальная субтракция, справа сагиттальная T1 FS после контрастирования. Справа оба рисунка сочетаются.</p>
 <details><summary>Ещё две субтракции · UCLA ↗</summary>
 <p>Yu и Chalfant, UCLA Health · открываются в интернете</p>
 <p><a href="https://www.uclahealth.org/sites/default/files/styles/max_width_016000_640/public/images/MRI_NME_fig3.jpg?itok=yVUJh_gP">Рис. 3 · Clumped, линейное NME ↗</a></p>
 <p><a href="https://www.uclahealth.org/sites/default/files/styles/max_width_016000_640/public/images/MRI_NME_fig2.jpg?itok=E6wSYrFc">Рис. 2 · Clustered-ring, сегментарное NME ↗</a></p></details>`;
 $('#patternFigure').after(panel);
}

function pattern(c){
 if(c.id==='rings')return nmeDiagram();
 let s=breast(),label='Схема локализации и морфологии',extra='';const orange='#efab88',yellow='#e3c884',purple='#9e8bbf';
 if(c.id==='bpe'){for(let i=0;i<32;i++){const x=155+(i%8)*27,y=145+Math.floor(i/8)*45;s+=circle(x,y,5+(i%3)*2,orange)}label='BPE: распределённое усиление';extra='Оценить уровень и симметрию'}
 if(c.id==='cyst'){s+=circle(280,220,56,'#62aabd','#b6dbe5',2)+circle(280,220,60,'none',orange,3);label='Киста: содержимое без усиления';extra='Тонкий гладкий край допустим'}
 if(c.id==='fibro'){s+=`<ellipse cx="278" cy="224" rx="78" ry="48" fill="${purple}" stroke="${orange}" stroke-width="4"/>`+path('M237 192 Q258 226 241 255 M295 179 Q279 224 305 266','none','#17232d',7);label='Узел: овал и тёмные перегородки';extra='Совокупность признаков, не один T2'}
 if(c.id==='fat'){s+=circle(280,220,64,yellow,orange,4)+path('M247 197 Q285 182 316 220 M245 248 Q278 231 316 246','none','#a88d60',3);label='Макроскопический жир';extra='Подтвердить подавление на FS'}
 if(['mass','extent','response'].includes(c.id)){
  s+=path('M240 164 L263 180 L294 159 L310 187 L344 204 L324 230 L341 264 L301 271 L283 297 L262 269 L224 278 L223 242 L205 219 L228 199Z',purple,orange,5);
  for(let i=0;i<12;i++){const a=i*Math.PI/6,x=278+Math.cos(a)*78,y=226+Math.sin(a)*68;s+=path(`M${x} ${y} L${278+Math.cos(a)*96} ${226+Math.sin(a)*86}`,'none',orange,2)}
  if(c.id==='extent'){s+=circle(377,182,17,purple,orange,3)+path('M345 170 L365 170','none',yellow,2);label='Индексный рак и отдельная находка';extra='Расстояние и влияние на тактику'}
  else if(c.id==='response'){s+=path('M262 203 L273 215 L285 203','none','#aef3d9',6);label='Остаточное усиление и клипса';extra='МР-ответ не равен pCR'}
  else{label='Неправильный узел / спикулы';extra='Морфология + DCE + клиника'}
 }
 if(['linear','segment'].includes(c.id)){
  if(c.id==='segment')s+=path('M436 228 L178 126 Q153 225 184 325Z','#a8796855',orange,2);
  if(c.id==='linear')s+=path('M425 232 L344 223 L288 186 M344 223 L282 249 L226 259','none',orange,10);
  else for(let i=0;i<18;i++){const x=185+(i%6)*35,y=165+Math.floor(i/6)*58+(i%2)*7;if(c.id==='segment'&&Math.abs(y-228)>(436-x)/258*100-12)continue;s+=circle(x,y,8+(i%3)*3,orange,orange,1)}
  label=c.id==='segment'?'Сегментарное NME: вершина к соску':'Линейное / ветвящееся NME';extra='Распределение и рисунок — отдельно';
 }
 if(c.id==='duct'){s+=path('M429 230 L345 229 L279 201','none',yellow,18)+circle(351,229,15,purple,orange,5);label='Содержимое протока и солидный узел';extra='T1 до контраста + субтракция'}
 if(c.id==='nodes'){s+=`<ellipse cx="235" cy="207" rx="56" ry="32" fill="${purple}" stroke="${orange}" stroke-width="3"/>`+path('M209 202 Q241 179 256 210 Q238 225 213 214Z',yellow)+circle(358,254,41,purple,orange,6);label='Узлы: морфология, кора и ворота';extra='Положения узлов здесь условные'}
 if(c.id==='infection'){s+=circle(280,220,97,'#a084bd44')+circle(280,220,56,'#62aabd',orange,12);label='Полость, стенка и перифокальный отёк';extra='Гной может ограничивать диффузию'}
 if(c.id==='postop'){s+=circle(280,220,66,'#62aabd',orange,3)+path('M160 284 L361 165','none','#c5b3ca',4)+circle(330,180,17,purple,orange,5);label='Послеоперационная зона';extra='Новый узловой компонент — оценить'}
 return svg(txt(label,280,37,21)+s+txt(extra,280,415,19,'#9adfce'),c.label)}
function implant(c){let s=`<ellipse cx="280" cy="226" rx="191" ry="142" fill="#213d49" stroke="#71c9bb" stroke-width="5"/><ellipse cx="280" cy="226" rx="169" ry="122" fill="#647b95" stroke="#d0dfe3" stroke-width="4"/>`;
 if(c.id==='folds')s+=path('M127 182 Q221 237 130 267 M426 185 Q360 237 428 264','none','#14242f',7);
 if(c.id==='intra'){for(let i=0;i<4;i++)s+=path(`M150 ${172+i*32} Q220 ${120+i*40} 283 ${195+i*23} Q335 ${247+i*12} 406 ${180+i*32}`,'none','#14242f',7)}
 if(c.id==='extra'){s+=path('M434 199 L470 179 Q515 176 510 220 Q500 248 458 244Z','#95add0','#bbd1e3',3)+circle(480,286,17,'#95add0')+circle(508,265,10,'#95add0')}
 if(c.id==='seroma'){s+=`<ellipse cx="280" cy="226" rx="183" ry="134" fill="none" stroke="#62c7e0" stroke-width="14"/><ellipse cx="280" cy="226" rx="169" ry="122" fill="#647b95" stroke="#d0dfe3" stroke-width="4"/>`+circle(389,126,31,'#b595bc','#efab88',5)}
 return svg(txt(c.label,280,38,22)+s+txt('Оболочка ≠ фиброзная капсула',280,417,19,'#9adfce'),c.label)}
function clock(){let s=txt('Вид спереди · сторона пациента',280,35,21);for(const [x,title]of [[150,'ПРАВАЯ · R'],[410,'ЛЕВАЯ · L']]){s+=circle(x,210,100,'#284a50','#86c6c0',3)+circle(x,210,12,'#dda996')+path(`M${x-83} 210 L${x+83} 210 M${x} 127 L${x} 293`,'none','#648e91',2)+txt(title,x,80,20)+txt('12',x,106,20)+txt('6',x,334,20)+txt('9',x-116,216,20)+txt('3',x+116,216,20)}s+=txt('Медиально: R 3 ч · L 9 ч',280,386,20,'#9adfce');return svg(s,'Часы правой и левой железы',560,420)}
function graph(v){if(!v.valid)return svg(txt('Проверьте исходные данные',280,145,23),'Ошибка расчёта',560,270);const vals=[Number($('#s0').value),Number($('#se').value),Number($('#sl').value)],max=Math.max(...vals)*1.15,pts=vals.map((v,i)=>[90+i*190,215-v/max*170]);let s=path('M65 40 L65 220 L510 220','none','#637d8d',2)+txt('Сигнал ROI',110,27,17);s+=path('M'+pts.map(p=>p.join(' ')).join(' L'),'none','#75dfc4',5);for(let i=0;i<3;i++)s+=circle(...pts[i],6,'#f3b998')+txt(['До','Ранняя','Поздняя'][i],pts[i][0],252,18);return svg(s,'Кривая сигнала: '+v.delayed,560,275)}
let selected=data.patterns[0],group='Все',selectedImplant=data.implants[0];
function select(c){clinicalLink(c.id,"caseTitle");selected=c;$('#caseGroup').textContent=c.group;$('#caseTitle').textContent=c.label;for(const k of ['look','key','trap'])$('#'+k).textContent=c[k];$('#patternFigure').innerHTML=pattern(c);nmeExamples(c.id==='rings');$('#reportCase').textContent=c.label;$('#selectedReport').textContent=c.report;for(const b of document.querySelectorAll('[data-case]'))b.setAttribute('aria-pressed',String(b.dataset.case===c.id))}
function choices(){const q=$('#search').value.toLowerCase().replace(/ё/g,'е');const found=data.patterns.filter(c=>(group==='Все'||group===c.group)&&Object.values(c).join(' ').toLowerCase().replace(/ё/g,'е').includes(q));$('#empty').hidden=found.length>0;$('#choices').replaceChildren(...found.map(c=>{const b=document.createElement('button');b.type='button';b.dataset.case=c.id;b.textContent=c.label;b.setAttribute('aria-pressed',String(c.id===selected.id));b.onclick=()=>{select(c);$('#caseTitle').scrollIntoView({block:'start'})};return b}))}
for(const g of ['Все',...new Set(data.patterns.map(c=>c.group))]){const b=document.createElement('button');b.type='button';b.textContent=g;b.setAttribute('aria-pressed',String(g===group));b.onclick=()=>{group=g;for(const n of $('#groups').children)n.setAttribute('aria-pressed',String(n===b));choices()};$('#groups').append(b)}$('#search').oninput=choices;
function categoryDiagram(key, title) {
 const orange = '#efab88', purple = '#9e8bbf', cyan = '#93eadb';
 const oval = '<ellipse cx="275" cy="224" rx="65" ry="40" fill="#9e8bbf" stroke="#efab88" stroke-width="4"/>';
 const irregular = 'M218 212L239 182 266 188 292 170 308 193 335 198 322 220 337 242 310 251 290 277 270 259 244 269 238 246 213 236Z';
 const spicules = 'M243 188L222 163 M290 177L301 146 M328 205L364 195 M319 247L350 269 M289 268L297 300 M239 248L206 274 M217 224L186 222';
 const segment = 'M405 225L253 146Q220 215 250 299Z';
 const rings = [[265,177],[250,212],[266,246],[282,269],[295,202],[305,235],[327,218],[350,228]]
   .map(([x,y])=>circle(x,y,9,'none',orange,4)).join('');
 const dotted = (points, color) => points.map(([x,y])=>circle(x,y,4,color)).join('');
 const pictures = {
  motion: path('M185 165Q290 120 365 205','none',orange,9)+path('M173 178Q278 133 353 218','none','#0b1520',9),
  interrupted: oval+path('M204 285H346','none',cyan,2)+txt('Постконтрастных фаз нет',275,315,18,cyan),
  normal: '',
  'simple-cyst': circle(280,220,53,'#62aabd','#b6dbe5',3),
  oval,
  indistinct: oval+path('M317 191Q341 206 340 226','none','#bd9182',9)+path('M325 185Q351 203 350 225','none','#8c7774',3),
  irregular: path(irregular,purple,orange,4)+path('M249 220L277 199 300 219 283 245Z','#e1ad91'),
  linear: path('M405 224L343 224 298 198 M343 224L298 243 246 249','none',orange,5)+dotted([[324,212],[307,203],[290,194],[280,248],[257,251],[358,224]],orange),
  rim: path(irregular,'#4a8799',orange,12),
  'segment-rings': path(segment,'#a8796833',orange,2)+rings,
  retraction: path(irregular,purple,orange,4)+path(spicules,'none',orange,3)+path('M301 112L290 137 277 113','none','#0c1821',9)+path('M291 145L288 174','none',orange,3),
  'mass-segment': path('M438 224L311 161L304 284Z','#a8796833',orange,2)+[[346,199],[347,247],[367,211],[369,234],[394,224]].map(([x,y])=>circle(x,y,7,'none',orange,3)).join('')+path(irregular,purple,orange,4)+path(spicules,'none',orange,3),
  clip: path('M265 205L285 225 265 245 M286 205L266 225 286 245','none',cyan,6),
 };
 if (key==='bpe') {
  const tissue = breast()+dotted([[155,166],[190,188],[227,142],[263,175],[284,206],[200,241],[234,262],[305,277],[330,214],[350,245]],orange);
  return svg('<g transform="translate(13 20) scale(.56)">'+tissue+'</g>'
    +'<g transform="translate(547 20) scale(-.56 .56)">'+tissue+'</g>',title,560,285);
 }
 if (['fat','fibro','mass'].includes(key)) return pattern({id:key,label:title});
 if (!Object.hasOwn(pictures,key)) throw new Error('Unknown BI-RADS diagram: '+key);
 return svg(breast()+pictures[key],title,560,425);
}

function renderCategoryExamples(category) {
 const root = $('#categoryExamples');
 root.replaceChildren(...categoryExamples[category].map(([title,key,signal,contrast,reason])=>{
  const card = document.createElement('section');
  card.className = 'biradsExample';
  const heading = document.createElement('h4');
  heading.textContent = title;
  const figure = document.createElement('figure');
  figure.innerHTML = categoryDiagram(key,title);
  const rows = document.createElement('dl');
  for (const [label,value] of [['Сигнал до контраста',signal],['Усиление',contrast],['Почему эта категория',reason]]) {
   const term = document.createElement('dt');
   const text = document.createElement('dd');
   term.textContent = label;
   text.textContent = value;
   rows.append(term,text);
  }
  card.append(heading,figure,rows);
  return card;
 }));
}

function selectCategory(c){$('#categoryBadge').textContent=c[0];$('#categoryBadge').dataset.value=c[0];$('#categoryTitle').textContent='BI-RADS '+c[0]+' · '+c[1];$('#categoryRisk').textContent=c[2];$('#categoryText').textContent=c[3];renderCategoryExamples(c[0]);for(const b of document.querySelectorAll('button[data-category]'))b.setAttribute('aria-pressed',String(b.dataset.category===c[0]))}
for(const c of data.categories){const b=document.createElement('button');b.type='button';b.dataset.category=c[0];b.textContent=c[0];b.onclick=()=>selectCategory(c);$('#categoryChoices').append(b)}
function selectImplant(c){clinicalLink(c.id,"implantTitle");selectedImplant=c;$('#implantTitle').textContent=c.label;for(const [id,key]of [['implantLook','look'],['implantKey','key'],['implantTrap','trap']])$('#'+id).textContent=c[key];$('#implantFigure').innerHTML=implant(c);for(const b of document.querySelectorAll('[data-implant]'))b.setAttribute('aria-pressed',String(b.dataset.implant===c.id))}
for(const c of data.implants){const b=document.createElement('button');b.type='button';b.dataset.implant=c.id;b.textContent=c.label;b.onclick=()=>selectImplant(c);$('#implantChoices').append(b)}
function cards(target,items,copy=false){for(const [title,text]of items){const a=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p');a.className='card';h.textContent=title;p.textContent=text;if(copy)p.className='reportText';a.append(h,p);if(copy){const b=document.createElement('button');b.type='button';b.textContent='Копировать';b.onclick=()=>copyText(text);a.append(b)}$(target).append(a)}}
async function copyText(text){try{await navigator.clipboard.writeText(text);$('#copyStatus').textContent='Скопировано';$('#fallback').hidden=true;$('#fallbackLabel').hidden=true}catch{$('#fallback').value=text;$('#fallback').hidden=false;$('#fallbackLabel').hidden=false;$('#fallback').focus();$('#fallback').select();$('#copyStatus').textContent='Выделено для ручного копирования'}}
cards('#lexiconCards',data.lexicon);cards('#reportCards',data.reports,true);$('#copySelected').onclick=()=>copyText(selected.report);
for(const row of data.scan){const tr=document.createElement('tr');row.forEach((t,i)=>{const td=document.createElement(i?'td':'th');if(!i)td.scope='row';td.textContent=t;tr.append(td)});$('#scanRows').append(tr)}
for(const t of ['Показание, сравнение и качество: не скрыты ли ограничения?','Количество фиброгландулярной ткани и фоновое паренхиматозное усиление описаны раздельно.','Каждый узел и участок контрастного усиления без объёмного образования локализованы и измерены. Описаны морфология и динамика.','DWI / ADC и кинетика сопоставлены с морфологией, без автоматического диагноза.','Соски, кожа, мышцы и грудная стенка оценены раздельно.','Узлы, импланты, послеоперационные зоны проверены.','Известный рак и дополнительные находки имеют понятные категории и рекомендации.','Подозрительная MRI-only находка имеет маршрут верификации.']){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';l.append(c,document.createTextNode(t));$('#checks').append(l)}
for(const [title,url]of data.sources){const li=document.createElement('li'),a=document.createElement('a');a.href=url;a.textContent=title;li.append(a);$('#sources').append(li)}
function kinetics(){const r=classifyKinetics(...['s0','se','sl'].map(id=>$('#'+id).value.trim()===''?NaN:Number($('#'+id).value)));$('#kineticGraph').innerHTML=graph(r);$('#kineticResult').textContent=r.valid?`Раннее усиление: ${r.early.toFixed(1)}% — ${r.initial}. Позднее изменение: ${r.late.toFixed(1)}% — ${r.delayed}.`:r.message;$('#kineticResult').dataset.valid=String(r.valid)}
for(const id of ['s0','se','sl'])$('#'+id).oninput=kinetics;
function zoom(title,html){$('#zoomTitle').textContent=title;$('#zoomFigure').innerHTML=html;$('#zoom').showModal()}
$('#patternFigure').onclick=()=>zoom(selected.label,pattern(selected));$('#implantFigure').onclick=()=>zoom(selectedImplant.label,implant(selectedImplant));$('#closeZoom').onclick=()=>$('#zoom').close();$('#zoom').addEventListener('click',e=>{if(e.target!==$('#zoom'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()});
$('#clockFigure').innerHTML=clock();choices();select(selected);selectImplant(selectedImplant);selectCategory(data.categories[0]);kinetics();
function openReferenceTab() {
 const id = location.hash.slice(1);
 if(id==='nmeExamples'){
  tab('patterns');
  select(data.patterns.find(c=>c.id==='rings'));
  requestAnimationFrame(()=>$('#caseTitle').scrollIntoView({block:'start'}));
  return;
 }
 if(id==='breastClock'){
  tab('lexicon');
  const reveal=()=>{
   if(location.hash==='#breastClock'&&!$('#lexicon').hidden)
    $('#breastClock').scrollIntoView({block:'center',behavior:'instant'});
  };
  requestAnimationFrame(reveal);
  if(document.readyState!=='complete')window.addEventListener('load',()=>requestAnimationFrame(reveal),{once:true});
  return;
 }
 if (tabs.some(button => button.dataset.tab === id)) tab(id);
 if(id==='birads'){
  const score=new URLSearchParams(location.search).get('birads');
  const row=data.categories.find(c=>c[0]===score);
  if(row)selectCategory(row);
 }
}
tab('patterns');
openReferenceTab();
window.addEventListener('hashchange', openReferenceTab);

function clinicalLink(key,heading){
 const target=heading==='implantTitle'
  ? {folds:'implant-folds',intra:'implant-intracapsular',extra:'implant-extracapsular',seroma:'implant-seroma'}[key]
  : {bpe:'levels',fibro:'fibroadenoma',fat:'fat-necrosis',mass:'invasive-mass',linear:'linear-idc',segment:'segmental-dcis',duct:'papilloma',nodes:'nodes',infection:'abscess',postop:'scar',extent:'extent',response:'partial'}[key];
 const title=$('#'+heading);
 let a=title.nextElementSibling;
 if(!a.matches('.bClinical')){a=document.createElement('a');a.className='bClinical';title.after(a)}
 if(key==='rings'){a.textContent='Сравнить два МР-примера ↓';a.href='#nmeExamples';return}
 if(!target){
  a.textContent=key==='cyst'?'Практикум BI-RADS':'По теме · немассовое усиление';
  a.href=key==='cyst'?'breast-birads.html':'breast-real.html#nme';
 }else{
  a.textContent='МР-пример · '+cases[target].title;
  a.href=cases[target].url;
 }
}
