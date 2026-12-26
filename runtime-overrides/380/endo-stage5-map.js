import {regions,normalURL,zones,zoneExamples} from './esur-zones.js';
const params=new URLSearchParams(location.search);
const statuses=['Не оценено','Нет убедительных признаков','Подозрение / неопределённо','Выявлено','Вне зоны / неоценимо'];
const h=(tag,t,cls)=>{const e=document.createElement(tag);if(t!==undefined)e.textContent=t;if(cls)e.className=cls;return e;};
const host=document.querySelector('#endoMapHost');
if(host){
 let current=regions.find(r=>r[0]===params.get('zone'))||regions[4];const values=Object.fromEntries(regions.map(r=>[r[0],{state:statuses[0],note:''}]));
 const map=h('div',undefined,'endoMap'),card=h('article',undefined,'card endoMapCard'),preview=h('pre',undefined,'endoReportPreview'),out=h('p',undefined,'hint'),select=h('select'),note=h('textarea');
 const report=()=>{let assessed=0;const lines=regions.map(r=>{let v=values[r[0]];if(v.state!==statuses[0])assessed++;return r[1]+': '+v.state+(v.note.trim()?'. '+v.note.trim():'')+'.';});out.textContent='Оценено '+assessed+' / '+regions.length+' зон (включая неоценимые). Не является автоматической стадией dPEI.';preview.textContent='МР-картирование эндометриоза\n'+lines.join('\n')+'\nЗаключение: [суммировать выявленные локализации, осложнения, ограничения].';};
 const controls=regions.map(r=>{const b=h('button',r[2]);b.type='button';b.className=r[0].length===2&&['ex','ov','sp'].includes(r[0])?'endoOutside':'';b.onclick=()=>{current=r;render();
 const u=new URL(location.href);u.searchParams.set('zone',r[0]);u.searchParams.set('tab','location');u.searchParams.delete('endocase');history.replaceState(history.state,'',u);};map.append(b);return b;});
 function render(){let v=values[current[0]];controls.forEach((b,i)=>{b.setAttribute('aria-pressed',String(regions[i]===current));b.replaceChildren(document.createTextNode(regions[i][1]),h('small',regions[i][2]));});
 card.replaceChildren(h('h3',current[1]),h('h4','Что искать'),h('p',current[4]),h('h4','Измерения для хирурга'),h('p',current[5]),h('p',current[6],'endoRisk'));
 const entryLink=document.querySelector('[data-esur-entry]');
 if(entryLink)entryLink.href=zones.includes(current)?normalURL(current[0]):'female-pelvis-mri.html?layers=esur&series=629-contraste_&frame=10';
 if(zones.includes(current)){
  const nav=h('div',undefined,'endoNorm'),a=h('a','Норма на МРТ · '+current[1]+' →');
  a.href=normalURL(current[0]);
  nav.append(a);card.prepend(nav);
  card.append(h('p','Примеры подобраны по структуре. Сторону и протяжённость оценивайте на самом исследовании.','hint'));
 }
 const links=h('div',undefined,'endoChoices');for(const {id,label,other} of zoneExamples(current,caseNames)){
  const b=h('button',label);b.dataset.endoExample=id;
  if(other)b.style.borderColor='#bf9963';
  b.type='button';b.onclick=()=>{const u=new URL(location.href);u.searchParams.set('zone',current[0]);history.replaceState(history.state,'',u);window.dispatchEvent(new CustomEvent('endo-case',{detail:id}))};links.append(b);}if(current[3])card.append(h('h4','Связанные МР-примеры'),links);else card.append(h('p','Отдельного примера поверхностного импланта пока нет.'));
 const fields=h('div',undefined,'endoAssessment');select.setAttribute('aria-label','Статус зоны');note.setAttribute('aria-label','Описание зоны');note.placeholder='Сторона, размеры, протяжённость, смежные структуры, уверенность…';select.replaceChildren(...statuses.map(s=>{const o=h('option',s);o.value=s;return o;}));select.value=v.state;note.value=v.note;select.onchange=()=>{v.state=select.value;render();};note.oninput=()=>{v.note=note.value;report();};fields.append(h('label','Статус в текущем исследовании'),select,h('label','Описание / измерения'),note);const edit=h("details");edit.append(h("summary","Отметить находку"),fields);card.append(edit);report();}
 const caseNames=Object.fromEntries((await import('./endometriosis-cases-data.js')).cases.concat((await import('./endo-stage5-data.js')).esurCases).map(c=>[c.id,c.title]));
 const reportBox=h('details');reportBox.append(h('summary','Оценка зон и карта находок'),out,preview);
 host.append(map,card,reportBox);render();
 const entry=params.get('tab');
 if(entry==='location'||(!entry&&!params.has('endocase')&&!params.has('feature')&&!location.hash&&!params.has('guide419')))document.getElementById('tab-location').click();
}
