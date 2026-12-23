import {groups} from './groups23.js';

// Compare complete destinations. Drop the frame only for a named case with its own carousel.
export function routeKey(value){
 const u=new URL(value,location.href),q=u.searchParams;
 if([...q.keys()].some(k=>/^case\d+$|^(bone|case|urinaryCase|ovcase|vagcase|postCase|cuffCase)$/.test(k)))q.delete('frame');
 if(/^(male|female)$/.test(q.get('pelvisOrigin')))q.delete('pelvisOrigin');
 q.sort();
 return u.pathname.split('/').pop()+u.search+u.hash;
}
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
function sheet(button,rows){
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
function inlineView(button,url,title){
 const d=node('dialog',''),close=node('button','‹ Вернуться к снимкам'),frame=node('iframe','');
 d.setAttribute('aria-label',title);
 d.style.cssText='width:100%;height:100%;max-width:100%;max-height:100%;padding:0;border:0;background:#101c26;margin:0';
 close.style.cssText=button.style.cssText+';width:100%;margin:0;min-height:48px';
 frame.style.cssText='width:100%;height:calc(100% - 48px);border:0;display:block';
 frame.title=title;frame.src=url;d.append(close,frame);
 close.onclick=()=>d.close();
 d.onclose=()=>{d.remove();button.focus({preventScroll:true})};
 document.body.append(d);d.showModal();
}
export function installRelated(){
 if(window!==window.top||document.documentElement.dataset.related23)return;
 document.documentElement.dataset.related23="1";
 const page=location.pathname.split('/').pop();
 const button=node('button','По теме');button.type='button';button.id='related23';
 button.style.cssText='display:inline-flex;align-items:center;justify-content:center;min-height:44px;font:600 14px system-ui;background:#16323d;color:#9be7da;border:1px solid #3b6369;border-radius:10px;padding:6px 12px;margin:4px 0;cursor:pointer';
 let last;
 function render(){
  const url=new URL(location.href),key=routeKey(location.href);
  if(key===last&&button.isConnected)return;
  last=key;
  const rows=related(url.href);
  button.remove();
  let anchor=document.querySelector('#clinicalKeys,#atlasTasks')||document.querySelector('main h1,h1,#formLink18');
  let action=()=>sheet(button,rows);
  button.textContent='По теме';
  if(page==='shoulder-hill-sachs.html'){
   anchor=document.querySelector('#flat419 a')||document.querySelector('#viewport')||anchor;
   button.textContent='Хилл–Сакс · МРТ';
   action=()=>location.assign('shoulder-instability.html?bone=hill&frame=0');
  }else if(page==='shoulder-instability.html'&&url.searchParams.get('bone')==='hill'){
   button.textContent='Хилл–Сакс · 3D';
   action=()=>inlineView(button,'shoulder-hill-sachs.html','Хилл–Сакс · 3D');
  }else if(page==='perianal-cases.html'&&url.searchParams.has('case252')){
   anchor=document.querySelector('#cases')?.querySelector('h2,select,summary')||anchor;
   button.textContent='Схема Parks';
   action=()=>inlineView(button,'perianal-mri.html?guide419=parksDiagrams#parksDiagrams','Parks');
  }else if(page==='perianal-mri.html'&&url.hash==='#parksDiagrams'){
   anchor=document.getElementById('parksDiagrams');
   button.textContent='Все МР-примеры свищей';
   action=()=>location.assign('perianal-cases.html?case252=aly-1&frame=0#cases');
  }else if(!rows.length||!rows.some(g=>g[2].some(r=>routeKey(r[1])!==key)))return;
  button.onclick=action;
  if(!anchor||anchor.closest('[hidden]')||!anchor.getClientRects().length)anchor=document.querySelector('main h1,h1,header,main');
  if(!anchor)anchor=document.body.firstElementChild;
  if(!anchor)return;
  if(anchor.matches('main,header,#viewport'))anchor.before(button);
  else if(anchor.id==='parksDiagrams')anchor.prepend(button);
  else anchor.after(button);
 }
 const run=()=>requestAnimationFrame(render);
 if(document.readyState==='complete')run();else window.addEventListener('load',run,{once:true});
 for(const type of ['popstate','hashchange','pageshow'])window.addEventListener(type,run);
 for(const type of ['change','click'])document.addEventListener(type,run);
}
