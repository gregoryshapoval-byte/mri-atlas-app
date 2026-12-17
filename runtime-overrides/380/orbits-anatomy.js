import {makeBrainMenuIcon} from './brain-menu-icons.js';
import {orbitProfiles} from './orbits-anatomy-profiles.js';
import {orbitalGroups,orbitalDefinitions} from './orbits-menu.js';
const names={ax:'Аксиальная',cor:'Корональная',sag:'Сагиттальная'};
const byId=new Map(orbitProfiles.map(p=>[p.id,p]));
const alias=new Map(orbitalDefinitions.map(d=>[d[0],d[4]]));
const normalize=s=>s.toLocaleLowerCase('ru').replace(/ё/g,'е');
const el=(tag,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;return e;};
function links(p,images=false){
 const row=el('div');row.className=images?'orbitOverview':'orbitPlanes';
 for(const [plane,info] of Object.entries(p.planes)){
  const a=el('a');a.href='brain.html?set=multiplanar&series='+plane+'&frame='+info.frame+'&orbit='+p.id;
  if(images){const im=el('img');im.src=info.src;im.alt='Нормальная 3D T1, '+names[plane].toLowerCase()+' плоскость';a.append(im);}
  a.append(el('span',names[plane]+' · '+info.frame));row.append(a);
 }
 if(!Object.keys(p.planes).length)row.append(el('span','Нет подтверждённого орбитального ориентира в этой серии.'));
 return row;
}
document.querySelector('#orbitOverview').replaceWith(links(byId.get('all'),true));
const host=document.querySelector('#orbitGroups'),search=document.querySelector('#orbitSearch'),open=new Set();
try{const v=JSON.parse(sessionStorage.getItem('orbit-anatomy-menu')||'{}');search.value=v.term||'';(v.open||[]).forEach(x=>open.add(x));}catch{}
const save=()=>{try{sessionStorage.setItem('orbit-anatomy-menu',JSON.stringify({term:search.value,open:[...open]}));}catch{}};
function render(){
 host.replaceChildren();const q=normalize(search.value.trim());
 for(const [id,title,,ids]of orbitalGroups){
  const relevant=ids.filter(i=>!q||normalize(title).includes(q)||normalize(byId.get(i).name+' '+(alias.get(i)||'')).includes(q));
  if(!relevant.length)continue;
  const group=el('details');group.open=!!q||open.has(id);const header=el('summary',title);
  const glyph=makeBrainMenuIcon(id);
  if(glyph){
   glyph.style.cssText='display:inline-block;vertical-align:middle;margin-right:7px;width:27px;height:27px';
   header.prepend(glyph);
  }
  group.append(header,links(byId.get(id)));
  group.addEventListener('toggle',()=>{if(q||!group.isConnected)return;group.open?open.add(id):open.delete(id);save();});
  for(const i of relevant){const p=byId.get(i),a=el('div');a.className='orbitPart';a.append(el('h2',p.name),links(p));group.append(a);}
  host.append(group);
 }
 if(!host.children.length)host.append(el('p','Структура не найдена.'));
}
search.addEventListener('input',()=>{save();render()});render();
