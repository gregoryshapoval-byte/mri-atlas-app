const q=new URLSearchParams(location.search);
if(q.get('fromNavigator14')==='1'){
 const viewerBack=document.querySelector('.viewerTop .viewerBack');
 const a=viewerBack||document.createElement('a');a.id='returnNavigator14';a.href='female-pelvis-navigator.html';a.textContent='‹ К диагностическому навигатору';
 if(!viewerBack){a.style.cssText='display:block;margin:8px 12px;padding:9px;border:1px solid currentColor;border-radius:8px;color:inherit;max-width:max-content;text-decoration:none';document.body.prepend(a);}
}
