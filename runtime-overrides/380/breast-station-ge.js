import {kinetics,simulateMap} from './breast-station-ge-math.js';
const el = id => document.getElementById('ge'+id);
const tabs = ['MR Breast (MR General Review)','MR Breast Dynamic','Subtraction N-1','SER','MR Breast Functional Maps','Water/Fat/IP/OP'];
const guides = [
 'Открой нативную и раннюю постконтрастную серии. Проверь сторону, уровень и совмещение кожи, соска и сосудов. Здесь предложена учебная раскладка, на фото видна лишь вкладка.',
 'Выбери Phase и запусти Cine. Следи за одной точкой во времени. Paging на станции листает срезы. Rock меняет направление воспроизведения. MIP No cut охватывает весь объём, включая сосуды грудной клетки. Проверь находку на исходных срезах. Здесь проекции схематичны, для листания срезов выбери «Найти усиление».',
 'Сравни выбранную фазу N с нативной. Справа внизу — разность сигналов N и первой фазы. На станции сверь номер фазы в каждом окне. При движении яркий и тёмный контуры рядом могут имитировать усиление. Проверь исходники.',
 'В поле MR Units проверь диапазон видимого сигнала. Поставь 3D ROI в усиливающуюся солидную часть. Проверь, что она остаётся в ней во всех фазах. Укажи нативный диапазон, раннюю и позднюю точки по времени. Нажми Compute. Если окна пусты, проверь расчёт, исходную серию, диапазон MR Units и шкалу отображения. Причину по одному фото установить нельзя.',
 'Сверь заголовок каждого окна. До Compute видны фазы WATER. После расчёта на первом мониторе сверху MSI и PEI, снизу SER и MSI. MSI в модели — наибольший положительный прирост за секунду до поздней точки. Цвета и масштаб условны.',
 'На фото во всех окнах читается WATER с разными номерами фаз. Найди реконструкции Water (вода), Fat (жир), IP (в фазе), OP (противофаза) по подписям серий. Сопоставляй одинаковый уровень и время. В модели доступны только фазы WATER.'
];
const signals = [
 [100,185,230,218,206,191,180,170],
 [100,130,165,180,185,190,201,220],
 [100,100,100,100,100,100,100,100],
 [90,400,310,270,240,210,198,174],
 [748,750,743,751,767,743,788,769]
];
const hints = ['После раннего пика сигнал снижается. Сравни с Б в том же узле.','Сигнал продолжает расти. Одна ROI не отражает неоднородность всего узла.','В центре усиления нет. Измерь стенку.','Сосуд даёт резкий пик. Проследи его ход и исключи из ROI.','Автомасштаб растягивает колебания. Даже на пике прирост всего около 5,3 %.'];
const regular=signals[0].map((_,i)=>55*i);
let times=regular;
const bolus=10;
const letters = 'АБВГД';
let second,zoom,stale,mode,phase,zone,computed,green,rock,timer,step;
const num = key => Number(el(key).value);
const button = (parent,text,action) => {
 const b=document.createElement('button');
 b.textContent=text;
 b.onclick=action;
 el(parent).append(b);
 return b;
};
const ranges=[
 ['Pre','Pre-enhancement · от 1 до',1,8,1],
 ['In','Wash-in · ранняя фаза',1,8,3],
 ['Out','Wash-out · поздняя фаза',1,8,8],
 ['Low','Нижняя граница',0,3000,120],
 ['High','Верхняя граница',0,3000,350]
];
for(const [id,title,min,max] of ranges){
 const mask=min===0;
 el(mask?'Mask':'Ranges').insertAdjacentHTML('beforeend','<label for="ge'+id+'">'+title+'<output id="ge'+id+'Val"></output></label><input id="ge'+id+'" type="range" min="'+min+'" max="'+max+'">');
 el(id).oninput=()=>{if(mask)draw();else changePoints({})};
}
const tabButtons=tabs.map((name,i)=>button('Tabs',name,()=>{stop();if(task===0&&[3,4].includes(i)){task=2;brief()}mode=i;second=false;zoom=-1;draw()}));
const phases=signals[0].map((_,i)=>button('Phases',i+1,()=>{stop();phase=i;draw()}));
function changePoints(values){
 for(const [key,value] of Object.entries(values))el(key).value=value;
 clipOn=shared=false;
 if(computed){stale=true;computed=false;second=false;zoom=-1}
 draw();
}
el('Early').onclick=()=>changePoints({Pre:1,In:3,Out:8});
el('Later').onclick=()=>changePoints({Pre:1,In:4,Out:8});
el('PickIn').onclick=()=>changePoints({In:phase+1});
el('PickOut').onclick=()=>changePoints({Out:phase+1});
function ratio(s,i,j){
 return s[j]>s[0]?(s[i]-s[0])/(s[j]-s[0]):null;
}
function compare(s,error){
 const peak=s.indexOf(Math.max(...s));
 el('Peak').textContent=['Локальный пик','Рост до последней фазы','Нет прироста','Пик сосуда','Слабые колебания'][zone]+
   ([0,3].includes(zone)?' · rank '+(peak+1)+' · '+(times[peak]-bolus)+' с после введения':'');
 el('Hint').textContent=hints[zone];
 const pair=[2,3].map(i=>ratio(s,i,7)?.toFixed(2)??'—');
 for(const [i,id] of ['Early','Later'].entries()){
   el(id).textContent='1/'+(i+3)+'/8 · '+pair[i];
   el(id).setAttribute('aria-pressed',!error&&num('In')===i+3&&num('Out')===8);
 }
 el('Difference').textContent='Исходная кривая без фильтров · SER · ROI '+letters[zone]+'. '+(zone===2?'Поздний прирост равен нулю. Отношение не определено.':
 zone===4?'Слабое усиление. Достоверного вымывания нет.':
 'Меняется только ранняя точка. Прирост '+(s[2]-s[0])+' → '+(s[3]-s[0])+', поздний остаётся '+(s[7]-s[0])+'. '+(zone===0?'Фаза 4 уже после пика.':zone===3?'Обе точки после пика сосуда.':'Обе точки на подъёме.'));
 el('Points').textContent=error||['Pre','In','Out'].map(k=>k+' '+num(k)+' · S '+s[num(k)-1]).join(' / ');
}
const cards={
 MSI:['Максимальная скорость нарастания','Выбери ROI там, где сигнал растёт быстрее всего.','На ранних фазах исключи сосуд и смещение.','Быстрый подъём сам по себе не доказывает злокачественность.',6,'усл. ед./с'],
 PEI:['Суммарное усиление','Оцени, насколько сильно и долго ткань усиливалась.','Сверь длительность серии и позднюю фазу.','Одинаковая площадь бывает у разных кривых. Вымывание по ней не определить.',60000,'усл. ед.·с'],
 SER:['Отношение раннего прироста к позднему','При положительных приростах SER > 1 означает снижение между точками.','Сверь пик, позднюю фазу и всю кривую.','SER > 1 сам по себе не доказывает вымывание по критериям BI-RADS.',3,'без единиц']
};
let kind='SER', multi=false;
const widths={MSI:100,PEI:100,SER:100};
const ceiling=k=>Number((cards[k][4]*widths[k]/100).toFixed(2));
el('Ceiling').oninput=()=>{widths[kind]=num('Ceiling');draw()};
el('DefaultScale').onclick=()=>{widths[kind]=100;draw()};
const inputKeys=['Pre','In','Out','Threshold','Kernel','Low','High'];
let reference;
function snapshot(){
 return {...Object.fromEntries(inputKeys.map(id=>[id,num(id)])),times,green,widths:{...widths}};
}
function calculate(raw,cfg){
 // Each sample has an illustrative adjacent tissue curve with the same baseline.
 const adjacent=raw.map((_,i)=>raw[0]+[0,4,8,11,15,19,21,24][i]);
 return simulateMap(raw,adjacent,cfg.times,cfg.In-1,cfg.Out-1,cfg.Threshold,cfg.Kernel);
}
function measures(raw){return calculate(raw,snapshot())}
function restore(cfg){
 for(const id of inputKeys)el(id).value=cfg[id];
 times=cfg.times;
 el('Timing').setAttribute('aria-pressed',times!==regular);
 green=cfg.green;
 Object.assign(widths,cfg.widths);
 resetClip();second=stale=false;computed=true;zoom=-1;
 draw();
}
function comparison(raw,error){
 const before=calculate(raw,reference),after=computed?measures(raw):null;
 const changed=reference.times!==times||['Pre','In','Out','Threshold','Kernel'].some(id=>num(id)!==reference[id]);
 const describe=c=>(c.Pre===1?'1':'1–'+c.Pre)+'/'+c.In+'/'+c.Out+' · порог '+c.Threshold+' · сглаживание '+c.Kernel+
   (c.times===regular?' · шаг 55 с':' · разный шаг');
 el('Keep').disabled=!computed;
 el('Delta').innerHTML=!changed&&!stale?
   '<small>Сравнение · '+describe(reference)+'</small>'+(after?.issue||''):
   '<b>ROI '+letters[zone]+'</b> · сравнение карт<table><thead><tr><th>Карта</th><th>Исходно</th><th>Сейчас</th></tr></thead><tbody>'+
  ['MSI','PEI','SER'].map(k=>'<tr><th>'+k+'</th><td>'+fmt(before[k],k)+'</td><td>'+(after?fmt(after[k],k):'…')+'</td></tr>').join('')+
  '</tbody></table><small>Исходно · '+describe(reference)+'</small><small>Сейчас · '+describe(snapshot())+'</small>'+
  (before.issue?'<div>Исходно · '+before.issue+'</div>':'')+
  (after?.issue?'<div>Сейчас · '+after.issue+'</div>':'')+
  (error?'':stale?'Фазы, время, порог или сглаживание изменились. Повтори Compute.':'');
 el('ThresholdVal').value=num('Threshold');
 el('KernelVal').value=num('Kernel');
 const selected=signals.map((s,i)=>s[phase]>=num('Low')&&s[phase]<=num('High')?letters[i]:'').filter(Boolean);
 el('Included').textContent=num('Low')>num('High')?'Нижняя граница выше верхней.':
   'Фаза '+(phase+1)+' · в диапазоне '+(selected.join(', ')||'нет участков');
}
for(const id of ['Threshold','Kernel'])el(id).oninput=()=>changePoints({});
el('Keep').onclick=()=>{reference=snapshot();draw();el('Delta').prepend('Сохранено для сравнения. ')};
el('Restore').onclick=()=>{restore(reference);el('Delta').prepend('Исходные настройки восстановлены. ')};
el('Example').onclick=()=>{
 green=true;
 changePoints({Low:124,High:2486,Pre:1,In:4,Out:8,Threshold:10,Kernel:0});
 el('Compute').scrollIntoView({block:'center'});
};

