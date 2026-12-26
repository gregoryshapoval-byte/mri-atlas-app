import './atlas-navigation.js';
import {ctColor} from './atlas-point-colors.js';
import {modules} from './ct6-modules.js';
import {points} from './ct6-marks.js';
import {database,run,install,indexModule} from './ct6-store.js';
const $=id=>document.getElementById(id);
const local=location.protocol==='file:'||document.body.hasAttribute('data-independent');
const embeddedFace=true;
const requested=modules.find(m=>m.id===new URLSearchParams(location.search).get('area'));
const clamp=(v,n)=>Math.max(0,Math.min(v,n-1));
const icons=[
 'M11 28v-4C6 22 4 17 4 11 4 1 28 1 28 11c0 6-2 11-7 13v4z M8 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M18 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0 M16 17l-2 3h4z',
 'M16 3v9m-6 5 6-5 6 5M13 13C13 2 7 6 4 17S4 29 10 26q4-1 3-9m6-4C19 2 25 6 28 17s0 12-6 9q-4-1-3-9',
 'M16 12c-1-9-10-6-10 2 0 9 10 14 17 14 4-6 6-17-2-19l2-5h-5zM10 18l7-3 4 8M9 10 8 4h4l2 5',
 'M3 9q9-8 22-4l4 4-4 3C18 8 14 8 9 13M9 29l1-9C3 9 22 7 22 17q0 5-6 6l-1 6M25 14q-2 6 3 12',
 'M11 3v6C3 16 13 19 16 15 24 19 27 12 21 9V3M11 29v-6c-8-7 2-6 5-4 4-2 15-3 5 4v6M26 11v5',
 'M9 3v10c-6 7 2 14 9 10l10 5 2-5-11-6Q16 13 16 3M14 15a3 3 0 1 0 1 6M3 15v7l14 7'
];
let db,pending=requested;
let faceLayer=null,category=-1,review=false,focusName='',dense=false;
const allFace=()=>faceLayer.frames.flatMap((group,k)=>group.map(a=>[k,a]));
const pointHint=a=>[a[6]==='track'?'По соседним срезам':'',({region:'Ориентир области',zone:'Ориентир по локализации',course:'Проекция хода',hypothesis:'Предположение'})[a[7]]||'',a[5]].filter(Boolean).join(' · ');
const matches=a=>!!a[5]===review&&(category===-2?a[6]==='track':category===-1||a[3]===category)&&(!focusName||a[2]===focusName);
const globalFrame=()=>series===0?f:121+f;
function faceRows(){
 return faceLayer.frames.map((group,k)=>[k<121?0:1,k<121?k:k-121,group.filter(matches).map(a=>[(a[0]+.5)/5.6,(a[1]+.5)/5.12,a[2],ctColor(a[2],a[3]),pointHint(a),!!(a[5]||a[7]||a[6]==='track')])]);
}
function fillCategories(){
 const used=new Set(allFace().filter(([,a])=>!!a[5]===review).map(([,a])=>a[3]));
 $('category').replaceChildren(new Option('Все разделы','-1'));
 const count=allFace().filter(([,a])=>!!a[5]===review&&a[6]==='track').length;
 if(count){
  $('category').add(new Option('Восстановленные · '+count,'-2'));
  used.add(-2);
 }
 faceLayer.groups.forEach((g,i)=>{if(used.has(i))$('category').add(new Option(g,i))});
 if(!used.has(category))category=-1;
 $('category').value=category;
 $('reviewLayer').setAttribute('aria-pressed',review);
}
function visitFace(k){
 const next=k<121?0:1;
 if(next!==series||zoom<=1)resetZoom();
 go(next,k<121?k:k-121);
 if(zoom>1)centerPoint();
}
function centerPoint(){
 const point=rows[globalFrame()][2][selected];if(!point)return;
 x=(.5-point[0]/100)*$('photo').offsetWidth*zoom;
 y=(.5-point[1]/100)*$('photo').offsetHeight*zoom;transform();
}
function moveMatch(step=0){
 const k=globalFrame(), choices=rows.map((r,j)=>r[2].length?j:-1).filter(j=>j>=0);
 if(!choices.length)return;
 if(step<0)choices.reverse();
 const target=step===0?choices.reduce((a,b)=>Math.abs(a-k)<=Math.abs(b-k)?a:b):choices.find(j=>(j-k)*step>0)??choices[0];
 visitFace(target);
}
function applyFilter(){
 rows=faceRows();dots=true;selected=0;
 if(!rows[globalFrame()][2].length)moveMatch();
 else {resetZoom();renderPoints();save()}
}
$('category').onchange=e=>{category=+e.target.value;focusName='';applyFilter()};
$('reviewLayer').onclick=()=>{review=!review;focusName='';category=-1;fillCategories();applyFilter()};
$('focusPrev').onclick=()=>moveMatch(-1);
$('focusNext').onclick=()=>moveMatch(1);
$('clearFocus').onclick=()=>{focusName='';applyFilter()};
function faceResults(q,list,norm){
 const hits=new Map();
 const atSlice=!q[0];
 if(atSlice){
  const shown=faceLayer.frames[globalFrame()].filter(matches);
  if(shown.length){
   const head=document.createElement('b');
   head.textContent='На этом срезе · '+shown.length;
   list.append(head);
   shown.forEach((a,index)=>{
    const [,,name,g]=a,reason=pointHint(a);
    const el=document.createElement('button');el.textContent=name;
    const hint=document.createElement('small');hint.textContent=faceLayer.groups[g]+(reason?' · '+reason:'');el.append(hint);
    el.onclick=()=>{selected=index;dots=true;resetZoom();renderPoints();save();$('drawer').close()};
    list.append(el);
   });
  }
  const divider=document.createElement('b');divider.textContent='По всей серии';list.append(divider);
 }
 for(const [k,a] of allFace()){
  if(!!a[5]!==review||(category===-2&&a[6]!=='track'))continue;
  const title=faceLayer.groups[a[3]];
  if(!q.every(t=>norm(a[2]+' '+title).includes(t)))continue;
  if(!hits.has(a[2]))hits.set(a[2],{title,positions:new Set()});
  hits.get(a[2]).positions.add(k);
 }
 $('scope').textContent=(category===-2?'Восстановленные':review?'Спорные метки':'Все разделы')+' · '+hits.size+' названий';
 for(const [name,{title,positions}] of [...hits].sort(([a],[b])=>a.localeCompare(b,'ru'))){
  const button=document.createElement('button');button.textContent=name;
  const hint=document.createElement('small');hint.textContent=title+' · срезов '+positions.size;button.append(hint);
  button.onclick=()=>{
   focusName=name;if(category!==-2)category=-1;fillCategories();rows=faceRows();dots=true;
   const near=[...positions].reduce((a,b)=>Math.abs(a-globalFrame())<=Math.abs(b-globalFrame())?a:b);
   $('drawer').close();visitFace(near);
  };
  list.append(button);
 }
 if(!hits.size)list.textContent='Совпадений нет.';
 list.scrollTop=0;
}

