import * as data from './chondral326-data.js';
import {cases as models} from './cartilage-geometry.js';
import {guide} from './knee-ligament-guide.js';

// Normal atlas frame, horizontal and vertical centre, magnification within source panel.
import {cartilage as entries} from './knee-profiles.js';
import {cartilage as findings} from './knee-findings.js';
function model(host,c,webgl){
 const key=findings[c.id][0];
 host.innerHTML='<div class="lgRow"><b>3D · глубина дефекта</b><a>Развернуть</a></div><select aria-label="Глубина на модели"></select><div class="preview"></div><small>Условная поверхность мыщелка. Модель показывает глубину, без локализации конкретного случая, лоскута или трансплантата.</small>';
 const select=host.querySelector('select');
 for(const [id,m] of Object.entries(models))select.add(new Option(m.name,id));
 select.value=key;
 select.onchange=()=>{
  const url='cartilage-model.html?preset='+select.value;
  host.querySelector('a').href=url;
  host.querySelector('.preview').innerHTML=webgl?`<iframe title="Схема хряща" src="${url}&preview=1"></iframe>`:'Для вращения модели нужен WebGL 2.';
 };
 select.onchange();
}
function diagram(id,key){
 const split=id==='delamination',loose=['chondral-fragment','osteochondral'].includes(id);
 const y={normal:44,shallow:61,deep:88,full:106,osteo:133}[key];
 const notch=`M20 44H126L139 ${y}H197L210 44H320V106H20Z`;
 return `<small>Схема в разрезе · суставная полость сверху</small>
 <svg role="img" aria-label="Хрящ, субхондральная пластинка и кость" viewBox="0 0 340 177">
 <path d="M20 106H320V165H20Z" fill="#806b56"/>
 <path d="${notch}" fill="#70caba" fill-rule="evenodd"/>
 <path d="M20 106H${key==='osteo'?136:320}M200 106H320" stroke="#fff1cd" stroke-width="5"/>
 ${key==='osteo'?'<path d="M136 104L139 133H197L200 104" fill="#152937" stroke="#152937" stroke-width="3"/>':''}
 ${split?'<path d="M108 99Q176 76 241 100Z" fill="#152937"/>':''}
 ${id==='signal'?'<ellipse cx="176" cy="72" rx="26" ry="15" fill="#caf8eb"/>':''}
 ${loose?'<rect x="150" y="12" width="50" height="19" rx="6" fill="#70caba"/>':''}
 ${id==='osteochondral'?'<path d="M154 31H196" stroke="#b89971" stroke-width="7"/>':''}
 <g font-size="14" font-weight="600"><text x="29" y="75" fill="#102535">Хрящ</text><text x="29" y="128" fill="white">Пластинка</text><text x="29" y="151" fill="white">Кость</text><text x="222" y="28" fill="#ffdbac">${split?'Расслоение':loose?'Фрагмент':key==='normal'?'Контур':'Дефект'}</text></g></svg>`;
}
const ocd='<details open><summary>Открытые зоны роста</summary><p>Один яркий ободок может соответствовать репарации. Особенно подозрительно сочетание сигнала жидкости на T2, второго наружного тёмного ободка и множественных разрывов субхондральной пластинки. Дополнительные признаки — несколько кист либо киста более 5 мм. При неполной картине укажите неопределённую стабильность.</p></details>';
const bodies='<details><summary>Как искать свободное тело</summary><p>Проверьте верхний и боковые завороты, межмыщелковую вырезку, задние отделы и подколенный заворот. Подтвердите в другой плоскости. Опишите число, размеры и локализацию. Костномозговой сигнал на T1 внутри фрагмента поддерживает наличие костного компонента. Если связь с ложем сомнительна, опишите смещённый фрагмент без утверждения о свободном теле.</p></details>';
export const cardDiagram=c=>findings[c.id] && diagram(c.id,findings[c.id][0]);
if(document.querySelector('#ligGuide'))guide(data,326,entries,c=>{
 const [key,diff,conclusion]=findings[c.id];
 return {normal:'Гладкая поверхность, сохранённый слой хряща над тёмной пластинкой. Сравнивайте соответствующую зону.',
 scheme:diagram(c.id,key),diff,conclusion,
 tip:'Оцените глубину перпендикулярно поверхности в двух плоскостях. Тонкая трещина или остаточный слой могут теряться из-за усреднения. Если глубина неясна, укажите ограничение. Отёк кости сам по себе не доказывает костный дефект.',
 extra:(['ocd','osteochondral'].includes(c.id)?ocd:'')+bodies+'<a href="knee-sif.html">Проверить субхондральную кость</a>',
 source:'<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC5692145/">Ювенильный остеохондрит</a> · <a href="https://pubmed.ncbi.nlm.nih.gov/38336108/">Чувствительность МРТ</a>'};
},{profiles:true,model,focus:n=>n===26?[.46,.24,2.1]:n===34?[.51,.44,1.7]:n===64?[.24,.49,2.12]:n<83?[.43,.59,1.9]:[n===101||n===99 ? .3 : .65,.6,2.06]});
