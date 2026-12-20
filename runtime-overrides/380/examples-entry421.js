// Register once even when several independent viewers are present.
if(typeof document!=='undefined'){
 const page=location.pathname.split('/').pop().replace(/\.html$/,'');
 const load=()=>import('./report-forms18.js').then(m=>m.installForms(page));
 if(document.readyState==='complete')load();else window.addEventListener('load',load,{once:true});
}