function cards(ready){
 $('list').replaceChildren();
 modules.forEach((m,i)=>{
  const a=document.createElement('a');
  const included=embeddedFace&&m.id==='face';
  const available=ready||included;
  a.href=included&&!local?'ct-face.html':available?'ct6.html?area='+m.id:'#transfer';
  if(local&&available)a.onclick=e=>{e.preventDefault();openStudy(m).catch(showError)};
  if(requested===m)a.className='current';
  a.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+icons[i]+'"/></svg><span>'+m.title+'<small>'+m.hint+(included?' · Встроено · 210 срезов':'')+'</small></span>';
  if(!available)a.onclick=e=>{e.preventDefault();if(!$('install').disabled){pending=m;$('file').click()}};
  $('list').append(a);
 });
}
function showError(e){
 $('message').textContent=e.name==='QuotaExceededError'?'Недостаточно места для пакета. Освободите место и повторите импорт.':e.message||'Не удалось прочитать файл.';
 $('install').disabled=false;
 $('progress').hidden=true;
}
async function home(){
 $('home').hidden=local;
 $('builtin').hidden=local;
 cards(false);
 if(embeddedFace){
  $('heading').textContent='КТ лица встроена в приложение';
  $('instruction').textContent='Лицо доступно без импорта. Остальные пять разделов можно подключить из ZIP.';
  $('install').textContent='Подключить остальные разделы';
  if(requested?.id==='face'){await openStudy(requested);return}
 }
 db=await database();
 if(await run(db,s=>s.get('revision'))==='ct6-v1')await ready();
 else if(requested)$('heading').textContent=requested.title+' · подключить пакет';
}
async function ready(){
 if(!embeddedFace)faceLayer=await run(db,s=>s.get('facePoints'));
 $('upgrade').hidden=false;cards(true);
 $('transfer').className='ready';
 $('instruction').hidden=$('install').hidden=$('progress').hidden=true;
 $('remove').hidden=false;
 $('message').textContent='';
 $('heading').textContent=embeddedFace?'Лицо встроено · 5 разделов подключены':'6 разделов на устройстве'+(faceLayer?' · Лицо, 210 срезов с метками'+(faceLayer.revision?' · R'+faceLayer.revision:''):' · Базовые ориентиры');
 if(pending){
  if(local||requested===pending)await openStudy(pending);
  else location.replace('ct6.html?area='+pending.id);
 }
}
$('install').onclick=()=>{pending=requested;$('file').click()};
$('upgrade').onclick=()=>{pending=null;$('file').click()};
$('file').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 $('install').disabled=$('upgrade').disabled=true;
 $('progress').hidden=false;
 try{
  await install(db,file,(n,title)=>{
   $('progress').value=n;
   $('message').textContent=n===6?title:'Проверка '+(n+1)+' / 6 · '+title;
  });
  await ready();
 }catch(err){showError(err)}
 finally{e.target.value='';$('upgrade').disabled=false}
};
$('remove').onclick=async()=>{
 if(!confirm(embeddedFace?'Удалить импортированный пакет? Встроенная КТ лица останется доступна.':'Удалить все 6 разделов КТ с устройства? Исходный ZIP останется в загрузках.'))return;
 try{await run(db,s=>s.clear(),true);location.reload()}catch(err){showError(err)}
};
let m,getImage,series,f,w,selected=0,dots=true,mask=false,zoom=1,x=0,y=0;
let rev=0,urls=[],rows=[],positions=[],mrData,mrIndex,mrSeries;
const save=()=>{
 try{localStorage.setItem('ct6.'+m.id,JSON.stringify({series,positions,w,mask,dots,mrIndex,mrSeries,category:dense&&!review?category:-1}))}catch{}
};
const current=()=>m.series[series];
function saveVisit(){
 if(!m||$('viewer').hidden||!current())return;
 const view={id:m.id,series,positions,w,mask,dots,mrIndex,mrSeries,category,zoom,x,y};
 try{history.replaceState({...history.state,ctVisit:view},'')}catch{}
}
window.addEventListener('pagehide',saveVisit);
document.addEventListener('click',e=>{if(e.target.closest?.('a[href]'))saveVisit()},true);
function go(s,j){
 if(s!==series){series=s;resetZoom()}
 f=clamp(j,current()[1]);positions[s]=f;selected=0;
 $('plane').value=s;$('frame').max=current()[1]-1;$('frame').value=f;
 $('prev').disabled=f===0;$('next').disabled=f===current()[1]-1;
 $('count').textContent=(f+1)+' / '+current()[1];
 const extra=current()[3];
 $('windows').hidden=!!extra||!m.windows;
 $('legend').hidden=!!extra;
 $('name').textContent=(extra==='RX'?'Рентген · ':extra?'3D · ':'')+m.title;
 renderPoints();drawImage();save();
}
function resetZoom(){zoom=1;x=y=0;transform()}
function transform(){
 const area=$('canvas'),el=$('photo');
 const maxX=Math.max(0,(el.offsetWidth*zoom-area.clientWidth)/2);
 const maxY=Math.max(0,(el.offsetHeight*zoom-area.clientHeight)/2);
 x=Math.max(-maxX,Math.min(x,maxX));y=Math.max(-maxY,Math.min(y,maxY));
 el.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')';
 el.style.setProperty('--inv',1/zoom);$('zoom').textContent=Math.round(zoom*100)+'%';
}
function fit(){
 const a=$('canvas'),p=$('photo'),im=$('slice');
 if(!im.naturalWidth)return;
 const scale=Math.min(a.clientWidth/im.naturalWidth,a.clientHeight/im.naturalHeight);
 p.style.width=im.naturalWidth*scale+'px';p.style.height=im.naturalHeight*scale+'px';transform();
}
new ResizeObserver(fit).observe($('canvas'));
async function drawImage(){
 const n=++rev;
 const [jpg,png]=getImage(series,f,w);
 const next=[jpg,...(mask&&png?[png]:[])].map(v=>URL.createObjectURL(v));
 const discard=()=>next.forEach(u=>URL.revokeObjectURL(u));
 // Keep the previous frame visible while decoding, without stale markers.
 $('dots').style.visibility='hidden';
 $('photo').removeAttribute('data-frame');
 $('error').hidden=true;
 try{
  await Promise.all(next.map(url=>{const im=new Image();im.src=url;return im.decode()}));
  if(n!==rev){discard();return}
  $('slice').src=next[0];
  $('overlay').hidden=next.length<2;
  if(next[1])$('overlay').src=next[1];else $('overlay').removeAttribute('src');
  await Promise.all([$('slice').decode(),...(next[1]?[$('overlay').decode()]:[])]);
  if(n!==rev){discard();return}
  fit();$('photo').style.visibility='visible';$('dots').style.visibility='visible';
  $('photo').dataset.frame=series+'-'+f+'-'+w+'-'+mask;
  urls.forEach(u=>URL.revokeObjectURL(u));urls=next;
 }catch{
  discard();
  if(n===rev){$('photo').style.visibility='hidden';$('error').textContent='Кадр недоступен. Повторите импорт пакета.';$('error').hidden=false}
 }
}
function drawWindows(){
 $('windows').replaceChildren();
 (m.windows||[]).forEach((name,i)=>{
  const b=document.createElement('button');b.textContent=name;
  b.setAttribute('aria-pressed',w===i);
  b.onclick=()=>{w=i;drawWindows();drawImage();save()};$('windows').append(b);
 });
 if(m.mask!==undefined){
  const b=document.createElement('button');b.textContent=m.id==='face'?'Области':'Сегменты';
  b.setAttribute('aria-pressed',mask);
  b.onclick=()=>{mask=!mask;drawWindows();drawImage();save()};$('windows').append(b);
 }
}
// Estimated intersection fitted to this pair of CT reconstructions only.
// Never creates a label in the second series or changes the current position.
function intersection(n,x,y){
 const j=n<=121?Math.round(177+(y-282.69)/4.7864):Math.round(72+(y-286.23)/3.08557);
 const u=n<=121?(x-280)*.7822+285.974:(x-285.974)/.7822+280;
 const v=n<=121?286.23+(n-72)*3.08557:282.69+(n-177)*4.7864;
 return (n<=121?j>=122&&j<=210:j>=1&&j<=121)&&u>=0&&u<560&&v>=0&&v<512?[j,u,v]:null;
}
let refViews=[],refOffsets=[],refWindow=0,refZoom=1;
function renderRef(i){
 const [n,u,v]=refViews[i],j=n+refOffsets[i];
 const s=j>121?1:0,ix=s?j-122:j-1;
 const [jpg]=getImage(s,ix,refWindow);
 const pane=$('ref'+i),img=pane.querySelector('img');
 const blob=URL.createObjectURL(jpg);
 if(img.src.startsWith('blob:'))URL.revokeObjectURL(img.src);
 img.src=blob;
 const focus=pane.querySelector('.refFocus');
 focus.style.width=100*refZoom+'%';
 focus.style.left=(50-(u+.5)/5.6*refZoom)+'%';
 focus.style.top=(50-(v+.5)/5.12*refZoom)+'%';
 pane.querySelector('output').textContent=(s?'Корон. ':'Акс. ')+(ix+1)+' / '+m.series[s][1]+' · №'+j;
 pane.querySelector('[data-step="-1"]').disabled=ix===0;
 pane.querySelector('[data-step="1"]').disabled=ix===m.series[s][1]-1;
 pane.querySelector('small').textContent=refOffsets[i]?'Соседний срез · сдвиг '+refOffsets[i]:i?'Расчётная проекция':'Исходная метка';
}
function refreshRef(){
 $('refWindow').textContent=refWindow?'Кость':'Мягкие ткани';
 $('refZoom').textContent=refZoom+'×';
 refViews.forEach((v,i)=>{if(v)renderRef(i)});
}
$('refWindow').onclick=()=>{refWindow=1-refWindow;refreshRef()};
$('refZoom').onclick=()=>{refZoom=refZoom===3?1:refZoom+1;refreshRef()};
$('refReset').onclick=()=>{refOffsets=[0,0];refreshRef()};
$('refClose').onclick=()=>$('refCheck').close();
$('refCheck').onclose=()=>{
 for(const img of $('refCheck').querySelectorAll('img')){
  if(img.src.startsWith('blob:'))URL.revokeObjectURL(img.src);
  img.removeAttribute('src');
 }
};
$('checkPoint').onclick=()=>{
 const a=faceLayer.frames[globalFrame()].filter(matches)[selected];
 if(!a)return;
 const n=globalFrame()+1;
 refViews=[[n,a[0],a[1]],intersection(n,a[0],a[1])];
 refOffsets=[0,0];refWindow=w;refZoom=2;
 $('refName').textContent=a[2];
 $('refHint').textContent=pointHint(a);
 $('ref1').hidden=!refViews[1];
 $('refNote').textContent=refViews[1]?'Пунктир показывает примерное положение во второй плоскости. При листании кольца остаются на месте.':'Эта точка вне охвата второй серии. Можно проверить соседние срезы.';
 for(const i of [0,1]){
  const pane=$('ref'+i);
  for(const btn of pane.querySelectorAll('[data-step]')){
   btn.onclick=()=>{refOffsets[i]+=Number(btn.dataset.step);renderRef(i)};
  }
 }
 refreshRef();$('refCheck').showModal();$('refCheck').scrollTop=0;
};

