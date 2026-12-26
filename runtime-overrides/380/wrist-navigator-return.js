import './atlas-navigation.js';
// On return to the navigator, persist the exact frame reached within the selected topic.
const params=new URLSearchParams(location.search),entry=params.get('navEntry'),key='wristNavigator14-v1';
function remember(){
 if(!entry)return;
 const topic=entry.split('#')[1],page=entry.split('#')[0],hash=location.hash.slice(1).split('/');
 if(hash[0]!==topic||location.pathname.split('/').pop()!==page)return;
 try{const state=JSON.parse(sessionStorage.getItem(key)||'{}');if(!state.frames)state.frames={};
 if(page==='wrist-clinical.html'){
  const gallery=JSON.parse(sessionStorage.getItem('tfccStage4:'+topic)||'{}');
  if(gallery.id){state.lastTfcc={entry,photoId:gallery.id};}
 }else if(/^\d+$/.test(hash[1]||'')){state.frames[entry]=Number(hash[1]);}
 sessionStorage.setItem(key,JSON.stringify(state));}catch{}
}
if(entry){
 const back=document.querySelector('[data-wrist-nav]');if(back){back.textContent='‹ К навигатору';back.addEventListener('click',remember)}
 window.addEventListener('pagehide',remember);
 // Pass origin metadata through the normal-anatomy deep link without replacing the existing return contract.
 document.addEventListener('click',ev=>{const a=ev.target.closest('a');if(!a||!a.getAttribute('href')?.startsWith('wrist-mri.html?'))return;const url=new URL(a.href,location.href);url.searchParams.set('navEntry',entry);a.href=url.pathname.split('/').pop()+url.search+url.hash;remember();});
}

if(document.getElementById('pitfall'))void import('./wrist-console.js').then(m=>m.installAtlas());

if(typeof document!=='undefined')void import('./examples-entry421.js');
