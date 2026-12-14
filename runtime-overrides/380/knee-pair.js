import './frame-compare.js';
import {photo} from './knee-ligament-guide.js';
export async function pairs(root,items,onChange){
 const {series}=await fetch('knee-mri-data.json').then(r=>r.json());
 const select=document.createElement('select');
 select.setAttribute('aria-label','Выбор примера');
 items.forEach(item=>select.add(new Option(item.title)));
 const pick=new URLSearchParams(location.search).get('kneePick');
 if(pick!==null&&/^\d+$/.test(pick)&&Number(pick)<items.length)select.selectedIndex=Number(pick);
 const content=document.createElement('div');
 root.replaceChildren(select,content);
 if(items.length===1)select.style.display="none";
 const q=s=>content.querySelector(s);
 let clear=[],offset=0,index=0;
 function render(){
  clear.forEach(fn=>fn());
  const item=items[select.selectedIndex],frames=item.panels||[];
  const c={...item,...frames[index]},num=c.n+offset;
  onChange?.(c);
  const t1=c.label?.startsWith('T1');
  const s=series.find(t=>t.id.endsWith(t1?'_':'_dp')&&t.frames.some(f=>f.sourceFrame===c.n));
  const frame=s.frames.find(f=>f.sourceFrame===num);
  const slot=(id,title)=>`<div class="kpRow"><b class="${id}">${title}</b><button id="${id}Fit">Весь кадр</button></div><button class="kpPhoto" id="${id}"><span><img></span></button>`;
  const ref=c.reference;
  content.innerHTML=`${c.model||""}<h2>${c.title}</h2>${slot('kpNorm',ref?.caption||'Норма · '+s.plane.toLowerCase()+' срез')}
  ${ref?"":`<div class="kpRow"><button id="kpPrev" aria-label="Предыдущий срез">−</button><a href="knee-mri.html?series=${s.id}&frame=${num}">${t1?'T1':'PD-SPIR'} · № ${num}</a><button id="kpNext" aria-label="Следующий срез">+</button></div>`}
  <small>${ref?ref.source+" ":""}${c.normal}</small>
  ${c.file?slot('kpCase',c.label||'Повреждение · PD FS')+'<small>'+c.note+' '+c.source+' · Другое исследование, масштаб и сторона могут отличаться.</small>':'<p>Показана область поиска в норме. Отдельного снимка патологии нет.</p>'}
  ${frames.length>1?`<div class="kpRow" aria-label="Снимки примера">${frames.map((_,i)=>`<button data-kp="${i}" aria-pressed="${index===i}">Кадр ${i+1}</button>`).join('')}</div>`:''}
  ${c.diagram||''}
  <p>${c.diff}</p><div class="kpNote"><b>1,5 Т · PD FS, 3 мм</b><p>${c.tip}</p></div>
  ${c.report?'<details><summary>Описание и заключение</summary><small>Учебный пример. Размеры и сопутствующие признаки уточните по своей серии.</small><p><b>Описание.</b> '+c.report+'</p><p><b>Заключение.</b> '+c.conclusion+'</p></details>':''}`;
  content.querySelectorAll('[data-kp]').forEach(b=>b.onclick=()=>{index=+b.dataset.kp;offset=0;render()});
  clear=c.nerveGuide?[c.nerveGuide(q,series,c)]:[photo(q('#kpNorm'),ref||{file:frame.src,note:c.normal},ref?.zoom||c.focus,q('#kpNormFit'))];
  if(c.file)clear.push(photo(q('#kpCase'),c,c.zoom,q('#kpCaseFit')));
  if(ref||c.nerveGuide)return;
  for(const d of [-1,1]){
   const btn=q(d<0?'#kpPrev':'#kpNext');
   btn.disabled=Math.abs(offset+d)>3||!s.frames.some(f=>f.sourceFrame===num+d);
   btn.onclick=()=>{offset+=d;render()};
  }
 }
 select.onchange=()=>{index=offset=0;render()};
 render();
}
