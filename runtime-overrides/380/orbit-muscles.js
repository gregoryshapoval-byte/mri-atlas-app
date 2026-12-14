import {orbitProfiles} from './orbits-anatomy-profiles.js';
import {topics,credits,references,comparison} from './orbit-muscles-data.js';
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
 $('frameTitle').textContent=(f.credit==='normal'?'Нормальная МР-анатомия':f.comparator?'Сравнительный нормальный МР-кадр':'Реальный МР-пример')+' · '+({ax:'аксиальная',cor:'корональная',sag:'сагиттальная'}[f.plane]);
 $('caption').textContent=f.caption;const c=credits[f.credit],p=$('credit');p.replaceChildren();
 if(c.url)p.append(external(c.title,c.url),document.createTextNode(' · '),external(c.license,c.licenseUrl),document.createTextNode(' · Ориентация сохранена; отображается выбранное окно. '));
 else p.append(document.createTextNode(c.title+' · '));p.append(document.createTextNode(c.detail));
 $('full').setAttribute('aria-pressed',String(mode==='panel'));$('full').textContent=mode==='panel'?'Прицельный кадр':'Весь кадр';
 $('original').hidden=f.credit==='normal';$('original').setAttribute('aria-pressed',String(mode==='original'));
 const plane=f.plane,profile=orbitProfiles.find(x=>x.id===f.orbit),ref=profile.planes[plane]||profile.planes.cor;
 const series=profile.planes[plane]?plane:'cor';
 normal.href='brain.html?set=multiplanar&series='+series+'&frame='+ref.frame+'&orbit='+f.orbit+'&returnMuscle='+t.id+'&muscleFrame='+(idx+1);
}
function renderScheme(kind){
 const txt=(x,y,s,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+s+'</text>';
 const oval=(x,y,rx,ry,color,id)=>'<ellipse '+(id?'data-atlas-id="'+id+'" ':'')+'cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+color+'"/>';
 const m='#e4a76b',hot='#f77777',nerve='#f7dd68',fat='#385669';
 const thick=kind==='ted'||kind==='apex'||kind==='activity',apex=kind==='apex',myo=kind==='myositis';
 let out=txt(170,15,'Коронально · передняя проекция')+txt(85,33,'П')+txt(255,33,'Л');
 for(const [x,side]of [[85,'R'],[255,'L']]){
  out+=oval(x,103,64,61,fat)+oval(x,103,apex?12:17,apex?12:17,nerve,7024);
  const medial=side==='R'?x+37:x-37,lat=side==='R'?x-37:x+37;
  const col=(id)=>kind===id||thick||myo&&id==='lateral'&&side==='R'?hot:m;
  out+=oval(medial,103,thick?18:6,thick?22:17,col('medial'),5014);
  out+=oval(lat,103,myo&&side==='R'?15:6,myo&&side==='R'?25:17,col('lateral'),5015);
  out+=oval(x,65,thick?22:17,thick?13:6,col('superior'),5016)+oval(x,54,13,3,col('superior'));
  out+=oval(x,141,thick?22:17,thick?14:6,col('inferior'),5017);
  out+=oval(side==='R'?x+30:x-30,63,7,5,kind==='oblique'?hot:m,5018)+oval(side==='R'?x+24:x-24,149,11,4,kind==='oblique'?hot:m,5019);
  if(kind==='fat')out+= '<ellipse cx="'+x+'" cy="103" rx="70" ry="67" fill="none" stroke="#72b7fb" stroke-width="3"/>';
  if(kind==='atrophy'&&side==='R')out+=oval(lat,103,4,9,'#819aab',5015);
 }
 out+=txt(170,179,'Жёлтый — зрительный нерв');
 out+=txt(170,197,'Продольная схема · переднее слева');
 out+='<circle cx="48" cy="250" r="29" fill="#314b60" stroke="#adc6dc"/>';
 const color=thick||myo?hot:m;
 out+='<path d="M71 230 Q130 207 265 245 Q130 '+(thick||myo?'255':'227')+' 71 237Z" fill="'+color+'"/>';
 out+='<path d="M66 232L94 226" stroke="'+(myo?hot:m)+'" stroke-width="'+(myo?8:3)+'" stroke-linecap="round"/>';
 out+='<path d="M75 251L282 247" stroke="'+nerve+'" stroke-width="6" stroke-linecap="round"/>';
 out+=txt(48,293,'Глаз')+txt(153,280,'Брюшко')+txt(280,293,'Верхушка')+txt(111,216,'Сухожилие');
 $('scheme').innerHTML=out;
 $('schemeLegend').textContent='Условная схема темы (не повторяет выбранный кадр): правая сторона пациента слева; верхние мышцы сверху, нижние снизу. Красный — выбранная мышца или условное поражение, оранжевый — остальные мышцы, синий — жир; не сегментация пациента. '+(kind==='myositis'?'Миозит может вовлекать сухожилие, но не всегда.':thick?'Веретенообразное увеличение брюшка и относительное сохранение сухожилия характерны, но не обязательны.':kind==='oblique'?'Косые мышцы показаны как ориентиры, не полный анатомический ход.':'');
}

function render(){$('topicTitle').textContent=t.title;for(const k of ['signs','diff','limit','report','conclusion'])$(k).textContent=t[k];renderScheme(t.scheme);renderFrame();persist();}
select.addEventListener('change',()=>{t=byId.get(select.value);idx=0;mode='focus';render();});
$('prev').onclick=()=>{if(idx>0){idx--;mode='focus';renderFrame();persist();}};$('next').onclick=()=>{if(idx<t.frames.length-1){idx++;mode='focus';renderFrame();persist();}};
$('full').onclick=()=>{mode=mode==='panel'?'focus':'panel';renderFrame();};$('original').onclick=()=>{mode=mode==='original'?'focus':'original';renderFrame();};
for(const [name,...cells]of comparison){const row=el('div');row.className='comparison-row';row.append(el('strong',name),...cells.map(x=>el('span',x)));$('comparison').append(row);}
for(const [title,url]of references){const li=el('li');li.append(external(title,url));$('sources').append(li);}
render();
