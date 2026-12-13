import {shoulderConsole} from './shoulder-console.js';
import {cases} from './biceps-stage6-data.js';
const groups=[['biceps','Длинная головка'],['pulley','Удерживающий комплекс'],['impingement','Импинджменты']];
const aliases={'biceps-case-1':'pulley','biceps-case-2':'pulley-lesion','biceps-case-3':'tendinopathy','biceps-case-4':'partial','biceps-case-5':'complete','biceps-case-11':'subluxation','biceps-axial-course':'normal','pulley-comparison':'pulley','anat':'normal','signs':'tendinopathy','reports':'normal'};
const $=id=>document.getElementById(id);
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function link(text,href){const a=node('a',text);a.href=href;return a}
function button(text,action,active=false){const b=node('button',text);b.type='button';b.onclick=action;b.setAttribute('aria-pressed',String(active));return b}
export function normalUrl(frame){return 'shoulder-mri.html?'+new URLSearchParams({series:frame.series,frame:String(frame.frame),structure:String(frame.structure)})}
export function scheme(kind){
 const start='<svg class="scheme" viewBox="0 0 360 210" role="img" aria-label="Условная схема, не МР-срез" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="1" width="358" height="208" rx="12" fill="#101b28" stroke="#34495c"/>';
 const tendon='<path d="M35 81 Q85 70 125 101" stroke="#80c5c5" stroke-width="13" stroke-linecap="round" fill="none"/><path d="M325 81 Q275 70 235 101" stroke="#9faadf" stroke-width="13" stroke-linecap="round" fill="none"/>';
 if(['normal','thick','partial','empty','medial','dislocation'].includes(kind)){
 const bone='<path class="bone" d="M24 116 Q65 68 116 97 L150 136 Q180 160 210 136 L244 97 Q295 68 336 116 L336 165 H24Z"/>';
 const pos=kind==='medial'?142:kind==='dislocation'?101:180;
 const marker=kind==='empty'?'<ellipse cx="180" cy="125" rx="17" ry="12" fill="none" stroke="#f18b83" stroke-dasharray="4 3"/><text x="180" y="57" text-anchor="middle">Пустая борозда</text>':`<ellipse class="${kind==='normal'?'tendon':'alert'}" cx="${pos}" cy="121" rx="${kind==='thick'?25:17}" ry="${kind==='thick'?17:12}"/><path d="M180 50 L${pos} 101" stroke="#e5be70" stroke-width="2"/><text x="180" y="43" text-anchor="middle">Длинная головка</text>${kind==='partial'?'<path d="M174 111 L184 131" stroke="#eff9ff" stroke-width="3"/>':''}`;
 return start+bone+tendon+marker+'<text x="19" y="185">Малый бугорок</text><text x="341" y="185" text-anchor="end">Большой бугорок</text><text x="25" y="22" class="small">Медиальная петля</text><text x="335" y="22" class="small" text-anchor="end">Латеральная петля</text><text x="180" y="203" class="small" text-anchor="middle">Условный поперечный вид · не в масштабе</text></svg>';
 }
 if(kind==='acromion'){return start+['M20 82 H95','M141 82 Q178 62 216 91','M260 70 Q299 66 338 96 L338 109'].map((d,i)=>`<path d="${d}" stroke="#c2ccd5" stroke-width="13" fill="none" stroke-linecap="round"/><text x="${[58,178,300][i]}" y="135" text-anchor="middle">${['I · плоский','II · изогнутый','III · крючок'][i]}</text>`).join('')+'<path d="M145 166 Q180 200 215 166" stroke="#c2ccd5" stroke-width="11" fill="none"/><text x="180" y="155" text-anchor="middle">IV · выпуклый (доп.)</text></svg>'}
 if(kind==='os')return start+'<path class="bone" d="M32 67 H205 L215 102 H32Z M228 67 H329 L329 102 H238Z"/><path d="M218 58 L232 113" stroke="#f18b83" stroke-width="5" stroke-dasharray="5 3"/><text x="225" y="43" text-anchor="middle">Зона несращения</text><text x="110" y="122" text-anchor="middle">Акромион</text><text x="282" y="122" text-anchor="middle">Фрагмент</text><text x="180" y="180" text-anchor="middle">Оценить отёк с обеих сторон щели</text></svg>';
 if(kind==='subacromial')return start+'<path class="bone" d="M28 43 H320 V66 H28Z"/><circle class="bone" cx="215" cy="142" r="51"/><path d="M34 105 Q110 83 214 89" stroke="#80c5c5" stroke-width="13" fill="none"/><path d="M87 76 Q151 66 236 76" stroke="#99b9f3" stroke-width="5" fill="none"/><path d="M170 69 V95" stroke="#f18b83" stroke-width="5"/><text x="36" y="33">Акромион</text><text x="185" y="57" class="small">Зона конфликта</text><text x="30" y="135">Манжета</text><text x="215" y="196" text-anchor="middle">Головка плечевой кости</text></svg>';
 if(kind==='subcoracoid')return start+'<circle class="bone" cx="246" cy="113" r="61"/><ellipse class="bone" cx="107" cy="73" rx="45" ry="23"/><path d="M47 144 Q95 112 176 100" stroke="#80c5c5" stroke-width="13" fill="none"/><path d="M151 80 L188 91" stroke="#f18b83" stroke-width="5"/><text x="107" y="36" text-anchor="middle">Клювовидный отросток</text><text x="26" y="171">Подлопаточное</text><text x="244" y="190" text-anchor="middle">Головка / малый бугорок</text><text x="180" y="57" class="small">Интервал</text></svg>';
 return start+'<path class="bone" d="M30 42 Q105 75 87 165 H30Z"/><circle class="bone" cx="245" cy="125" r="63"/><path d="M104 70 L131 94 L88 99Z" fill="#9faadf"/><path d="M118 45 Q178 48 224 80" stroke="#80c5c5" stroke-width="12" fill="none"/><circle class="alert" cx="133" cy="77" r="9"/><text x="21" y="25">Задневерхняя губа</text><text x="185" y="35">Манжета</text><text x="26" y="188">Гленоид</text><text x="245" y="197" text-anchor="middle">Головка</text><text x="147" y="109" class="small">Зона контакта</text></svg>';
}
let active=cases[0],index=0,compare=false;
let hash=location.hash.slice(1);try{hash=decodeURIComponent(hash)}catch{}
const requested=new URLSearchParams(location.search).get('case')||aliases[hash]||hash;
try{const saved=JSON.parse(sessionStorage.getItem('biceps-stage6')||'null');active=cases.find(c=>c.id===requested)||cases.find(c=>c.id===saved?.id)||active;index=active.id===saved?.id?Math.min(Math.max(0,saved.index||0),active.frames.length-1):0;compare=Boolean(saved?.compare)}catch{}
if(new URLSearchParams(location.search).has('frame'))index=Math.max(0,Math.min(active.frames.length-1,Math.trunc(Number(new URLSearchParams(location.search).get('frame'))||0)));
function save(){try{sessionStorage.setItem('biceps-stage6',JSON.stringify({id:active.id,index,compare}))}catch{}}
function choose(c){active=c;index=0;render();save()}
function photo(f,label){const fig=node('figure',null,'imagebox'), b=button('',()=>{const d=$('zoom');d.querySelector('img').src=f.src;d.querySelector('img').alt=label;d.showModal()});b.setAttribute('aria-label','Увеличить: '+label);const img=node('img');img.src=f.src;img.alt=label;if(f.structure&&label.includes("другой пациент"))img.dataset.focusStructure=String(f.structure);b.append(img);fig.append(b,node('figcaption',label));return fig}
function render(){
 $('groups').replaceChildren(...groups.map(([id,title])=>button(title,()=>choose(cases.find(c=>c.group===id)),active.group===id)));
 $('choices').replaceChildren(...cases.filter(c=>c.group===active.group).map(c=>button(c.title,()=>choose(c),c===active)));
 const f=active.frames[index],v=$('viewer');v.replaceChildren(node('h2',active.title),node('p',active.visibility,'method'));
 if(active.group==='impingement')v.append(node('p','Кадры демонстрируют анатомию или отдельные сопутствующие признаки. Диагноз импинджмента этими кадрами не подтверждён.','notice'));
 const images=node('div',null,'images'+(compare&&f.normal&&f.normal.src!==f.src?' compare':''));
 images.append(photo(f,f.caption));if(compare&&f.normal&&f.normal.src!==f.src)images.append(photo(f.normal,'Норма · другой пациент, близкий уровень · '+f.normal.caption));
 v.append(images); if(['pulley','pulley-lesion','subluxation','dislocation'].includes(active.id))v.append(node('p','Нативные МР-снимки и МР-артрограммы из разных наблюдений; это не динамика одного пациента.','muted'));
 const nav=node('div',null,'controls'),prev=button('←',()=>{index--;render();save()}),next=button('→',()=>{index++;render();save()});
 prev.disabled=index===0;next.disabled=index===active.frames.length-1;nav.append(prev,node('span',(index+1)+' / '+active.frames.length),next);
 const toggle=button(compare?'Скрыть норму':'Сравнить с нормой',()=>{compare=!compare;render();save()},compare);toggle.disabled=!f.normal||f.normal.src===f.src;nav.append(toggle);v.append(nav);
 v.append(f.url?link(f.source,f.url):node('p',f.source,'muted'));if(f.licenseUrl)v.append(link('Лицензия',f.licenseUrl));
 if(f.normal){const p=node('p');p.append(link('Открыть норму в той же плоскости с точками →',normalUrl(f.normal)));v.append(p)}
 const diagram=$('diagram');diagram.replaceChildren(node('h2','Учебная схема · локализация'));diagram.insertAdjacentHTML('beforeend',scheme(active.scheme));diagram.append(node('p','Оригинальная условная схема, не сегментация показанного изображения.','muted'));
 const report=$('report');report.replaceChildren(node('h2','Что искать на МРТ'),node('p',active.sign),node('p',active.trap,'notice'),node('h3','Учебный пример описания (условный)'),node('p',active.description,'reportText'),node('h3','Заключение'),node('p',active.conclusion),button('Скопировать описание и заключение',async()=>{try{await navigator.clipboard.writeText(active.description+'\nЗаключение: '+ active.conclusion)}catch{const selection=window.getSelection();const range=document.createRange();range.selectNodeContents(report);selection.removeAllRanges();selection.addRange(range)}}));
 shoulderConsole('biceps',active,cases,f);
}
$('closeZoom').onclick=()=>$('zoom').close();$('zoom').onclick=e=>{if(e.target===$('zoom'))$('zoom').close()};
render();
