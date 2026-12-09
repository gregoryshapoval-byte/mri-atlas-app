import {orbitProfiles} from './orbits-anatomy-profiles.js';
import {topics,credits,references,comparison} from './orbit-inflammation-data.js';
const $=id=>document.getElementById(id), el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
const params=new URLSearchParams(location.search), byId=new Map(topics.map(t=>[t.id,t]));
let t=byId.get(params.get('topic'))||topics[0],idx=Math.max(0,Math.min(t.frames.length-1,Math.floor(Number(params.get('frame')))-1||0)),mode='focus';
const select=$('topic');for(const item of topics)select.append(new Option(item.title,item.id));select.value=t.id;
function persist(){const q=new URLSearchParams({topic:t.id,frame:String(idx+1)});history.replaceState(null,'','?'+q);}
function external(label,url){const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener';return a;}
const svg=$('viewer'),im=$('image'),normal=$('normalLink');
function renderFrame(){
 const f=t.frames[idx];$('media').hidden=!f;$('missing').hidden=!!f;if(!f)return;
 const [w,h]=f.size,box=mode==='original'?[0,0,1,1]:mode==='panel'?f.panel:f.focus;
 svg.setAttribute('viewBox',box.map((v,i)=>+(v*(i%2?h:w)).toFixed(2)).join(' '));im.setAttribute('href',f.src);im.setAttribute('width',w);im.setAttribute('height',h);
 $('count').textContent=(idx+1)+' / '+t.frames.length;$('prev').disabled=idx===0;$('next').disabled=idx===t.frames.length-1;
 $('frameTitle').textContent=('Реальный пример · '+f.method)+' · '+({ax:'аксиальная',cor:'корональная',sag:'сагиттальная'}[f.plane]);
 $('caption').textContent=f.caption;const c=credits[f.credit],p=$('credit');p.replaceChildren();
 if(c.url)p.append(external(c.title,c.url),document.createTextNode(' · '),external(c.license,c.licenseUrl),document.createTextNode(' · Ориентация сохранена; отображается выбранное окно. '));
 else p.append(document.createTextNode(c.title+' · '));p.append(document.createTextNode(c.detail));
 $('full').setAttribute('aria-pressed',String(mode==='panel'));$('full').textContent=mode==='panel'?'Прицельный кадр':'Весь кадр';
 $('original').hidden=f.credit==='normal';$('original').setAttribute('aria-pressed',String(mode==='original'));
 const plane=f.plane,profile=orbitProfiles.find(x=>x.id===f.orbit),ref=profile.planes[plane]||profile.planes.cor;
 const series=profile.planes[plane]?plane:'cor';
 normal.href='brain.html?set=multiplanar&series='+series+'&frame='+ref.frame+'&orbit='+f.orbit+'&returnInflammation='+t.id+'&inflammationFrame='+(idx+1);
}
function renderScheme(kind){
 const label=(x,y,txt)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+txt+'</text>';
 const shape={pre:'<path d="M57 60Q18 105 57 151" fill="none" stroke="#f77777" stroke-width="12"/>',cell:'<path d="M96 60Q195 38 265 105Q195 172 96 151Z" fill="#f77777" opacity=".35"/>',spa:'<path d="M116 52Q190 45 238 62Q185 82 116 52Z" fill="#f77777" stroke="#f5d379" stroke-width="3"/>',abs:'<ellipse cx="164" cy="143" rx="29" ry="18" fill="#9d4249" stroke="#f7dd68" stroke-width="4"/>',apex:'<path d="M251 89L294 89L304 116L251 116Z" fill="#f77777"/>',ioi:'<path d="M105 63Q157 42 235 88Q252 128 198 153Q136 145 105 63Z" fill="#f77777" opacity=".55"/>',muscle:'<path d="M99 65Q175 35 263 102Q176 73 99 75Z" fill="#f77777"/>',gland:'<ellipse cx="101" cy="56" rx="26" ry="15" fill="#f77777"/>',fib:'<path d="M124 65L166 57L222 84L205 145L145 159L124 127Z" fill="#9d4249" opacity=".75"/>',sclera:'<path d="M82 67A43 43 0 0 1 82 144" fill="none" stroke="#f77777" stroke-width="9"/>',sinus:'<rect x="119" y="169" width="111" height="28" rx="8" fill="#f77777" opacity=".8"/>'};
 $('scheme').innerHTML=label(170,16,'Условный продольный срез · переднее слева')+'<path d="M73 42L285 105L73 163" fill="#365366" stroke="#a9c1d1" stroke-width="2"/><path d="M81 58L266 105L81 148" fill="none" stroke="#e4a76b" stroke-width="5"/><path d="M105 105L289 105" stroke="#f7dd68" stroke-width="6"/><circle cx="69" cy="105" r="39" fill="#607d91" stroke="#c2d6e7" stroke-width="2"/><path d="M73 42L49 69M49 142L73 163" stroke="#7bacc7" stroke-width="2" stroke-dasharray="4 4"/>'+shape[kind]+label(64,188,'Глаз')+label(175,218,'Смежные пазухи')+label(279,173,'Верхушка')+label(170,245,'Красный — условное поражение')+label(170,263,'Жёлтый — зрительный нерв');
 $('schemeLegend').textContent='Топографическая схема, не сегментация пациента. Сторона не задана. Пунктир — условная проекция передней границы орбиты, оранжевый — мышечный конус; красный выделяет обсуждаемую зону. Пристеночная коллекция и свободный абсцесс показаны отдельно.';
}

function render(){$('topicTitle').textContent=t.title;for(const k of ['signs','diff','limit','report','conclusion'])$(k).textContent=t[k];renderScheme(t.scheme);renderFrame();persist();}
select.addEventListener('change',()=>{t=byId.get(select.value);idx=0;mode='focus';render();});
$('prev').onclick=()=>{if(idx>0){idx--;mode='focus';renderFrame();persist();}};$('next').onclick=()=>{if(idx<t.frames.length-1){idx++;mode='focus';renderFrame();persist();}};
$('full').onclick=()=>{mode=mode==='panel'?'focus':'panel';renderFrame();};$('original').onclick=()=>{mode=mode==='original'?'focus':'original';renderFrame();};
for(const [name,...cells]of comparison){const row=el('div');row.className='comparison-row';row.append(el('strong',name),...cells.map(x=>el('span',x)));$('comparison').append(row);}
for(const [title,url]of references){const li=el('li');li.append(external(title,url));$('sources').append(li);}
render();