function renderPoints(){
 const item=rows.find(([s,j])=>s===series&&j===f);
 const group=item?.[2]||[];
 $('focusRow').hidden=!dense||!focusName;
 if(dense){
  $('focusText').textContent=focusName;
  $('points').textContent=dots?'Точки · '+group.length:'Точки';
  $('jump').disabled=!rows.some(row=>row[2].length);
 }
 $('dots').replaceChildren();$('dots').hidden=!dots;
 $('points').setAttribute('aria-pressed',dots);
 $('checkPoint').hidden=!dense||!group.length||!dots;
 $('caption').style.color=dots&&group[selected]?(group[selected][3]||ctColor(group[selected][2])):'';
 $('caption').disabled=!group.length||!dots;
 $('caption').textContent=!dots?'Метки скрыты':!group.length?'К срезу с метками →':(group[selected][5]?'≈ ':'')+group[selected][2]+(group.length>1?' · '+(selected+1)+'/'+group.length:'');
 if(dense&&!group.length)$('caption').textContent='Нет на срезе · далее ◆';
 if(dense&&dots&&group[selected]?.[4]){
  const hint=document.createElement('small');hint.textContent=group[selected][4];$('caption').append(hint);
 }
 group.forEach(([u,v,label,tint,,approximate],i)=>{
  const b=document.createElement('button');b.style.left=u+'%';b.style.top=v+'%';
  b.style.setProperty('--tint',tint||ctColor(label));b.classList.toggle('approximate',!!approximate);b.setAttribute('aria-label',(approximate?'≈ ':'')+label);b.setAttribute('aria-pressed',selected===i);
  b.onclick=()=>{selected=i;renderPoints()};$('dots').append(b);
 });
}
function results(){
 const norm=t=>t.toLowerCase().replaceAll('ё','е').replaceAll('с','c');
 const q=norm($('query').value).trim().split(/\s+/);
 const list=$('results');list.replaceChildren();
 if(dense)return faceResults(q,list,norm);
 for(const [s,j,group]of rows)group.forEach(([,,name],i)=>{
  const label=m.series[s][0]+' · '+(j+1)+' / '+m.series[s][1];
  if(!q.every(t=>norm(name+' '+label).includes(t)))return;
  const b=document.createElement('button');b.textContent=name;
  const hint=document.createElement('small');hint.textContent=label;b.append(hint);
  b.onclick=()=>{dots=true;resetZoom();go(s,j);selected=i;renderPoints();$('drawer').close()};
  list.append(b);
 });
 if(!list.children.length)list.textContent='Такой метки в этом разделе нет.';
 list.scrollTop=0;
}
$('jump').onclick=()=>{
 if(dense){dots=true;moveMatch(1);return}
 const [s,j]=rows.find(([s,j])=>s===series&&j>f)||rows.find(([s])=>s===series)||rows[0];
 dots=true;resetZoom();go(s,j);
};
$('caption').onclick=()=>{selected=(selected+1)%$('dots').children.length;renderPoints();if(dense&&zoom>1)centerPoint()};
$('points').onclick=()=>{dots=!dots;renderPoints();save()};
$('marks').onclick=()=>{$('query').value='';results();$('drawer').showModal();$('close').focus()};
$('query').oninput=results;
$('close').onclick=()=>$('drawer').close();
$('help').onclick=()=>$('guide').showModal();
$('dismiss').onclick=()=>$('guide').close();
$('prev').onclick=()=>go(series,f-1);$('next').onclick=()=>go(series,f+1);
$('frame').oninput=e=>go(series,+e.target.value);
$('plane').onchange=e=>{const i=+e.target.value;go(i,positions[i])};
$('zoom').onclick=()=>{if(zoom>=3)resetZoom();else{zoom=Math.floor(zoom)+1;transform();if(dense&&dots)centerPoint()}};
function mrMove(j){
 const s=mrData[mrSeries];mrIndex=clamp(j,s.frames.length);
 const entry=s.frames[mrIndex];
 $('mrImage').src=entry.src;
 $('mrCount').textContent=(mrIndex+1)+' / '+s.frames.length;
 $('mrFrame').max=s.frames.length-1;$('mrFrame').value=mrIndex;
 $('mrPrev').disabled=!mrIndex;$('mrNext').disabled=mrIndex===s.frames.length-1;
 $('openMR').href=m.mr+'?series='+encodeURIComponent(s.id)+'&frame='+(entry.sourceFrame??mrIndex+1);
 save();
}
function compare(on){
 $('mr').hidden=!on;$('compare').textContent=on?'Только КТ':'+ МРТ';
 $('compare').setAttribute('aria-pressed',on);
}
$('closeMR').onclick=()=>compare(false);
document.addEventListener('atlas-back',event=>{
 if($('viewer').hidden||$('mr').hidden)return;
 event.preventDefault();
 compare(false);
});
$('compare').onclick=async()=>{
 if(!$('mr').hidden){compare(false);return}
 try{
  if(!mrData){
   const data=await (await fetch(m.mr.replace('.html','-data.json'))).json();
   mrData=data.series.filter(s=>s.group!=='vascular'&&s.frames.length);
   $('mrPlane').replaceChildren(...mrData.map((s,i)=>new Option(s.title,i)));
   if(!mrData[mrSeries])mrSeries=0;
   $('mrPlane').value=mrSeries;
  }
  const start=m.id==='face'&&mrSeries===0?7:Math.floor(mrData[mrSeries].frames.length/2);
  mrMove(mrIndex??start);compare(true);
 }catch{location.href=m.mr}
};
$('mrPlane').onchange=e=>{mrSeries=+e.target.value;mrMove(Math.floor(mrData[mrSeries].frames.length/2))};
$('mrPrev').onclick=()=>mrMove(mrIndex-1);$('mrNext').onclick=()=>mrMove(mrIndex+1);
$('mrFrame').oninput=e=>mrMove(+e.target.value);
function gestures(el,mri){
 const touches=new Map();
 let origin,start,scale,dist,dx,dy,previous=0;
 const space=()=>{const [a,b]=touches.values();return Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))};
 const step=j=>mri?mrMove(j):go(series,j);
 el.onpointerdown=e=>{
  if(e.target.closest('button'))return;
  el.setPointerCapture(e.pointerId);touches.set(e.pointerId,e);
  origin=e;start=mri?mrIndex:f;dx=x;dy=y;
  if(touches.size===2){dist=space();scale=zoom;previous=0}
 };
 el.onpointermove=e=>{
  if(!touches.has(e.pointerId))return;touches.set(e.pointerId,e);
  if(touches.size>1){if(!mri){zoom=Math.max(1,Math.min(5,scale*space()/dist));transform()}return}
  if(!origin)return;
  const a=e.x-origin.x,b=e.y-origin.y;
  if(zoom>1&&!mri){x=dx+a;y=dy+b;transform();return}
  const j=start+Math.round((Math.abs(a)>Math.abs(b)?-a:-b)/10);
  if(j!==(mri?mrIndex:f))step(j);
 };
 el.onpointerup=el.onpointercancel=e=>{
  if(!touches.delete(e.pointerId))return;
  if(!mri&&origin&&!touches.size&&Math.hypot(e.x-origin.x,e.y-origin.y)<5&&e.type==='pointerup'){
   if(performance.now()-previous<300&&previous){if(zoom>1)resetZoom();else{zoom=2;transform()}previous=0}
   else previous=performance.now();
  }
  origin=null;
 };
 el.onwheel=e=>{e.preventDefault();step((mri?mrIndex:f)+Math.sign(e.deltaY))};
}
gestures($('canvas'),false);gestures($('mrStage'),true);
async function openStudy(module){
 m=module;
 $('photo').style.visibility='hidden';
 if(embeddedFace&&m.id==='face'){
  const study=await import('./ct-face-private.js');
  faceLayer=study.labels;
  getImage=await indexModule(m,study.media);
 }else getImage=await indexModule(m,await run(db,s=>s.get(m.id)));
 dense=m.id==='face'&&!!faceLayer;
 category=-1;focusName='';review=false;
 $('faceTools').hidden=$('scope').hidden=!dense;
 $('viewer').classList.toggle('dense',dense);
 $('points').textContent='Точки';$('jump').disabled=false;
 if(dense)fillCategories();
 rows=dense?faceRows():points[m.id];
 let st={};
 try{st=JSON.parse(localStorage.getItem('ct6.'+m.id))||{}}catch{}
 const visit=history.state?.ctVisit;
 const returning=visit?.id===m.id&&['back_forward','reload'].includes(performance.getEntriesByType('navigation')[0]?.type);
 if(returning)st=visit;
 if(dense&&Number.isInteger(st.category)&&(st.category>=0||st.category===-2)){category=st.category;fillCategories();rows=faceRows()}
 positions=m.series.map((s,i)=>clamp(st.positions?.[i]??s[2],s[1]));
 w=st.w??(m.windows&&m.mr&&!dense?1:0);mask=!!st.mask;dots=st.dots!==false;
 mrData=null;mrSeries=st.mrSeries;mrIndex=st.mrIndex;
 $('library').hidden=true;$('viewer').hidden=false;
 $('compare').hidden=!m.mr||local;compare(false);
 document.title=m.title+' · КТ · MRIAtlas';
 $('plane').replaceChildren(...m.series.map(([name],i)=>new Option(name,i)));
 drawWindows();resetZoom();
 const params=new URLSearchParams(location.search),n=Number(params.get('n'));
 if(!returning&&dense&&Number.isInteger(n)&&n>=1&&n<=210){st.series=n<=121?0:1;positions[st.series]=n-(st.series?122:1);w=Number(params.get('w')==='1');drawWindows()}
 const first=st.series??0;go(first,positions[first]);
 if(returning&&[st.zoom,st.x,st.y].every(Number.isFinite)&&st.zoom>=1&&st.zoom<=5){
  zoom=st.zoom;x=st.x;y=st.y;
 }
}
if(local)$('back').onclick=e=>{e.preventDefault();$('viewer').hidden=true;$('library').hidden=false;document.title='КТ · Нормальная анатомия'};
home().catch(showError);
