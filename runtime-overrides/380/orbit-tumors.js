import {orbitProfiles} from './orbits-anatomy-profiles.js';
import {topics,credits,references,comparison} from './orbit-tumors-data.js';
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
 normal.href='brain.html?set=multiplanar&series='+series+'&frame='+ref.frame+'&orbit='+f.orbit+'&returnTumor='+t.id+'&tumorFrame='+(idx+1);
}
function renderScheme(kind){
 const label=(x,y,txt)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+txt+'</text>';
 const shape={
 mold:'<path d="M105 64Q153 43 218 76L248 108Q192 151 116 143L107 122Q167 134 188 102Q155 72 105 81Z" fill="#f77777" opacity=".8"/>',
 nerve:'<path d="M109 105Q161 75 213 105Q161 135 109 105Z" fill="#f77777" stroke="#ffe079" stroke-width="2"/>',
 sheath:'<path d="M109 93L251 93M109 117L251 117" stroke="#f77777" stroke-width="12" stroke-linecap="round"/>',
 apex:'<path d="M237 71Q276 47 308 76L314 132L250 146L205 110Z" fill="#f77777" opacity=".85"/>',
 oval:'<ellipse cx="161" cy="132" rx="39" ry="25" fill="#f77777" stroke="#ffb8aa" stroke-width="2"/>',
 muscle:'<ellipse cx="139" cy="67" rx="29" ry="16" fill="#f77777"/>',
 cyst:'<ellipse cx="97" cy="49" rx="24" ry="19" fill="#627c90" stroke="#f77777" stroke-width="5"/>',
 gland:'<ellipse cx="100" cy="55" rx="33" ry="22" fill="#f77777" stroke="#ffb8aa" stroke-width="2"/>'
 };
 $('scheme').innerHTML=label(170,16,'Условный продольный срез · переднее слева')+'<path d="M73 42L285 105L73 163" fill="#365366" stroke="#a9c1d1" stroke-width="2"/><path d="M81 58L266 105L81 148" fill="none" stroke="#e4a76b" stroke-width="5"/><path d="M105 105L289 105" stroke="#f7dd68" stroke-width="6"/><circle cx="69" cy="105" r="39" fill="#607d91" stroke="#c2d6e7" stroke-width="2"/><path d="M73 42L49 69M49 142L73 163" stroke="#7bacc7" stroke-width="2" stroke-dasharray="4 4"/>'+shape[kind]+label(64,188,'Глаз')+label(175,218,'Смежные пазухи')+label(279,173,'Верхушка')+label(170,245,'Красный — условное поражение')+label(170,263,'Жёлтый — зрительный нерв');
 $('schemeLegend').textContent='Условная топография, не сегментация конкретного пациента. Красным обозначено образование: вдоль нерва, вокруг его оболочки, в конусе, около стенки, верхушки или слёзной железы. Жёлтый — зрительный нерв. Размер и сторона условны.';
}

function render(){$('topicTitle').textContent=t.title;for(const k of ['signs','diff','limit','report','conclusion'])$(k).textContent=t[k];renderScheme(t.scheme);renderFrame();persist();}
select.addEventListener('change',()=>{t=byId.get(select.value);idx=0;mode='focus';render();});
$('prev').onclick=()=>{if(idx>0){idx--;mode='focus';renderFrame();persist();}};$('next').onclick=()=>{if(idx<t.frames.length-1){idx++;mode='focus';renderFrame();persist();}};
$('full').onclick=()=>{mode=mode==='panel'?'focus':'panel';renderFrame();};$('original').onclick=()=>{mode=mode==='original'?'focus':'original';renderFrame();};
for(const [name,...cells]of comparison){const row=el('div');row.className='comparison-row';row.append(el('strong',name),...cells.map(x=>el('span',x)));$('comparison').append(row);}
for(const [title,url]of references){const li=el('li');li.append(external(title,url));$('sources').append(li);}
render();