function metric(s,k){return measures(s)[k]}
const tint=f=>'hsl('+(225-174*Math.min(1,Math.max(0,f)))+' 85% 48%)';
const kinds=Object.keys(cards).map(k=>button('Kinds',k,()=>{kind=k;draw()}));
const rounded=v=>Number(v.toFixed(3));
const fmt=(v,k)=>v==null?'—':v.toFixed(k==='PEI'?0:2);
function mapNotes(s,error){
 el('Maps').hidden=mode!==3&&mode!==4;
 if(el('Maps').hidden)return;
 const [name,use,check,limit,,unit]=cards[kind],m=measures(s),max=ceiling(kind);
 el('Ceiling').value=widths[kind];
 el('CeilingText').textContent=kind+' · максимум '+max+' '+unit;
 kinds.forEach(b=>b.setAttribute('aria-pressed',b.textContent===kind));
 const decision={MSI:'Неоднородный узел · выбери ROI и проверь, нет ли сосуда.',PEI:'Сравни суммарное усиление в одном окне. Для вымывания нужна кривая.',SER:'Проверь, где ранний прирост больше позднего. Подтверди спад на графике.'};
 el('Practical').innerHTML=mode===4&&computed&&!practice?'<p>'+decision[kind]+'</p>':'<p><b>'+name+'</b> · '+use+'</p><p><b>Проверить</b> · '+check+'</p><p>'+limit+'</p>';
 const val=m[kind],visible=computed&&!error;
 el('Quick').hidden=visible;
 el('Quick').textContent=error?'К выбору фаз':'Compute · '+['Pre','In','Out'].map(num).join('/');
 const ramp=Array.from({length:7},(_,i)=>tint(i/6)).join(',');
 const pointer=visible&&val!=null?'<span style="left:'+Math.max(0,Math.min(100,val/max*100))+'%"></span>':'';
 el('Scale').innerHTML='<b>ROI '+letters[zone]+' · '+kind+' '+(visible?fmt(val,kind):'—')+'</b> · '+unit+
   '<i style="background:linear-gradient(to right,'+ramp+')">'+pointer+'</i>0 → '+max+' · синий → жёлтый'+
   (visible&&val>max?' · выше шкалы':visible&&val!=null&&val<0?' · ниже шкалы':'');
 el('Caution').textContent=error||(!computed?'':
   [val===null?m.issue:'',zone===4?'Слабое усиление фона. Отношение чувствительно к шуму.':'',
    zone===3?'Сосуд. Не переноси кинетику на узел.':''].filter(Boolean).join(' '));
 s=m.signal;
 const j=m.segment,a=num('In')-1,b=num('Out')-1;
 let note='';
 if(visible&&val!==null){
   if(kind==='MSI')note=j?'Самый крутой подъём между фазами '+j+' и '+(j+1)+'. ('+rounded(s[j])+' − '+rounded(s[j-1])+') / '+(times[j]-times[j-1])+' с = '+fmt(val,kind):'Восходящих отрезков нет.';
   if(kind==='PEI')note='Площадь выше S₀ от 0 до '+times[b]+' с. Складываем площади трапеций над исходным уровнем, учитывая пересечения и длительность каждого интервала.';
   if(kind==='SER')note='Фазы 1/'+(a+1)+'/'+(b+1)+'. ('+rounded(s[a])+' − '+rounded(s[0])+') / ('+rounded(s[b])+' − '+rounded(s[0])+') = '+fmt(val,kind);
 }
 el('Work').innerHTML=(visible&& !m.excluded?(num('Kernel')?'<p>Сглаженная кривая для карт. Graph · Absolute показывает исходный сигнал.</p>':'')+'<svg viewBox="0 0 200 116" role="img" aria-label="Кривая '+kind+'">'+graph(s,kind)+'</svg><p>'+note+'</p>':'')+
   (practice?'':'Учебная шкала. Чёрная точка в модели означает отсутствие значения. При пропуске внутри интервала модель не строит карты. Алгоритм и шкалы конкретной версии GE могут отличаться.');
}
el('Quick').onclick=()=>{
 if(el('Compute').disabled){
   tabButtons[3].click();
   el('Ranges').scrollIntoView({block:'center'});
 }else el('Compute').click();
};
el('Work').onclick=e=>{
 const point=e.target.closest('[data-point]');
 if(point){phase=Number(point.dataset.point);draw()}
};
el('Timing').onclick=()=>{
 const irregular=el('Timing').getAttribute('aria-pressed')!=='true';
 el('Timing').setAttribute('aria-pressed',irregular);
 times=irregular?[0,65,95,160,225,270,330,385]:regular;
 changePoints({});
};
function graph(s,focus){
 const lo=Math.min(...s),hi=Math.max(lo+1,...s);
 const tx=t=>39+147*t/times[times.length-1],x=i=>tx(times[i]),y=v=>92-68*(v-lo)/(hi-lo);
 const m=kinetics(s,times,num('In')-1,num('Out')-1),j=m.segment,chosen=[0,num('In')-1,num('Out')-1];
 let highlight='';
 if(focus==='PEI')highlight=m.polygons.map(points=>'<polygon fill="#28786d" points="'+points.map(([t,h])=>tx(t)+','+y(h+s[0])).join(' ')+'"/>').join('');
 if(focus==='MSI'&&j)highlight='<path stroke="#ffb632" stroke-width="6" d="M'+x(j-1)+' '+y(s[j-1])+'L'+x(j)+' '+y(s[j])+'"/>';
 return '<path stroke="#60738a" fill="none" d="M39 17V92H190"/><text x="1" y="26">'+rounded(hi)+'</text><text x="1" y="94">'+rounded(lo)+'</text><text x="36" y="111">0</text><text x="144" y="111">'+times[times.length-1]+' с</text>'+
 highlight+'<polyline stroke="#afe7ff" stroke-width="2" fill="none" points="'+s.map((v,i)=>x(i)+','+y(v)).join(' ')+'"/>'+
 s.map((v,i)=>{
   const key=chosen.includes(i);
   const color=focus?(focus==='SER'&&key?'#ffbf3e':'#c3d5e0'):i===phase?'#ffc85e':mode===3&&key?'#56daba':'white';
   return '<circle data-point="'+i+'" cx="'+x(i)+'" cy="'+y(v)+'" r="'+(focus?key&&focus==='SER'?5:2:i===phase?5:3)+'" fill="'+color+'"/>'+
     (focus==='SER'&&key?'<text x="'+x(i)+'" y="'+(y(v)-9)+'" text-anchor="middle">'+(i+1)+'</text>':'');
 }).join('');
}
// A mask is a set of sites on the same acquisition, never a range on the target map.
const clipDefaults={MSI:[1,6],PEI:[20000,60000],SER:[1,3]};
let clipOn=false,shared=false,source='SER',limits,sites;
function resetClip(){
 clipOn=shared=false;
 source=kind;
 limits=Object.fromEntries(Object.entries(clipDefaults).map(([k,v])=>[k,v.slice()]));
 sites=new Set();
 el('Bounds').open=false;
}
for(const [i,id] of ['Min','Max'].entries()){
 el('ClipRange').insertAdjacentHTML('beforeend','<label for="geClip'+id+'">'+id+'<output id="geBound'+id+'"></output></label><input id="geClip'+id+'" type="range" min="0">');
 el('Clip'+id).oninput=()=>{limits[source][i]=num('Clip'+id);clipOn=true;draw()};
}
el('ClipToggle').onclick=()=>{
 if(!clipOn&&!el('Bounds').open){source=kind;el('Bounds').open=true}
 clipOn=!clipOn;draw();
};
el('ClipClear').onclick=()=>{resetClip();draw()};
el('ClipSource').onchange=e=>{source=e.target.value;clipOn=true;draw()};
el('Share').onclick=()=>{shared=!shared;clipOn=true;draw()};
function clipState(){
 el('Clip').hidden=!computed||![3,4].includes(mode);
 sites=new Set();
 if(el('Clip').hidden)return;
 if(!clipOn&&!el('Bounds').open)source=kind;
 const [lo,hi]=limits[source],unit=cards[source][5];
 el('ClipSource').value=source;
 for(const [i,id] of ['Min','Max'].entries()){
   const input=el('Clip'+id);
   input.max=source==='PEI'?120000:10;
   input.step=source==='PEI'?100:0.01;
   input.value=limits[source][i];
   el('Bound'+id).value=limits[source][i]+' '+unit;
 }
 el('Share').setAttribute('aria-pressed',shared);
 el('ClipToggle').setAttribute('aria-pressed',clipOn);
 el('ClipToggle').textContent=clipOn?'Отключить маску':'Включить маску';
 if(clipOn&&lo<=hi)signals.forEach((s,i)=>{
   const v=metric(s,source);
   if(Number.isFinite(v)&&v>=lo&&v<=hi)sites.add(i);
 });
 el('Selection').textContent=!clipOn?'':lo>hi?'Min больше Max. Исправь границы.':
   source+' · '+lo+'–'+hi+' → '+(sites.size?[...sites].map(i=>letters[i]).join(', '):'нет подходящих участков')+
   (shared?' · на всех картах':' · только '+source);
}
function anatomy(i,kind){
 const map=['MSI','SER','PEI'].includes(kind);
 if(map&&!computed)return '<text x="100" y="62" text-anchor="middle">'+(stale?'Устарело · Compute':'Ожидает Compute')+'</text>';
 if(map&&signals.every(s=>metric(s,kind)===null))
   return '<text x="100" y="106" text-anchor="middle" fill="#bccddd">Нет значений · проверь отбор</text>';
 const side=kind==='Sagittal',front=kind==='Coronal';
 const coords=side?[[76,49],[76,77],[76,63],[54,47],[107,45]]:front?[[124,52],[152,52],[138,52],[166,71],[56,65]]:[[123,44],[151,44],[137,44],[161,66],[57,54]];
 const shape=side?'M145 10V103Q90 110 34 71Q38 16 145 10Z':front?'M12 60a43 41 0 1 0 86 0a43 41 0 1 0 -86 0M102 60a43 41 0 1 0 86 0a43 41 0 1 0 -86 0':'M8 96Q18 89 21 55C25 1 81 0 88 55Q94 92 112 55C119 0 174 1 179 55Q182 89 192 96Q100 76 8 96Z';
 return '<path d="'+shape+'" fill="#243242" stroke="#7990a0" stroke-width="2"/>'+
 signals.map((s,j)=>{
 const v=map?metric(s,kind):kind==='SUB'?s[i]-s[0]:s[i];
 const f=Math.min(1,Math.max(0,v/(map?ceiling(kind):kind==='SUB'?200:400)));
 const marked=mode===3&&!map&&green&&v>=num('Low')&&v<=num('High');
 const color=marked?'#19a968':v===null?'#000':map||kind==='color'?tint(f):'hsl(0 0% '+(12+84*f)+'%)';
 const [x,y]=coords[j];
 const filtered=map&&clipOn&&(shared||kind===source)&&limits[source][0]<=limits[source][1];
 const selected=filtered&&sites.has(j);
 const ring=selected?'<circle cx="'+x+'" cy="'+y+'" r="10" stroke="white" stroke-width="1.6" fill="none"/>':'';
 return '<g data-roi="'+j+'" data-mask="'+(selected?'in':filtered?'out':'off')+'">'+ring+'<circle cx="'+x+'" cy="'+y+'" r="'+(j===zone?9:6)+'" fill="'+color+'" stroke="'+(j===zone?'#ffcd53':'#9eb1c6')+'" stroke-width="'+(j===zone?3:1)+'"/><text x="'+x+'" y="'+(y+5)+'" text-anchor="middle" stroke="black" stroke-width="2" paint-order="stroke">'+letters[j]+'</text></g>';
 }).join('');
}
const problems=[
 ['Чёрные окна','Проверь, завершён ли Compute. Сверь исходники, порог, маску и окно.',
 'После снятия фильтра вернутся рассчитанные участки. Чёрный пиксель сам по себе ничего не говорит об усилении.',
 'Если неясно, есть ли данные под маской, не оценивай карту.',
 'Все ранние приросты ниже учебного порога. Снизь Algorithm Threshold и повтори Compute.',
 ()=>{el('Threshold').value=200;phase=2;el('In').value=4;el('Compute').click()},
 ()=>{el('Threshold').value=0;el('Compute').click()},()=>computed&&signals.some(s=>metric(s,'SER')!=null)],
 ['Пёстрая SER','Сопоставь контуры на фазах, проверь фон, поздний прирост и шкалу. Оцени сигнал в небольшой ROI.',
 'При малом знаменателе шум вызывает резкие перепады SER. Проверь устойчивость кривой по исходникам.',
 'Если изменения сопоставимы с шумом или сохраняется смещение, отношение ненадёжно.'],
 ['Нет ожидаемого усиления','Сравни WATER до и после в одной точке. Сверь фазу, подавление жира, порог и Clip.',
 'После отключения маски видно, какие участки скрывал отбор. Сравни с исходной динамикой.',
 'Если усиление на исходниках не оценить, не делай вывод по цвету карты.',
 'Участок А скрыт маской. Отключи Clip, сохранив сам расчёт.',
 ()=>{el('Compute').click();source=kind='SER';limits.SER=[2,3];clipOn=shared=true;draw()},
 ()=>{clipOn=false;draw()},()=>computed&&(!clipOn||sites.has(0))],
 ['На графике скачок','Прокрути фазы. Убедись, что в ROI остаётся та же ткань и не попадает сосуд. Проверь время.',
 'Повтори измерение на сопоставимых срезах. Изолированный скачок может исчезнуть.',
 'При смене ткани внутри ROI не классифицируй кривую.'],
 ['Видны только сосуды','Проверь ход ярких структур на соседних срезах, затем порог и верхнюю границу шкалы.',
 'При уменьшении порога могут стать видны слабее усиливающиеся ткани.',
 'Если отделить сосуд от очага нельзя, не переноси его кинетику на образование.',
 'Порог 150 оставил только сосуд Г. Снизь порог и повтори Compute.',
 ()=>{el('Threshold').value=150;el('Compute').click();tabButtons[4].click()},
 ()=>{el('Threshold').value=0;el('Compute').click()},()=>computed&&metric(signals[0],'SER')!==null],
 ['Выбран другой срез','Сверь сторону, положение среза и анатомические ориентиры. Вернись от MIP к исходному объёму.',
 'Кожа, сосок и сосудистые ориентиры совпадают на сравниваемых фазах.',
 'Если уровень не совпадает, сравнение фаз и перенос ROI недостоверны.'],
 ['Вместо карт остались WATER','Прочитай подписи окон. Открой SER, проверь фазы и выполни Compute. Вернись в Functional Maps.',
 'Появятся MSI, PEI и SER. Цветовое кодирование фаз WATER не делает их параметрическими картами.',
 'Без названия параметра и шкалы не интерпретируй цвет.',
 'Расчёт не выполнен. Нажми Compute и проверь подписи четырёх окон.',
 ()=>tabButtons[4].click(),()=>el('Compute').click(),()=>computed&&mode===4]
];
let running=-1;
problems.forEach(([name],i)=>el('Symptom').add(new Option(name,i)));
function diagnose(){
 el('Trouble').hidden=task!==3;
 if(task!==3)return;
 const i=num('Symptom'),[,check,expected,stopRule,exercise,,,passed]=problems[i];
 el('Steps').innerHTML='<p><b>Проверь</b> · '+check+'</p><p>'+expected+'</p><p><b>Когда остановиться</b> · '+stopRule+'</p>';
 el('Run').hidden=!training||!exercise;
 el('Fix').hidden=!training||running!==i||!exercise;
 el('Feedback').textContent=!training?'':!exercise?'Для разбора по исходным сериям.':running!==i?
   'Учебный запуск сбросит настройки примера.':passed()?'Исправлено. Сверь карту с исходной серией.':exercise;
}
function clearExercise(){
 if(running<0)return;
 const selected=task;
 reset();task=selected;brief();draw();
}
el('Symptom').onchange=()=>{clearExercise();diagnose()};
el('Run').onclick=()=>{
 const i=num('Symptom');
 reset();task=3;running=i;brief();
 problems[i][5]();draw();
 el('Feedback').scrollIntoView({block:'start'});
};
el('Fix').onclick=()=>{problems[running][6]();draw()};
function draw(){
 const s=signals[zone], n=phase+1;
 const error=num('Pre')!==1?'В этом примере только фаза 1 нативная.':num('In')<=1||num('In')>=num('Out')?'Нужен порядок 1 < Wash-in < Wash-out.':'';
 tabButtons.forEach((b,i)=>b.setAttribute('aria-pressed',mode===i));
 phases.forEach((b,i)=>b.setAttribute('aria-pressed',phase===i));
 for(const [id] of ranges)el(id+'Val').value=num(id);
 el('Ser').hidden=mode!==3;
 el('Cine').hidden=mode!==1;
 el('Compute').disabled=!!error;
 if(practice&&course===2&&part===0)el('Compute').hidden=mode!==3;
 el('Green').setAttribute('aria-pressed',green);
 el('Green').textContent=green?'Скрыть диапазон':'Показать диапазон';
 el('Rock').setAttribute('aria-pressed',rock);
 el('Result').textContent=error||(computed?'SER '+(metric(s,'SER')?.toFixed(2)??'—')+' · PEI '+fmt(metric(s,'PEI'),'PEI')+' · MSI '+fmt(metric(s,'MSI'),'MSI'):'Выбери точки и нажми Compute.');
 if(mode===3)comparison(s,error);
 if(green&&num('Low')>num('High'))el('Result').textContent+=' Границы маски перепутаны.';
 clipState();diagnose();
 const pane=(title,svg)=>({title,svg});
 const mapped=k=>pane('Axial '+k+(computed?' · '+(metric(s,k)?.toFixed(k==='PEI'?0:2)??'—'):''),anatomy(phase,k));
 const axial=(i,k='')=>pane('WATER · Phase '+(i+1),anatomy(i,k));
 const curve=()=>pane('Graph · Absolute',graph(s));
 const functional=mode===4&&computed&&!practice&&task!==3;
 const single=functional&&!multi;
 document.getElementById('ge').dataset.focus=String(single);
 el('MapView').hidden=!functional;
 el('MapView').textContent=single?'Сравнить · раскладка GE':'Одна карта · '+kind;
 let frames;
 switch(mode){
 case 0:frames=[axial(0),axial(2),axial(phase),curve()];break;
 case 1:frames=['MIP No cut','Axial','Sagittal','Coronal'].map(k=>pane(k+' · '+n,anatomy(phase,k)));break;
 case 2:frames=[axial(phase),curve(),axial(0),pane('N-1 · '+n+' − 1',anatomy(phase,'SUB'))];break;
 case 3:frames=second?[pane('Oblique MSI · схема',anatomy(phase,'MSI'))]:[axial(phase),curve(),mapped('SER'),mapped('PEI')];break;
 case 4:frames=single?[mapped(kind)]:computed?['MSI','PEI','SER','MSI'].map(mapped):[0,phase,5,7].map(i=>axial(i,'color'));break;
 case 5:frames=[0,phase,5,3].map(i=>axial(i));break;
 }
 const study=task===0&&route.includes(mode);
 el('Study').hidden=!study;
 el('Roi').hidden=study;
 el('Controls').hidden=study&&mode!==1;
 if(study)frames=studyFrames(pane);
 el('Screens').hidden=mode!==3||!computed;
 el('First').setAttribute('aria-pressed',!second);
 el('Second').setAttribute('aria-pressed',second);
 el('State').textContent=(stale?'Расчёт устарел. SER → Compute. ':'')+
 (mode===4&&!computed||mode===5?'WATER · просмотр фаз без карт. ':
 computed&&[3,4].includes(mode)?'Учебные карты · '+['Pre','In','Out'].map(num).join('/')+' · шкалы условные. ':'')+
 (second?'Показано только подтверждённое окно.':zoom<0?'Нажми окно для увеличения.':'Нажми ещё раз для возврата.');
 const grid=el('Panes');
 const active=grid.contains(document.activeElement);
 grid.replaceChildren();
 frames.forEach(({title,svg},i)=>{
   if(!single&&zoom>=0&&zoom!==i)return;
   const b=button('Panes',title,e=>{
     let hit=e.target.closest('[data-roi],[data-point]');
     // In a guided step keep the tissue and scale fixed unless changing them is the task.
     const tools=practice?curriculum[course].items[part].tools?.split(' ')||[]:null;
     if(hit&&tools&&!tools.includes(hit.hasAttribute('data-roi')?'Roi':'Phases'))hit=null;
     const mapName=title.split(' ')[1];
     if((!tools||tools.includes('Kinds'))&&Object.hasOwn(cards,mapName))kind=mapName;
     if(hit){
       stop();
       if(hit.hasAttribute('data-roi'))el('Zone').selectedIndex=zone=Number(hit.dataset.roi);
       else phase=Number(hit.dataset.point);
     }else if(second){second=false;zoom=-1;kind='MSI'}
     else {
       if(single){el('Panes').classList.toggle('expanded')}else zoom=zoom===i?-1:i;
     }
     draw();
   });
   b.insertAdjacentHTML('beforeend','<svg viewBox="0 0 200 116" aria-hidden="true">'+svg+'</svg>');

   b.dataset.frame=i;
 });
 if(single)el('State').textContent=kind+' · '+cards[kind][0]+' · учебная карта';
 if(active)grid.firstChild.focus({preventScroll:true});
 mapNotes(s,error);
 el('Compare').hidden=mode!==3;
 if(mode===3)compare(s,error);
 el('Readout').textContent='ROI '+letters[zone]+' · rank '+n+'/8 · '+(phase?'Ph '+phase+'/7':'до болюса')+
 ' · '+times[phase]*1000+' мс ('+times[phase]+' с от старта) · '+Math.abs(times[phase]-bolus)+(phase?' с после начала введения':' с до введения')+' · S '+s[phase]+' · Δ '+((s[phase]/s[0]-1)*100).toFixed(1)+' %'+(mode===2?' · SUB '+(s[phase]-s[0]):'');
 if(study){
   el('Readout').textContent='Левая МЖ · '+slice+' · фаза '+n+'/8 · '+times[phase]+' с от старта серии';
   el('Guide').innerHTML=steps[mode]+'<p>Проверь метку L, срез, время от введения, подавление жира и совпадение контуров. Название вкладки задаёт раскладку. Серию определяй по подписи окна.</p>';
   if(training)el('Guide').insertAdjacentHTML('beforeend','<details><summary>Что изменилось на исходниках?</summary>'+studyAnswer()+'</details>');
   return;
 }
 if(practice){
   el('Readout').textContent='ROI '+letters[zone]+' · фаза '+n+'/8 · S = '+s[phase]+' · '+Math.abs(times[phase]-bolus)+(phase?' с после начала введения':' с до введения');
   return;
 }
 if(mode===3)el('Readout').textContent+=' · '+(green?'Зелёный диапазон MR Units включён. ':'')+'Жёлтая — просмотр, бирюзовые — точки SER.';
 el('Guide').innerHTML='<b>'+tabs[mode]+'</b><p>'+guides[mode]+'</p>'+(mode===3?'':'<p>'+hints[zone]+'</p>');
}
function stop(){
 clearInterval(timer);
 timer=null;
 el('Play').textContent='▶ Cine · Phase';
}
function play(){
 el('Play').textContent='Ⅱ Пауза';
 timer=setInterval(()=>{
 if(practice)played=true;
 if(rock&&(phase===0||phase===7))step=phase===7?-1:1;
 phase=(phase+(rock?step:1)+8)%8;
 draw();
 },1300-num('Speed')*210);
}
function reset(){
 multi=false;running=-1;stop();
 for(const k of Object.keys(widths))widths[k]=100;
 el('Display').open=false;
 times=regular;kind='SER';el('Timing').setAttribute('aria-pressed',false);el('Explain').open=false;el('Compare').querySelector('details').open=false;
 task=2;brief();second=stale=false;zoom=-1;mode=3;phase=4;zone=0;step=1;rock=green=computed=false;
 el('Zone').selectedIndex=0;
 el('Speed').value=3;
 for(const d of el('Ser').querySelectorAll('details'))d.open=false;
 el('Threshold').value=0;
 el('Kernel').value=0;
 for(const range of ranges)el(range[0]).value=range[4];
 resetClip();reference=snapshot();
 draw();
}
el('Zone').onchange=e=>{zone=e.target.selectedIndex;draw()};
el('Compute').onclick=()=>{computed=true;second=stale=false;zoom=-1;draw()};
el('First').onclick=()=>{second=false;zoom=-1;draw()};
el('Second').onclick=()=>{kind='MSI';second=true;zoom=-1;draw()};
el('Green').onclick=()=>{green=!green;draw()};
el('Play').onclick=()=>timer?stop():play();
el('Rock').onclick=()=>{rock=!rock;draw()};
el('Speed').oninput=()=>{if(timer){stop();play()}};
el('MapView').onclick=()=>{multi=!multi;zoom=-1;draw()};
document.addEventListener('map-choice',e=>{
 if(!Object.hasOwn(cards,e.detail))return;
 stop();if(!computed||stale||num('Pre')!==1||num('In')<=1||num('In')>=num('Out'))reset();
 clearExercise();task=2;training=false;running=-1;second=false;zoom=-1;
 kind=e.detail;mode=4;computed=true;multi=false;brief();draw();
});
el('Reset').onclick=reset;
window.addEventListener('hashchange',stop);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stop()});

