import {femalePanel} from './female-console.js';
import {dimensions,floorTopics,fistTopics} from './floor-stage12-data.js';
import {frameViewer,editableReport,cropRect} from './vaginal-stage10.js';
export {floorTopics,fistTopics};
export const panelRect=(p,full=false)=>cropRect(p,full,dimensions);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const add=(host,tag,text,cls)=>{const n=el(tag,text,cls);host.append(n);return n;};
const button=(text,fn)=>{const b=el('button',text);b.type='button';b.onclick=fn;return b;};
const link=(text,url)=>{const a=el('a',text);a.href=url;return a;};
const option=(text,value=text)=>{const o=el('option',text);o.value=value;return o;};
const q=()=>new URLSearchParams(location.search);
export const normalTargets={
 floor:[9249,'rectum',[18,36,60]],
 rectum:[2822,'rectum',[10,37,64]],
 vagina:[3492,'vagina',[16,35,58]],
 urinary:[3545,'urinary',[21,36,56]],
 cervix:[3466,'cervix',[7,34,58]],
 anal:[2135,'rectum',[21,36,65]]
};
const planes=[['AX','629-contraste_'],['SAG','630-contraste_'],['COR','631-contraste_']];
export function femaleFloorNormUrl(kind,id,frame,plane,target){
 const [structure,profile,frames]=normalTargets[target]||normalTargets.floor;
 const ix=planes.findIndex(p=>p[0]===plane);const params=new URLSearchParams({series:planes[ix][1],frame:frames[ix],structure,profile,pelvisOrigin:'female',returnFloorKind:kind,returnFloorCase:id,returnFrame:frame});
 return 'female-pelvis-mri.html?'+params;
}
function targetFor(t,kind){if(kind==='fist')return ['vesico','ureter','urethra'].includes(t.scheme)?'urinary':t.scheme==='recto'?'rectum':t.scheme==='ano'?'anal':'vagina';return t.scheme==='cystocele'?'urinary':t.scheme==='uterine'?'cervix':t.scheme==='vault'?'vagina':'floor';}
function fistScheme(kind){
 const fig=el('figure',null,'f12-scheme');
 const paths={ano:'M226 162 Q205 174 175 170',recto:'M230 100 L179 108',vesico:'M101 79 Q130 91 145 105',urethra:'M100 152 L151 155',ureter:'M65 33 Q69 105 143 105',sinus:'M177 138 L204 142'};
 const caption={ano:'Анальный канал → нижняя треть влагалища.',recto:'Прямая кишка выше ARJ → влагалище.',vesico:'Пузырь → передняя стенка влагалища.',urethra:'Уретра → передняя стенка влагалища.',ureter:'Дистальный мочеточник → влагалище; ход условно проецирован на SAG.',sinus:'Слепо заканчивающийся ход; сообщение не доказано.'}[kind];
 fig.innerHTML='<svg viewBox="0 0 320 250" role="img" aria-label="Условная топография свища"><rect width="320" height="250" rx="10" fill="#142531"/><g fill="#bdd2db" font-size="13" text-anchor="middle"><text x="49" y="24">Перед</text><text x="271" y="24">Зад</text></g><path d="M48 45Q86 23 126 48L125 78Q89 109 48 78Z" fill="#366e91" stroke="#9bc9e4" stroke-width="2"/><path d="M86 88Q92 135 99 187" stroke="#9bc9e4" stroke-width="10" fill="none"/><path d="M143 62Q162 48 182 62L175 116L169 191H149L140 112Z" fill="#985f88" stroke="#dfb3cb" stroke-width="2"/><path d="M218 40Q255 65 248 121L238 161L234 210H215L218 157Q209 103 218 40Z" fill="#57836c" stroke="#b8e1c5" stroke-width="2"/><path d="M199 153L254 153" stroke="#bddeef" stroke-dasharray="4 3"/><path d="'+paths[kind]+'" stroke="#ffb971" stroke-width="6" fill="none" stroke-linecap="round"/><g fill="#e9f2f7" font-size="12" text-anchor="middle"><text x="88" y="61">Пузырь</text><text x="158" y="81">Влаг.</text><text x="235" y="92">ПК</text><text x="276" y="150">ARJ</text><text x="86" y="203">Уретра</text><text x="226" y="226">Анус</text><text x="160" y="244">Условная схема · не МРТ</text></g></svg>';
 add(fig,'figcaption',caption);return fig;
}
const statusOptions=['Не оценено','Без особенностей','Изменение','Сомнительно','Оценка ограничена'];
const fieldsets={
 floor:['Качество усилия','Эвакуация / остаток геля','Передний компартмент','Средний компартмент','ARJ / задний компартмент','Ректоцеле / trapping','Грыжа и содержимое','Инвагинация / Oxford','Леваторы и сфинктеры','ARA / puborectalis'],
 fist:['Источник / внутреннее отверстие','Уровень влагалища / наружное отверстие','Длина и ширина','Отношение к сфинктерам','Отношение к levator ani / RIFIL','Вторичные ветви','Полости / абсцесс','T2 / DWI / ADC / КУ','Сетон / после лечения','Причина / опухоль / ЛТ','Уретра / пузырь / мочеточники']
};
function structuredMap(host,kind){
 const section=add(host,'details',null,'f12-card');add(section,'summary','Структурированный черновик · '+(kind==='floor'?'три компартмента':'карта свища'));
 const map=add(section,'div',null,'f12-grid'),fields=[];
 for(const name of fieldsets[kind]){const wrap=add(map,'div',null,'f12-field'),label=add(wrap,'label',name),s=add(label,'select');statusOptions.forEach(x=>s.append(option(x)));const note=add(wrap,'input');note.placeholder='Уточнение / размер';note.setAttribute('aria-label',name+' — уточнение');fields.push([name,s,note]);}
 const metrics=kind==='floor'?['Пузырь: покой (см)','Пузырь: максимум (см)','Шейка / свод: покой (см)','Шейка / свод: максимум (см)','ARJ: покой (см)','ARJ: максимум (см)','H: покой (см)','H: эвакуация (см)','M: покой (см)','M: эвакуация (см)','ARA: покой (°)','ARA: сокращение (°)','ARA: эвакуация (°)','Глубина ректоцеле (см)']:[];
 const inputs=add(section,'div',null,'f12-grid'),numbers=[];
 for(const name of metrics){const label=add(inputs,'label',name),i=add(label,'input');i.type='number';i.step='0.1';i.setAttribute('aria-label',name);numbers.push([name,i]);}
 if(kind==='floor')add(section,'p','PCL: выше «−», ниже «+». Числа не преобразуются автоматически в диагноз; передний и средний компартменты оценивать также после опорожнения.','f12-note');
 const draft=add(section,'textarea');draft.rows=8;draft.setAttribute('aria-label','Структурированный черновик');
 const status=add(section,'output');
 const build=()=>{draft.value=fields.map(([n,s,i])=>n+': '+s.value+(i.value.trim()?' — '+i.value.trim():'')).concat(numbers.filter(([,i])=>i.value.trim()!==''&&Number.isFinite(+i.value)).map(([n,i])=>n+': '+i.value)).join('\n');};
 section.append(button('Сформировать черновик',build),button('Копировать черновик',async()=>{if(!draft.value)build();try{await navigator.clipboard.writeText(draft.value);status.textContent='Скопировано'}catch{draft.focus();draft.select();status.textContent='Выделено для копирования'}}));build();
}
function phaseComparison(t){
 const comparable=t.panels.filter(p=>p.src===t.panels.at(-1)?.src);
 if(!t.comparison||comparable.length<2)return null;
 const box=el('details',null,'f12-card f12-phase');add(box,'summary','Сравнить две фазы / кадра');
 add(box,'p',t.comparison,'f12-note');const pair=add(box,'div',null,'f12-pair');
 for(const [caption,index] of [['Слева / первая фаза',0],['Справа / вторая фаза',comparable.length-1]]){
  const cell=add(pair,'div'),label=add(cell,'label',caption),select=add(label,'select');select.setAttribute('aria-label',caption);
  comparable.forEach((p,i)=>select.append(option(p.label,String(i))));select.value=String(index);
  const stage=add(cell,'div',null,'ec8-stage'),legend=add(cell,'p',null,'f12-note');
  const render=()=>{const p=comparable[+select.value],{x,y,w,h,width,height}=panelRect(p,true),frame=el('div',null,'ec8-image-box'),im=el('img');im.src=p.src;im.alt=p.label;frame.style.setProperty('--ratio',String(width*w/(height*h)));Object.assign(im.style,{width:100/w+'%',height:100/h+'%',left:-100*x/w+'%',top:-100*y/h+'%'});frame.append(im);stage.replaceChildren(frame);legend.textContent=p.label+' · '+p.modality;};
  select.onchange=render;render();
 }
 return box;
}
function boot(host,kind,topics,scheme){
 const key=kind==='floor'?'floorCase':'fistCase',params=q();
 add(host,'h2',kind==='floor'?'МР-дефекография · клинические примеры':'Влагалищные свищи · МРТ и КТ');
 add(host,'p',kind==='floor'?'Динамические кадры по фазам. Сравнивайте одинаковую пациентку только внутри подписанного исследования. Обзорные фазы сохранены целиком, чтобы видеть PCL и все органы.':'Прямой ход, его оба конца, сфинктеры и леваторы. КТ-урография обозначена отдельно; оригинальные многомодальные композиции сохранены.','f12-note');
 const filters=add(host,'div',null,'f12-grid'),g=add(add(filters,'label','Группа'),'select');g.setAttribute('aria-label','Группа клинических примеров');g.append(option('Все'));for(const x of new Set(topics.map(t=>t.group)))g.append(option(x));
 const search=add(add(filters,'label','Поиск'),'input');search.type='search';search.placeholder='Например: леватор / свод';search.setAttribute('aria-label','Поиск клинических примеров');
 const pick=add(add(host,'label','Клинический пример'),'select');pick.setAttribute('aria-label','Клинический пример');
 const card=add(host,'article',null,'f12-card');let id=topics.find(t=>t.id===params.get(key))?.id||topics[0].id,frame=Number(params.get(kind==='fist'?'fistFrame':'frame'))||0;
 const dialog=add(host,'dialog',null,'f12-dialog'),im=add(dialog,'img'),caption=add(dialog,'p');dialog.prepend(button('Закрыть оригинал',()=>dialog.close()));
 const zoom=(src,label)=>{im.src=src;im.alt=label;caption.textContent=label+' · исходная композиция (может включать другие методы/пациентов, см. подпись).';dialog.showModal();};
 const update=()=>{if(kind==='fist'&&host.closest('section').hidden)return;const u=new URL(location.href);u.searchParams.set(key,id);u.searchParams.set(kind==='fist'?'fistFrame':'frame',String(frame));u.searchParams.set('pelvisOrigin','female');if(kind==='fist'){u.hash='vaginal';}history.replaceState(history.state,'',u);};
 function render(){
  card.replaceChildren();const t=topics.find(t=>t.id===id);if(!t){add(card,'p','Нет подходящих примеров.');return;}
  add(card,'h3',t.title);
  let normals=el('div',null,'f12-links');
  function sync(n){frame=n;normals.replaceChildren(...planes.map(([plane])=>link('Норма · '+plane,femaleFloorNormUrl(kind,id,frame,plane,targetFor(t,kind)))));update();}
  if(t.panels.length)card.append(frameViewer(t.panels,{start:frame,onFrame:sync,zoom,imageDimensions:dimensions}));else{add(card,'p','Отдельный подтверждённый локальный патологический кадр отсутствует.','f12-note');sync(0);}femalePanel(kind,t,card.lastElementChild);
  if(t.comparison){add(card,'p',t.comparison,'f12-note');const compare=phaseComparison(t);if(compare)card.append(compare);}
  if(kind==='floor'){const f=add(card,'figure',null,'f12-scheme');f.innerHTML=scheme(t.scheme);add(f,'figcaption','Условная схема; не сегментация снимка пациентки.');}else card.append(fistScheme(t.scheme));
  add(card,'h4','На что смотреть');add(card,'p',t.signs);add(card,'h4','Диагностическая ловушка');add(card,'p',t.trap,'f12-note');card.append(editableReport(t.report),normals);
  if(kind==='fist'){
   const ref=add(card,'div',null,'f12-links');
   ref.append(link('Учебная модель на мужской норме · Parks / St James','perianal-mri.html?fistula=parks-1&pelvisOrigin=female'),link('Классификации · Garg / RIFIL','perianal-cases.html?pelvisOrigin=female#guide'),link('Контроль лечения','perianal-cases.html?pelvisOrigin=female#followup'),link('Мочевые пути','bladder-urethra.html?pelvisOrigin=female'));
  }
 }
 function filter(reset=false){const term=search.value.toLowerCase().trim();const rows=topics.filter(t=>(g.value==='Все'||t.group===g.value)&&[t.title,t.signs,t.trap].join(' ').toLowerCase().includes(term));if(!rows.some(t=>t.id===id)){id=rows[0]?.id||'';frame=0;}pick.replaceChildren(...rows.map(t=>option(t.title,t.id)));pick.value=id;pick.disabled=!rows.length;render();}
 g.onchange=search.oninput=()=>filter();pick.onchange=()=>{id=pick.value;frame=0;render();};
 host.append(button('Сбросить фильтры',()=>{g.value='Все';search.value='';filter();}),card);
 structuredMap(host,kind);
 const sources=add(host,'details',null,'f12-card');add(sources,'summary','Источники и протокол на 1,5 Т');
 if(kind==='floor'){
  add(sources,'p','GE Voyager 1,5 Т: статические T2 FSE AX/SAG/COR; срединная динамика FIESTA или SSFSE, покой → сокращение → натуживание → повторные эвакуации. Обычно ≥3 попыток, при неполном опорожнении — дополнительные. Контраст для оценки самого пролапса не нужен. Высокое разрешение для леваторов и сфинктеров по задаче.');
  sources.append(link('ESUR 2026','https://doi.org/10.1007/s00330-026-12706-1'),link('ESUR/ESGAR 2017','https://doi.org/10.1007/s00330-016-4471-7'),link('Salvador et al. 2019','https://doi.org/10.1186/s13244-019-0687-9'));
 }else{
  add(sources,'p','GE Voyager 1,5 Т: T2 HR SAG и косые AX/COR вдоль и перпендикулярно каналу/влагалищу, T2 FS/STIR, DWI с ADC; T1 до и T1 FS после КУ по клинической задаче. Для мочевых свищей при необходимости целевая КТ-урография / КТ-цистография. T2/КУ характеризуют ход, но не всегда доказывают проходимость.');
  sources.append(link('Tonolini 2019','https://doi.org/10.1186/s13244-019-0812-9'),link('Wang et al. 2024','https://doi.org/10.3390/medicina60071081'));
 }
 filter();
}
const floorHost=typeof document!=='undefined'&&document.getElementById('floor12');
const fistHost=typeof document!=='undefined'&&document.getElementById('fist12');
if(floorHost)import('./pelvic233.js').then(({figure})=>{
 const reveal=()=>{const details=floorHost.closest('.essence260-detail');if(details)details.before(floorHost);};
 reveal();document.addEventListener('DOMContentLoaded',reveal,{once:true});setTimeout(reveal,0);
 boot(floorHost,'floor',floorTopics,figure);
});
if(fistHost)boot(fistHost,'fist',fistTopics);
