// One entry point per document. Only the local destination and region cross pages.
// Search text and case details remain in their originating history entries.
const names={
 brain:'Головной мозг',orbits:'Орбиты','temporal-bone':'Височная кость',spine:'Позвоночник',
 'face-neck':'Лицо и шея',shoulder:'Плечо',elbow:'Локтевой сустав',wrist:'Кисть и запястье',
 knee:'Коленный сустав',hip:'Тазобедренный сустав','male-pelvis':'Мужской таз','female-pelvis':'Женский таз',
 abdomen:'Брюшная полость',breast:'Молочные железы',foot:'Голеностоп и стопа',bones:'Кости и костный мозг',
 'upper-limb':'Верхняя конечность','lower-limb':'Нижняя конечность'
};
// Android asks once. A dialog's cancel handler owns its internal steps
// (comparison, zoom or draft). Only an unhandled request reaches WebView history.
function consumeAtlasBack(){
 const dialog=document.activeElement?.closest?.('dialog[open]')||
  document.querySelector('dialog.atlasCitation[open]')||
  [...document.querySelectorAll('dialog[open]')].pop();
 if(dialog){
  for(const frame of dialog.querySelectorAll('iframe')){
   if(!frame.getClientRects().length||!frame.contentDocument)continue;
   if(frame.contentWindow.consumeAtlasBack?.())return true;
  }
  const cancel=new Event('cancel',{cancelable:true});
  if(dialog.dispatchEvent(cancel)&&dialog.open)dialog.close();
  return true;
 }
 if(window.exitAtlasFullscreen?.())return true;
 return !document.dispatchEvent(new Event('atlas-back',{cancelable:true}));
}
function install(){
 window.consumeAtlasBack=consumeAtlasBack;
 const here=new URL(location.href),page=here.pathname.split('/').pop(),params=here.searchParams;
 // Embedded viewers share sessionStorage. Each frame owns its next navigation.
 let key='atlas-entry-433';
 const slot=window.frameElement;
 if(slot?.dataset){
  if(!slot.dataset.entryScope)slot.dataset.entryScope=Date.now().toString(36)+Math.random().toString(36).slice(2);
  key+=':'+slot.dataset.entryScope;
 }
 const menu=page==='region.html',home=page==='index.html';
 const local=u=>u.origin===here.origin&&u.protocol===here.protocol&&new URL('.',u).href===new URL('.',here).href;
 const known=id=>Object.prototype.hasOwnProperty.call(names,id);
 const type=performance.getEntriesByType('navigation')[0]?.type;
 let incoming;
 try{
  const next=JSON.parse(sessionStorage.getItem(key));
  sessionStorage.removeItem(key);
  if(next?.to===page&&Date.now()-next.time<15000&&type!=='back_forward'&&type!=='reload')incoming=next;
 }catch{}
 const ctx=history.state?.atlasEntry||incoming||{};
 const area=menu?params.get('area'):home?'':ctx.area;
 if(incoming&&!home&&!menu){
  try{history.replaceState({...history.state,atlasEntry:incoming},'')}catch{}
 }
 const sex=params.get('pelvisOrigin')||params.get('sex262');
 const defaultPelvis=['male','female'].includes(sex)?sex+'-pelvis':
   /^(prostate-|testis-)/.test(page)?'male-pelvis':
   /^(female-|orads-|adenomyosis|fibroids|mullerian-|cervical-|endometr|pelvic-prolapse)/.test(page)?'female-pelvis':'';
 function setBack(a,href,label){
  if(a.getAttribute('href')!==href)a.setAttribute('href',href);
  if(a.textContent.trim()!==label)a.textContent=label;
 }
 function sync(){
  if(menu||home)return;
  // Direct CT entry can show either the viewer or the package installation page.
  if(page==='ct6.html'&&ctx.from==='region.html'&&known(area)&&here.protocol!=='file:'&&!document.body.hasAttribute('data-independent')){
   for(const a of document.querySelectorAll('a#back,a#home'))setBack(a,'region.html?area='+area,'‹ '+names[area]);
  }
  // Only a breadcrumb can change owners. Relative links to other topics stay intact.
  for(const a of document.querySelectorAll('a[href*="region.html?area="],a[href="index.html"]')){
   const u=new URL(a.href);
   if(!local(u))continue;
   const dest=u.searchParams.get('area'),label=a.textContent.trim();
   const back=/^[‹←]/.test(label)||a.classList.contains('viewerBack')||a.id==='originBack';
   if(dest==='pelvis'&&!back){
    if(defaultPelvis)a.href='region.html?area='+defaultPelvis;
    else if(label==='Таз →')a.textContent='Выбрать раздел таза →';
    continue;
   }
   if(!back||(!dest&&!/Разделы атласа/.test(label)))continue;
   if(ctx.search){
    setBack(a,'index.html#globalSearch252','‹ К результатам');
    a.dataset.atlasResults='1';
   }else if(ctx.panel&&ctx.from==='index.html'){
    setBack(a,'index.html','‹ К справочнику');
   }else{
    const id=known(area)?area:dest==='pelvis'?defaultPelvis:'';
    if(id)setBack(a,'region.html?area='+id,'‹ '+names[id]);
    else if(dest==='pelvis')setBack(a,'region.html?area=pelvis','‹ Выбрать раздел таза');
   }
  }
 }
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.button>0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  const a=e.composedPath().find(n=>n?.tagName==='A'&&n.href);
  if(!a||a.target&&a.target!=='_self'||a.hasAttribute('download'))return;
  const url=new URL(a.href,here);
  if(!local(url))return;
  const to=url.pathname.split('/').pop();
  if(!/^[a-z0-9-]+\.html$/.test(to)||to===page)return;
  // Revisit the original entry only for an explicit return, never for a new landmark.
  const source=ctx.from===to;
  const backToLayer=source&&to==='female-pelvis-mri.html'&&params.has('normalSeries')&&
   ['series','frame','zone'].every(k=>url.searchParams.get(k)===params.get(k==='zone'?k:k==='series'?'normalSeries':'normalFrame'));
  const resume=source&&(
    (ctx.panel&&(/^[‹←]/.test(a.textContent.trim())||a.classList.contains('viewerBack'))&&
     (to==='index.html'||to==='region.html'&&url.searchParams.get('area')===area))||/^[‹←]?\s*(Вернуться к|К исходному|К случаю|Назад к)/i.test(a.textContent.trim())||
    (to==='region.html'&&url.searchParams.get('area')===area&&(ctx.filtered||/^[‹←]/.test(a.textContent.trim())||a.classList.contains('viewerBack'))));
  if(history.length>1&&(a.dataset.atlasResults||backToLayer||resume)){
   e.preventDefault();history.back();return;
  }
  const next={from:page,to,time:Date.now(),area:known(area)?area:'',
   panel:(menu||home)&&!!a.closest('dialog.qSheet,dialog#guide419'),
   search:home&&!!a.closest('.searchCard252'),filtered:menu&&!!document.getElementById('moduleSearch')?.value};
  try{sessionStorage.setItem(key,JSON.stringify(next))}catch{}
 },true);
 if(menu||home)return;
 const start=()=>{
  sync();
  const header=document.querySelector('header,.viewerTop');
  if(header)new MutationObserver(sync).observe(header,{childList:true,subtree:true,attributes:true,attributeFilter:['href']});
 };
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();
 window.addEventListener('pageshow',sync);
}
if(typeof window!=='undefined'&&typeof document!=='undefined'&&typeof history!=='undefined'&&location.protocol!=='about:')install();