const tasks=[
 ['Найти усиление',0,'General Review → Water/Fat/IP/OP → Dynamic → Subtraction N-1','Сверь уровень и сравни участок до и после контраста.','На исходниках видно, изменился ли сигнал в той же ткани.'],
 ['Построить кривую',3,'3D ROI → Graph · Absolute','Нажми букву на схеме или выбери ROI из списка. Точка графика меняет фазу просмотра.','На графике восемь точек. Сравни А и Б.'],
 ['Рассчитать карты',3,'SER → Compute','Проверь нативную, раннюю и позднюю фазы по времени, затем нажми Compute.','В окнах SER и PEI появятся карты.'],
 ['Проверить ошибку',3,'SER · чёрные карты и другие ошибки','Выбери признак ниже. В тренировке доступны четыре примера.','Сверь результат с исходными фазами.'],
 ['Описать',2,'Subtraction N-1 → WATER','Подтверди усиление, укажи сторону, локализацию, размеры, морфологию и доступную кинетику.','<a href="#errors">Открыть примеры описания →</a>']
];
let task=2,training=false,motion=false,slice=15;
const modes=['У консоли','Тренировка'].map((name,i)=>button('Modes',name,()=>{if(!i)clearExercise();training=!!i;brief();draw()}));
const actions=tasks.map(([name,target],i)=>button('Tasks',name,()=>{
 clearExercise();
 if(i===0){phase=2;slice=15;motion=false}
 running=-1;task=i;tabButtons[target].click();brief();
 el(task===4?'Write':'Brief').scrollIntoView({block:'start'});
}));
function brief(){
 el('Write').hidden=task!==4;
 modes.forEach((b,i)=>b.setAttribute('aria-pressed',i===Number(training)));
 actions.forEach((b,i)=>b.setAttribute('aria-pressed',i===task));
 const [,,name,how,result]=tasks[task];
 const check=task!==0?result:studyAnswer();
 el('Brief').innerHTML='<b>'+name+'</b><p>'+how+'</p>'+(training?'<details><summary>Проверить себя</summary>'+check+'</details>':check);
 if(task===2||task===3)button('Brief','Настройки SER',()=>{
   tabButtons[3].click();
   el('Ser').scrollIntoView({block:'start'});
 });
}
function studyAnswer(){
 return motion?"Пример 2 · Смещение. Сигнал ткани тот же, контур сдвинут. На N−1 соседствуют светлый и тёмный края. Сверь исходники и совмещение.":"Пример 1 · Истинное усиление. После введения ткань светлеет в тех же границах. Это не определяет характер образования.";

}
const route=[0,5,1,2];
const steps={
 0:'General Review · Сравни WATER до и после введения. Пунктир отмечает исходный контур. На соседних срезах проверь протяжённость.',
 5:'Water/Fat/IP/OP · Здесь учебное сравнение четырёх реконструкций. Вода показывает ткань с подавлением жира, Fat — жир, IP и OP — сигнал в фазе и противофазе. На станции все окна могут содержать WATER. Для вычитания выбери одинаковые реконструкции.',
 1:'Dynamic · Cine Phase меняет время, Rock проигрывает фазы туда и обратно. Paging меняет срез. На MIP показан максимум по трём срезам, глубина потеряна. «К исходникам» откроет уровень мишени.',
 2:'Subtraction N-1 · Сравни N и 1. Серый означает нулевую разность. Проверь яркий участок на исходниках до интерпретации.'
};
function studyFrames(pane){
 const next=route[(route.indexOf(mode)+1)%route.length];
 el('Next').textContent='→ '+['Обзор','Dynamic','N−1','','','Water/Fat'][next];
 el('Slice').textContent='Paging · '+slice;
 el('Prev').disabled=slice===14;
 el('Plus').disabled=slice===16;
 el('A').setAttribute('aria-pressed',!motion);
 el('B').setAttribute('aria-pressed',motion);
 // Fixed tissue signal with translation vs fixed position with rising signal.
 function frame(i,k='WATER',z=slice){
   const mip=k==='MIP',sub=k==='N−1';
   const x=92+(motion&&i?16:0),r=mip||z===15?19:9;
   const level=motion?165:signals[0][i];
   const gray=v=>'rgb('+v+','+v+','+v+')';
   const circle=(cx,fill)=>'<circle cx="'+cx+'" cy="56" r="'+r+'" fill="'+fill+'"/>';
   const tissue=k==='Fat'?32:k==='IP'?210:k==='OP'?120:level;
   const fat=k==='WATER'||mip?32:180;
   const diff=motion&&i?circle(92,'#111')+circle(x,'#fff')+
     '<clipPath id="geOverlap">'+circle(92,'white')+'</clipPath><g clip-path="url(#geOverlap)">'+circle(x,'#777')+'</g>':
     circle(92,gray(Math.min(255,119+level-(motion?165:100))));
   const img='<path d="M22 96Q20 12 92 10T178 96Z" fill="'+(sub?'#777':gray(fat))+'"/>'+
     (sub?diff:circle(x,gray(tissue)))+
     '<circle cx="92" cy="56" r="'+r+'" stroke="#ffc85e" stroke-dasharray="3 3" fill="none"/><text x="179" y="21">L</text>';
   return pane(k+' · '+(mip?'14–16':z)+' · '+(i+1),img);
 }
 const pair=[frame(0),frame(phase)];
 if(mode===5)return ['WATER','Fat','IP','OP'].map(k=>frame(phase,k));
 if(mode===1)return [frame(phase,'MIP'),frame(phase),frame(0),frame(phase,'N−1')];
 if(mode===2)return [...pair,frame(phase,'MIP'),frame(phase,'N−1')];
 return [...pair,...[14,15,16].filter(z=>z!==slice).map(z=>frame(phase,'WATER',z))];
}
function example(shift){
 stop();motion=shift;slice=15;phase=2;zoom=-1;brief();draw();el('Study').scrollIntoView({block:'start'});
}
el('A').onclick=()=>example(false);
el('B').onclick=()=>example(true);
el('Prev').onclick=()=>{stop();slice--;draw()};
el('Plus').onclick=()=>{stop();slice++;draw()};
el('Source').onclick=()=>{if(mode===1||zoom===2&&mode===2)slice=15;tabButtons[0].click()};
el('Next').onclick=()=>tabButtons[route[(route.indexOf(mode)+1)%route.length]].click();

