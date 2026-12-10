import {createComparisonViewer} from './navigator-compare.js';
import {installNavigatorMode,rankTopicTags,topicPanel,guidancePanel} from './navigator-common.js';
import {entries,locations,features} from './wrist-navigator-index.js';
const $=id=>document.getElementById(id),key='wristNavigator14-v1',el=(tag,text)=>{const e=document.createElement(tag);if(text!=null)e.textContent=text;return e}, ns='http://www.w3.org/2000/svg';
const normalize=s=>String(s).toLowerCase().replace(/ё/g,'е').replace(/\s+/g,' ').trim(),byId=new Map(entries.map(t=>[t.id,t]));
let saved={};try{saved=JSON.parse(sessionStorage.getItem(key)||'{}')||{}}catch{}
const state={compareFrames:saved.compareFrames&&typeof saved.compareFrames==='object'?saved.compareFrames:{},q:String(saved.q||''),location:saved.location||'',feature:saved.feature||'',section:saved.section||'',method:saved.method||'',frames:saved.frames&&typeof saved.frames==='object'?saved.frames:{},compare:Array.isArray(saved.compare)?saved.compare.filter(x=>byId.has(x.id)&&Number.isInteger(x.index)&&byId.get(x.id).frames[x.index]).slice(0,3):[],limit:Math.min(200,Math.max(20,Number(saved.limit)||20))};
if(saved.lastTfcc){const t=byId.get(saved.lastTfcc.entry),i=t?.frames.findIndex(f=>f.photoId===saved.lastTfcc.photoId);if(i>=0)state.frames[t.id]=i;}
const filters=[['nav-location','location',locations],['nav-feature','feature',features],['nav-section','section',[...new Set(entries.map(t=>t.section))]]];
for(const [id,prop,opts] of filters){const select=$(id);select.add(new Option('Все', ''));for(const v of opts)select.add(new Option(v,v));select.value=opts.includes(state[prop])?state[prop]:'';state[prop]=select.value;select.onchange=()=>{state[prop]=select.value;state.limit=20;render()}}
$('nav-search').value=state.q;$('nav-search').oninput=()=>{state.q=$('nav-search').value;state.limit=20;render()};
$('nav-method').value=state.method;state.method=$('nav-method').value;$('nav-method').onchange=()=>{state.method=$('nav-method').value;state.limit=20;render()};
function save(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
function methodMatches(f){return !state.method||(state.method==='1.5'?f.kind==='mri'&&/1[,.]5\s*Т/i.test(f.method):state.method===f.kind);}
function match(t,ignoreFeature=false){const corpus=normalize([t.title,t.group,t.section,t.sign,t.pitfall,t.scope,...t.aliases].join(' '));return normalize(state.q).split(' ').every(w=>corpus.includes(w))&&(!state.location||t.locations.includes(state.location))&&(ignoreFeature||!state.feature||t.features.includes(state.feature))&&(!state.section||t.section===state.section)&&t.frames.some(methodMatches)}
function thumb(f,full=false){const svg=document.createElementNS(ns,'svg'),img=document.createElementNS(ns,'image');svg.setAttribute('viewBox',(full?[0,0,f.w,f.h]:f.crop).join(' '));svg.setAttribute('class','nav-thumb');svg.setAttribute('role','img');svg.setAttribute('aria-label',f.caption||f.method);svg.setAttribute('preserveAspectRatio','xMidYMid meet');img.setAttribute('href',f.src);img.setAttribute('width',String(f.w));img.setAttribute('height',String(f.h));svg.append(img);return svg}
function openLink(t,f){const a=el('a','Открыть пример →');a.className='nav-open';const url=new URL(f.route,location.href);url.searchParams.set('fromWristNavigator','1');url.searchParams.set('navEntry',t.id);a.href=url.pathname.split('/').pop()+url.search+url.hash;a.onclick=()=>{state.frames[t.id]=t.frames.indexOf(f);if(f.photoId)try{sessionStorage.setItem('tfccStage4:'+t.topic,JSON.stringify({mode:f.mode,id:f.photoId,full:false}))}catch{};save()};return a}
function frameLabel(f){return (f.normal?'Норма · ':'')+f.method;}
function button(label,action){const b=el('button',label);b.type='button';b.onclick=action;return b}
function result(t){
 const allowed=t.frames.map((f,index)=>({f,index})).filter(x=>methodMatches(x.f));let i=allowed.findIndex(x=>x.index===state.frames[t.id]);if(i<0)i=0;
 const {f,index}=allowed[i];const card=el('article');card.className='panel nav-result';card.id='entry-'+encodeURIComponent(t.id);const media=el('div'),info=el('div');let full=false;const preview=button('',()=>{full=!full;preview.replaceChildren(thumb(f,full));preview.setAttribute('aria-pressed',String(full));preview.title=full?'Вернуть прицельный вид':'Весь кадр'});preview.className='nav-preview';preview.setAttribute('aria-label','Переключить прицельный и полный кадр');preview.setAttribute('aria-pressed','false');preview.append(thumb(f));media.append(preview);
 const steps=el('div');steps.className='nav-frame';const move=delta=>{state.frames[t.id]=allowed[i+delta].index;save();card.replaceWith(result(t));};const prev=button('‹',()=>move(-1)),next=button('›',()=>move(1));prev.disabled=i===0;next.disabled=i===allowed.length-1;prev.setAttribute('aria-label','Предыдущий кадр');next.setAttribute('aria-label','Следующий кадр');steps.append(prev,el('span',(i+1)+'/'+allowed.length),next);media.append(steps);
 info.append(el('h2',t.title),el('small',t.section),el('p',frameLabel(f)),el('small',f.caption),el('small',t.scope),openLink(t,f));
 const selected=state.compare.some(x=>x.id===t.id&&x.index===index),choose=button(selected?'Убрать из сравнения':'Сравнить кадр',()=>{if(selected){state.compare=state.compare.filter(x=>x.id!==t.id||x.index!==index);delete state.compareFrames[t.id+'|'+index];}else if(state.compare.length<3)state.compare.push({id:t.id,index});save();render()});choose.disabled=!selected&&state.compare.length>=3;choose.setAttribute('aria-pressed',String(selected));info.append(choose);
 const detail=guidancePanel({check:t.sign,trap:t.pitfall,scope:t.scope,source:f.credit||'Источник в профильной карточке.'});card.append(media,info,detail);return card;
}
const compareViewer=createComparisonViewer($('nav-compare'),{
 getIndex:c=>Number.isInteger(state.compareFrames[c.id])?state.compareFrames[c.id]:c.anchor,
 onFrame:(c,index)=>{state.compareFrames[c.id]=index;save()},
 onRemove:c=>{state.compare=state.compare.filter(x=>x.id!==c.topicId||x.index!==c.anchor);delete state.compareFrames[c.id];render()},
 renderExtra:(host,c)=>host.append(el('p',c.scope))
});
function compare(){const host=$('nav-compare');$('compare-panel').hidden=!state.compare.length;
 compareViewer.update(state.compare.map(({id,index})=>{const t=byId.get(id);
 const frames=t.frames.map(f=>{const a=openLink(t,f);return {file:f.src,label:f.caption,method:frameLabel(f),kind:f.kind,crop:[f.w,f.h,...f.crop],source:f.credit,route:a.href,onOpen:a.onclick}});
 return {id:id+'|'+index,topicId:id,anchor:index,title:t.title,scope:t.scope,frames};}));
}
const mode=installNavigatorMode($('nav-search').closest('section'),{key:'wrist-navigator',onChange:()=>render()});
const topics=el('section');$('nav-search').closest('section').after(topics);
function render(){topics.hidden=mode.catalog;topicPanel(topics,{tags:state.location?rankTopicTags(entries.filter(t=>match(t,true)),features.map(id=>({id,label:id})),{used:state.feature?[state.feature]:[],getTags:t=>t.features}):[],prompt:!state.location?'Сначала выберите локализацию боли / находки.':'Уточните тему по каталожным меткам. Это не доказанные МР-признаки отдельного пациента.',onSelect:id=>{state.feature=id;$('nav-feature').value=id;state.limit=20;render();}});for(const [id,value] of [['nav-section',state.section],['nav-method',state.method]]){const wrapper=$(id).parentElement;wrapper.classList.add('navigator-catalog');wrapper.hidden=!mode.catalog&&!value;}const rows=entries.filter(match);$('nav-count').textContent=rows.length?'Тем: '+rows.length+' · показано '+Math.min(state.limit,rows.length)+' · сравнение '+state.compare.length+'/3':'Нет совпадений. Уберите один из фильтров или измените запрос.';$('nav-list').replaceChildren(...rows.slice(0,state.limit).map(result));$('nav-more').hidden=rows.length<=state.limit;compare();save()}
$('nav-more').onclick=()=>{state.limit+=20;render()};$('nav-clear').onclick=()=>{state.compare=[];state.compareFrames={};render()};$('nav-reset').onclick=()=>{for(const [id,prop] of filters){state[prop]='';$(id).value=''}state.q='';state.method='';state.limit=20;$('nav-search').value='';$('nav-method').value='';render()};
if(location.hash==='#postop'&&!saved.feature){state.feature='После операции';$('nav-feature').value=state.feature;}
render();

window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()});
