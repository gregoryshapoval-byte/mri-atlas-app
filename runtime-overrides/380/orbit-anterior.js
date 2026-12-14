import {orbitProfiles} from './orbits-anatomy-profiles.js';
const group=location.pathname.endsWith('/orbit-apex.html')?'apex':location.pathname.endsWith('/orbit-lacrimal.html')?'lacrimal':'globe';
const {topics,credits,references,comparison}=await import('./orbit-'+group+'-data.js');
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
 $('frameTitle').textContent=((f.comparator||f.caption.includes('Сравнительный нормальный'))?'Нормальный сравнительный кадр · '+f.method:'Реальный пример · '+f.method)+' · '+(f.unspecified?'плоскость в источнике не уточнена':f.projection?'ангиографическая проекция':{ax:'аксиальная',cor:'корональная',sag:'сагиттальная'}[f.plane]);
 $('caption').textContent=f.caption;const c=credits[f.credit],p=$('credit');p.replaceChildren();
 if(c.url)p.append(external(c.title,c.url),document.createTextNode(' · '),external(c.license,c.licenseUrl),document.createTextNode(' · Ориентация сохранена; отображается выбранное окно. '));
 else p.append(document.createTextNode(c.title+' · '));p.append(document.createTextNode(c.detail));
 $('full').setAttribute('aria-pressed',String(mode==='panel'));$('full').textContent=mode==='panel'?'Прицельный кадр':'Весь кадр';
 $('original').hidden=f.credit==='normal';$('original').setAttribute('aria-pressed',String(mode==='original'));
 const plane=f.plane,profile=orbitProfiles.find(x=>x.id===f.orbit),ref=profile.planes[plane]||profile.planes.cor;
 const series=profile.planes[plane]?plane:'cor';
 normal.href='brain.html?set=multiplanar&series='+series+'&frame='+ref.frame+'&orbit='+f.orbit+'&returnAnterior='+group+'&anteriorTopic='+t.id+'&anteriorFrame='+(idx+1);
}
function renderScheme(kind){
 const target=(id,shape)=>'<g data-atlas-id="'+id+'">'+shape+'</g>';
 const text=(x,y,str)=>'<text x="'+x+'" y="'+y+'" text-anchor="middle">'+str+'</text>';
 const e=(cx,cy,rx,ry,c)=>'<ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+c+'" stroke="#e3edf6" stroke-width="1.5"/>';
 const l=(d,c,w=5)=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 const pink='#d77c88',blue='#4c9ec5',gold='#ffde72',purple='#a88be4';
 if(group==='apex'){
 const mark={apex:e(153,116,22,22,pink),sinus:e(254,116,30,27,purple),spread:l('M142 172L153 116L254 116',pink,9)}[kind];
 $('scheme').innerHTML=text(170,16,'Условная аксиальная схема · переднее слева')+target(865810,e(60,116,38,35,'#526f85'))+target(7024,l('M97 116L199 116',gold,7))+l('M106 71L153 103L197 87','#a3b8c5',3)+l('M106 161L153 129L197 145','#a3b8c5',3)+e(254,116,35,34,'#385e88')+e(254,116,13,13,'#a3b8c5')+mark+text(60,170,'Глазное яблоко')+text(153,194,'Верхушка')+text(254,170,'Кавернозный синус')+text(170,222,'Жёлтый — зрительный нерв')+text(170,244,'Синий — венозный синус; серый — ВСА');
 $('schemeLegend').textContent='Схема локализации, не МР-срез. Розовый/фиолетовый обозначает выбранную зону, не границу поражения. ВСА — внутренняя сонная артерия.';
 }else if(group==='lacrimal'){
 const gland=target(865830,e(58,53,28,15,blue)),sac=target(865831,e(194,101,9,18,blue)),duct=target(865832,l('M194 114L202 188',blue,8));
 const shape={
 gland:e(58,53,39,25,pink),bilateral:e(58,53,39,25,pink)+e(282,53,39,25,pink),
 'gland-mass':e(61,53,29,22,purple),invasive:e(61,53,42,24,pink)+l('M62 54L26 25',pink,10),
 sac:e(194,102,18,28,blue),'sac-inflamed':e(194,102,21,32,pink)+e(194,102,14,24,blue),
 'gland-cyst':e(82,66,18,13,blue),'sac-mass':e(194,104,21,27,purple)+l('M195 128L201 173',purple,12),duct:l('M192 112L199 153',blue,15)+l('M184 157H216',pink,4)};
 $('scheme').innerHTML=text(170,16,'Условная схема спереди')+e(101,106,64,49,'#435c73')+e(239,106,64,49,'#435c73')+e(102,106,20,20,'#7695af')+e(239,106,20,20,'#7695af')+gland+target(865830,e(282,53,28,15,blue))+sac+duct+l('M170 118L151 188H188','#a3b8c5',2)+shape[kind]+text(170,216,'Железы — верхнелатерально')+text(170,238,'Мешок и проток — медиально')+text(170,260,'Синий — аппарат; розовый — изменения');
 $('schemeLegend').textContent='Схема слезопродуцирующего и слезоотводящего аппарата; сторона условна, не маска пациента.';
 }else{
 const wall=e(139,125,90,72,'#37576c')+e(139,125,84,66,'#526f85')+target(865812,e(69,125,14,35,'#a6b9ca'))+target(7024,l('M225 125L301 125',gold,9));
 if(kind==='trilateral'){ $('scheme').innerHTML=text(170,16,'Условная срединная схема ГМ')+e(170,118,119,79,'#435c73')+l('M107 145Q150 166 198 132','#a3b8c5',4)+e(194,104,17,17,purple)+e(135,145,15,16,purple)+text(194,76,'Пинеальная область')+text(135,178,'Супраселлярная область')+text(170,238,'Внутричерепные опухоли при ретинобластоме'); $('schemeLegend').textContent='Условная схема, не МР-срез. Фиолетовым отмечены две типичные зоны внутричерепной эмбриональной опухоли.';return; }
 const shape={
 'retinal-mass':e(199,146,24,22,purple),'invasion':e(207,145,33,27,purple)+l('M222 125L280 125',pink,12),
 trilateral:e(277,64,14,15,purple)+e(296,95,10,10,purple)+e(205,140,21,20,purple),
 detachment:l('M112 66L219 125L112 184',blue,6)+e(174,152,13,11,blue),
 stalk:l('M84 125L220 125',purple,8)+l('M106 68L155 125L106 182',blue,4),
 'choroid-mass':e(203,149,23,20,purple),
 'choroid-detachment':l('M100 65Q175 113 191 68M100 184Q175 137 191 181',blue,8),
 coloboma:e(224,154,26,21,blue),wall:l('M200 70Q259 125 201 180',pink,11),
 vitreous:e(134,138,46,32,pink),external:e(175,39,39,24,purple),
 anterior:e(91,83,20,16,purple)};
 $('scheme').innerHTML=text(170,16,'Условный продольный срез · переднее слева')+wall+shape[kind]+text(64,220,'Хрусталик')+text(164,238,'Стекловидное тело')+text(268,220,'Зрительный нерв')+text(170,264,'Синий — жидкость/мембрана; фиолетовый — масса');
 $('schemeLegend').textContent='Схема топографии, не МР-срез и не сегментация. Жёлтый — зрительный нерв; розовый — воспаление/инвазия, фиолетовый — патологическая ткань, синий — жидкость/мембрана.';
 }
}
function render(){$('topicTitle').textContent=t.title;for(const k of ['signs','diff','limit','report','conclusion'])$(k).textContent=t[k];renderScheme(t.scheme);if(group==='apex'){const links=$('topicLinks');links.replaceChildren();for(const [title,url] of t.links){const a=el('a',title);a.href=url;links.append(el('p'));links.lastChild.append(a);}}renderFrame();persist();}
select.addEventListener('change',()=>{t=byId.get(select.value);idx=0;mode='focus';render();});
$('prev').onclick=()=>{if(idx>0){idx--;mode='focus';renderFrame();persist();}};$('next').onclick=()=>{if(idx<t.frames.length-1){idx++;mode='focus';renderFrame();persist();}};
$('full').onclick=()=>{mode=mode==='panel'?'focus':'panel';renderFrame();};$('original').onclick=()=>{mode=mode==='original'?'focus':'original';renderFrame();};
for(const [name,...cells]of comparison){const row=el('div');row.className='comparison-row';row.append(el('strong',name),...cells.map(x=>el('span',x)));$('comparison').append(row);}
for(const [title,url]of references){const li=el('li');li.append(external(title,url));$('sources').append(li);}
render();
