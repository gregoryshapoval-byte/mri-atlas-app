import {installNavigatorMode,rankQuestions,questionPanel,evidencePanel,guidancePanel,resultGroups,limitResultGroups} from './navigator-common.js';
import {catalog} from './brain-nav-anatomy-data.js';
import {consoleFeatures as featureDefinitions,evidenceFor,caseMaterial,locationGroups,locationAliases} from './brain-nav-console-data.js';
import {caseKey,canCompare,installComparison} from './brain-nav-compare.js';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
const regionCache=new Map(),statusCache=new Map();
export function chooseEntries(region,selected){
 const cacheKey=region.id+'|'+[...selected].sort().join(',');if(regionCache.has(cacheKey))return regionCache.get(cacheKey);
 const map=new Map();for(const b of region.blocks){if(selected.size&&!selected.has(b.pattern))continue;for(const entry of b.entries){
  const key=sourceKey(entry)||entry.url;if(!map.has(key))map.set(key,{...entry,sourceId:sourceKey(entry),patterns:[],routes:[]});const target=map.get(key);if(!target.patterns.includes(b.pattern))target.patterns.push(b.pattern);if(!target.routes.some(r=>r.url===entry.url))target.routes.push({url:entry.url,title:entry.title,previewLabel:entry.previewLabel});
 }}const rows=[...map.values()];regionCache.set(cacheKey,rows);return rows;
}
export function parseFeatures(raw){
 const out={};for(const token of (raw||'').split(',')){const [key,value]=token.split(':');if(featureDefinitions.some(f=>f.id===key&&f.options.some(o=>o[0]===value)))out[key]=value;}return out;
}
export function encodeFeatures(features){return featureDefinitions.filter(f=>f.options.some(o=>o[0]===features[f.id])).map(f=>f.id+':'+features[f.id]).join(',');}
export function sourceKey(row){return row?.sourceId||caseKey(row);}

