import {labelModes,mark,focusView} from './visual-links.js';
import {windows,sites,seriesId} from './shoulder-corridors.js';

const supra='Надостная',infra='Подостная',sub='Подлопаточная',spine='Ость лопатки',minor='Малая круглая',delta='Дельтовидная';
const muscleMap={
 15:[[supra,353,384],[sub,344,290],['Головка плеча',176,302]],
 18:[['Суставная впадина',237,309],[supra,353,388],[infra,294,441]],
 21:[['Суставная впадина',238,309],[infra,320,441],[sub,344,328]],
 62:[[minor,340,228],['Большая круглая',284,300],[delta,403,235],[sub,249,220]],
 68:[[supra,303,112],[infra,343,184],[minor,347,240],[sub,259,220],[delta,395,210]],
 69:[[supra,303,112],[infra,343,186],[spine,345,120],[sub,260,220]],
 72:[[supra,303,112],[infra,343,190],[spine,346,120],[sub,266,220]],
 93:[[supra,292,113],[sub,267,233],['Головка плеча',128,157]]
};
const views={
 proximal:[15,14,71,72,93,17,18,19,20,21,68],
 distal:[68,67,69,17,18,19,20,21,15],
 axillary:[62,68],mrn:[62,68],plexus:[68,72,62]
};
const hints={
 proximal:'Киста достигает верхнего края лопатки у основания клювовидного отростка. Проверьте обе мышцы — надостную и подостную.',
 distal:'Проследите кисту от задневерхней губы медиально за шейку лопатки, к основанию ости. Если она ограничена этим уровнем, ищите изменения подостной при сохранной надостной.',
 axillary:'Ищите объёмное образование ниже малой круглой мышцы у хирургической шейки плеча. Сопоставьте малую круглую и дельтовидную.',
 mrn:'Сначала найдите жировую прослойку ниже малой круглой мышцы. Подмышечный нерв огибает хирургическую шейку плеча сзади.',
 plexus:'Сравните мышцы из разных нервных территорий. Изменения дельтовидной или подлопаточной вместе с надостной не объясняются одной кистой спиногленоидальной вырезки.'
};
export const clinicalLabels={
 proximal:['Один ганглий на двух уровнях · верхняя часть у вырезки лопатки','Тот же ганглий · задняя часть у основания ости','Тот же ганглий · сообщение двух частей'],
 distal:['Случай 1 · киста и отёк подостной','Случай 1 · сопоставьте с T1','Случай 2 · киста за суставной впадиной','Случай 2 · проверьте подостную'],
 axillary:['Изменения мышцы · причина компрессии на этом кадре не установлена'],
 mrn:['Специальная серия · ориентир хода нерва'],
 plexus:['Надостная и подлопаточная','Подостная, дельтовидная и малая круглая']
};
const crops={15:[155,211,297,224],18:[135,250,284,213],21:[135,250,284,213],62:[159,135,295,221],67:[161,47,292,219],68:[161,47,292,219],69:[161,47,292,219],71:[153,40,287,215],72:[153,40,287,215],93:[90,43,288,216]};
const state=new Map();
let atlas;
const label=n=>n<=42?'Акс. '+n:n<=78?'Саг. '+(n-42):'Кор. '+(n-78);
export function createWindow(id,index){
 const root=document.createElement('div');root.className='nerveWindow';
 const initial=id==='distal'&&index===2?21:id==='proximal'&&index===1?18:views[id][0];
 const s=state.get(id)||{n:initial,pd:initial<=42||initial>78,full:false};
 if(s.index!==undefined&&s.index!==index){
  s.n=id==='proximal'?[15,18,15][index]:id==='distal'?[68,68,21,68][index]:initial;
  s.pd=s.n<=42||s.n>78;
 }
 s.index=index;state.set(id,s);
 function draw(series){
  const n=s.n,[,key,[x,y],border,track]=windows.find(r=>r[0]===n),site=sites[key];
  const seq=series.find(t=>t.id===seriesId(n,s.pd)),f=seq.frames.find(f=>f.sourceFrame===n);
  const marks=muscleMap[n]||[],nerve=key==='axillary'?'Подмышечный нерв':'Надлопаточный нерв';
  const crop=s.full?[0,0,458,554]:crops[n]||(n<=16?[197,216,260,195]:[142,253,260,195]);
  const [left,top,w,h]=crop,dx=x-left>w*.55?-1:1;
  const ax=n===93?x-55:n===72?x-49:x+dx*54,ay=y+(n>=67&&n<=69?-9:-32);
  const path=pts=>pts.map(p=>p.join(',')).join(' ');
  const button=(action,text,pressed)=>'<button data-op="'+action+'" aria-pressed="'+pressed+'">'+text+'</button>';
  const overlay=`<polygon points="${path(border)}" fill="${site.color}" fill-opacity=".41" stroke="${site.color}" stroke-width="1.7"/>
    <path d="M${ax} ${ay} L${x} ${y}" stroke="${site.color}" stroke-width="1.6"/>
    <circle cx="${ax}" cy="${ay}" r="11" fill="${site.color}"/><text x="${ax}" y="${ay+4}" fill="#071624">А</text>
    <polyline points="${path(track)}" fill="none" stroke="#382d0a" stroke-width="4"/>
    <polyline points="${path(track)}" fill="none" stroke="#ffe258" stroke-width="3" stroke-dasharray="4 2"/>
    ${marks.map(([,a,b],i)=>`<circle cx="${a}" cy="${b}" r="9" stroke="#e1efff" fill="#132336"/><text x="${a}" y="${b+4}" fill="white">${i+1}</text>`).join('')}`;
  root.innerHTML=`<h3>1 · Нормальная анатомия</h3>
   <div class="nerveTabs">${views[id].map(k=>button(k,label(k),n===k)).join('')}</div>
   <p><b>${seq.title} · ${seq.frames.indexOf(f)+1}/${seq.frames.length}</b></p>
   <svg viewBox="${crop.join(' ')}" role="img" aria-label="${site.name} · ${nerve}"><image href="${f.src}" width="458" height="554"/>${overlay}</svg>
   <div class="nerveTabs">${button('full',s.full?'Приблизить':'Весь кадр',s.full)}${button('pd',s.pd?'К T1':'К PD-SPIR',false)}</div>
   <strong style="color:${site.color}">А · ${site.name}</strong>
   <div style="color:#ffe258">┄ ${nerve} · ожидаемый ход</div>
   <div class="nerveKey">${marks.map(([name],i)=>'<span><b>'+(i+1)+'</b> '+name+'</span>').join('')}</div>
   <p>${site.note}</p>
   <a href="shoulder-mri.html?series=${seq.id}&frame=${n}&structure=${site.id}">Этот срез в атласе →</a>
   <p class="muted">Маска показывает область поиска. Пунктир — проекция короткого участка нерва. На 1,5 Т отдельные волокна могут не различаться. Номера срезов относятся к этому атласу.</p>`;
  const tree=document.querySelector('#diagram .nerveTree');
  if(tree){
   for(const group of tree.querySelectorAll('[data-corridor]')){
    const k=group.dataset.corridor;
    group.style.opacity=k===key?'1':'.65';
    mark(group,sites[k].name+' · открыть срез нормы',()=>{
     const target=views[id].find(i=>windows.some(r=>r[0]===i&&r[1]===k));
     if(!target)return;
     s.n=target;s.reveal=true;s.pd=target<=42||target>78;draw(series);
     focusView(root.querySelector('svg'),sites[k].color);
    });
   }
   const field=root.querySelector('polygon');
   if(field)mark(field,site.name+' · к схеме',()=>{
    for(const g of tree.querySelectorAll('[data-corridor]'))g.style.opacity=g.dataset.corridor===key?'1':'.3';
    focusView(tree,site.color);
   });
  }
  labelModes(root.querySelector('svg'),root.querySelector('.nerveKey'),s.reveal);s.reveal=false;
  for(const b of root.querySelectorAll('button'))b.onclick=()=>{
   const op=b.dataset.op;
   if(['full','pd'].includes(op))s[op]=!s[op];else s.n=Number(op);
   draw(series);
  };
 }
 root.textContent='Загрузка срезов…';
 root.mount=()=>{
  atlas??=fetch('shoulder-mri-data.json').then(r=>r.json());
  atlas.then(({series})=>draw(series)).catch(()=>{atlas=null;root.innerHTML='<a href="shoulder-mri.html">Не удалось загрузить срез. Открыть атлас плеча →</a>'});
 };
 return root;
}
export function localize(id){
 const main=id==='proximal'||id==='distal';
 const row=(color,title,body)=>`<div style="border-left:4px solid ${color};padding:8px 12px;margin:6px 0;background:#0e1e2c"><b style="color:${color}">${title}</b><br>${body}</div>`;
 return '<p>'+hints[id]+'</p>'+(main?`
 <svg class="nerveTree" viewBox="0 0 338 256" role="img" aria-label="Надлопаточный нерв и уровни отхождения мышечных ветвей">
 <path d="M31 12V230H109M31 102H109" fill="none" stroke="#ffe258" stroke-width="4"/>
 <text x="50" y="20" fill="#ffe258">Надлопаточный нерв</text>
 ${[[48,sites.proximal,'proximal'],[163,sites.distal,'distal']].map(([y,site,k])=>`<g data-corridor="${k}"><circle cx="31" cy="${y}" r="12" fill="${site.color}"/><text x="54" y="${y+5}" fill="${site.color}">${site.name}</text>${id===k?`<circle cx="31" cy="${y}" r="18" stroke="#fff" fill="none" stroke-width="2"/>`:''}</g>`).join('')}
 ${[[102,supra,id==='proximal'],[230,infra,true]].map(([y,name,on])=>`<rect x="106" y="${y-23}" width="218" height="45" rx="9" fill="${on?'#692f37':'#244150'}"/><text x="116" y="${y-4}" fill="white">${name} мышца</text><text x="116" y="${y+13}" font-size="12" fill="${on?'#ffd3c6':'#b8e3ee'}">${on?'Возможна денервация':'Обычно сохранна'}</text>`).join('')}
 </svg>
 ${row(sites.proximal.color,'До мышечной ветви','Киста в вырезке лопатки может затронуть обе мышцы.')}
 ${row(sites.distal.color,'После мышечной ветви','При кисте у основания ости надостная обычно сохранна.')}
 <p>Если киста пересекает оба уровня, укажите её протяжённость и опишите каждую мышцу отдельно. Само соседство кисты с губой не доказывает компрессию.</p>`:
 id==='plexus'?row('#9dceff','Разные территории','Надостная и подостная — надлопаточный нерв. Дельтовидная и малая круглая — подмышечный. Подлопаточная — подлопаточные нервы.'):
 row(sites.axillary.color,'Границы отверстия','Сверху — малая круглая, снизу — большая круглая, медиально — длинная головка трёхглавой мышцы, латерально — хирургическая шейка плечевой кости.'))+
 '<p>На PD FS или T2 FS сравните сигнал мышц, на T1 — их объём и жировую перестройку. Проверьте сухожилия манжеты и исключите другие причины изменений.</p>';
}
