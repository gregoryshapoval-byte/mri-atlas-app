import {installNavigatorMode,rankQuestions,questionPanel,evidencePanel,guidancePanel,resultGroups,limitResultGroups} from './navigator-common.js';
import {catalog} from './brain-nav-anatomy-data.js';
import {featureDefinitions,caseEvidence} from './brain-nav-features-data.js';
import {caseKey,canCompare,installComparison} from './brain-nav-compare.js';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
export function chooseEntries(region,selected){
 const map=new Map();for(const b of region.blocks){if(selected.size&&!selected.has(b.pattern))continue;for(const entry of b.entries){
  const key=sourceKey(entry)||entry.url;if(!map.has(key))map.set(key,{...entry,patterns:[]});const target=map.get(key);if(!target.patterns.includes(b.pattern))target.patterns.push(b.pattern);
 }}return [...map.values()];
}
export function parseFeatures(raw){
 const out={};for(const token of (raw||'').split(',')){const [key,value]=token.split(':');if(featureDefinitions.some(f=>f.id===key&&f.options.some(o=>o[0]===value)))out[key]=value;}return out;
}
export function encodeFeatures(features){return featureDefinitions.filter(f=>f.options.some(o=>o[0]===features[f.id])).map(f=>f.id+':'+features[f.id]).join(',');}
export function sourceKey(row){return caseKey(row);}

