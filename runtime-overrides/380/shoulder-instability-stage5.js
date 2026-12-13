import {shoulderConsole} from './shoulder-console.js';
import {figures} from './clinical239-data.js';

const normal='shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg';
const normal17='shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg';
const hill='shoulder380/hill.jpg';
const pair='shoulder-capsule-mri/8767392-fig9-a.png';
const refJ=['Jana и соавт., рис. 11 · CC BY-NC-SA 3.0','https://pmc.ncbi.nlm.nih.gov/articles/PMC3137866/#F11'];
const refA=['Ahmad и соавт., рис. 9A · CC BY 4.0','https://pmc.ncbi.nlm.nih.gov/articles/PMC8767392/#fig9'];
const refK=['Khanna и соавт., рис. 2 · CC BY-NC 4.0','https://pmc.ncbi.nlm.nih.gov/articles/PMC11664744/#F2'];
const refP=['Paksoy и соавт., рис. 4B · CC BY-NC 4.0','https://pmc.ncbi.nlm.nih.gov/articles/PMC11099582/#fig4'];
const f=(src,label,note,source)=>({src,label,note,source});
const classic=f(hill,'Аксиальная GRE MEDIC T2','Стрелка — задневерхняя импрессия. Давность по этому кадру не установлена.',refJ);
const bipolar=f(pair,'Аксиальная T2 FS','Короткие стрелки — Hill–Sachs; овал — костный Bankart. Есть сопутствующая патология манжеты и бицепса.',refA);
export const cases=[
 {id:'normal',title:'Норма и имитаторы',visibility:'Сопоставление соседних срезов',frames:[f(normal17,'Аксиальная PD-SPIR · атлас нормы','Гладкий суставной контур. Условный пример нормы; не тот же пациент, что в клинических случаях.', ['Исходный пользовательский атлас IMAIOS e-Anatomy',''])],model:'normal',structure:146401,frame:17,scheme:'normal',sign:'Физиологическая задняя выемка обычно располагается каудальнее типичной импрессии. Не путать участок прикрепления подостного сухожилия и мелкие кисты с переломом.',description:'Контур суставной поверхности головки плавный, без локального вдавления; передненижний край суставной впадины без дефекта.',conclusion:'В представленной зоне признаков костных последствий вывиха не выявлено.'},
 {id:'hill',title:'Хилл–Сакс',visibility:'Обычно виден на 1,5 Т',frames:[classic,bipolar],model:'hill',structure:146401,frame:17,scheme:'s-hs',sign:'Дефект задневерхней / заднелатеральной суставной поверхности при передней нестабильности. На соседних срезах измеряют ширину, глубину и краниокаудальную протяжённость; HSI измеряется отдельно.',description:'В задневерхнем отделе головки плечевой кости определяется локальное вдавление суставного контура. Состояние костного мозга оценивается по сериям с подавлением жира.',conclusion:'Импрессионный дефект головки плечевой кости по типу Hill–Sachs.'},
 {id:'age',title:'Свежая или хроническая импрессия',visibility:'Давность условна без анамнеза',frames:[bipolar,classic],model:'hill',structure:146401,frame:17,scheme:'age',sign:'Свежая травма: вдавление плюс отёк костного мозга на PD/T2 FS, снижение T1-сигнала, возможный выпот. Хроническая: стабильная деформация с ремоделированием, обычно без реактивного отёка. Отёк может сохраняться или появляться вновь; отсутствие отёка не датирует повреждение. Представленные снимки показывают контур и FS-серию, но давность обоих не подтверждена.',description:'Учебный свежий вариант: в заднелатеральном отделе головки локальная импрессия с прилежащим костномозговым отёком. Учебный хронический вариант: сформированное вдавление с ремоделированным контуром, без перифокального отёка по PD FS.',conclusion:'Импрессия Hill–Sachs с признаками активной костномозговой реакции / без признаков активной костномозговой реакции (два альтернативных учебных примера).'},
 {id:'bony',title:'Костный Bankart · биполярный дефект',visibility:'Крупный фрагмент виден; мелкая потеря кости — КТ',frames:[bipolar],model:'hill',structure:146301,frame:19,scheme:'s-bony',sign:'Фрагмент передненижнего края гленоида и/или дефект донорского края; без фрагмента возможна эрозионная потеря кости. Отдельно оцените передненижнюю губу, Hill–Sachs и линейную потерю ширины гленоида.',description:'Передненижний край суставной впадины деформирован, определяется костно-лабральный фрагмент и дефект донорского края. В заднелатеральном отделе головки — импрессия.',conclusion:'Костный Bankart и Hill–Sachs — биполярное костное повреждение. Для точной оценки потери кости целесообразно сопоставление с КТ.'},
 {id:'reverse',title:'Обратный Хилл–Сакс',visibility:'Обычно виден на 1,5 Т',frames:[f('shoulder-followup-mri/posterior-1.png','Аксиальная МРТ · импрессия','Жёлтая стрелка — переднемедиальный дефект.',refK),f('shoulder-followup-mri/posterior-2.png','Аксиальная МРТ · тот же случай','Белая стрелка — задний капсульно-лабральный комплекс.',refK),f('shoulder-followup-mri/posterior-reduced-b.png','Аксиальная МРТ · другой случай после вправления','Переднемедиальное вдавление головки.',refP)],model:'reverse',structure:146302,frame:19,scheme:'s-reverse',sign:'Переднемедиальная импрессия после заднего вывиха. Оценить задний край гленоида, губу и капсулу. Даже при центрированной головке после вправления дефект может сохраняться. Передний glenoid track здесь неприменим.',description:'В переднемедиальном отделе головки плечевой кости определяется импрессионная деформация. В заднем отделе капсульно-лабрального комплекса — признаки повреждения.',conclusion:'Обратный Hill–Sachs; сопутствующее повреждение заднего капсульно-лабрального комплекса.'}
];
const el=(tag,t,cls)=>{const n=document.createElement(tag);if(t)n.textContent=t;if(cls)n.className=cls;return n;};
const link=(title,url)=>{const a=el('a',title);a.href=url;return a;};
export function normalUrl(c){return 'shoulder-mri.html?'+new URLSearchParams({series:'656-contraste_dp',frame:String(c.frame),structure:String(c.structure)});}
const root=typeof document==='undefined'?null:document.querySelector('[data-instability-stage5]');
if(root){
 const nav=el('nav',null,'inst5-nav'), viewer=el('div',null,'inst5-viewer'), details=el('div',null,'inst5-details');
 const dlg=el('dialog',null,'inst5-dialog'),close=el('button','Закрыть'),large=el('img'),zoomText=el('p');close.type='button';close.onclick=()=>dlg.close();dlg.append(close,large,zoomText);
 root.append(nav,viewer,details,dlg);
 const key='shoulder-instability-stage5';
 let saved={};try{saved=JSON.parse(sessionStorage.getItem(key)||'{}')}catch{}
 const requested=new URLSearchParams(location.search).get('bone');
 let active=cases.find(c=>c.id===(requested||saved.id))||cases[1], index=requested?Math.max(0,Math.trunc(Number(new URLSearchParams(location.search).get('frame'))||0)):(Number(saved.index)||0), compare=saved.compare!==false;
 function remember(){try{sessionStorage.setItem(key,JSON.stringify({id:active.id,index,compare}))}catch{}}
 function button(t,action){const b=el('button',t);b.type='button';b.onclick=action;return b;}
 function pic(src,title){const b=button('',()=>{large.src=src;large.alt=title;zoomText.textContent=title;dlg.showModal()});b.className='inst5-pic';b.setAttribute('aria-label','Увеличить: '+title);const img=el('img');img.src=src;img.alt=title;b.append(img);return b;}
 function renderFrame(){
  index=Math.max(0,Math.min(active.frames.length-1,index));const frame=active.frames[index];remember();
  viewer.replaceChildren();
  const row=el('div',null,'inst5-images'), pathology=el('div');pathology.append(el('b',frame.label),pic(frame.src,frame.label));row.append(pathology);
  if(compare&&active.id!=='normal'){const norm=el('div');norm.append(el('b','Норма · аксиальная PD-SPIR (другой пациент)'),pic(active.frame===17?normal17:normal,'Норма, независимый пациент; близкий уровень'));row.append(norm);}
  const controls=el('div',null,'inst5-controls'), prev=button('‹',()=>{index--;renderFrame()}), next=button('›',()=>{index++;renderFrame()});
  prev.disabled=index===0;next.disabled=index===active.frames.length-1;
  const count=el('span',(index+1)+' / '+active.frames.length);count.setAttribute('aria-live','polite');
  const toggle=button(compare?'Скрыть норму':'Сравнить с нормой',()=>{compare=!compare;renderFrame()});toggle.disabled=active.id==='normal';toggle.setAttribute('aria-pressed',String(compare));
  controls.append(prev,count,next,toggle);viewer.append(row,controls,el('p',frame.note,'inst5-note'),frame.source[1]?link(frame.source[0],frame.source[1]):el('p',frame.source[0]),link('Норма · тот же аксиальный срез, анатомические точки →',normalUrl(active)));
  shoulderConsole('bone',active,cases,frame);
 }
 function render(){
  nav.replaceChildren();for(const c of cases){const b=button(c.title,()=>{active=c;index=0;render()});b.setAttribute('aria-pressed',String(c===active));nav.append(b);}
  renderFrame();details.replaceChildren(el('h3',active.title),el('p',active.visibility,'inst5-badge'));
  const scheme=el('div',null,'inst5-scheme');
  if(active.scheme==='normal'||active.scheme==='age'){
   scheme.innerHTML=active.scheme==='normal'?'<svg viewBox="0 0 320 140" role="img" aria-label="Нормальный контур"><circle cx="160" cy="66" r="52" fill="#526b7a" stroke="#c6e5ee" stroke-width="4"/><text x="160" y="137" text-anchor="middle" fill="#d9e5ec">гладкий суставной контур</text></svg>':'<svg viewBox="0 0 320 145" role="img" aria-label="Условное сравнение импрессий с отёком и без"><g fill="#526b7a" stroke="#c6e5ee" stroke-width="3"><path d="M75 14 A48 48 0 1 1 28 75 L47 63 L30 48 A48 48 0 0 1 75 14Z"/><path d="M245 14 A48 48 0 1 1 198 75 L217 63 L200 48 A48 48 0 0 1 245 14Z"/></g><ellipse cx="53" cy="64" rx="18" ry="25" fill="#f6a25f" opacity=".75"/><g font-size="12" text-anchor="middle" fill="#e0ebf0"><text x="75" y="132">С отёком</text><text x="245" y="132">Без отёка</text></g></svg>';
  }else scheme.innerHTML=figures[active.scheme];
  details.append(scheme,el('p','Условная схема · не снимок пациента','inst5-muted'),el('p',active.sign),link('3D головки · выбранное повреждение →','shoulder-hill-sachs.html?case='+active.model));
  if(active.id==='bony')details.append(link('3D костного Bankart →','shoulder-labrum-model.html?lesion=bony'));
  const report=el('article',null,'inst5-report');report.append(el('h3','Учебный пример описания'),el('p',active.description),el('h3','Заключение'),el('p',active.conclusion),el('p','Не переносить в протокол без проверки собственного исследования.','inst5-muted'));details.append(report);
  if(active.id==='age'){
   report.replaceChildren(el('h3','Учебный пример · импрессия с отёком'),el('p','В заднелатеральном отделе головки определяется локальное вдавление суставного контура с прилежащим отёком костного мозга по PD/T2 FS.'),el('p','Заключение: импрессия Hill–Sachs с активной костномозговой реакцией.'),el('h3','Учебный пример · ремоделированная импрессия'),el('p','В заднелатеральном отделе головки сформированное вдавление с ремоделированным контуром, без перифокального отёка по PD FS.'),el('p','Заключение: хронически выглядящий импрессионный дефект Hill–Sachs без активной костномозговой реакции.'),el('p','Примеры условные, не датировка представленных МР-кадров.','inst5-muted'));
  }
 }
 render();
}
