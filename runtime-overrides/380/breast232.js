import {lesson425} from './case-pairs423.js';
import {bindViewer221} from './report-forms18.js';
import {chart,entry,topicFor,openNme} from './breast-atlas.js';
function compareAt(id,key){
 const h=document.getElementById(id);
 h.parentNode.querySelector('.breastAtlasEntry')?.remove();
 entry(h.nextElementSibling?.matches('.bClinical')?h.nextElementSibling:h,key);
}
import {cases,biCases} from './breast-quick.js';
import {exampleLinks} from './breast-birads-gallery.js';
import {categoryExamples} from './breast-birads-examples.js';
import {data} from './breast-mri-data.js';
import {classifyKinetics} from './breast232-math.js';
const $=s=>document.querySelector(s),tabs=[...document.querySelectorAll('[data-tab]')];
function tab(id,focus=false){for(const b of tabs){const on=b.dataset.tab===id;b.setAttribute('aria-selected',String(on));b.tabIndex=on?0:-1;$('#'+b.dataset.tab).hidden=!on;if(on&&focus)b.focus()}}
for(const b of tabs){b.onclick=()=>{tab(b.dataset.tab);if(b.dataset.tab==='birads')revealCategory();if(b.dataset.tab==='patterns')$('#patterns').scrollIntoView({block:'start'})};b.onkeydown=e=>{let i=tabs.indexOf(b);if(e.key==='ArrowRight')i=(i+1)%tabs.length;else if(e.key==='ArrowLeft')i=(i+tabs.length-1)%tabs.length;else if(e.key==='Home')i=0;else if(e.key==='End')i=tabs.length-1;else return;e.preventDefault();tab(tabs[i].dataset.tab,true)}}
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
 <button type="button"><strong>Clumped</strong>
 <span><img src="breast-evidence/pmc4841862-2.jpg" alt="Глыбки усиления на субтракции B" style="transform:scale(4.4);transform-origin:85% 34%"></span>Яркие глыбки</button>
 <button type="button"><strong>Clustered-ring</strong>
 <span><img src="breast-evidence/pmc4841862-3.jpg" alt="Мелкие кольца на субтракции B" style="transform:scale(4.8);transform-origin:52% 46%"></span>Тёмные центры</button>
 </div><p class="hint">Два случая DCIS · аксиальные субтракции. Нажмите для просмотра всей иллюстрации. Справа сравните соседние срезы B и C.</p>
 <button type="button" style="width:100%">Кольца · увеличенный фрагмент</button>
 <small>Cho и соавт. · рис. 2 и 3 · CC BY-NC 4.0</small>`;
 panel.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>openNme(i));
 $('#patternFigure').after(panel);
}

function pattern(c){
 if(!c.category&&['nodes','extent','response','duct','postop','bpe','segment','linear','mass','infection'].includes(c.id))return chart(topicFor(c.id));
 if(c.id==='rings')return nmeDiagram();
 let s=breast(),label='Схема локализации и морфологии',extra='';const orange='#efab88',yellow='#e3c884',purple='#9e8bbf';
 if(c.id==='cyst'){s+=circle(280,220,56,'#62aabd','#b6dbe5',2)+circle(280,220,60,'none',orange,3);label='Киста: содержимое без усиления';extra='Тонкий гладкий край допустим'}
 if(c.id==='fibro'){s+=`<ellipse cx="278" cy="224" rx="78" ry="48" fill="${purple}" stroke="${orange}" stroke-width="4"/>`+path('M237 192 Q258 226 241 255 M295 179 Q279 224 305 266','none','#17232d',7);label='Узел: овал и тёмные перегородки';extra='Совокупность признаков, не один T2'}
 if(c.id==='fat'){s+=circle(280,220,64,yellow,orange,4)+path('M247 197 Q285 182 316 220 M245 248 Q278 231 316 246','none','#a88d60',3);label='Макроскопический жир';extra='Подтвердить подавление на FS'}
 if(c.id==='mass'){
  s+=path('M240 164 L263 180 L294 159 L310 187 L344 204 L324 230 L341 264 L301 271 L283 297 L262 269 L224 278 L223 242 L205 219 L228 199Z',purple,orange,5);
  for(let i=0;i<12;i++){const a=i*Math.PI/6,x=278+Math.cos(a)*78,y=226+Math.sin(a)*68;s+=path(`M${x} ${y} L${278+Math.cos(a)*96} ${226+Math.sin(a)*86}`,'none',orange,2)}
  label='Неправильный узел / спикулы';extra='Морфология + DCE + клиника';
 }
 return svg(txt(label,280,37,21)+s+txt(extra,280,415,19,'#9adfce'),c.label)}
function implant(){return chart('implant')}
function clock(){let s=txt('Вид спереди · сторона пациента',280,35,21);for(const [x,title]of [[150,'ПРАВАЯ · R'],[410,'ЛЕВАЯ · L']]){s+=circle(x,210,100,'#284a50','#86c6c0',3)+circle(x,210,12,'#dda996')+path(`M${x-83} 210 L${x+83} 210 M${x} 127 L${x} 293`,'none','#648e91',2)+txt(title,x,80,20)+txt('12',x,106,20)+txt('6',x,334,20)+txt('9',x-116,216,20)+txt('3',x+116,216,20)}s+=txt('Медиально: R 3 ч · L 9 ч',280,386,20,'#9adfce');return svg(s,'Часы правой и левой железы',560,420)}
function graph(v){if(!v.valid)return svg(txt('Проверьте исходные данные',280,145,23),'Ошибка расчёта',560,270);const vals=[Number($('#s0').value),Number($('#se').value),Number($('#sl').value)],max=Math.max(...vals)*1.15,pts=vals.map((v,i)=>[90+i*190,215-v/max*170]);let s=path('M65 40 L65 220 L510 220','none','#637d8d',2)+txt('Сигнал ROI',110,27,17);s+=path('M'+pts.map(p=>p.join(' ')).join(' L'),'none','#75dfc4',5);for(let i=0;i<3;i++)s+=circle(...pts[i],6,'#f3b998')+txt(['До','Ранняя','Поздняя'][i],pts[i][0],252,18);return svg(s,'Кривая сигнала: '+v.delayed,560,275)}
let selected=data.patterns[0],group='Все',selectedImplant=data.implants[0];
function select(c){clinicalLink(c.id,"caseTitle");compareAt('caseTitle',topicFor(c.id));selected=c;$('#caseGroup').textContent=c.group;$('#caseTitle').textContent=c.label;for(const k of ['look','key','trap'])$('#'+k).textContent=c[k];$('#patternFigure').innerHTML=pattern(c);nmeExamples(c.id==='rings');$('#reportCase').textContent=c.label;const sample=lesson425('breast',c.id,c.label);
 bindViewer221($('#caseTitle'),c.id,sample);
 const output=$('#selectedReport');
 output.style.whiteSpace='pre-line';
 output.textContent=sample?[sample.notice,'Описание',sample.description,'Заключение',sample.conclusion].join('\n'):c.report;
 for(const b of document.querySelectorAll('[data-case]'))b.setAttribute('aria-pressed',String(b.dataset.case===c.id))}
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
 if (['fat','fibro','mass'].includes(key)) return pattern({id:key,label:title,category:true});
 if (!Object.prototype.hasOwnProperty.call(pictures,key)) throw new Error('Unknown BI-RADS diagram: '+key);
 return svg(breast()+pictures[key],title,560,425);
}

function renderCategoryExamples(category) {
 const root = $('#categoryExamples');
 root.replaceChildren(...categoryExamples[category].map(([title,key,signal,contrast,reason],index)=>{
  const card = document.createElement('section');
  card.className = 'biradsExample';
  card.id='bi-scheme-'+index;card.style.scrollMarginTop='72px';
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

function revealCategory(){
 const choices=$('#categoryChoices');
 choices.style.scrollMarginTop='84px';
 choices.scrollIntoView({block:'start',behavior:'instant'});
}
$('#categoryTitle').setAttribute('aria-live','polite');
const realBI=document.createElement('div');
$('#categoryChoices').after(realBI);
function selectCategory(c){
 const badge=$('#categoryBadge');
 badge.categoryRows425=categoryExamples[c[0]].map(([title,key,signal,contrast,reason],index)=>({
  id:'bi425-'+c[0]+'-'+index,title:'BI-RADS '+c[0]+' · '+title,
  description:signal+' '+contrast,conclusion:'BI-RADS '+c[0]+'. '+reason,
  notice:'Учебный пример выбранной категории по схеме. Категория не рассчитывается автоматически.'
 }));
 const score=c[0],primary=biCases.find(item=>item.score===score[0]);
 realBI.replaceChildren();
 if(primary)exampleLinks(realBI,primary,score);
 $('#categoryBadge').textContent=c[0];$('#categoryBadge').dataset.value=c[0];$('#categoryTitle').textContent='BI-RADS '+c[0]+' · '+c[1];$('#categoryRisk').textContent=c[2];$('#categoryText').textContent=c[3];renderCategoryExamples(c[0]);for(const b of document.querySelectorAll('button[data-category]'))b.setAttribute('aria-pressed',String(b.dataset.category===c[0]))}
for(const c of data.categories){const b=document.createElement('button');b.type='button';b.dataset.category=c[0];b.textContent=c[0];b.onclick=()=>{
 selectCategory(c);
 revealCategory();
 const url=new URL(location.href);url.searchParams.delete('scheme');url.searchParams.set('birads',c[0]);url.hash='birads';
 history.replaceState(history.state,'',url);
 };$('#categoryChoices').append(b)}
function selectImplant(c){clinicalLink(c.id,"implantTitle");compareAt('implantTitle','implant');selectedImplant=c;$('#implantTitle').textContent=c.label;for(const [id,key]of [['implantLook','look'],['implantKey','key'],['implantTrap','trap']])$('#'+id).textContent=c[key];$('#implantFigure').innerHTML=implant(c);for(const b of document.querySelectorAll('[data-implant]'))b.setAttribute('aria-pressed',String(b.dataset.implant===c.id))}
for(const c of data.implants){const b=document.createElement('button');b.type='button';b.dataset.implant=c.id;b.textContent=c.label;b.onclick=()=>selectImplant(c);$('#implantChoices').append(b)}
function cards(target,items,copy=false){for(const [title,text]of items){const a=document.createElement('article'),h=document.createElement('h3'),p=document.createElement('p');a.className='card';h.textContent=title;p.textContent=text;if(copy)p.className='reportText';a.append(h,p);if(copy){const b=document.createElement('button');b.type='button';b.textContent='Копировать';b.onclick=()=>copyText(text);a.append(b)}$(target).append(a)}}
async function copyText(text){try{await navigator.clipboard.writeText(text);$('#copyStatus').textContent='Скопировано';$('#fallback').hidden=true;$('#fallbackLabel').hidden=true}catch{$('#fallback').value=text;$('#fallback').hidden=false;$('#fallbackLabel').hidden=false;$('#fallback').focus();$('#fallback').select();$('#copyStatus').textContent='Выделено для ручного копирования'}}
cards('#lexiconCards',data.lexicon);cards('#reportCards',data.reports,true);$('#copySelected').onclick=()=>copyText($('#selectedReport').textContent);
for(const row of data.scan){const tr=document.createElement('tr');row.forEach((t,i)=>{const td=document.createElement(i?'td':'th');if(!i)td.scope='row';td.textContent=t;tr.append(td)});$('#scanRows').append(tr)}
for(const t of ['Показание, сравнение и качество: не скрыты ли ограничения?','Количество фиброгландулярной ткани и фоновое паренхиматозное усиление описаны раздельно.','Каждый узел и участок контрастного усиления без объёмного образования локализованы и измерены. Описаны морфология и динамика.','DWI / ADC и кинетика сопоставлены с морфологией, без автоматического диагноза.','Соски, кожа, мышцы и грудная стенка оценены раздельно.','Узлы, импланты, послеоперационные зоны проверены.','Известный рак и дополнительные находки имеют понятные категории и рекомендации.','Подозрительная MRI-only находка имеет маршрут верификации.']){const l=document.createElement('label'),c=document.createElement('input');c.type='checkbox';l.append(c,document.createTextNode(t));$('#checks').append(l)}
for(const [title,url]of data.sources){const li=document.createElement('li'),a=document.createElement('a');a.href=url;a.textContent=title;li.append(a);$('#sources').append(li)}
function kinetics(){const r=classifyKinetics(...['s0','se','sl'].map(id=>$('#'+id).value.trim()===''?NaN:Number($('#'+id).value)));$('#kineticGraph').innerHTML=graph(r);$('#kineticResult').textContent=r.valid?`Раннее усиление: ${r.early.toFixed(1)}% — ${r.initial}. Позднее изменение: ${r.late.toFixed(1)}% — ${r.delayed}.`:r.message;$('#kineticResult').dataset.valid=String(r.valid)}
for(const id of ['s0','se','sl'])$('#'+id).oninput=kinetics;
function zoom(title,html){$('#zoomTitle').textContent=title;$('#zoomFigure').innerHTML=html;$('#zoom').showModal()}
$('#patternFigure').onclick=()=>zoom(selected.label,pattern(selected));$('#implantFigure').onclick=()=>zoom(selectedImplant.label,implant(selectedImplant));$('#closeZoom').onclick=()=>$('#zoom').close();$('#zoom').addEventListener('click',e=>{if(e.target!==$('#zoom'))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()});
$('#clockFigure').innerHTML=clock();choices();select(selected);selectImplant(selectedImplant);selectCategory(data.categories[0]);kinetics();
function openReferenceTab() {
 const id = location.hash.startsWith('#bi-scheme-')?'birads':location.hash.slice(1);
 if(id==='nmeExamples'){
  tab('patterns');
  select(data.patterns.find(c=>c.id==='rings'));
  const revealPair=()=>{
   if(location.hash==='#nmeExamples'&&selected.id==='rings'&&!$('#patterns').hidden)
    $('#caseTitle').scrollIntoView({block:'start',behavior:'instant'});
  };
  requestAnimationFrame(revealPair);
  if(document.readyState!=='complete')window.addEventListener('load',()=>requestAnimationFrame(revealPair),{once:true});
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
  if(row){
   selectCategory(row);
   const item=new URLSearchParams(location.search).get('scheme');
   if(item&&/^\d+$/.test(item)){
    const card=$('#categoryExamples').children[Number(item)];
    if(card){
     const reveal=()=>requestAnimationFrame(()=>{
      if(card.isConnected && !$('#birads').hidden)card.scrollIntoView({block:'start',behavior:'instant'});
     });
     if(document.readyState==='complete')reveal();else window.addEventListener('load',reveal,{once:true});
    }
   }
  }
 }
}
entry($('#categoryTitle'),'risk');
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
 a.hidden=key==='rings';
 if(a.hidden){a.removeAttribute('href');a.textContent='';return}
 if(!target){
  a.textContent=key==='cyst'?'Практикум BI-RADS':'По теме · немассовое усиление';
  a.href=key==='cyst'?'breast-birads.html':'breast-real.html#nme';
 }else{
  a.textContent='МР-пример · '+cases[target].title;
  a.href=cases[target].url;
 }
}