const additionalMatch={
 count:{multiple:['two']},
 enhancement:{present:['ring','openring','homogeneous','heterogeneous','nodular','meningeal','peripheral'],ring:['openring']},
 diffusion:{notrestricted:['increased']},swan:{susceptibility:['blood']},age:{adult:['older']}
};
function differs(field,wanted,known){
 if(field==='age')return wanted==='child'&&['adult','older'].includes(known)||known==='child'&&['adult','older'].includes(wanted);
 if(field==='count')return wanted==='single'&&['multiple','two'].includes(known)||known==='single'&&['multiple','two'].includes(wanted);
 if(field==='side')return wanted==='symmetric'&&known==='asymmetric'||wanted==='asymmetric'&&known==='symmetric';
 if(field==='enhancement')return wanted==='none'&&known!=='none'||known==='none'&&wanted!=='none';
 if(field==='diffusion')return wanted==='restricted'&&['increased','notrestricted'].includes(known)||known==='restricted'&&['increased','notrestricted'].includes(wanted);
 if(field==='swan')return wanted==='none'&&known!=='none'||known==='none'&&wanted!=='none';
 return false;
}
export function matchCase(row,features){
 const evidence=caseEvidence[sourceKey(row)]||{};const details=[];
 for(const f of featureDefinitions){const wanted=features[f.id];if(!wanted)continue;
  const records=evidence[f.id]||[];
  const hits=records.filter(r=>r.value===wanted||additionalMatch[f.id]?.[wanted]?.includes(r.value));
  const different=records.filter(r=>differs(f.id,wanted,r.value));
  if(hits.length&&!different.length)details.push({id:f.id,wanted,status:'match',records:hits});
  else if(different.length&&!hits.length)details.push({id:f.id,wanted,status:'different',records:different});
  else details.push({id:f.id,wanted,status:'unknown',records});
 }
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
const foldText=value=>(value||'').toLocaleLowerCase('ru').replaceAll('ё','е').trim();
export function filterMaterials(rows,query='',mode='all'){
 const q=foldText(query);const result=rows.filter(row=>{
  if(mode==='images'&&!row.preview)return false;if(mode==='compare'&&!canCompare(row))return false;
  return !q||foldText([row.title,row.previewLabel,row.scopeNote,...row.patterns.map(p=>catalog.patterns[p])].filter(Boolean).join(' ')).includes(q);
 });
 const priority=row=>row.preview?0:row.type==='case'?1:row.type==='compare'?2:3;
 return result.sort((a,b)=>priority(a)-priority(b));
}
function install(){
 let {region,active,features}=readSelection(new URLSearchParams(location.search));
 let query='',view='all',renderedRegion;const skipped=new Set();const regionPicker=$('region-picker');regionPicker.open=!region;
 const save=()=>{const u=new URL(location.href);if(region)u.searchParams.set('region',region.id);else u.searchParams.delete('region');if(active.size)u.searchParams.set('patterns',[...active].join(','));else u.searchParams.delete('patterns');const encoded=encodeFeatures(features);if(encoded)u.searchParams.set('features',encoded);else u.searchParams.delete('features');const comparison=comparator.encoded();if(comparison)u.searchParams.set('compare',comparison);else u.searchParams.delete('compare');history.replaceState(history.state,'',u)};
 const comparator=installComparison({getRegion:()=>region,getFeatures:()=>features,getPatterns:()=>active,matchCase,onChange:()=>{save();const normal=$('normal').querySelector('a');if(region&&normal)normal.href=anatomyURL(region,active,features,comparator.encoded());}});
 comparator.restore(new URLSearchParams(location.search).get('compare'));
 const buttons=catalog.regions.map(r=>{const b=el('button',r.label);b.type='button';b.dataset.region=r.id;b.onclick=()=>{region=r;active.clear();features={};skipped.clear();query='';view='all';$('material-search').value='';$('material-filter').value='all';regionPicker.open=false;comparator.clear();save();render();$('selected-title').focus({preventScroll:true});$('selection').scrollIntoView({block:'start'});};$('regions').append(b);return b;});
 $('region-search').oninput=e=>{const q=foldText(e.target.value);for(const b of buttons)b.hidden=!!q&&!foldText(b.textContent).includes(q);};
 $('material-search').oninput=e=>{query=e.target.value;renderResults();};
 $('material-filter').onchange=e=>{view=e.target.value;renderResults();};
 $('jump-results').onclick=()=>{$('result-title').scrollIntoView({block:'start'});};
 const controls=$('material-search').closest('.material-controls');controls.classList.add('navigator-catalog');
 const mode=installNavigatorMode($('region-title'),{key:'brain-nav-anatomy',onChange:value=>{controls.hidden=!value&&!(query||view!=='all');if(value&&region)$('features').open=true;renderResults();}});
 controls.hidden=!mode.catalog;
 const questions=el('section');$('features').before(questions);
 const questionDefs=featureDefinitions.map(f=>({id:f.id,label:f.label,options:f.options.map(o=>o[0]),optionLabels:Object.fromEntries(f.options)}));
 const selects=new Map();
 for(const f of featureDefinitions){const box=el('div'),label=el('label',f.label),select=el('select');select.id='feature-'+f.id;label.htmlFor=select.id;
  select.append(new Option('Не оценено',''));for(const [value,title] of f.options)select.append(new Option(title,value));
  select.onchange=()=>{skipped.delete(f.id);if(select.value)features[f.id]=select.value;else delete features[f.id];save();render();};box.append(label,select);$('feature-grid').append(box);selects.set(f.id,select);
 }
 if(Object.keys(features).length)$('features').open=true;
 $('clear-features').onclick=()=>{features={};skipped.clear();save();render();};
 function createCard(row,showEvidence=false){
  const a=el('a',null,'case');a.href=row.url;
  if(row.preview){const image=el('img');image.loading='lazy';image.decoding='async';image.src=row.preview;image.alt=row.previewLabel||'Исходная иллюстрация';image.onerror=()=>image.remove();a.append(image);}
  const d=el('span');d.append(el('span',({case:'Клинический пример',compare:'Сравнение',reference:'Критерии / справочник'})[row.type],'marker'),el('strong',row.title),el('small',row.patterns.map(p=>catalog.patterns[p]).join(' · ')));if(row.previewLabel)d.append(el('small',row.previewLabel));if(row.scopeNote)d.append(el('small',row.scopeNote,'scope-note'));a.append(d,el('span','›','arrow'));
  const compareButton=comparator.buttonFor(row);if(!showEvidence&&!compareButton)return a;
  const wrap=el('article',null,'evidence-row');wrap.append(a);if(compareButton)wrap.append(compareButton);if(!showEvidence)return wrap;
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
  const chips=region.blocks.map(({pattern})=>{const b=el('button',catalog.patterns[pattern]);b.type='button';b.dataset.pattern=pattern;b.setAttribute('aria-pressed',String(active.has(pattern)));b.onclick=()=>{if(active.has(pattern))active.delete(pattern);else active.add(pattern);skipped.clear();save();render();$('patterns').querySelector('[data-pattern="'+pattern+'"]')?.focus({preventScroll:true});};return b;});$('patterns').replaceChildren(...chips);}
  const normLink=$('normal').querySelector('a');if(normLink)normLink.href=anatomyURL(region,active,features,comparator.encoded());
  for(const b of $('patterns').querySelectorAll('[data-pattern]'))b.setAttribute('aria-pressed',String(active.has(b.dataset.pattern)));
  for(const [id,select] of selects)select.value=features[id]||'';
  renderResults();
 }
 function renderResults(){if(!region)return;
  const allRows=chooseEntries(region,active),rows=filterMaterials(allRows,query,view);$('count').textContent=rows.length+' / '+allRows.length+' материалов';$('feature-coverage').textContent=allRows.filter(row=>caseEvidence[sourceKey(row)]).length+' из '+allRows.length+' материалов имеют разметку хотя бы одного уточняющего признака.';$('empty-results').hidden=!!rows.length;
  const compatible=rows.filter(row=>matchCase(row,features).different===0);
  questions.hidden=mode.catalog;questionPanel(questions,{questions:rankQuestions(compatible,questionDefs,{answered:[...Object.keys(features),...skipped],status:(row,id,value)=>matchCase(row,{[id]:value}).details[0]?.status,allowLimited:true}),prompt:!compatible.length?'Нет материалов без документированных отличий; проверьте выбор.':'',options:q=>[...featureDefinitions.find(f=>f.id===q.id).options,['','Не оценено / пропустить']],onAnswer:(id,value)=>{if(!value){skipped.add(id);renderResults();return;}const select=selects.get(id);if(select){select.value=value;select.onchange();}}});
  const has=Object.keys(features).length>0;$('results').hidden=has;$('ranked-results').hidden=!has;
  const more=()=>{const b=el('button','Все '+rows.length+' материалов →');b.type='button';b.onclick=()=>mode.set(true);return b;};
  if(!has){$('ranked-results').replaceChildren();const displayed=mode.catalog?rows:rows.slice(0,12);$('results').replaceChildren(...displayed.map(row=>createCard(row)));if(displayed.length<rows.length)$('results').append(more());comparator.refresh();return;}
  $('results').replaceChildren();const groups=rankEntries(rows,features);
  const limited=limitResultGroups(groups,mode.catalog?Infinity:12);
  const sections=[];for(const [key,label] of resultGroups){if(!limited[key].length)continue;const section=el('section',null,'evidence-group');section.dataset.matchGroup=key;section.append(el('h3',label+' · '+limited[key].length+' / '+groups[key].length));const grid=el('div',null,'cases');grid.append(...limited[key].map(row=>createCard(row,true)));section.append(grid);sections.push(section);}if(!mode.catalog&&rows.length>12)sections.push(more());
  $('ranked-results').replaceChildren(...sections);comparator.refresh();
 }
 $('clear').onclick=()=>{active.clear();skipped.clear();save();render();};$('reset').onclick=()=>{region=undefined;active.clear();features={};skipped.clear();query='';view='all';renderedRegion=undefined;comparator.clear();$('features').open=false;$('region-summary').textContent='1. Где изменения?';regionPicker.open=true;$('material-search').value='';$('material-filter').value='all';$('region-search').value='';for(const b of buttons)b.hidden=false;save();render();$('region-title').scrollIntoView({block:'start'});buttons[0]?.focus({preventScroll:true});};
 window.addEventListener('popstate',()=>{skipped.clear();({region,active,features}=readSelection(new URLSearchParams(location.search)));comparator.restore(new URLSearchParams(location.search).get('compare'));regionPicker.open=!region;if(Object.keys(features).length)$('features').open=true;render();});
 render();
}
if(typeof document!=='undefined')install();
