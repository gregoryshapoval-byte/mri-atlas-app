import {installReader,caseDetails} from './knee-reader.js';
import {installKneeSchool,quick,normalizeKnee,caseLink} from './knee-quick.js';
import {createComparisonViewer} from './navigator-compare.js';
import {compareObservations,observationSelect} from './navigator-common.js';
import * as profiles from './knee-profiles.js';
import * as cruciate from './cruciate323-data.js';
import * as collateral from './collateral324-data.js';
import * as cartilage from './chondral326-data.js';
import * as subchondral from './sif325-data.js';
import {cases as menisci} from './meniscus266-data.js';
import {caseLinks} from './meniscus-revision.js';
import {data as meniscusGuide} from './meniscus-data.js';
import {topics} from './knee-postop.js';
import {items as spaces} from './knee-spaces.js';
import {items as inflammation} from './knee-inflammation.js';
import {items as nerves} from './knee-neurovascular.js';
import {items as focal} from './knee-focal.js';
import {examples as tissues} from './knee-tissues.js';
import {examples as patella} from './knee-patella-guide.js';

const $=id=>document.getElementById(id);
function el(tag,text){const node=document.createElement(tag);node.textContent=text;return node}
const zones={meniscus:'Мениски',cruciate:'Крестообразные связки',collateral:'Коллатеральные связки и углы',motion:'Сухожилия и надколенник',cartilage:'Хрящ',subchondral:'Субхондральная кость',spaces:'Сумки и кисты',inflammation:'Синовия и артриты',nerves:'Нервы и сосуды',focal:'Костные очаги',post:'После операций'};
import {cardDiagram as cruciatePlate} from './knee-cruciate-guide.js';
import {cardDiagram as collateralPlate} from './knee-collateral-guide.js';
import {cardDiagram as cartilagePlate} from './knee-cartilage-guide.js';
import {cardDiagram as bonePlate} from './knee-subchondral.js';
const diagrams={cruciate:cruciatePlate,collateral:collateralPlate,cartilage:cartilagePlate,subchondral:bonePlate};
// Explicit cross-references only. Text links stay in the review.
const extraDiagrams={
 'inflammation-2':spaces[0][3],
 'spaces-4':'<small>Для сравнения с заворотом · киста Бейкера</small><br>'+spaces[0][3],
 'focal-6':cartilagePlate({id:'osteochondral'}),
 'post-flap':'<small>Исходное повреждение до лечения</small><br>'+cartilagePlate({id:'delamination'}),
 'meniscus-flipped-posterior-horn':`<small>Сагиттальная схема · смещение заднего рога кпереди</small>
 <svg role="img" aria-label="Два треугольника спереди, заднее положение показано пунктиром" viewBox="0 0 340 166">
 <path fill="#425e70" d="M92 12H248Q246 89 170 89T92 12M46 123H294L278 156H62Z"/>
 <path fill="#87ead6" d="M50 81L111 117H50Z"/>
 <path fill="#ffb479" d="M60 74L115 108V74Z"/>
 <path d="M288 81L227 117H288Z" fill="none" stroke="#ffb479" stroke-dasharray="4 3" stroke-width="2"/>
 <path d="M259 78Q194 14 121 63L131 49M121 63L140 64" fill="none" stroke="#ffb479" stroke-width="3"/>
 <g font-size="14" fill="#fff"><text x="12" y="30">Спереди</text><text x="270" y="30">Сзади</text><text x="80" y="145">Оранжевый — фрагмент</text></g></svg>`
};
const library=[];
function add(zone,key,title,route,frames,sign,trap,report,conclusion,diagram){
 const id=zone+'-'+key;
 library.push({diagram:extraDiagrams[id]||diagram,supplement:extraDiagrams[id]&&diagram,zone,key,id,title,route,frames:frames.filter(f=>f.file),sign,trap,report,conclusion});
}
for(const c of menisci.map(profiles.clinicalMeniscus).filter(c=>c.group!=='postop')){
 const frames=c.frames.map(f=>({...f,file:f.path||'meniscus266/'+f.file,zoom:profiles.meniscus[f.file.replace(/\.jpg$/,'')],source:c.credit||c.source+' · '+c.original}));
 const reportID=c.id.startsWith('ramp')?5:c.id==='posterior-root-three-planes'?3:caseLinks[c.id]?.[2];
 const report=meniscusGuide.reports[reportID]?.[1];
 const plate=caseLinks[c.id]?.[1];
 add('meniscus',c.id,c.title,'knee.html?meniscus266='+c.id,frames,c.sign,c.trap,report,undefined,plate&&'<img alt="Схема мениска" src="meniscus/'+plate+'.svg">');
}
for(const [zone,data,url] of [
 ['cruciate',cruciate,'cruciate-ligaments.html?case323='],['collateral',collateral,'collateral-ligaments.html?case324='],
 ['cartilage',cartilage,'cartilage.html?guide='],['subchondral',subchondral,'knee-sif.html?guide=']
]){
 const focus=new Map(profiles[zone]);
 if(zone==='cruciate'){
  focus.set('acl-normal',[[64,.54,.48,1.81],[99,.55,.49,1.76],[64,.57,.45,1.67]]);
  focus.set('pcl-normal',[[67,.59,.53,1.78]]);
 }
 for(const c of data.cases){
  const frames=c.frames.map((f,i)=>{
   const src=data.sources[f.source];
   return {...f,source:src?.name||f.source,sourceUrl:src?.url,zoom:focus.get(c.id)?.[i]?.slice(1)};
  });
  const [report,conclusion]=data.reports[c.report]?.[1]?.split(/Заключение[:.]\s*/)||[];
  add(zone,c.id,c.title,url+c.id,frames,c.sign,c.trap,report,conclusion,diagrams[zone](c));
 }
}
for(const [i,c] of [...tissues,...patella].entries())add('motion',i,c.title,i<tissues.length?'knee-tissues.html?kneePick='+i:'patella-atlas.html?kneePick='+(i-tissues.length),[c],c.diff,c.tip,c.report,c.conclusion,c.diagram);
for(const [zone,items,url] of [
 ['spaces',spaces,'knee-bursae.html'],['inflammation',inflammation,'knee-arthritis.html'],
 ['nerves',nerves,'knee-nerves.html'],['focal',focal,'bone-lesions.html?from=knee'],['post',topics,'acl-postop.html']
]){
 for(const [key,[title,frames,,diagram,sign,trap,report,conclusion]] of Object.entries(items)){
  const route=zone==='nerves'?url+'?nerve='+key:zone==='post'?url+'?topic='+key:zone==='spaces'&&frames[0].space?url+'?space='+frames[0].space:url+(url.includes('?')?'&':'?')+'kneePick='+key;
  add(zone,key,title,route,frames,sign,trap,report,conclusion,diagram);
 }
}
for(const c of library)Object.assign(c,caseDetails(c));
// Only observations explicitly represented in a teaching example participate in sorting.
const labels={complete:'Полный перерыв волокон',partial:'Частичный дефект с сохранными волокнами',bone:'Отрыв костного фрагмента',root:'Дефект корня',ramp:'Дефект заднемедиального прикрепления',shift:'Смещённый фрагмент мениска',gap:'Жидкостная щель в зоне шва',node:'Узел впереди трансплантата',canal:'Киста канала',deep:'Дефект на всю толщину хряща',flap:'Жидкость под хрящевым лоскутом'};
Object.assign(labels,{
 line:'Субхондральная линия',dark:'Тёмная зона под пластинкой',collapse:'Деформация поверхности',
 tendon:'Дефект сухожилия четырёхглавой мышцы',patella:'Признаки перенесённого вывиха надколенника',
 back:'Жидкость в подколенной ямке',anterior:'Жидкость перед надколенником',infra:'Жидкость под связкой надколенника',
 fluid:'Жидкость в суставе',enhance:'Оценка усиления синовии',
 inside:'Жидкость по ходу нерва',outside:'Нерв отдельно от кисты',
 rim:'Внутрикостная полость',osteo:'Остеохондральный дефект'
});
const rules={
 subchondral:{sifk:[['line']],'sifk-root':[['line','root']],'sif-plateau2025':[['line']],'sif-on':[['dark','collapse']],'pd-zone':[['dark']],'early-on':[['dark']]},
 motion:{0:[['tendon']],6:[['patella']]},
 spaces:{0:[['back']],1:[['anterior']],2:[['infra']]},
 inflammation:{0:[['fluid']],1:[['enhance']]},
 nerves:{0:[['inside']],1:[['outside']]},
 focal:{5:[['rim']],6:[['osteo']]},
 cruciate:{'acl-normal':[[],['partial','complete']],'pcl-normal':[[],['partial','complete']]},
 collateral:{'mcl-edema':[[],['complete','partial']],'mcl-full':[['complete']],'mcl-partial':[['partial'],['complete']],'lcl-partial':[['partial'],['complete']]},
 meniscus:{'root-avulsion':[['root']],'posterior-root-three-planes':[['root']],ramp:[['ramp']],'bucket-handle':[['shift']],'flipped-posterior-horn':[['shift']]},
 post:{intact:[[],['complete']],tear:[['complete']],repair:[[],['gap']],retear:[['gap']],node:[['node']],cyst:[['canal']]},
 cartilage:{normal:[[],['deep','flap']],shallow:[[],['deep']],full:[['deep']],'medial-full':[['deep']],'patella-full':[['deep']],delamination:[['flap']]}
};
for(const prefix of ['acl','pcl']){
 rules.cruciate[prefix+'-partial']=[['partial'],['complete']];
 rules.cruciate[prefix+'-complete']=[['complete'],['partial']];
 rules.cruciate[prefix+'-avulsion']=[['bone']];
}
for(const c of library){
 if(c.zone==='meniscus'&&c.key.startsWith('ramp-type'))rules.meniscus[c.key]=[['ramp']];
 if(c.zone==='cruciate')c.alias=(c.key.startsWith('acl')?'передняя крестообразная связка acl':'задняя крестообразная связка pcl');
}
const storage='knee-nav-14';
let saved={};
try{saved=JSON.parse(sessionStorage.getItem(storage))||{}}catch{}
let chosen=Array.isArray(saved.ids)?library.filter(c=>saved.ids.includes(c.id)).sort((a,b)=>saved.ids.indexOf(a.id)-saved.ids.indexOf(b.id)).slice(0,3):[];
const zone=$('zone'),query=$('query');
zone.add(new Option('Все разделы',''));
for(const [id,title] of Object.entries(zones))zone.add(new Option(title,id));
const params=new URLSearchParams(location.search);
const requestedZone=params.get('zone');
zone.value=Object.hasOwn(zones,requestedZone)?requestedZone:Object.hasOwn(zones,saved.zone)?saved.zone:'';
if(Object.hasOwn(zones,requestedZone))saved.observations={};
function save(){try{sessionStorage.setItem(storage,JSON.stringify({ids:chosen.map(c=>c.id),zone:zone.value,observations}))}catch{}}
let observations={},limit=6;
function controls(){
 observations={};
 const keys=new Set(Object.values(rules[zone.value]||{}).flat(2));
 $('features').hidden=!keys.size;
 $('observations').replaceChildren();
 for(const key of keys){
  const value=zone.value===saved.zone?saved.observations?.[key]:null;
  if(value==='present'||value==='absent')observations[key]=value;
  $('observations').append(observationSelect(labels[key],observations[key]||'unknown',v=>{observations[key]=v;limit=6;render()}).wrap);
 }
 if(Object.keys(observations).length)$('features').open=true;
 saved.observations={};
}
function match(c){
 const [yes=[],no=[]]=rules[c.zone]?.[c.key]||[];
 const active=v=>Object.keys(observations).filter(k=>observations[k]===v);
 const result=compareObservations(yes,no,active('present'),active('absent'));
 if(!yes.length&&!no.length||!Object.values(observations).some(v=>v!=='unknown'))result.rank=2;
 return result;
}
const fold=normalizeKnee;
const aliases=new Map(quick.map(([id,label,words])=>[id,label+' '+words]));
function score(c,words){
 const primary=fold([c.title,c.key,c.alias,aliases.get(c.id)||''].join(' '));
 const secondary=fold([zones[c.zone],c.sign,c.trap,c.diff,...c.frames.map(f=>f.label)].join(' '));
 const weights=words.map(w=>primary.includes(w)?2:secondary.includes(w)?1:0);
 return weights.includes(0)?-1:weights.reduce((a,b)=>a+b,0);
}
function render(){
 save();
 const words=fold(query.value).split(/\s+/).filter(Boolean);
 const list=library.filter(c=>!zone.value||c.zone===zone.value)
 .map(c=>[c,match(c),score(c,words)]).filter(row=>row[2]>=0)
 .sort((a,b)=>a[1].rank-b[1].rank||b[2]-a[2]);
 const filtering=Object.values(observations).some(v=>v!=='unknown');
 $('counter').textContent='Сравнение '+chosen.length+'/3';
 $('status').textContent='Найдено '+list.length+(chosen.length===3?' · Для замены уберите один материал.':'');
 $('more').hidden=list.length<=limit;
 $('results').replaceChildren();
 let previous=-1;
 if(!list.length||filtering&&list[0][1].rank>0){
   const help=el('div','');
   help.className='kRank';
   help.append(el('p',!list.length?'Нет примеров. Уберите часть запроса или смените раздел.':'Точных совпадений нет. Можно снять одно условие.'));
   if(query.value){
    const clear=el('button','Убрать запрос');clear.onclick=()=>{query.value='';query.oninput()};help.append(clear);
   }
   for(const [key,value] of Object.entries(observations))if(value!=='unknown'){
    const remove=el('button','Снять · '+labels[key]);
    remove.onclick=()=>{const field=[...$('observations').querySelectorAll('select')].find(s=>s.getAttribute('aria-label')===labels[key]);field.value='unknown';field.dispatchEvent(new Event('change',{bubbles:true}))};
    help.append(remove);
   }
   $('results').append(help);
 }
 for(const [c,m] of list.slice(0,limit)){
  if(filtering&&previous!==m.rank){
    const h=el('h2',['Совпадают все выбранные признаки','Частичное совпадение','Недостаточно данных','Есть расхождения'][m.rank]);
    h.className='kRank';$('results').append(h);previous=m.rank;
  }
  const card=el('article',''),actions=el('div',''),link=el('a','Разбор');
  link.href=caseLink(c.id);link.textContent=c.frames.length?'Снимки и разбор':'Ориентиры';actions.className='actions';
  card.append(el('small',zones[c.zone]+' · '+(c.frames.length?'МР-кадры · '+c.frames.length:'Только ориентиры')),el('h3',c.title));
  if(Object.values(observations).some(v=>v!=='unknown')){
   for(const [keys,caption] of [[m.matched,'Совпадает'],[m.different,'Расходится'],[m.unknown,'Не сопоставлено']]){
    if(keys.length)card.append(el('small',caption+' — '+keys.map(k=>labels[k]).join(', ')));
   }
  }
  card.append(el('p',c.sign));
  const info=el('details','');
  info.append(el('summary',c.report?'Ловушки и пример описания':'Что проверить'),el('p',c.trap));
  if(c.report){
   const use=el('button','Добавить пример в черновик');
   use.onclick=()=>{appendExample(c);use.disabled=true;use.textContent='Добавлено'};
   info.append(el('p',[c.report,c.conclusion].filter(Boolean).join('\n')),use);
  }
  const picked=chosen.includes(c),button=el('button',picked?'Убрать':'Сравнить');
  button.setAttribute('aria-pressed',String(picked));
  button.disabled=!picked&&chosen.length>=3;button.onclick=()=>toggle(c);
  if(c.frames.length)actions.append(button);
  actions.prepend(link);card.append(info,actions);$('results').append(card);
 }
}
zone.onchange=()=>{limit=6;query.value='';controls();render()};
query.oninput=()=>{limit=6;render()};
$('more').onclick=()=>{limit+=12;render()};

