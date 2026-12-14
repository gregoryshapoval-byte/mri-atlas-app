import * as data from './sif325-data.js';
import {guide} from './knee-ligament-guide.js';
// Atlas slice and individual source-panel focus. Preserve the published time order.
import {subchondral as entries} from './knee-profiles.js';
import {subchondral as findings} from './knee-findings.js';
function diagram(type){
 const title={line:'Тонкая линия в кости',zone:'Тёмная зона у пластинки',rim:'Географический ободок',cart:'Дефект хряща'}[type];
 const shape={
  line:'<path d="M75 107Q139 89 248 105" stroke="#132432" stroke-width="5" fill="none"/>',
  zone:'<path d="M78 62H263Q231 124 78 62" fill="#192b3a"/><path d="M169 63V92M163 64H175M163 92H175" stroke="#ffce91" stroke-width="2"/>',
  rim:'<path d="M94 133Q51 76 129 84Q157 102 206 81Q274 97 230 139Q190 149 161 132Q139 153 94 133Z" fill="#9c835f" stroke="#132432" stroke-width="7"/>',
  cart:'<path d="M135 31H195L183 55H142Z" fill="#132836"/>'
 }[type];
 return `<small>Схема · ${title.toLowerCase()}. Суставная поверхность сверху.</small>
 <svg role="img" aria-label="${title}" viewBox="0 0 340 187">
 <rect x="14" y="33" width="312" height="23" fill="#78d8c8"/>
 <rect x="14" y="56" width="312" height="100" fill="#627c90"/>
 ${type!=='rim'?'<ellipse cx="169" cy="94" rx="123" ry="48" fill="#b9d8e6"/>':''}
 <path d="M14 59H326" stroke="#16202d" stroke-width="7"/>${shape}
 <g fill="#e2eff7" font-size="13"><text x="15" y="22">Хрящ</text><text x="221" y="22">Пластинка</text><path d="M289 25L303 58" stroke="white"/><text x="15" y="176">${title}</text></g></svg>`;
}
if(document.querySelector('#ligGuide')){
const quick=document.createElement('nav');
quick.className='related';
quick.setAttribute('aria-label','Сравнение субхондральных изменений');
for(const [id,title] of [['sifk','Линия'],['sif-on','Зона и коллапс'],['borderline','Пограничная зона'],['avn','Системный некроз'],['cartilage','Под дефектом хряща']]){
 const a=document.createElement('a');a.textContent=title;a.href='knee-sif.html?guide='+id;
 a.onclick=e=>{e.preventDefault();const select=document.querySelector('#ligGuide select');select.value=id;select.dispatchEvent(new Event('change'));};
 quick.append(a);
}
document.querySelector('#ligGuide').before(quick);
}
const measure='<details><summary>Как измерить тёмную зону</summary><p>На исходной T2 измерьте максимальную толщину низкосигнального участка перпендикулярно поверхности, длину вдоль неё. Исключите хрящ, пластинку, отдельную линию перелома и весь светлый отёк.</p><p>Толщина более 4 мм или длина более 14 мм связаны с худшим прогнозом. При толщине 2–4 мм прогноз по толщине неопределённый. Это прогностические ориентиры для T2. По одной PD FS не устанавливайте некроз по числу миллиметров.</p></details>';
export const cardDiagram=c=>findings[c.id] && diagram(findings[c.id][0]);
if(document.querySelector('#ligGuide'))guide(data,325,entries,c=>{
 const [key,diff,conclusion]=findings[c.id];
 const fracture=key==='line'||key==='zone';
 return {normal:'Ровный костный контур. Под тонкой тёмной пластинкой прослеживается обычная структура костного мозга.',
 scheme:diagram(key),diff,conclusion,
 tip:fracture?'Сравните T1 и PD FS в двух плоскостях. SIFK — субхондральный недостаточностный перелом колена. При подозрении на его осложнение остеонекрозом (SIF-ON) оцените ткань между линией и пластинкой на T2, если доступна. Тонкая линия может теряться при усреднении.':'Сопоставьте T1 и жидкость-чувствительные серии. Оцените распределение, контур эпифиза, хрящ и периферическую границу очага. Изолированный отёкоподобный сигнал неспецифичен.',
 extra:(fracture?measure:'')+'<p><a href="bone-marrow.html?from=knee">Костный мозг и ушибы</a> · <a href="cartilage.html">Проверить хрящ</a></p>',
 source:'<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10545656/">Malghem и соавт. · перелом и остеонекроз</a>'};
},{profiles:true,focus:(n,c)=>n>=83?[.65,.6,1.98]:n===68?[.52,.62,2.1]:[.45,c.id==='avn' ? .71 : .63,1.94]});
