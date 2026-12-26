import {routeKey} from './related-key.js';
import {availability} from './related-index23.js';

// The page/suffix index is sufficient to decide whether to offer «По теме».
// Labels, other examples and the complete group map are needed only on tap.
export function hasRelated(value){
 const url=new URL(value,location.href),key=routeKey(value);
 const origin=url.searchParams.get('pelvisOrigin');
 const mask=!origin?7:origin==='male'?3:origin==='female'?5:1;
 const page=key.split(/[?#]/)[0];
 return !!(availability[page]?.[key.slice(page.length)]&mask);
}
async function openRelated(button){
 if(button.disabled)return;
 const at=location.href;
 button.disabled=true;
 try{
  const {related,sheet}=await import('./related23.js');
  if(button.isConnected&&at===location.href)sheet(button,related(at));
 }catch{
  button.textContent='Повторить загрузку тем';
 }finally{button.disabled=false}
}
function node(tag,text){
 const n=document.createElement(tag);n.textContent=text;return n;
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
  const url=new URL(location.href),key=location.href;
  if(key===last&&button.isConnected)return;
  last=key;
  button.remove();
  let anchor=document.querySelector('#clinicalKeys,#atlasTasks')||document.querySelector('main h1,h1,#formLink18');
  let action=()=>openRelated(button);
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
  }else if(!hasRelated(url.href))return;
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