const viewer=createComparisonViewer($('viewer'),{onRemove:c=>toggle(library.find(x=>x.id===c.id))});
async function prepare(f,route){
 const frame={...f,route,kind:'mri',source:f.source?.replace(/<[^>]*>/g,'')};
 if(/без FS/i.test(f.label))frame.seq=/\bPD\b/i.test(f.label)?'pd':'';
 if(!f.zoom&&!f.box)return frame;
 const img=new Image();img.src=f.file;
 try{await img.decode()}catch{return frame}
 const W=img.naturalWidth,H=img.naturalHeight;
 const [x,y,w,h]=f.box||[0,0,W,H],[cx,cy,z]=f.zoom||[.5,.5,1];
 const start=(size,center)=>Math.max(0,Math.min(size-size/z,size*(center-.5/z)));
 frame.crop=[W,H,x+start(w,cx),y+start(h,cy),w/z,h/z];
 if(f.box)frame.fullCrop=[W,H,x,y,w,h];
 return frame;
}
let generation=0;
async function show(){
 const version=++generation;
 const ready=await Promise.all(chosen.map(async c=>({...c,frames:await Promise.all(c.frames.map(f=>prepare(f,c.route)))})));
 if(version===generation)viewer.update(ready);
}
function toggle(c){
 if(chosen.includes(c))chosen=chosen.filter(x=>x!==c);
 else if(chosen.length<3)chosen.push(c);
 render();show();
}
const fields={context:'Показания, операция и сроки',tech:'Методика и ограничения',meniscus:'Мениски и корни',cruciate:'Крестообразные связки',collateral:'Коллатеральные связки и углы',motion:'Надколенник и разгибательный аппарат',cartilage:'Суставной хрящ',subchondral:'Кости и костный мозг',spaces:'Сумки и кисты',inflammation:'Выпот и синовия',nerves:'Нервы и сосуды',post:'Послеоперационные изменения'};
for(const [id,title] of Object.entries(fields)){
 const label=el('label',title),area=el('textarea','');area.id=id;area.rows=2;label.append(area);$('fields').append(label);
}
function invalidate(){$('draft').hidden=true;$('output').value='';$('notice').textContent=''}
$('report').oninput=invalidate;
function appendExample(c){
 const addText=(id,text)=>{if(text)$(id).value=[$(id).value.trim(),text.trim()].filter(Boolean).join('\n')};
 addText(c.zone==='focal'?'subchondral':c.zone,c.report);addText('conclusion',c.conclusion);invalidate();
}
$('build').onclick=()=>{
 const lines=Object.entries(fields).filter(([id])=>$(id).value.trim()).map(([id,title])=>title+'. '+$(id).value.trim());
 const findings=Object.keys(fields).some(id=>!['tech','context'].includes(id)&&$(id).value.trim());
 const conclusion=$('conclusion').value.trim();
 $('output').value=[$('side').value?$('side').value+' коленный сустав':'Коленный сустав',...lines,conclusion?'Заключение. '+conclusion:''].filter(Boolean).join('\n\n');
 $('draft').hidden=false;
 $('notice').textContent=[!$('side').value?'Укажите сторону.':'',!findings?'Нет описания.':'',!conclusion?'Нет заключения.':'',/\[|\]/.test($('output').value)?'Остались поля шаблона.':''].join(' ');
 $('copy').disabled=!findings||!conclusion||!$('side').value||/\[|\]/.test($('output').value);
};
$('copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('output').value);$('notice').textContent='Скопировано'}
 catch{$('output').focus();$('output').select();$('notice').textContent='Текст выделен. Выберите «Копировать».'}
};
$('reset').onclick=()=>{
 if([...document.querySelectorAll('#report textarea')].some(a=>a.value)&&!confirm('Очистить черновик и сравнение?'))return;
 for(const a of document.querySelectorAll('#report textarea'))a.value='';
 document.getElementById('scanForm').reset();
 chosen=[];zone.value=query.value=$('side').value='';limit=6;invalidate();controls();render();show();
};
controls();render();show();

installReader(library);
if(params.get('school')==='1')installKneeSchool(library);
if(Object.hasOwn(zones,requestedZone)&&location.hash==='#search'){
 $('features').open=!$('features').hidden;
 requestAnimationFrame(()=>$('search').scrollIntoView({block:'start'}));
}
