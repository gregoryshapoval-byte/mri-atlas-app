const q=new URLSearchParams(location.search);
if(q.get('fromNavigator14')==='1'){
 const viewerBack=document.querySelector('.viewerTop .viewerBack');
 const a=viewerBack||document.createElement('a');a.id='returnNavigator14';a.href='female-pelvis-navigator.html';a.textContent='‹ К диагностическому навигатору';
 if(q.has('fpStudy')){
  a.textContent='‹ В учебный центр';
  a.href='female-pelvis-navigator.html?'+new URLSearchParams({school:'1',resume:q.get('fpStudy'),frame:q.get('studyIndex')||'0'});
 }
 if(!viewerBack){a.style.cssText='display:block;margin:8px 12px;padding:9px;border:1px solid currentColor;border-radius:8px;color:inherit;max-width:max-content;text-decoration:none';document.body.prepend(a);}
}
