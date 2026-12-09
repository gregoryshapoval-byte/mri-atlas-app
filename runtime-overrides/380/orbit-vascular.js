import {orbitProfiles} from './orbits-anatomy-profiles.js';
import {topics,credits,references,comparison} from './orbit-vascular-data.js';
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
 $('frameTitle').textContent=('Реальный пример · '+f.method)+' · '+(f.projection?'ангиографическая проекция':{ax:'аксиальная',cor:'корональная',sag:'сагиттальная'}[f.plane]);
 $('caption').textContent=f.caption;const c=credits[f.credit],p=$('credit');p.replaceChildren();
 if(c.url)p.append(external(c.title,c.url),document.createTextNode(' · '),external(c.license,c.licenseUrl),document.createTextNode(' · Ориентация сохранена; отображается выбранное окно. '));
 else p.append(document.createTextNode(c.title+' · '));p.append(document.createTextNode(c.detail));
 $('full').setAttribute('aria-pressed',String(mode==='panel'));$('full').textContent=mode==='panel'?'Прицельный кадр':'Весь кадр';
 $('original').hidden=f.credit==='normal';$('original').setAttribute('aria-pressed',String(mode==='original'));
 const plane=f.plane,profile=orbitProfiles.find(x=>x.id===f.orbit),ref=profile.planes[plane]||profile.planes.cor;
 const series=profile.planes[plane]?plane:'cor';
 normal.href='brain.html?set=multiplanar&series='+series+'&frame='+ref.frame+'&orbit='+f.orbit+'&returnVascular='+t.id+'&vascularFrame='+(idx+1);
}
function renderScheme(kind){
 const label=(x,y,txt)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+txt+'</text>';
 const shape={
 oval:'<ellipse cx="161" cy="132" rx="34" ry="23" fill="#559fe1" stroke="#b6e4ff" stroke-width="2"/>',
 cysts:'<g fill="#4eacc9" stroke="#b6e4ff" stroke-width="2"><ellipse cx="115" cy="57" rx="24" ry="17"/><ellipse cx="153" cy="70" rx="22" ry="28"/><ellipse cx="155" cy="114" rx="24" ry="20"/><ellipse cx="198" cy="118" rx="26" ry="19"/></g><path d="M131 114h48" stroke="#ed896e" stroke-width="3"/>',
 vein:'<path d="M98 68Q135 33 161 75T221 83L273 98" fill="none" stroke="#62a8ff" stroke-width="13" stroke-linecap="round"/>',
 thrombus:'<path d="M104 64Q180 43 267 96" fill="none" stroke="#62a8ff" stroke-width="15"/><path d="M146 58Q178 62 207 72" fill="none" stroke="#cf6a78" stroke-width="10"/>',
 avm:'<path d="M102 62Q156 60 126 89T164 118T203 72L269 93M113 77Q168 31 185 88T235 82" fill="none" stroke="#ed896e" stroke-width="6"/><path d="M125 92Q183 145 261 101" fill="none" stroke="#62a8ff" stroke-width="7"/>',
 'sinus-thrombus':'<ellipse cx="280" cy="105" rx="25" ry="26" fill="#627be5"/><ellipse cx="280" cy="105" rx="15" ry="16" fill="#cf6a78"/><path d="M93 65Q175 43 266 96" fill="none" stroke="#62a8ff" stroke-width="9"/>',
 hemangioma:'<path d="M112 63Q125 44 145 59Q168 45 183 70Q205 92 181 114Q164 132 143 118Q119 132 107 107Q89 83 112 63Z" fill="#ed896e" stroke="#ffc6ac" stroke-width="2"/><path d="M115 83L173 98M138 65L136 112" stroke="#9a4f68" stroke-width="3"/>',
 fistula:'<ellipse cx="280" cy="105" rx="25" ry="26" fill="#627be5"/><path d="M93 65Q175 43 266 96" fill="none" stroke="#62a8ff" stroke-width="13"/><path d="M303 75L284 105" stroke="#ed896e" stroke-width="7"/>'
 };
 $('scheme').innerHTML=label(170,16,'Условный продольный срез · переднее слева')+'<path d="M73 42L285 105L73 163" fill="#365366" stroke="#a9c1d1" stroke-width="2"/><path d="M81 58L266 105L81 148" fill="none" stroke="#e4a76b" stroke-width="5"/><path d="M105 105L289 105" stroke="#f7dd68" stroke-width="6"/><circle cx="69" cy="105" r="39" fill="#607d91" stroke="#c2d6e7" stroke-width="2"/><path d="M73 42L49 69M49 142L73 163" stroke="#7bacc7" stroke-width="2" stroke-dasharray="4 4"/>'+shape[kind]+label(64,188,'Глаз')+label(175,218,'Смежные пазухи')+label(279,173,'Верхушка')+label(170,245,'Синий — сосудистые полости')+label(170,263,'Жёлтый — зрительный нерв');
 $('schemeLegend').textContent='Условная схема, не сегментация пациента. Синий — венозные или кистозные пространства; красный — артериальный поток либо тромб/кровь или солидная гемангиома по теме. Жёлтый — зрительный нерв. Сторона и размеры условны.';
}

function render(){$('topicTitle').textContent=t.title;for(const k of ['signs','diff','limit','report','conclusion'])$(k).textContent=t[k];renderScheme(t.scheme);renderFrame();persist();}
select.addEventListener('change',()=>{t=byId.get(select.value);idx=0;mode='focus';render();});
$('prev').onclick=()=>{if(idx>0){idx--;mode='focus';renderFrame();persist();}};$('next').onclick=()=>{if(idx<t.frames.length-1){idx++;mode='focus';renderFrame();persist();}};
$('full').onclick=()=>{mode=mode==='panel'?'focus':'panel';renderFrame();};$('original').onclick=()=>{mode=mode==='original'?'focus':'original';renderFrame();};
for(const [name,...cells]of comparison){const row=el('div');row.className='comparison-row';row.append(el('strong',name),...cells.map(x=>el('span',x)));$('comparison').append(row);}
for(const [title,url]of references){const li=el('li');li.append(external(title,url));$('sources').append(li);}
render();
