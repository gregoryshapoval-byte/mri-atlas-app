import {bindViewer221,pageExamples} from './report-forms18.js';
import {switcher,palette} from './visual-links.js';
import {topics,credits,references,comparison} from './optic-pathway-data.js';
const $=id=>document.getElementById(id), el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
const params=new URLSearchParams(location.search), byId=new Map(topics.map(t=>[t.id,t]));
let t=byId.get(params.get('topic'))||topics[0],idx=Math.max(0,Math.min(t.frames.length-1,Math.floor(Number(params.get('frame')))-1||0)),mode='focus';
const select=$('topic');for(const item of topics)select.append(new Option(({ 'mog-pattern':'MOG-ассоциированный неврит (MOGAD)','aqp4-pattern':'Оптиконейромиелит (AQP4-NMOSD)' })[item.id]||item.title,item.id));select.value=t.id;
function persist(){
 const q=new URLSearchParams(location.search);
 const changed=q.get('topic')!==t.id;
 if(changed){q.delete('guide419');q.delete('desk18')}
 q.set('topic',t.id);q.set('frame',String(idx+1));
 history.replaceState(history.state,'','?'+q+(changed?'':location.hash));
}
function external(label,url){const a=el('a',label);a.href=url;a.target='_blank';a.rel='noopener';return a;}
const svg=$('viewer'),im=$('image'),normal=$('normalLink');
// These pairs describe the entire illustrated case, including adjacent planes.
const illustrated221={
 'ms-pattern':['На корональных T2 и аксиальных FLAIR справа повышен сигнал от зрительного нерва, нерв утолщён. На FLAIR головного мозга виден юкстакортикальный очаг.','Признаки правостороннего оптического неврита. Для оценки демиелинизирующего процесса необходимы остальные серии МРТ головного мозга и клинические данные.'],
 'mog-pattern':['На STIR сигнал от обоих зрительных нервов повышен, больше слева. Отмечается усиление левого нерва и его оболочек, а также задних отделов обоих нервов до прехиазмальной области.','Двусторонний оптический неврит с периневральным усилением слева. В данном наблюдении изменения ассоциированы с антителами к MOG.'],
 'aqp4-pattern':['На T1 с жироподавлением после контрастирования определяется усиление зрительного нерва с вовлечением прехиазмального отдела и хиазмы.','Оптический неврит с вовлечением хиазмы. Этиологию уточняют с учётом клиники и серологических данных.']
};
function renderFrame(){
 const f=t.frames[idx];
 const id=({'optic-neuritis':'v221-optic',perineuritis:'v221-perioptic'})[t.id];
 const pair=pageExamples('optic-pathway').find(row=>row.id===id);
 const anatomy=f?.credit==='normal';
 const illustrated=illustrated221[t.id];
 const example=pair?{...pair,notice:'По материалам показанного случая, с учётом соседних срезов.'}:
  illustrated?{title:t.title,description:illustrated[0],conclusion:illustrated[1],notice:'По материалам показанного случая.'}:null;
 bindViewer221($('topicTitle'),t.id,example,anatomy);
 $('report').textContent=example?.description||t.report;
 $('conclusion').textContent=anatomy?'Анатомический ориентир. Заключение по патологии не формируется.':example?.conclusion||t.conclusion;
 $('media').hidden=!f;$('missing').hidden=!!f;normal.hidden=!f;
 if(!f){normal.removeAttribute('href');im.removeAttribute('href');return}
 const [w,h]=f.size,box=mode==='original'?[0,0,1,1]:mode==='panel'?f.panel:f.focus;
 svg.setAttribute('viewBox',box.map((v,i)=>+(v*(i%2?h:w)).toFixed(2)).join(' '));im.setAttribute('href',f.src);im.setAttribute('width',w);im.setAttribute('height',h);
 $('count').textContent=(idx+1)+' / '+t.frames.length;$('prev').disabled=idx===0;$('next').disabled=idx===t.frames.length-1;
 $('frameTitle').textContent=(f.credit==='normal'?'Нормальная МР-анатомия':'Реальный МР-пример')+' · '+({ax:'аксиальная',cor:'корональная',sag:'сагиттальная'}[f.plane]);
 $('caption').textContent=f.caption;const c=credits[f.credit],p=$('credit');p.replaceChildren();
 if(c.url)p.append(external(c.title,c.url),document.createTextNode(' · '),external(c.license,c.licenseUrl),document.createTextNode(' · Исходник не изменён; отображается выбранное окно. '));
 else p.append(document.createTextNode(c.title+' · '));p.append(document.createTextNode(c.detail));
 $('full').setAttribute('aria-pressed',String(mode==='panel'));$('full').textContent=mode==='panel'?'Прицельный кадр':'Весь кадр';
 $('original').hidden=f.credit==='normal';$('original').setAttribute('aria-pressed',String(mode==='original'));
 const plane=f.plane==='sag'?'sag':f.plane==='cor'?'cor':'ax',ch=t.id==='chiasm'||t.id==='aqp4-pattern',pf=f.credit==='normal'?f.frame:ch?79:({ax:81,cor:25,sag:29}[plane]);
 const series=f.credit==='normal'?f.plane:ch?'ax':plane,orbit=f.credit==='normal'?f.orbit:ch?4917:4902;
 normal.href='brain.html?set=multiplanar&series='+series+'&frame='+pf+(f.point?'&point='+f.point:'&orbit='+orbit)+'&returnOptic='+t.id+'&opticFrame='+(idx+1);
}
function renderScheme(kind){
 const base=palette.nerve,dim='#dbb85e',red=palette.defect,blue='#72b7fb';
 if(kind==='sheath'){
  $('scheme').innerHTML='<text x="170" y="20" text-anchor="middle">Аксиально (вдоль нерва)</text><rect x="44" y="44" width="252" height="67" rx="30" fill="#263e4a"/><path d="M65 62H275M65 92H275" stroke="'+red+'" stroke-width="8" stroke-linecap="round"/><path d="M65 77H275" stroke="'+base+'" stroke-width="10" stroke-linecap="round"/><text x="170" y="130" text-anchor="middle">Оболочки: «трамвайные рельсы»</text><text x="170" y="164" text-anchor="middle">Коронально (поперёк нерва)</text><circle cx="170" cy="228" r="49" fill="#2f4654"/><circle cx="170" cy="228" r="34" fill="none" stroke="'+red+'" stroke-width="10"/><circle cx="170" cy="228" r="16" fill="'+base+'"/><text x="170" y="295" text-anchor="middle">Кольцевое усиление</text>';
  $('schemeLegend').textContent='Жёлтый — нерв; красный — оболочка. Паттерн не специфичен для периневрита или менингиомы.';return;
 }
 const line=(d,color,width=5,extra='')=>'<path d="'+d+'" fill="none" stroke="'+color+'" stroke-width="'+width+'" stroke-linecap="round" stroke-linejoin="round" '+extra+'/>';
 const txt=(x,y,s,a='middle')=>'<text x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+s+'</text>';
 let s=txt(170,14,'Передняя сторона · аксиальная топография')+txt(47,33,'П')+txt(293,33,'Л')+'<circle cx="66" cy="62" r="25" fill="#243d50" stroke="#96aebf"/><circle cx="274" cy="62" r="25" fill="#243d50" stroke="#96aebf"/>';
 s+=line('M66 87L103 117L132 140L170 160L218 185L255 205',base)+line('M274 87L237 117L208 140L170 160L122 185L85 205',base)+line('M66 87L103 117L132 140L169 155L122 185L85 205',dim,2)+line('M274 87L237 117L208 140L171 155L218 185L255 205',dim,2);
 s+=line('M101 119L116 131M239 119L224 131','#8bb8d0',14,'opacity=".35"')+txt(170,104,'Зрительные нервы')+txt(170,128,'Каналы')+txt(9,147,'Прехиазмально','start')+txt(170,178,'Хиазма');
 s+='<circle cx="85" cy="205" r="8" fill="'+blue+'"/><circle cx="255" cy="205" r="8" fill="'+blue+'"/>'+txt(170,206,'Тракты / ЛКТ')+line('M85 213Q35 233 60 255L112 282',blue,4)+line('M255 213Q305 233 280 255L228 282',blue,4)+line('M85 213L112 282',blue,3)+line('M255 213L228 282',blue,3)+txt(170,247,'Зрительная лучистость')+txt(170,300,'Затылочная кора');
 if(kind==='short')s+=line('M78 97L102 116',red,10);
 if(kind==='long')s+=line('M66 87L103 117L132 140',red,9)+line('M274 87L237 117L208 140',red,9);
 if(kind==='chiasm'&&t.id!=='chiasm')s+=line('M132 140L170 160L208 140',red,10);
 if(kind==='mimic')s+='<circle cx="115" cy="133" r="14" fill="#a780e0" opacity=".85"/>';
 if(kind==='atrophy')s+=line('M66 87L103 117L132 140','#99aab8',3);
 $('scheme').innerHTML=s;$('schemeLegend').textContent='Условный аксиальный вид: переднее сверху, заднее снизу, правая сторона пациента слева. Жёлтый — прехиазмальный путь и тракты, голубой — латеральные коленчатые тела (ЛКТ) и лучистость. '+(kind==='short'||kind==='long'||kind==='chiasm'&&t.id!=='chiasm'?'Красный — пример распределения поражения, не маска и не универсальный паттерн.':kind==='mimic'?'Сиреневый — условная внешняя компрессия.':kind==='atrophy'?'Серый тонкий отрезок — условное уменьшение калибра.':'В хиазме перекрещиваются носовые волокна, височные не перекрещиваются. Топография упрощена; отдельные волокна на стандартной МРТ не видны.');
}
function render(){$('topicTitle').textContent=t.title;for(const k of ['signs','diff','limit','report','conclusion'])$(k).textContent=t[k];$('scheme').parentElement.querySelector('atlas-switch')?.remove();
 if(['short','long','mimic','atrophy'].includes(t.scheme)||(t.scheme==='chiasm'&&t.id!=='chiasm')){
  $('scheme').before(switcher(['Норма','Патология'],1,i=>renderScheme(i?t.scheme:'baseline')));
 }else renderScheme(t.scheme);
 renderFrame();persist();}
select.addEventListener('change',()=>{t=byId.get(select.value);idx=0;mode='focus';render();});
$('prev').onclick=()=>{if(idx>0){idx--;mode='focus';renderFrame();persist();}};$('next').onclick=()=>{if(idx<t.frames.length-1){idx++;mode='focus';renderFrame();persist();}};
$('full').onclick=()=>{mode=mode==='panel'?'focus':'panel';renderFrame();};$('original').onclick=()=>{mode=mode==='original'?'focus':'original';renderFrame();};
for(const [name,...cells]of comparison){const row=el('div');row.className='comparison-row';row.append(el('strong',name),...cells.map(x=>el('span',x)));$('comparison').append(row);}
for(const [title,url]of references){const li=el('li');li.append(external(title,url));$('sources').append(li);}
render();
