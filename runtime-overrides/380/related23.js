import {groups} from './groups23.js';

import {routeKey} from './related-key.js';
export {routeKey};
export {installRelated} from './related-entry23.js';

const entries=new Map();
for(const group of groups){
 for(const [,url] of group[2]){
  const key=routeKey(url);
  if(!entries.has(key))entries.set(key,[]);
  entries.get(key).push(group);
 }
}
export function related(url){
 const u=new URL(url,location.href),origin=u.searchParams.get('pelvisOrigin');
 const matches=entries.get(routeKey(url))||[];
 return matches.filter(([area])=>!origin||!['male-pelvis','female-pelvis'].includes(area)||area===origin+'-pelvis')
  .sort((a,b)=>a[2].length-b[2].length);
}
function node(tag,text){
 const n=document.createElement(tag);n.textContent=text;return n;
}
export function sheet(button,rows){
 const dlg=node('dialog',''),top=node('div',''),close=node('button','Готово');
 dlg.setAttribute('aria-label','По теме');
 dlg.style.cssText='width:min(94vw,480px);box-sizing:border-box;max-height:85dvh;overflow:auto;background:#101c26;color:#e3f0fa;padding:0 12px 12px;border:1px solid #375961;border-radius:16px;margin:auto';
 top.style.cssText='background:#101c26;padding:6px 0;display:flex;align-items:center;justify-content:space-between;position:sticky;top:0';
 close.style.cssText=button.style.cssText;close.onclick=()=>dlg.close();
 top.append(node('b','По теме'),close);dlg.append(top);
 const seen=new Set([routeKey(location.href)]);
 const filter=node('input','');
 filter.type='search';filter.placeholder='Найти вариант';
 filter.style.cssText='box-sizing:border-box;width:100%;margin:4px 0;padding:10px 12px;border:1px solid #446273;background:#162d40;color:#e3f0fa;border-radius:8px;font:16px system-ui';
 filter.oninput=()=>{
  const text=filter.value.toLowerCase().trim();
  for(const section of dlg.querySelectorAll('section')){
   const links=[...section.querySelectorAll('a')];
   for(const a of links)a.style.display=a.textContent.toLowerCase().includes(text)?'flex':'none';
   section.hidden=links.every(a=>a.style.display==='none');
  }
 };
 for(const [,title,links] of rows){
  const block=node('section','');
  for(const [label,url] of links){
   const key=routeKey(url);
   if(seen.has(key))continue;
   seen.add(key);
   const a=node('a',label);a.href=url;
   a.style.cssText='display:flex;align-items:center;box-sizing:border-box;min-height:46px;color:#dcf1fc;font:15px/1.35 system-ui;text-decoration:none;padding:9px 10px;background:#182f3f;border:1px solid #305065;border-radius:9px;margin:5px 0';
   a.onclick=()=>dlg.close();block.append(a);
  }
  if(!block.childElementCount)continue;
  const h=node('h3',title);h.style.cssText='margin:12px 0 6px;font:600 16px system-ui;color:#91e2d4';
  block.prepend(h);dlg.append(block);
 }
 if(seen.size>10)top.after(filter);
 dlg.onclose=()=>{dlg.remove();button.focus({preventScroll:true})};
 document.body.append(dlg);dlg.showModal();
}
