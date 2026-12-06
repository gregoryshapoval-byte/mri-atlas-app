import {catalog} from './brain-nav-anatomy-data.js';
const $=id=>document.getElementById(id);
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;};
export function chooseEntries(region,selected){
 const map=new Map();for(const b of region.blocks){if(selected.size&&!selected.has(b.pattern))continue;for(const entry of b.entries){
  if(!map.has(entry.url))map.set(entry.url,{...entry,patterns:[]});const target=map.get(entry.url);if(!target.patterns.includes(b.pattern))target.patterns.push(b.pattern);
 }}return [...map.values()];
}
export function readSelection(params){
 const region=catalog.regions.find(r=>r.id===params.get('region'));
 const active=new Set((params.get('patterns')||'').split(',').filter(p=>region?.blocks.some(b=>b.pattern===p)));
 return {region,active};
}
export function anatomyURL(region,active){
 const {series,frame,point,set}=region.normal;const p=new URLSearchParams({set:set||'multiplanar',series,navRegion:region.id});
 if(frame)p.set('frame',String(frame));if(point)p.set('point',String(point));if(active.size)p.set('navPatterns',[...active].join(','));
 return 'brain.html?'+p.toString();
}
export const tumorPresets = {"cortex":"n_loc=cortical_region&n_comp=intra","hemisphere":"n_comp=intra","white":"n_loc=deep","callosal":"n_loc=deep","thalamus":"n_loc=deep","midbrain":"n_loc=posterior","pons":"n_loc=posterior","medulla":"n_loc=posterior","cerebellum":"n_loc=posterior","ventricles":"n_loc=ventricular&n_comp=ventricular","fourth":"n_loc=ventricular&n_comp=ventricular","pineal":"n_loc=pineal_region&n_comp=pineal","sellar":"n_loc=sellar_region&n_comp=sellar","cpa":"n_loc=posterior","meninges":"n_dura=broad"};
function install(){
 let {region,active}=readSelection(new URLSearchParams(location.search));
 const save=()=>{const u=new URL(location.href);if(region)u.searchParams.set('region',region.id);else u.searchParams.delete('region');if(active.size)u.searchParams.set('patterns',[...active].join(','));else u.searchParams.delete('patterns');history.replaceState(history.state,'',u)};
 const buttons=catalog.regions.map(r=>{const b=el('button',r.label);b.type='button';b.dataset.region=r.id;b.onclick=()=>{region=r;active.clear();save();render();$('selected-title').focus({preventScroll:true});$('selection').scrollIntoView({block:'start'});};$('regions').append(b);return b;});
 function render(){
  for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.region===region?.id));
  $('selection').hidden=$('result-panel').hidden=!region;if(!region)return;
  $('selected-title').textContent=region.label;
  const img=el('img');img.src=region.normal.image;img.alt='Нормальная анатомия · '+region.normal.name;
  const information=el('div');information.append(el('strong',region.normal.name),el('p','Кадр нормальной анатомии; точка открывается в атласе.','muted'));
  const normal=el('a','Открыть в 3D T1 →');normal.href=anatomyURL(region,active);if(region.normal.set==='vascular'){normal.textContent='Открыть сосудистую анатомию →';information.lastChild.textContent='Нормальная сосудистая анатомия.';}information.append(normal);if(tumorPresets[region.id]){const oldNav=el('a','Уточнить объёмное образование →');oldNav.href='brain-oncology247.html?'+tumorPresets[region.id];oldNav.style.marginTop='6px';information.append(oldNav);}$('normal').replaceChildren(img,information);
  const chips=region.blocks.map(({pattern})=>{const b=el('button',catalog.patterns[pattern]);b.type='button';b.dataset.pattern=pattern;b.setAttribute('aria-pressed',String(active.has(pattern)));b.onclick=()=>{if(active.has(pattern))active.delete(pattern);else active.add(pattern);save();render();$('patterns').querySelector('[data-pattern="'+pattern+'"]')?.focus({preventScroll:true});};return b;});$('patterns').replaceChildren(...chips);
  const rows=chooseEntries(region,active);$('count').textContent=rows.length+' материалов';
  $('results').replaceChildren(...rows.map(row=>{
   const a=el('a',null,'case');a.href=row.url;
   if(row.preview){const image=el('img');image.src=row.preview;image.loading='lazy';image.alt=row.previewLabel||'Исходная иллюстрация';image.onerror=()=>image.remove();a.append(image);}
   const d=el('span');d.append(el('span',({case:'Клинический пример',compare:'Сравнение',reference:'Критерии / справочник'})[row.type],'marker'),el('strong',row.title),el('small',row.patterns.map(p=>catalog.patterns[p]).join(' · ')));if(row.previewLabel)d.append(el('small',row.previewLabel));a.append(d,el('span','›','arrow'));return a;
  }));
 }
 $('clear').onclick=()=>{active.clear();save();render();};$('reset').onclick=()=>{region=undefined;active.clear();save();render();$('region-title').scrollIntoView({block:'start'});buttons[0]?.focus({preventScroll:true});};
 window.addEventListener('popstate',()=>{({region,active}=readSelection(new URLSearchParams(location.search)));render();});
 render();
}
if(typeof document!=='undefined')install();
