import {makePelvisIndex,mountPresets,renderActiveCriteria} from './pelvis-navigator-console.js';
import {createComparisonViewer} from './navigator-compare.js';
import {observationSelect,installNavigatorMode,rankQuestions,binaryEvidence,questionPanel,evidencePanel,guidancePanel,evidenceGroup,resultGroups,limitResultGroups} from './navigator-common.js';
import {cases,filters,classify,normalLinks,leadingFrame} from './female-pelvis-navigator-data.js';
const $=id=>document.getElementById(id),el=(tag,text,cls)=>{const x=document.createElement(tag);if(text!==undefined)x.textContent=text;if(cls)x.className=cls;return x};
const btn=(text,fn,cls)=>{const b=el('button',text,cls);b.type='button';b.onclick=fn;return b};
const link=(text,href)=>{const a=el('a',text);a.href=href;return a};
const key='female-pelvis-navigator14',byId=new Map(cases.map(c=>[c.id,c])),labels=new Map(filters.flatMap(g=>g[1]));
const indexCorpus=makePelvisIndex(cases,filters);
let saved={};try{saved=JSON.parse(sessionStorage.getItem(key)||'{}')||{}}catch{}
let selection=filters.map((g,i)=>(Array.isArray(saved.selection?.[i])?saved.selection[i]:[]).filter(v=>g[1].some(x=>x[0]===v)));
let absent=new Set((Array.isArray(saved.absent)?saved.absent:[]).filter(id=>filters.slice(3).some(g=>g[1].some(x=>x[0]===id))&&!selection.flat().includes(id)));
let selected=(Array.isArray(saved.selected)?saved.selected:[]).filter((id,i,a)=>byId.has(id)&&a.indexOf(id)===i).slice(0,3);
let visibleLimit=Math.max(12,Math.min(cases.length||12,Number(saved.visibleLimit)||12));
let frames=saved.frames&&typeof saved.frames==='object'?saved.frames:{},opened=Array.isArray(saved.opened)?saved.opened:[0,1],scroll=Number.isFinite(saved.scroll)?saved.scroll:0;
$('query').value='';$('picturesOnly').checked=saved.picturesOnly===true;
const routeParams=new URLSearchParams(location.search);
const focusKeys=(routeParams.get('focus')||'').split(',').filter(k=>labels.has(k));
if(focusKeys.length){
 selection=filters.map(([,items])=>items.map(([k])=>k).filter(k=>focusKeys.includes(k)));
 absent.clear();scroll=0;opened=selection.flatMap((a,i)=>a.length?[i]:[]);visibleLimit=12;$('picturesOnly').checked=false;
}
function remember(){try{sessionStorage.setItem(key,JSON.stringify({selection,absent:[...absent],selected,frames,opened,visibleLimit,picturesOnly:$('picturesOnly').checked,scroll:window.scrollY}))}catch{}}
const skipped=new Set(),tri=new Map();const groups=[];for(const [i,[name,items]] of filters.entries()){
 const d=el('details',undefined,'filter');d.open=opened.includes(i)||items.some(([id])=>absent.has(id)||selection[i].includes(id));const summary=el('summary',name),chips=el('div',undefined,'chips');d.append(summary,chips);groups.push([d,summary]);
 d.ontoggle=()=>{opened=groups.flatMap(([n],j)=>n.open?[j]:[]);remember()};
 if(i>=3){chips.classList.add('navigator-observation-list');for(const [id,title] of items){const {wrap,select}=observationSelect(title,'unknown',value=>{visibleLimit=12;skipped.delete(id);selection[i]=selection[i].filter(x=>x!==id);absent.delete(id);if(value==='present')selection[i].push(id);if(value==='absent')absent.add(id);render()});tri.set(id,select);chips.append(wrap)}}else for(const [id,title] of items){const b=btn(title,()=>{visibleLimit=12;selection[i]=selection[i].includes(id)?selection[i].filter(x=>x!==id):[...selection[i],id];if(i<2)skipped.clear();render()});b.dataset.filter=id;chips.append(b)}$('filters').append(d)
}
function frameIndex(c){const f=frames[c.id];return Number.isInteger(f)?Math.max(0,Math.min(c.frames.length-1,f)):leadingFrame(c)}
function actualIndex(f,i){return f?.index??i}
export function renderImage(f,host,zoom=false,full=false){
 const im=el('img');im.src=f.file;im.alt=f.label;im.loading=zoom?'eager':'lazy';im.decoding='async';
 const rect=full?f.fullCrop:f.crop;
 if(!rect){host.append(im);return}
 const [w,h,x,y,cw,ch]=rect,crop=el('span',undefined,'crop');crop.style.aspectRatio=cw+' / '+ch;
 crop.style.maxWidth='calc(var(--image-height) * '+(cw/ch)+')';
 Object.assign(im.style,{width:w/cw*100+'%',height:h/ch*100+'%',left:-x/cw*100+'%',top:-y/ch*100+'%'});
 crop.append(im);host.append(crop)
}
let opener;function showZoom(c,f,button){opener=button;let full=false;const update=()=>{$('zoomImage').replaceChildren();renderImage(f,$('zoomImage'),true,full);$('zoomFull').textContent=full?'Прицельно':'Весь кадр';};$('zoomFull').onclick=()=>{full=!full;update()};$('zoomOriginal').href=f.file;update();$('zoomCaption').replaceChildren(el('span',c.title+' · '+f.label+' · '+f.method),provenance(f));$('zoom').showModal()}
$('closeZoom').onclick=()=>$('zoom').close();$('zoom').addEventListener('close',()=>opener?.focus({preventScroll:true}));
function provenance(f){const node=el('p',f.credit||'Атрибуция в профильной карточке','caption');if(f.source)node.append(' · ',link('Публикация',f.source));if(f.licenseUrl)node.append(' · ',link('Лицензия',f.licenseUrl));return node}
function normal(c,host){for(const [i,u] of normalLinks(c).entries())host.append(link(['Норма AX','Норма SAG','Норма COR'][i],u))}
function compareToggle(c){if(selected.includes(c.id))selected=selected.filter(id=>id!==c.id);else if(selected.length<3)selected.push(c.id);render()}
const compareViewer=createComparisonViewer($('compare'),{
 getIndex:c=>frameIndex(byId.get(c.id)),onFrame:(c,index)=>{frames[c.id]=index;remember()},
 onRemove:c=>compareToggle(byId.get(c.id)),
 renderExtra:(host,entry,f)=>{const c=byId.get(entry.id);host.append(el('p',c.description),el('p',c.source,'caption'),el('p',c.positive.map(v=>labels.get(v)).join(' · ')||'МР-признаки отдельно не индексированы','tag'));const actions=el('div',undefined,'links');normal(c,actions);if(!f)actions.append(link('Открыть материал →',c.dest(frameIndex(c))));host.append(actions);if(c.trap)host.append(el('p',c.trap,'caption'));}
});
let lastCompare=null;
function comparison(){
 $('compareCount').textContent=selected.length+' / 3';$('clearCompare').disabled=!selected.length;
 const signature=selected.join('|');if(signature===lastCompare)return;lastCompare=signature;
 compareViewer.update(selected.map(id=>{const c=byId.get(id);return {id,title:c.title,frames:c.frames.map((f,i)=>({...f,route:c.dest(actualIndex(f,i)),source:f.credit||c.source,sourceUrl:f.source,licenseUrl:f.licenseUrl}))}}));
}
const mode=installNavigatorMode($('filters'),{key:'female-pelvis-navigator',onChange:()=>{render()}});
const presetPanel=mountPresets($('filters'),{sex:'female',index:indexCorpus,filters,onChoose:next=>{selection=next;visibleLimit=12;absent.clear();skipped.clear();$('query').value='';$('picturesOnly').checked=false;render();}});
 const activeCriteria=el('div',undefined,'pconsole-active');$('filters').before(activeCriteria);
 const questions=el('section');groups[1][0].after(questions);
 const questionDefs=filters.slice(3).flatMap(([,items])=>items.map(([id,label])=>({id,label:(id==='dwi-low'||id==='no-enhance')?'Утверждение: «'+label+'»':label})));
 const answer=(id,value)=>{if(value==='unknown'){skipped.add(id);render();return;}const control=tri.get(id);if(!control)return;control.value=value;control.onchange();};
 const showAll=btn('Открыть расширенный каталог',()=>mode.set(true)),showMore=btn('Ещё 12 материалов',()=>{visibleLimit+=12;renderResults();remember()});
