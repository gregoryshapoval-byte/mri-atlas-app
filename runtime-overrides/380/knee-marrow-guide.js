import {pairs} from './knee-pair.js';
import {panelLayouts} from './knee273-panels.js';
function start(){
 if(new URLSearchParams(location.search).get('from')!=='knee')return;
 const gallery=document.querySelector('#photos272');
 if(!gallery)return;
 const sheet=document.createElement('link');
 sheet.rel='stylesheet';sheet.href='knee-pair.css';document.head.append(sheet);
 const section=document.createElement('section');section.className='kp';
 section.innerHTML=`<h2>Костный мозг колена</h2>
 <div class="kpExamples"></div>
 <details><summary>Отёк, реконверсия или замещение?</summary>
 <p><b>Отёкоподобный сигнал.</b> На PD FS яркий, на T1 обычно снижен. Ищите линию перелома, дефект хряща, травматический рисунок и реакцию прилежащих тканей.</p>
 <p><b>Реконверсия.</b> Оцените метафизарное распределение и симметрию, если обе стороны доступны. В сохранном красном мозге сигнал T1 обычно выше мышечного. Учитывайте возраст и анемию.</p>
 <p><b>Замещение.</b> Очаг с сигналом на T1 на уровне мышцы или ниже, разрушением кортикального слоя или мягкотканным компонентом требует отдельной оценки. Одна интенсивность сигнала диагноза не определяет.</p>
 <p><b>Неопределённая картина.</b> В [зона] нечёткий участок снижения сигнала на T1 и повышения на PD FS размером [ ] мм. Убедительной линии перелома и деформации не видно. Заключение — неспецифические отёкоподобные изменения костного мозга [локализация].</p></details>
 <p><a href="knee-sif.html?guide=avn">Системный остеонекроз</a> · <a href="knee-sif.html">Недостаточностный перелом</a></p>
 <small><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11558494/">Реконверсия и замещение</a> · <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7571514/">МРТ колена</a></small>`;
 gallery.before(section);
 const file='knee272/chien-fig20.jpeg';
 const examples=[
 {title:'Костный ушиб при травме передней крестообразной связки',file,box:panelLayouts[file][0],n:59,focus:[.48,.61,1.9],normal:'Оцените нагружаемую часть латерального мыщелка бедра и задний край плато.',zoom:[.52,.59,1.53],note:'Стрелки показывают парные зоны ушиба.',source:'Chien и соавт., рис. 20A.',
 diff:'При ротационной травме ищите парные зоны отёкоподобного сигнала на противоположных поверхностях латерального отдела.',tip:'Проследите переднюю крестообразную связку (ПКС) и корни менисков. По рисунку ушиба нельзя определить полноту разрыва ПКС.',
 report:'В латеральном мыщелке бедра и заднем отделе латерального плато большеберцовой кости участки отёкоподобного сигнала. Суставной контур [ ].',conclusion:'Костные ушибы латерального отдела коленного сустава [при соответствующем анамнезе].'},
 {title:'Краевой отрыв Сегонда',file,box:panelLayouts[file][1],n:99,focus:[.27,.61,2.05],normal:'Латеральная поверхность большеберцовой кости сразу ниже суставной щели.',zoom:[.73,.65,1.86],note:'Другой пациент. Оцените фрагмент у латерального края плато.',source:'Chien и соавт., рис. 20B.',
 diff:'Ищите отдельный кортикальный фрагмент у наружного края большеберцовой кости и отёк вокруг него.',tip:'Проверьте ПКС и переднелатеральные структуры. При сомнительной видимости мелкого костного фрагмента сопоставьте с рентгенограммами.',
 report:'У латерального края проксимального отдела большеберцовой кости отрывной фрагмент [ ] мм, смещение [ ] мм. Состояние ПКС [ ].',conclusion:'Краевой отрывной перелом большеберцовой кости по типу Сегонда.'},
 {title:'Субхондральная линия перелома',file:'knee272/chien-fig37.jpeg',n:100,focus:[.67,.61,2],normal:'Непрерывная пластинка медиального мыщелка бедра.',zoom:[.69,.55,1.79],note:'Стрелка у низкосигнальной линии.',source:'Chien и соавт., рис. 37.',
 diff:'Тонкая линия лежит под суставной поверхностью в зоне изменённого костного мозга.',tip:'Проверьте задний корень и экструзию мениска. Оцените сигнал между переломом и пластинкой и сохранность контура.',
 report:'Под нагружаемой поверхностью медиального мыщелка бедра линия низкого сигнала длиной [ ] мм с перифокальными отёкоподобными изменениями. Депрессия [ ].',conclusion:'Признаки субхондрального недостаточностного перелома медиального мыщелка бедра.'}
 ];
 pairs(section.querySelector('.kpExamples'),examples);
 gallery.querySelectorAll('.k272-image').forEach((btn,i)=>{
  const [x,y,z]=examples[i].zoom,panel=btn.firstElementChild;
  btn.style.overflow='hidden';panel.style.transformOrigin=x*100+'% '+y*100+'%';
  const toggle=document.createElement('button');toggle.type='button';
  let full=true;
  toggle.onclick=()=>{full=!full;panel.style.transform=full?'none':'scale('+z+')';toggle.textContent=full?'Приблизить':'Весь кадр'};
  toggle.click();btn.after(toggle);
 });
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