const additionalMatch={
 count:{multiple:['two']},
 enhancement:{present:['ring','openring','homogeneous','heterogeneous','nodular','meningeal','peripheral'],ring:['openring']},
 diffusion:{notrestricted:['increased']},swan:{susceptibility:['blood']},age:{adult:['older']}
};
function differs(field,wanted,known){
 if(['massEffect','hydro','nerveDeform'].includes(field))return wanted!==known&&['present','none'].includes(wanted)&&['present','none'].includes(known);
 if(field==='age')return wanted==='child'&&['adult','older'].includes(known)||known==='child'&&['adult','older'].includes(wanted);
 if(field==='count')return wanted==='single'&&['multiple','two'].includes(known)||known==='single'&&['multiple','two'].includes(wanted);
 if(field==='side')return wanted==='symmetric'&&known==='asymmetric'||wanted==='asymmetric'&&known==='symmetric';
 if(field==='enhancement')return wanted==='none'&&known!=='none'||known==='none'&&wanted!=='none';
 if(field==='diffusion')return wanted==='restricted'&&['increased','notrestricted'].includes(known)||known==='restricted'&&['increased','notrestricted'].includes(wanted);
 if(field==='swan')return wanted==='none'&&known!=='none'||known==='none'&&wanted!=='none';
 return false;
}
export function observationStatus(row,id,wanted){
 const key=sourceKey(row),cacheKey=(key||'')+'|'+id+'|'+wanted;
 if(statusCache.has(cacheKey))return statusCache.get(cacheKey);
 const records=evidenceFor(key)[id]||[];
 const hits=records.filter(r=>r.value===wanted||additionalMatch[id]?.[wanted]?.includes(r.value));
 const different=records.filter(r=>differs(id,wanted,r.value));
 const result=hits.length&&!different.length?{id,wanted,status:'match',records:hits}:different.length&&!hits.length?{id,wanted,status:'different',records:different}:{id,wanted,status:'unknown',records};
 statusCache.set(cacheKey,result);return result;
}
export function matchCase(row,features){
 const details=featureDefinitions.filter(f=>features[f.id]).map(f=>observationStatus(row,f.id,features[f.id]));
 const match=details.filter(d=>d.status==='match').length,different=details.filter(d=>d.status==='different').length;
 const group=different?'different':match&&match===details.length?'all':match?'partial':'unknown';
 return {...row,details,match,different,group};
}
export function rankEntries(rows,features){
 const groups={all:[],partial:[],different:[],unknown:[]};
 for(const row of rows){const result=matchCase(row,features);groups[result.group].push(result);}
 for(const key of Object.keys(groups))groups[key].sort((a,b)=>b.match-a.match||a.different-b.different);
 return groups;
}
export function readSelection(params){
 const region=catalog.regions.find(r=>r.id===params.get('region'));
 const active=new Set((params.get('patterns')||'').split(',').filter(p=>region?.blocks.some(b=>b.pattern===p)));
 return {region,active,features:region?parseFeatures(params.get('features')):{}};
}
export function anatomyURL(region,active,features={},compare=''){
 const {series,frame,point,set}=region.normal;const p=new URLSearchParams({set:set||'multiplanar',series,navRegion:region.id});
 if(frame)p.set('frame',String(frame));if(point)p.set('point',String(point));if(active.size)p.set('navPatterns',[...active].join(','));const encoded=encodeFeatures(features);if(encoded)p.set('navFeatures',encoded);if(compare)p.set('navCompare',compare);
 return 'brain.html?'+p.toString();
}
export const tumorPresets = {"cortex":"n_loc=cortical_region&n_comp=intra","hemisphere":"n_comp=intra","white":"n_loc=deep","callosal":"n_loc=deep","thalamus":"n_loc=deep","midbrain":"n_loc=posterior","pons":"n_loc=posterior","medulla":"n_loc=posterior","cerebellum":"n_loc=posterior","ventricles":"n_loc=ventricular&n_comp=ventricular","fourth":"n_loc=ventricular&n_comp=ventricular","pineal":"n_loc=pineal_region&n_comp=pineal","sellar":"n_loc=sellar_region&n_comp=sellar","cpa":"n_loc=posterior","meninges":"n_dura=broad"};
const foldText=value=>String(value||'').toLocaleLowerCase('ru').replaceAll('ё','е').trim();
const words=q=>foldText(q).split(/\s+/).filter(Boolean);
export function locationMatches(region,query){const hay=foldText(region.label+' '+(locationAliases[region.id]||''));return words(query).every(w=>hay.includes(w));}
const searchCache=new Map();
function materialCorpus(row){const key=(sourceKey(row)||row.url)+'|'+row.title+'|'+row.url+'|'+row.patterns.join(',');if(!searchCache.has(key)){const c=caseMaterial(sourceKey(row)),observations=evidenceFor(sourceKey(row));searchCache.set(key,foldText([row.title,row.previewLabel,row.scopeNote,...(row.routes||[]).map(r=>r.title),c?.note,...(c?.panels||[]).map(p=>p.label),...row.patterns.map(p=>catalog.patterns[p]),...Object.entries(observations).flatMap(([id,rs])=>rs.flatMap(r=>[r.quote,featureDefinitions.find(f=>f.id===id)?.options.find(o=>o[0]===r.value)?.[1]]))].filter(Boolean).join(' ')));}return searchCache.get(key);}
export function filterMaterials(rows,query='',mode='all'){
 const q=words(query);const result=rows.filter(row=>{
  if(mode==='images'&&!row.preview)return false;if(mode==='compare'&&!canCompare(row))return false;
  return q.every(w=>materialCorpus(row).includes(w));
 });
 const priority=row=>row.preview?0:row.type==='case'?1:row.type==='compare'?2:3;
 return result.sort((a,b)=>priority(a)-priority(b));
}
function install(){
 let {region,active,features}=readSelection(new URLSearchParams(location.search));
 let query='',view='all',renderedRegion,visibleLimit=12;const skipped=new Set();const regionPicker=$('region-picker');regionPicker.open=!region;
 const save=()=>{const u=new URL(location.href);if(region)u.searchParams.set('region',region.id);else u.searchParams.delete('region');if(active.size)u.searchParams.set('patterns',[...active].join(','));else u.searchParams.delete('patterns');const encoded=encodeFeatures(features);if(encoded)u.searchParams.set('features',encoded);else u.searchParams.delete('features');const comparison=comparator.encoded();if(comparison)u.searchParams.set('compare',comparison);else u.searchParams.delete('compare');history.replaceState(history.state,'',u)};
 const comparator=installComparison({getRegion:()=>region,getFeatures:()=>features,getPatterns:()=>active,matchCase,onChange:()=>{save();const normal=$('normal').querySelector('a');if(region&&normal)normal.href=anatomyURL(region,active,features,comparator.encoded());}});
 comparator.restore(new URLSearchParams(location.search).get('compare'));
 const buttons=[],locationSections=[];
 for(const [title,ids] of locationGroups){
  const section=el('section',null,'region-group'),heading=el('h3',title),grid=el('div',null,'regiongrid');section.append(heading,grid);$('regions').append(section);const groupButtons=[];
  for(const id of ids){const r=catalog.regions.find(x=>x.id===id);if(!r)continue;
   const b=el('button',r.label);b.type='button';b.dataset.region=r.id;b.onclick=()=>{if(region?.id!==r.id){region=r;active.clear();features={};skipped.clear();visibleLimit=12;query='';view='all';$('material-search').value='';$('material-filter').value='all';comparator.clear();}regionPicker.open=false;save();render();$('selected-title').focus({preventScroll:true});$('selection').scrollIntoView({block:'start'});};
   buttons.push(b);groupButtons.push([b,r]);grid.append(b);
  }locationSections.push([section,groupButtons]);
 }
 function searchRegions(){const q=$('region-search').value;let visible=0;for(const [section,items] of locationSections){for(const [b,r] of items){b.hidden=!locationMatches(r,q);if(!b.hidden)visible++;}section.hidden=items.every(([b])=>b.hidden);} $('region-empty').hidden=visible>0;}
 $('region-search').oninput=searchRegions;
 $('material-search').oninput=e=>{query=e.target.value;visibleLimit=12;renderResults();};
 $('material-filter').onchange=e=>{view=e.target.value;visibleLimit=12;renderResults();};
 $('jump-results').onclick=()=>{$('result-title').scrollIntoView({block:'start'});};
 const controls=$('material-search').closest('.material-controls');controls.classList.add('navigator-catalog');
 const mode=installNavigatorMode($('region-title'),{key:'brain-nav-anatomy',onChange:value=>{controls.hidden=!value&&!(query||view!=='all');if(value&&region)$('features').open=true;renderResults();}});
 controls.hidden=!mode.catalog;
 const questions=el('section');$('features').before(questions);const activeFeatures=el('div',null,'active-features');questions.before(activeFeatures);
 const questionDefs=featureDefinitions.map(f=>({id:f.id,label:f.label,options:f.options.map(o=>o[0]),optionLabels:Object.fromEntries(f.options)}));
 const selects=new Map();
 for(const f of featureDefinitions){const box=el('div'),label=el('label',f.label),select=el('select');select.id='feature-'+f.id;label.htmlFor=select.id;
  select.append(new Option('Не оценено',''));for(const [value,title] of f.options)select.append(new Option(title,value));
  select.onchange=()=>{visibleLimit=12;skipped.delete(f.id);if(select.value)features[f.id]=select.value;else delete features[f.id];save();render();};box.append(label,select);$('feature-grid').append(box);selects.set(f.id,select);
 }
 if(Object.keys(features).length)$('features').open=true;
 $('clear-features').onclick=()=>{features={};visibleLimit=12;skipped.clear();save();render();};
 function createCard(row,showEvidence=false){
  const a=el('a',null,'case');a.href=row.url;
  if(row.preview){const image=el('img');image.loading='lazy';image.decoding='async';image.src=row.preview;image.alt=row.previewLabel||'Исходная иллюстрация';image.onerror=()=>image.remove();a.append(image);}
  const c=caseMaterial(sourceKey(row)),d=el('span');d.append(el('span',({case:'Клинический пример',compare:'Сравнение',reference:'Критерии / справочник'})[row.type],'marker'),el('strong',row.title),el('small',row.patterns.map(p=>catalog.patterns[p]).join(' · ')));
  if(row.previewLabel)d.append(el('small',row.previewLabel));if(row.scopeNote)d.append(el('small',row.scopeNote,'scope-note'));
  a.append(d,el('span','›','arrow'));
  const wrap=el('article',null,'evidence-row');wrap.append(a);const compareButton=comparator.buttonFor(row);if(compareButton)wrap.append(compareButton);
  const panel=c?.panels.find(p=>p.file===row.preview),summary=panel?.note||c?.note;
  if(summary)wrap.append(el('p',summary,'case-finding'));
  if(summary||c?.source||row.routes?.length>1){const detail=el('details',null,'case-context');detail.append(el('summary','Описание, источник и переходы'));
   if(summary)detail.append(el('p',summary));if(c?.phase)detail.append(el('p',c.phase,'muted'));
   if(c?.authors)detail.append(el('small',c.authors));if(c?.source&&/^https?:\/\//.test(c.source)){const link=el('a','Публикация →');link.href=c.source;link.target='_blank';link.rel='noopener';detail.append(link);}
   for(const r of row.routes||[]){if(r.url===row.url)continue;const link=el('a',r.previewLabel||r.title);link.href=r.url;detail.append(link);}wrap.append(detail);
  }
  if(!showEvidence)return wrap;
  const note=el('details',null,'evidence-note');note.append(el('summary','Совпало: '+row.match+' · отличия: '+row.different+' · не уточнено: '+(row.details.length-row.match-row.different)));
  const groups={matched:[],different:[],unknown:[]};for(const step of row.details)groups[step.status==='match'?'matched':step.status].push(step);
  note.append(evidencePanel({...groups,label:step=>featureDefinitions.find(f=>f.id===step.id).options.find(o=>o[0]===step.wanted)[1]}));
  const list=el('ul');for(const step of row.details){const f=featureDefinitions.find(x=>x.id===step.id),label=f.options.find(o=>o[0]===step.wanted)[1];const text={match:'Подтверждено в описании',different:'Отличается в описании',unknown:'Не подтверждено для выбранного признака'}[step.status];const li=el('li',label+' — '+text,'evidence-'+(step.status==='different'?'diff':step.status));if(step.records.length)li.append(el('small',step.records.map(r=>'«'+r.quote+'»').join(' · ')));list.append(li);}note.append(list);wrap.append(note,guidancePanel({scope:row.scopeNote||'Сопоставление по описанию материала, а не по полному исследованию.',check:'Откройте профильную карточку для признаков, ограничений и дифференциальной диагностики.'}));return wrap;
 }
 function render(){
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.region===region?.id));
  $('selection').hidden=$('result-panel').hidden=!region;if(!region){comparator.refresh();return;}
  $('region-summary').textContent='1. '+region.label+' · изменить';$('selected-title').textContent=region.label;
  if(renderedRegion!==region.id){renderedRegion=region.id;
  const img=el('img');img.src=region.normal.image;img.alt='Нормальная анатомия · '+region.normal.name;
  const information=el('div');information.append(el('strong',region.normal.name),el('p','Кадр нормальной анатомии; точка открывается в атласе.','muted'));
  const normal=el('a','Открыть в 3D T1 →');normal.href=anatomyURL(region,active,features,comparator.encoded());if(region.normal.set==='vascular'){normal.textContent='Открыть сосудистую анатомию →';information.lastChild.textContent='Нормальная сосудистая анатомия.';}information.append(normal);if(tumorPresets[region.id]){const oldNav=el('a','Уточнить объёмное образование →');oldNav.href='brain-oncology247.html?'+tumorPresets[region.id];oldNav.style.marginTop='6px';information.append(oldNav);}$('normal').replaceChildren(img,information);
  const chips=region.blocks.map(({pattern})=>{const b=el('button',catalog.patterns[pattern]+' · '+chooseEntries(region,new Set([pattern])).length);b.type='button';b.dataset.pattern=pattern;b.setAttribute('aria-pressed',String(active.has(pattern)));b.onclick=()=>{if(active.has(pattern))active.delete(pattern);else active.add(pattern);visibleLimit=12;skipped.clear();save();render();$('patterns').querySelector('[data-pattern="'+pattern+'"]')?.focus({preventScroll:true});};return b;});$('patterns').replaceChildren(...chips);}
  const normLink=$('normal').querySelector('a');if(normLink)normLink.href=anatomyURL(region,active,features,comparator.encoded());
  for(const b of $('patterns').querySelectorAll('[data-pattern]'))b.setAttribute('aria-pressed',String(active.has(b.dataset.pattern)));
  for(const [id,select] of selects)select.value=features[id]||'';
  activeFeatures.replaceChildren(...featureDefinitions.filter(f=>features[f.id]).map(f=>{const b=el('button',f.label+': '+f.options.find(o=>o[0]===features[f.id])[1]+' ×');b.type='button';b.setAttribute('aria-label','Снять уточнение: '+f.label);b.onclick=()=>{delete features[f.id];skipped.delete(f.id);visibleLimit=12;save();render();};return b;}));activeFeatures.hidden=!Object.keys(features).length;
  renderResults();
 }
 function renderResults(){if(!region)return;
  const allRows=chooseEntries(region,active),rows=filterMaterials(allRows,query,view);$('count').textContent=rows.length+' / '+allRows.length+' материалов';$('feature-coverage').textContent=allRows.filter(row=>Object.keys(evidenceFor(sourceKey(row))).length).length+' из '+allRows.length+' материалов имеют разметку хотя бы одного уточняющего признака.';$('empty-results').hidden=!!rows.length;
  const compatible=rows.filter(row=>matchCase(row,features).different===0);
  questions.hidden=mode.catalog;questionPanel(questions,{questions:rankQuestions(compatible,questionDefs,{answered:[...Object.keys(features),...skipped],status:(row,id,value)=>observationStatus(row,id,value).status,allowLimited:true}),prompt:!compatible.length?'Нет материалов без документированных отличий; проверьте выбор.':'',options:q=>[...featureDefinitions.find(f=>f.id===q.id).options,['','Не оценено / пропустить']],onAnswer:(id,value)=>{if(!value){skipped.add(id);renderResults();return;}const select=selects.get(id);if(select){select.value=value;select.onchange();}}});
  const has=Object.keys(features).length>0;$('results').hidden=has;$('ranked-results').hidden=!has;
  const more=()=>{const box=el('div',null,'actions'),b=el('button','Ещё '+Math.min(12,rows.length-visibleLimit)+' материалов'),all=el('button','Все '+rows.length+' материалов →');b.type=all.type='button';b.onclick=()=>{visibleLimit+=12;renderResults();};all.onclick=()=>mode.set(true);box.append(b,all);return box;};
  if(!has){$('ranked-results').replaceChildren();const displayed=mode.catalog?rows:rows.slice(0,visibleLimit);$('results').replaceChildren(...displayed.map(row=>createCard(row)));if(displayed.length<rows.length)$('results').append(more());comparator.refresh();return;}
  $('results').replaceChildren();const groups=rankEntries(rows,features);
  const limited=limitResultGroups(groups,mode.catalog?Infinity:visibleLimit);
  const sections=[];for(const [key,label] of resultGroups){if(!limited[key].length)continue;const section=el('section',null,'evidence-group');section.dataset.matchGroup=key;section.append(el('h3',label+' · '+limited[key].length+' / '+groups[key].length));const grid=el('div',null,'cases');grid.append(...limited[key].map(row=>createCard(row,true)));section.append(grid);sections.push(section);}if(!mode.catalog&&rows.length>visibleLimit)sections.push(more());
  $('ranked-results').replaceChildren(...sections);comparator.refresh();
 }
 $('clear').onclick=()=>{active.clear();visibleLimit=12;skipped.clear();save();render();};$('reset').onclick=()=>{region=undefined;active.clear();features={};visibleLimit=12;skipped.clear();query='';view='all';renderedRegion=undefined;comparator.clear();$('features').open=false;$('region-summary').textContent='1. Где изменения?';regionPicker.open=true;$('material-search').value='';$('material-filter').value='all';$('region-search').value='';searchRegions();save();render();$('region-title').scrollIntoView({block:'start'});buttons[0]?.focus({preventScroll:true});};
 window.addEventListener('popstate',()=>{skipped.clear();visibleLimit=12;({region,active,features}=readSelection(new URLSearchParams(location.search)));comparator.restore(new URLSearchParams(location.search).get('compare'));regionPicker.open=!region;if(Object.keys(features).length)$('features').open=true;render();});
 render();
}
if(typeof document!=='undefined')install();