const evidenceLabel=id=>tri.has(id)?(absent.has(id)?'Не наблюдается: ':'Наблюдается: ')+labels.get(id):labels.get(id);
function renderResults(){
 const matches=[];const scopedCases=indexCorpus.query($('query').value,selection[0],selection[1],$('picturesOnly').checked);
 for(const c of scopedCases){
 const clinicalSelection=selection.map((g,i)=>i===2?[]:g);const m=classify(c,clinicalSelection,[...absent]);if(m)matches.push([c,m])
 }
 const seriesCount=c=>selection[2].filter(id=>c.positive.includes(id)).length;
 matches.sort((a,b)=>a[1].rank-b[1].rank||b[1].matched.length-a[1].matched.length||seriesCount(b[0])-seriesCount(a[0]));
 const scoped=selection[0].length||selection[1].length;const compatible=matches.filter(([,m])=>!m.different.length).map(([c])=>c);
 presetPanel.hidden=mode.catalog;questions.hidden=mode.catalog;questionPanel(questions,{questions:scoped?rankQuestions(compatible,questionDefs,{answered:[...selection.flat(),...absent,...skipped],status:binaryEvidence,allowLimited:true}):[],prompt:!scoped?'Сначала выберите контекст или локализацию.':!compatible.length?'Все найденные материалы имеют документированные отличия либо подборка пуста. Проверьте выбор; альтернативы остаются в списке.':'',onAnswer:answer});
 $('resultCount').textContent=matches.length+' материалов · показано '+(mode.catalog?matches.length:Math.min(matches.length,visibleLimit));const host=$('results');host.replaceChildren();
 const hasObservations=selection.slice(3).some(g=>g.length)||absent.size>0;
 const buckets=Object.fromEntries(resultGroups.map(([id])=>[id,[]]));
 for(const pair of matches)buckets[hasObservations?evidenceGroup(pair[1]):'all'].push(pair);
 const limited=limitResultGroups(buckets,mode.catalog?Infinity:visibleLimit);
 for(const [id,title] of resultGroups){const all=buckets[id],bucket=limited[id];if(!bucket.length)continue;host.append(el('h3',(hasObservations?title:'Материалы выбранного контекста')+' · '+bucket.length+' / '+all.length,'section-title'));
 for(const [c,m] of bucket){const article=el('article',undefined,'card'),index=Number.isInteger(frames[c.id])&&c.frames[frames[c.id]]?frames[c.id]:leadingFrame(c),f=c.frames[index],thumb=btn('',()=>f&&showZoom(c,f,thumb),'thumb');thumb.disabled=!f;
 if(f){renderImage(f,thumb);thumb.setAttribute('aria-label','Увеличить: '+c.title)}else thumb.textContent='Нет клинического кадра';
 const box=el('div');box.append(el('h3',c.title),el('p',labels.get(c.context)+' · '+c.location.map(l=>labels.get(l)).join(' / '),'caption'));
 if(f)box.append(el('p',f.label+' · '+f.method,'caption'));
 box.append(el('p',c.description,'result-description'));
 if(selection[2].length)box.append(el('p','Серии по подписи: '+(selection[2].filter(id=>c.positive.includes(id)).map(id=>labels.get(id)).join(' · ')||'не указаны')+'. Не диагностический признак.','caption'));
 box.append(evidencePanel({...m,label:evidenceLabel,empty:'МР-признаки пока не оценены.'}));
 box.append(guidancePanel({check:'Сопоставьте признаки примера с полными сериями и контекстом исследования.',description:c.description,trap:c.trap,scope:'Учебный материал; метод и поле — по исходной подписи. Не заменяет оценку полных серий.',source:c.source}));
 const actions=el('div',undefined,'links'),toggle=btn(selected.includes(c.id)?'✓ В сравнении':'+ Сравнить',()=>{if(!selected.includes(c.id))frames[c.id]=index;compareToggle(c)});toggle.setAttribute('aria-pressed',String(selected.includes(c.id)));toggle.disabled=!selected.includes(c.id)&&selected.length>=3;
 const direct=link(f?.virtualPanel?'Открыть композицию →':'Открыть случай →',c.dest(actualIndex(f,index)));direct.onclick=()=>{frames[c.id]=index;remember()};actions.append(direct,toggle,link('Норма AX',normalLinks(c)[0]),link('SAG',normalLinks(c)[1]),link('COR',normalLinks(c)[2]));
 article.dataset.case=c.id;
 box.append(actions);article.append(thumb,box);host.append(article)
 }}
 if(!mode.catalog&&matches.length>visibleLimit){showMore.textContent='Ещё '+Math.min(12,matches.length-visibleLimit)+' материалов';showAll.textContent='Все '+matches.length+' материалов →';host.append(showMore,showAll);}
 if(!matches.length)host.append(el('p','Нет материалов для этого контекста. Измените локализацию или запрос.'),btn('Сбросить условия',()=>$('reset').click()));
}
function render(){renderActiveCriteria(activeCriteria,filters,selection,absent,(i,id)=>{selection[i]=selection[i].filter(x=>x!==id);absent.delete(id);skipped.clear();visibleLimit=12;render()});let count=0;for(const [i,[d,s]] of groups.entries()){const n=selection[i].length+filters[i][1].filter(([id])=>absent.has(id)).length;count+=n;s.textContent=filters[i][0]+(n?' · '+n:'');for(const b of d.querySelectorAll('button')){b.setAttribute('aria-pressed',String(selection[i].includes(b.dataset.filter)));if(i<2&&b.dataset.filter){const ctx=i===0?[b.dataset.filter]:selection[0],loc=i===1?[b.dataset.filter]:selection[1];b.textContent=labels.get(b.dataset.filter)+' · '+indexCorpus.count(ctx,loc)}}}for(const [id,select] of tri){select.value=absent.has(id)?'absent':selection.flat().includes(id)?'present':'unknown';select.dataset.state=select.value;}$('selectedCount').textContent='Выбрано: '+count;comparison();renderResults();remember()}
$('query').oninput=()=>{visibleLimit=12;render()};$('picturesOnly').onchange=()=>{visibleLimit=12;render()};$('clearCompare').onclick=()=>{selected=[];render()};$('reset').onclick=()=>{selection=filters.map(()=>[]);visibleLimit=12;absent.clear();skipped.clear();$('query').value='';$('picturesOnly').checked=false;render()};
window.addEventListener('pagehide',remember);window.addEventListener('scroll',remember,{passive:true});render();window.scrollTo(0,scroll);requestAnimationFrame(()=>{
 if(routeParams.get('school')==='1')mountFemaleSchool();
 else window.scrollTo(0,scroll);
});

