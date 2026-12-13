import {wristFields,wristEvidence,panelMatches,uniquePanels} from './msk-navigator-console.js';
import {createComparisonViewer} from './navigator-compare.js';
import {installNavigatorMode,rankTopicTags,topicPanel,guidancePanel,observationSelect,rankQuestions,binaryEvidence,questionPanel,evidencePanel,evidenceGroup,resultGroups,limitResultGroups} from './navigator-common.js';
import {entries,locations,features} from './wrist-navigator-index.js';
const $=id=>document.getElementById(id),key='wristNavigator14-v1',el=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e}, ns='http://www.w3.org/2000/svg';
const normalize=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim(),byId=new Map(entries.map(t=>[t.id,t]));
let saved={};try{saved=JSON.parse(sessionStorage.getItem(key)||'{}')||{}}catch{}
const state={compareFrames:saved.compareFrames&&typeof saved.compareFrames==='object'?saved.compareFrames:{},q:'',location:saved.location||'',feature:saved.feature||'',section:saved.section||'',method:saved.method||'',frames:saved.frames&&typeof saved.frames==='object'?saved.frames:{},compare:Array.isArray(saved.compare)?saved.compare.filter(x=>byId.has(x.id)&&Number.isInteger(x.index)&&byId.get(x.id).frames[x.index]).slice(0,3):[],observations:Object.fromEntries(wristFields.filter(f=>['present','absent'].includes(saved.observations?.[f.id])).map(f=>[f.id,saved.observations[f.id]])),limit:Math.min(500,Math.max(12,Number(saved.limit)||12))};
if(saved.lastTfcc){const t=byId.get(saved.lastTfcc.entry),i=t?.frames.findIndex(f=>f.photoId===saved.lastTfcc.photoId);if(i>=0)state.frames[t.id]=i;}
const filters=[['nav-location','location',locations],['nav-feature','feature',features],['nav-section','section',[...new Set(entries.map(t=>t.section))]]];
for(const [id,prop,opts] of filters){const select=$(id);select.add(new Option('Все', ''));for(const v of opts)select.add(new Option(v,v));select.value=opts.includes(state[prop])?state[prop]:'';state[prop]=select.value;select.onchange=()=>{state[prop]=select.value;state.limit=12;skipped.clear();render()}}
$('nav-search').value=state.q;$('nav-search').oninput=()=>{state.q=$('nav-search').value;state.limit=12;render()};
$('nav-method').value=state.method;state.method=$('nav-method').value;$('nav-method').onchange=()=>{state.method=$('nav-method').value;state.limit=12;render()};
function save(){try{sessionStorage.setItem(key,JSON.stringify({...state,q:undefined}))}catch{}}
function methodMatches(f){return !state.method||(state.method==='1.5'?f.kind==='mri'&&/1[,.]5\s*Т/i.test(f.method):state.method===f.kind);}
const corpusIndex=new Map(entries.map(t=>[t.id,normalize([t.title,t.group,t.section,t.sign,t.pitfall,t.scope,...t.aliases,...t.frames.map(f=>f.caption)].join(' '))]));
const evidenceIndex=new WeakMap();const evidence=f=>{if(!evidenceIndex.has(f))evidenceIndex.set(f,wristEvidence(f));return evidenceIndex.get(f)};
function match(t,ignoreFeature=false){const corpus=corpusIndex.get(t.id);return normalize(state.q).split(' ').every(w=>corpus.includes(w))&&(!state.location||t.locations.includes(state.location))&&(ignoreFeature||!state.feature||t.features.includes(state.feature))&&(!state.section||t.section===state.section)&&t.frames.some(methodMatches)}
function thumb(f,full=false){const svg=document.createElementNS(ns,'svg'),img=document.createElementNS(ns,'image');svg.setAttribute('viewBox',(full?[0,0,f.w,f.h]:f.crop).join(' '));svg.setAttribute('class','nav-thumb');svg.setAttribute('role','img');svg.setAttribute('aria-label',f.caption||f.method);svg.setAttribute('preserveAspectRatio','xMidYMid meet');img.setAttribute('href',f.src);img.setAttribute('width',String(f.w));img.setAttribute('height',String(f.h));svg.append(img);return svg}
function openLink(t,f){const a=el('a','Открыть пример →');a.className='nav-open';const url=new URL(f.route,location.href);url.searchParams.set('fromWristNavigator','1');url.searchParams.set('navEntry',t.id);a.href=url.pathname.split('/').pop()+url.search+url.hash;a.onclick=()=>{state.frames[t.id]=t.frames.indexOf(f);if(f.photoId)try{sessionStorage.setItem('tfccStage4:'+t.topic,JSON.stringify({mode:f.mode,id:f.photoId,full:false}))}catch{};save()};return a}
function frameLabel(f){return (f.normal?'Норма · ':'')+f.method;}
function button(label,action){const b=el('button',label);b.type='button';b.onclick=action;return b}
function result(t,diagnosticIndex=null,alternatives=[]){
 const allowed=t.frames.map((f,index)=>({f,index})).filter(x=>methodMatches(x.f));let i=allowed.findIndex(x=>x.index===(diagnosticIndex??state.frames[t.id]));if(i<0)i=0;
 const {f,index}=allowed[i];const card=el('article');card.className='panel nav-result';card.id='entry-'+encodeURIComponent(t.id);const media=el('div'),info=el('div');let full=false;const preview=button('',()=>{full=!full;preview.replaceChildren(thumb(f,full));preview.setAttribute('aria-pressed',String(full));preview.title=full?'Вернуть прицельный вид':'Весь кадр'});preview.className='nav-preview';preview.setAttribute('aria-label','Переключить прицельный и полный кадр');preview.setAttribute('aria-pressed','false');preview.append(thumb(f));media.append(preview);
 const steps=el('div');steps.className='nav-frame';const move=delta=>{state.frames[t.id]=allowed[i+delta].index;save();card.replaceWith(result(t));};const prev=button('‹',()=>move(-1)),next=button('›',()=>move(1));prev.disabled=i===0;next.disabled=i===allowed.length-1;prev.setAttribute('aria-label','Предыдущий кадр');next.setAttribute('aria-label','Следующий кадр');steps.append(prev,el('span',(i+1)+'/'+allowed.length),next);if(diagnosticIndex==null)media.append(steps);else media.append(el('small','Панель '+(index+1)+'/'+t.frames.length));
 info.append(el('h2',diagnosticIndex==null?t.title:'Панель: '+f.caption),el('small',diagnosticIndex==null?t.section:'Тема каталога: '+t.title+' · '+t.section),el('p',frameLabel(f)),el('small',f.caption),el('small',t.scope),openLink(t,f));
 if(diagnosticIndex!=null){
 const e=evidence(f),{present,absent}=observations();const m=panelMatches(e,present,absent);const name=id=>(absent.includes(id)?'Нет: ':'Есть: ')+wristFields.find(x=>x.id===id).label;
 info.append(evidencePanel({...m,label:name,scope:'Сопоставление только с подписью этой панели; другие кадры темы могут быть от других пациентов.'}));
 if(alternatives.length){const links=el('details');links.append(el('summary','Другие темы с этой панелью'),...alternatives.map(x=>{const a=openLink(x.t,x.f);a.textContent=x.t.title;return a}));info.append(links);}
 if(e.records.length){const detail=el('details'),sum=el('summary','Исходные цитаты');detail.append(sum,...e.records.map(r=>el('p','«'+r.quote+'»')));info.append(detail);}
 }
 const selected=state.compare.some(x=>x.id===t.id&&x.index===index),choose=button(selected?'Убрать из сравнения':'Сравнить кадр',()=>{if(selected){state.compare=state.compare.filter(x=>x.id!==t.id||x.index!==index);delete state.compareFrames[t.id+'|'+index];}else if(state.compare.length<3)state.compare.push({id:t.id,index});save();render()});choose.disabled=!selected&&state.compare.length>=3;choose.setAttribute('aria-pressed',String(selected));info.append(choose);
 const detail=guidancePanel({check:t.sign,trap:t.pitfall,scope:t.scope,source:f.credit||'Источник в профильной карточке.'});card.append(media,info,detail);return card;
}
const compareViewer=createComparisonViewer($('nav-compare'),{
 getIndex:c=>Number.isInteger(state.compareFrames[c.id])?state.compareFrames[c.id]:c.anchor,
 onFrame:(c,index)=>{state.compareFrames[c.id]=index;save()},
 onRemove:c=>{state.compare=state.compare.filter(x=>x.id!==c.topicId||x.index!==c.anchor);delete state.compareFrames[c.id];render()},
 renderExtra:(host,c)=>host.append(el('p',c.scope))
});
let lastCompare=null;
function compare(){const host=$('nav-compare');$('compare-panel').hidden=!state.compare.length;const signature=JSON.stringify(state.compare);if(signature===lastCompare)return;lastCompare=signature;
 compareViewer.update(state.compare.map(({id,index})=>{const t=byId.get(id);
 const frames=t.frames.map(f=>{const a=openLink(t,f);return {file:f.src,label:f.caption,method:frameLabel(f),kind:f.kind,crop:[f.w,f.h,...f.crop],source:f.credit,route:a.href,onOpen:a.onclick}});
 return {id:id+'|'+index,topicId:id,anchor:index,title:t.title,scope:t.scope,frames};}));
}
const mode=installNavigatorMode($('nav-search').closest('section'),{key:'wrist-navigator',onChange:()=>render()});
const topics=el('section');$('nav-search').closest('section').after(topics);
const findingPanel=el('section');findingPanel.className='panel';topics.after(findingPanel);const heading=el('h2','Оценённые МР-признаки'),activeChips=el('div'),questionHost=el('section'),allFindings=el('details'),sum=el('summary','Все документированные признаки');activeChips.className='msk-active';allFindings.append(sum);findingPanel.append(heading,activeChips,questionHost,allFindings);
const controls=new Map(),skipped=new Set();
function observations(){return {present:Object.keys(state.observations).filter(id=>state.observations[id]==='present'),absent:Object.keys(state.observations).filter(id=>state.observations[id]==='absent')}}
function setObservation(id,value){skipped.delete(id);if(value==='unknown')delete state.observations[id];else state.observations[id]=value;state.limit=12;render();}
for(const f of wristFields){const {wrap,select}=observationSelect(f.label,state.observations[f.id]||'unknown',value=>setObservation(f.id,value));controls.set(f.id,select);allFindings.append(wrap);}
const ulnar=el('nav');
ulnar.className='panel';
ulnar.append(el('strong','Локтевая сторона · что изменено?'));
for(const [title,route] of [['Диск','clinical.html#central'],['Фовеа','clinical.html#fovea'],['Сухожилие локтевого разгибателя','tendon-atlas.html#ecu-subsheath'],['Сустав','druj.html#position'],['Кость и хрящ','cartilage-atlas.html#ulnar-impaction']]){
 const a=el('a',title);a.href='wrist-'+route.replace('.html#','.html?fromWristNavigator=1#');
 a.style.cssText='display:inline-block;margin:4px;padding:8px;color:#8ce5d2;border:1px solid #42626c;border-radius:8px';
 ulnar.append(a)
}
$('nav-search').closest('section').after(ulnar);
function render(){
 ulnar.hidden=state.location!=='Локтевая сторона'||!!state.q||!!state.method||!!state.feature||!!state.section||!!Object.keys(state.observations).length;
 topics.hidden=mode.catalog;topicPanel(topics,{tags:state.location?rankTopicTags(entries.filter(t=>match(t,true)),features.map(id=>({id,label:id})),{used:state.feature?[state.feature]:[],getTags:t=>t.features}):[],prompt:!state.location?'Сначала выберите локализацию боли / находки.':'Каталожные метки помогают выбрать тему, но не являются доказательством МР-признака.',onSelect:id=>{state.feature=id;$('nav-feature').value=id;state.limit=12;render();}});
 for(const [id,value] of [['nav-section',state.section],['nav-method',state.method],['nav-feature',state.feature]]){const wrapper=$(id).parentElement;wrapper.classList.add('navigator-catalog');wrapper.hidden=!mode.catalog&&!value;}
 const {present,absent}=observations(),has=present.length+absent.length>0;
 for(const [id,select]of controls)select.value=state.observations[id]||'unknown';
 activeChips.replaceChildren(...wristFields.filter(f=>state.observations[f.id]).map(f=>button((state.observations[f.id]==='absent'?'Нет: ':'Есть: ')+f.label+' ×',()=>setObservation(f.id,'unknown'))));
 const rows=entries.filter(t=>match(t)),panels=rows.flatMap(t=>t.frames.map((f,index)=>({t,f,index,...evidence(f)})).filter(x=>methodMatches(x.f))),unique=uniquePanels(panels);
 const compatible=unique.filter(x=>!panelMatches(x,present,absent).different.length);
 questionPanel(questionHost,{questions:(state.location||state.section)?rankQuestions(compatible,wristFields,{answered:[...present,...absent,...skipped],status:binaryEvidence,allowLimited:true}):[],prompt:!state.location&&!state.section?'Сначала выберите локализацию или раздел.':!compatible.length?'Нет панелей без документированных отличий; проверьте наблюдения.':'',onAnswer:(id,value)=>{if(value==='unknown'){skipped.add(id);render();}else setObservation(id,value);}});
 findingPanel.hidden=mode.catalog&&!has;
 const host=$('nav-list');host.replaceChildren();
 if(!has||mode.catalog){const shown=rows.slice(0,state.limit);$('nav-count').textContent=rows.length?'Тем: '+rows.length+' · показано '+shown.length+(has&&mode.catalog?' · наблюдения не фильтруют каталог':'')+' · сравнение '+state.compare.length+'/3':'Нет материалов для выбранного фильтра.';host.append(...shown.map(t=>result(t)));$('nav-more').hidden=rows.length<=state.limit;}
 else{
 const grouped=Object.fromEntries(resultGroups.map(([id])=>[id,[]]));for(const row of unique){const m=panelMatches(row,present,absent);grouped[evidenceGroup(m)].push({...row,m});}
 for(const group of Object.values(grouped))group.sort((a,b)=>b.m.matched.length-a.m.matched.length);
 const limited=limitResultGroups(grouped,state.limit);$('nav-count').textContent='Панелей: '+unique.length+' · показано '+Math.min(state.limit,unique.length)+' · сравнение '+state.compare.length+'/3';
 for(const [id,label]of resultGroups){if(!limited[id].length)continue;host.append(el('h2',label+' · '+limited[id].length+' / '+grouped[id].length));for(const row of limited[id])host.append(result(row.t,row.index,row.alternatives));}
 $('nav-more').hidden=unique.length<=state.limit;
 }
 if(!host.children.length){
  const msg=el('p','Нет материалов по выбранным условиям. Измените область, метод или признаки.');
  host.append(msg,button('Сбросить условия',()=>$('nav-reset').click()));
 }
 compare();save()
}
$('nav-more').onclick=()=>{state.limit+=12;render()};$('nav-clear').onclick=()=>{state.compare=[];state.compareFrames={};render()};$('nav-reset').onclick=()=>{for(const [id,prop] of filters){state[prop]='';$(id).value=''}state.q='';state.method='';state.observations={};skipped.clear();state.limit=12;$('nav-search').value='';$('nav-method').value='';render()};
if(location.hash==='#ulnar'){
 state.location='Локтевая сторона';state.section=state.feature=state.method='';state.observations={};state.limit=12;
 for(const [id,prop] of filters)$(id).value=state[prop];
 $('nav-method').value='';
 history.replaceState(history.state,'',location.pathname+location.search);
}
if(location.hash==='#postop'&&!saved.feature){state.feature='После операции';$('nav-feature').value=state.feature;}
render();

window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