// Guided practice uses the same controls and calculations as free exploration.
// Each step starts from a reproducible state so it can also be resumed on its own.
const curriculum=[
 {name:'Первичный просмотр',summary:'От WATER до субтракции. Отличи усиление от движения.',
 transfer:'На станции сравни одну и ту же ткань до и после введения. Если контуры разошлись, сначала проверь совмещение. С MIP вернись к исходным срезам. В галерее оцени симметрию фонового усиления.',items:[
  {title:'General Review · исходная серия',view:0,tools:'Phases Readout',
   goal:'Сверху слева исходник, справа выбранная фаза. Найди нативную WATER до введения. Выбери её номер.',
   hint:'В этом примере введение началось через 10 с от старта. Фаза 1 получена в 0 с.',
   test:()=>phase===0,why:'Верхние окна показывают один уровень до введения. На GE проверь время болюса и подпись серии. Первая фаза не всегда нативная.'},
  {title:'Water/Fat/IP/OP · реконструкции',view:5,
   goal:'Для сравнения с нативной WATER выбери постконтрастную реконструкцию той же динамики.',
   options:['Fat','WATER','IP','OP'],answer:1,
   hint:'На вычитание подавай изображения с одинаковым типом реконструкции, геометрией и уровнем.',
   why:'Нужны WATER до и после. Иначе разница в сигнале жира может имитировать усиление. Смотри на подписи окон.'},
  {title:'MR Breast Dynamic · Cine Phase',view:1,tools:'Cine Readout',
   goal:'Включи Rock, запусти Cine и останови после смены фазы. Следи за одной точкой на срезе 15.',
   hint:'Rock меняет направление на концах серии. Нажми Cine, дождись смены номера фазы и нажми «Пауза».',
   test:()=>rock&&played&&!timer,why:'Cine меняет время на одном уровне. Paging меняет уровень при той же фазе. На станции проверь, что ROI не съезжает с ткани.'},
  {title:'MIP и Paging · локализация',view:1,tools:'Study Readout',start:()=>{slice=14},
   goal:'На проекции MIP виден яркий участок. Перейди к исходнику, где его поперечник максимален.',
   hint:'Нажми «К исходникам». В этом примере максимальный поперечник на срезе 15. Сравни соседние уровни.',
   test:()=>mode===0&&slice===15,why:'MIP объединяет три уровня. На исходниках можно проверить форму и отличить отдельный участок от проходящего сосуда.'},
  {title:'Subtraction N−1 · усиление',view:2,
   goal:'Сверху фазы 1 и 3. Снизу справа вычитание. Контур в обеих фазах совпадает. Как объяснить светлый центр?',
   options:['Сдвиг ткани','Истинное усиление','Доказана опухоль'],answer:1,
   hint:'Сравни яркость внутри пунктирной границы. Изменилась ли сама ткань или её положение?',
   why:'Контур остался на месте, сигнал вырос. Для характеристики находки ещё нужны морфология и другие серии.'},
  {title:'Subtraction N−1 · контроль движения',view:2,start:()=>{motion=true},
   goal:'Второй пример. Сопоставь контуры на WATER с ярким и тёмным краями на вычитании. Как поступить?',
   options:['Проверить совмещение','Измерить яркий край','Описать вымывание'],answer:0,
   hint:'Сигнал круга не изменился. Он сместился относительно пунктирного контура.',
   why:'Парные края возникли из-за движения. Если совместить ткань нельзя, укажи ограничение оценки.'}
 ]},
 {name:'Узел, кривая и карты',summary:'Поставь ROI, выбери фазы, рассчитай SER, MSI и PEI. Перенеси маску.',
 transfer:'На станции повтори путь SER → 3D ROI → Graph → Final Settings → Compute → Functional Maps. Сверь исходники и шкалы. В галерее сравни фиброаденому и карциному по ДВИ и ИКД.',items:[
  {title:'SER · 3D ROI',view:3,tools:'Roi Readout',start:()=>{zone=3},
   goal:'Сейчас выбрана область Г с резким пиком. Перенеси ROI на стенку узла с ранним пиком и последующим спадом. Нажми букву или выбери из списка.',
   hint:'Г — сосуд, В — центр без усиления. Сравни А и Б на Graph. Ищи пик в третьей фазе.',
   test:()=>zone===0,why:'В А сигнал снижается после пика. В Б тот же узел продолжает накапливать контраст. На GE проверь положение ROI во всех фазах.'},
  {title:'Graph · Absolute',view:3,tools:'Phases Readout',start:()=>{phase=7},
   goal:'Найди максимальный сигнал в ROI А. Нажми точку графика или соответствующую фазу.',
   hint:'Верхняя точка графика соответствует S = 230. Фазы перечислены слева направо.',
   test:()=>zone===0&&phase===2,why:'Пик на фазе 3, через 100 с от введения. Жёлтая точка показывает просмотр. Wash-in задаётся отдельно.'},
  {title:'Final Settings → Compute',view:3,tools:'Ranges Compute Result',start:()=>{el('In').value=4},
   goal:'Для А оставь нативную фазу 1 и позднюю 8. Сдвинь Wash-in с 4 на найденный пик и нажми Compute.',
   hint:'Нужны 1 / 3 / 8. После изменения фазы повтори Compute. Это параметры данной модели.',
   test:()=>computed&&zone===0&&num('In')===3&&num('Out')===8,why:'SER = (230 − 100) / (170 − 100) ≈ 1,86. На фазе 4 пик уже прошёл, при тех же остальных точках получилось бы 1,69.'},
  {title:'MR Breast Functional Maps',view:3,tools:'Tabs',start:()=>{computed=true},
   goal:'Расчёт выполнен. Открой вкладку, где четыре окна показывают MSI, PEI, SER и повторно MSI.',
   hint:'Выбери MR Breast Functional Maps. Если вместо параметров видны WATER и Phase, проверь расчёт.',
   test:()=>mode===4&&computed,why:'Заголовки подтверждают тип карт. На рабочей станции не распознавай параметр по одному цвету.'},
  {title:'Скорость накопления',view:4,tools:'Kinds Scale Work',start:()=>{computed=true},
   goal:'Какая карта покажет самый быстрый подъём сигнала? Выбери параметр и посмотри на выделенный участок графика.',
   hint:'Maximum Slope of Increase — максимальный положительный наклон между соседними точками.',
   test:()=>kind==='MSI'&&zone===0,why:'В А круче всего отрезок 1–2. Пик позже, на фазе 3. Проверь сосуды, они тоже могут быстро усиливаться.'},
  {title:'Суммарное усиление',view:4,tools:'Kinds Scale Work',start:()=>{computed=true;kind='MSI'},
   goal:'Выбери карту, которая покажет площадь прироста над исходным уровнем. Смотри на закрашенную область.',
   hint:'Positive Enhancement Integral учитывает и величину, и длительность усиления.',
   test:()=>kind==='PEI'&&zone===0,why:'Для сравнения PEI проверь временное окно. Одинаковая площадь возможна при кривых разной формы.'},
  {title:'Ранний и поздний прирост',view:4,tools:'Kinds Scale Work',start:()=>{computed=true;kind='PEI'},
   goal:'Выбери карту отношения приростов. На графике должны выделиться три точки.',
   hint:'Signal Enhancement Ratio использует нативную, раннюю и позднюю точки.',
   test:()=>kind==='SER'&&zone===0,why:'В этом примере сигнал снизился. При малом позднем приросте отношение неустойчиво. Для оценки вымывания сравни сами сигналы.'},
  {title:'Clip Min & Max → Shared Segmentation',view:4,tools:'Clip',start:()=>{computed=true;clipOn=true;el('Bounds').open=true},
   goal:'Маска SER от 1 до 3 выделила А и Г. Перенеси её на остальные карты без изменения границ.',
   hint:'Оставь исходной картой SER и включи Shared Segmentation. Найди белые контуры в каждом окне.',
   test:()=>clipOn&&shared&&source==='SER'&&limits.SER[0]===1&&limits.SER[1]===3&&sites.size===2,
   why:'Перенесены координаты, а не числа SER. Вместе со стенкой выделился сосуд Г. Перед анализом проверь исходники.'}
 ]},
 {name:'Когда карты не помогают',summary:'Верни пропавший участок и разбери пустые окна по шагам.',
 transfer:'Сначала проверь исходные фазы и совмещение, затем Compute, отбор ткани и окно отображения. Если кинетика недостоверна, опиши причину ограничения.',items:[
  {title:'Вместо карт видны WATER',view:4,tools:'Tabs Compute',
   goal:'Открой SER, выполни Compute и вернись в Functional Maps. Проверь, изменились ли заголовки окон.',
   hint:'Название вкладки не гарантирует расчёт. Кнопка Compute доступна в SER.',
   test:()=>computed&&mode===4,why:'Теперь заголовки содержат MSI, PEI и SER. До расчёта цвет показывал сигнал WATER в разных фазах.'},
  {title:'Исчез участок А',view:4,tools:'Clip',start:()=>{computed=true;clipOn=shared=true;limits.SER=[2,3]},
   goal:'На всех картах ярко выделен только сосуд Г. Отключи маску, не меняя расчёт.',
   hint:'SER в А равен 1,86, а нижняя граница Clip равна 2. Нажми «Отключить маску».',
   test:()=>!clipOn&&computed,why:'В А было усиление. Отбор по SER скрывал участок на всех картах, поскольку включён Shared Segmentation.'},
  {title:'Чёрные окна · Algorithm Threshold',view:3,tools:'Advanced Compute Result',
   start:()=>{computed=true;el('In').value=4;el('Threshold').value=200;el('Advanced').open=true},
   goal:'В учебной серии завышен порог. Отключи пороговый отбор, оставь сглаживание выключенным и пересчитай карты.',
   hint:'В этой модели переведи Algorithm Threshold в 0 и нажми Compute. Единицы параметра на GE не подтверждены.',
   test:()=>computed&&num('Threshold')===0&&num('Kernel')===0,why:'Вернулись значения карт. На GE сначала выясни причину пустого окна. Учебный ноль не является рекомендуемой настройкой пациента.'},
  {title:'Цвет изменился, а число?',view:4,tools:'Scale Display',start:()=>{computed=true;el('Display').open=true},
   goal:'Сузь окно SER так, чтобы значение А вышло за верхнюю границу шкалы. Следи за числом у ROI.',
   hint:'Передвинь максимум влево ниже 1,86. Проверь, что в А всё ещё 1,86.',
   test:()=>zone===0&&kind==='SER'&&ceiling('SER')<metric(signals[0],'SER'),
   why:'Шкала изменила цвет без пересчёта SER. У ярких участков выше границы могут быть разные численные значения.'},
  {title:'Нулевой поздний прирост',view:3,tools:'Roi Result',start:()=>{computed=true;zone=2},
   goal:'В центре В все точки равны 100, SER не определён. Где проверить кинетику этого узла?',
   hint:'Выбери усиливающийся участок стенки А или Б. Избегай сосуда Г.',
   test:()=>zone===0||zone===1,why:'При нулевом знаменателе SER не вычисляется. Проверь всю находку, включая оба участка стенки.'}
 ]}
];
const lessonKey='mriatlas.breast.ge.lessons.v1';
let progress=[0,0,0],course=0,part=0,played=false,choice=-1,practice=null;
try{
 const saved=JSON.parse(localStorage.getItem(lessonKey));
 progress=curriculum.map((c,i)=>Number.isInteger(saved?.[i])&&saved[i]>=0&&saved[i]<=c.items.length?saved[i]:0);
}catch{}
const slots=[];
function borrow(id,host){
 const node=el(id),slot=document.createComment(id);
 node.before(slot);slots.push([slot,node]);el(host).append(node);
}
function releaseTools(){
 stop();
 for(const [slot,node] of slots)slot.replaceWith(node);
 slots.length=0;
}
function schoolPage(page){
 for(const id of ['School','Lesson','Done'])el(id).hidden=page!==id;
 el('Menu').hidden=page==='School';
 window.scrollTo(0,0);
}
function lessonMenu(){
 leaveLesson();
 schoolPage('School');
 el('Courses').replaceChildren();
 curriculum.forEach((unit,i)=>{
   const count=progress[i],done=count===unit.items.length;
   const b=button('Courses',(done?'✓ ':'')+unit.name,()=>startLesson(i,done?0:count));
   b.dataset.complete=done;
   const line=document.createElement('span');
   line.textContent=(done?'Пройдено · ':count?'Продолжить · '+count+'/'+unit.items.length+' · ':'')+unit.summary;
   b.append(line);
 });
}
function leaveLesson(){
 if(!practice)return;
 releaseTools();
 const state=practice;practice=null;el('Compute').hidden=false;
 restore(state.cfg);
 ({task,training,mode,phase,zone,zoom,second,stale,computed,green,rock,step,kind,motion,slice,reference,running,clipOn,shared,source,limits}=state);
 el('Speed').value=state.speed;el('Zone').selectedIndex=zone;
 brief();
 for(const [d,open] of state.details)d.open=open;
 draw();
}
function startLesson(selected,index){
 if(!practice){
   stop();
   practice={cfg:snapshot(),task,training,mode,phase,zone,zoom,second,stale,computed,green,rock,step,kind,motion,slice,reference,running,clipOn,shared,source,limits,speed:num('Speed'),
     details:[...document.querySelectorAll('#ge details')].map(d=>[d,d.open])};
 }
 releaseTools();
 el('Compute').hidden=false;
 course=selected;part=index;
 const unit=curriculum[course],item=unit.items[part];
 reset();training=true;task=course===0?0:2;mode=item.view;
 motion=false;slice=15;phase=2;played=false;choice=-1;
 item.start?.();el('Zone').selectedIndex=zone;
 schoolPage('Lesson');
 el('Count').textContent=unit.name+' · '+(part+1)+'/'+unit.items.length;
 el('Progress').max=unit.items.length;el('Progress').value=part;
 el('Command').textContent=item.title;
 el('Goal').textContent=item.goal;
 el('Answers').replaceChildren();
 item.options?.forEach((label,i)=>button('Answers',label,()=>{
   choice=i;
   [...el('Answers').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
   retry();
 }));
 borrow('Panes','Monitor');
 for(const id of item.tools?.split(' ')||[])borrow(id,'Tools');
 retry();draw();
 el('Compute').hidden=course===2&&part===0&&mode!==3;
 el('Command').focus({preventScroll:true});
}
function retry(){
 el('Verdict').textContent='';
 el('Verdict').dataset.pass='false';
 el('Check').hidden=el('HintButton').hidden=false;
 el('Continue').hidden=true;
}
function evaluateLesson(){
 const unit=curriculum[course],item=unit.items[part];
 const passed=item.test?item.test():choice===item.answer;
 if(!passed){
   el('Verdict').textContent=choice===-1&&item.options?'Выбери один вариант.':'Попробуй ещё раз. '+item.hint;
   return;
 }
 stop();
 el('Verdict').textContent='Верно. '+item.why;
 el('Verdict').dataset.pass='true';
 el('Check').hidden=el('HintButton').hidden=true;
 el('Continue').hidden=false;
 el('Continue').textContent=part+1===unit.items.length?'Завершить урок':'Дальше →';
 el('Progress').value=part+1;
 progress[course]=Math.max(progress[course],part+1);
 try{localStorage.setItem(lessonKey,JSON.stringify(progress))}catch{}
}
el('Menu').onclick=lessonMenu;
el('Again').onclick=()=>startLesson(course,part);
el('Repeat').onclick=()=>startLesson(course,0);
el('Following').onclick=()=>course+1<curriculum.length?startLesson(course+1,0):lessonMenu();
el('HintButton').onclick=()=>{el('Verdict').textContent=curriculum[course].items[part].hint;el('Verdict').scrollIntoView({block:'nearest'})};
el('Check').onclick=()=>{evaluateLesson();el('Verdict').scrollIntoView({block:'nearest'})};
el('Continue').onclick=()=>{
 const unit=curriculum[course];
 if(part+1<unit.items.length)return startLesson(course,part+1);
 leaveLesson();schoolPage('Done');
 el('DoneTitle').textContent=unit.name+' · пройдено';
 el('Transfer').textContent=unit.transfer;
 el('Apply').dataset.pattern=['background','fibro','adenosis'][course];
 el('Apply').textContent=['Оценить фоновое усиление','Сравнить фиброаденому и карциному','Разобрать ловушку цветовой карты'][course]+' →';
 el('Following').textContent=course+1<curriculum.length?'Дальше · '+curriculum[course+1].name:'Все уроки';
};
for(const id of ['Tools','Monitor']){
 for(const event of ['click','input','change'])el(id).addEventListener(event,()=>{
   retry();
 },true);
}
function lessonRoute(){
 if(location.hash==='#geLearn')lessonMenu();
 else leaveLesson();
}
reset();
window.addEventListener('hashchange',lessonRoute);
lessonRoute();