function mountFemaleSchool(){
 const host=el('section',undefined,'panel'),body=el('div'),alert=el('small'),style=el('style');
 host.id='fpSchool';
 style.textContent=`
 #fpSchool .studyGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
 #fpSchool button,#fpSchool a{box-sizing:border-box;font:600 15px/1.3 system-ui;text-align:left;overflow-wrap:anywhere;white-space:normal;display:block;width:100%;margin:4px 0;padding:10px;min-height:44px;background:#183847;color:#e3f3ff;border-radius:12px;border:1px solid #477185;text-decoration:none}
 #fpSchool .studyGrid button{border-top:3px solid #72c6c1}
 #fpSchool .studyGrid small{display:block;color:#a8e8d9;margin-top:6px}
 #fpSchool .studyPhoto{background:black;display:flex;justify-content:center;align-items:center;padding:0;overflow:hidden;--image-height:44vh}
 #fpSchool .studyPhoto>img{max-width:100%;max-height:44vh;object-fit:contain}
 #fpSchool .studyPhoto .crop{display:block;position:relative;overflow:hidden;width:100%}
 #fpSchool .crop img{position:absolute;max-width:none;max-height:none}
 #fpSchool .studyNext{background:#154944;color:#a7f2e3}
 #fpSchool .studyRetry{color:#ffd39e}
 `;
 document.querySelector('main header').after(host);host.append(style,body,alert);
 const storage='female.study.v1',available=cases.filter(c=>c.frames.some(f=>f.method==='МРТ'));
 let progress={};
 try{const x=JSON.parse(localStorage.getItem(storage));if(x&&typeof x==='object'&&!Array.isArray(x))progress=x}catch{}
 const decks=filters[0][1].map(([key,title])=>({title,items:available.filter(c=>c.context===key)})).filter(d=>d.items.length);
 function menu(){
  const grid=el('div',undefined,'studyGrid'),retry=available.filter(c=>progress[c.id]===-1);
  body.replaceChildren(el('h2','УЦ женского таза'),el('p','Самопроверка · освоено '+available.filter(c=>progress[c.id]===1).length+' из '+available.length));
  if(retry.length)body.append(btn('Повторить сложные случаи · '+retry.length,()=>lesson({title:'Повторение',items:retry},0),'studyRetry'));
  for(const d of decks){
   const b=btn(d.title,()=>lesson(d,Math.max(0,d.items.findIndex(c=>progress[c.id]!==1))));
   b.append(el('small',d.items.filter(c=>progress[c.id]===1).length+' / '+d.items.length));grid.append(b);
  }
  body.append(grid,link('К подбору по признакам','female-pelvis-navigator.html'));
  host.scrollIntoView({block:'start'});
 }
 function lesson(deck,i,show=false,start){
  const c=deck.items[i],indices=c.frames.map((f,j)=>f.method==='МРТ'?j:-1).filter(j=>j>=0);
  let pos=Math.max(0,indices.indexOf(start??leadingFrame(c))),full=false;
  const title=el('h3',deck.title+' · '+(i+1)+' / '+deck.items.length),pic=btn('',()=>{full=!full;draw()},'studyPhoto'),info=el('small'),nav=el('div',undefined,'studyGrid'),answer=el('div');
  pic.setAttribute('aria-label','Переключить прицельный и полный кадр');
  const step=n=>{pos+=n;full=false;draw()};
  const prev=btn('‹ Предыдущий',()=>step(-1)),next=btn('Следующий ›',()=>step(1));nav.append(prev,next);
  body.replaceChildren(btn('‹ Все темы',menu),title,el('p','Определите локализацию и ведущий признак. Сформулируйте заключение, затем сравните с разбором.'),pic,info,nav,answer);
  function mark(value){
   progress[c.id]=value;
   try{localStorage.setItem(storage,JSON.stringify(progress))}catch{alert.textContent='Прогресс сохранён только до закрытия страницы.'}
   if(i+1<deck.items.length)lesson(deck,i+1);else menu();
  }
  function draw(){
   const index=indices[pos],f=c.frames[index];pic.replaceChildren();
   renderImage({...f,label:show?f.label:'Учебный МР-срез'},pic,true,full);
   info.textContent='МР-кадр '+(pos+1)+' / '+indices.length+' · нажмите для смены масштаба';
   nav.hidden=indices.length<2;nav.style.display=nav.hidden?'none':'grid';prev.disabled=pos===0;next.disabled=pos===indices.length-1;
   answer.replaceChildren();
   if(!show){answer.append(btn('Показать разбор',()=>{show=true;draw();answer.scrollIntoView({block:'nearest'})},'studyNext'));return}
   answer.append(el('h3',c.title),el('p',f.label),el('p',c.description));
   if(c.trap)answer.append(el('strong','Ловушка'),el('p',c.trap));
   const dest=new URL(c.dest(actualIndex(f,index)),location.href);
   dest.searchParams.set('fpStudy',c.id);
   dest.searchParams.set('studyIndex',String(index));
   const a=link('Открыть клинический случай',dest.pathname.split('/').pop()+dest.search+dest.hash);
   a.onclick=()=>history.replaceState({...history.state,study:{id:c.id,index}},'');
   answer.append(a,provenance(f),btn('Узнал · дальше',()=>mark(1),'studyNext'),btn('Повторить позже',()=>mark(-1),'studyRetry'));
  }
  history.replaceState({...history.state,study:null},'');draw();host.scrollIntoView({block:'start'});
 }
 const previous=history.state?.study||{id:routeParams.get('resume'),index:Number(routeParams.get('frame'))},d=decks.find(d=>d.items.some(c=>c.id===previous?.id));
 if(routeParams.has('resume'))history.replaceState(history.state,'','female-pelvis-navigator.html?school=1');
 if(d)lesson(d,d.items.findIndex(c=>c.id===previous.id),true,previous.index);else menu();
}
