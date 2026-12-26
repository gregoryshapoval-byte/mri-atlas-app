import './atlas-navigation.js';
// Each model supplies an offline 2D route. Avoid initializing a broken scene.
export async function startModel(modulePath,url,title,image){
 const host=document.getElementById('viewport');
 function fallback(){
  if(document.getElementById('flat419'))return;
  const panel=document.createElement('section');panel.id='flat419';
  panel.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#101c27;color:#edf6ff;font:16px/1.45 system-ui;padding:clamp(16px,5vw,36px);text-align:center;overflow:auto';
  const h=document.createElement('h2');h.textContent=title;
  const p=document.createElement('p');p.textContent='3D недоступно. Откройте изображения и разбор в атласе.';
  const img=new Image();img.src=image;img.alt=title;img.style.cssText='display:block;margin:auto;max-height:42vh;max-width:100%;border-radius:12px;object-fit:contain';
  const a=document.createElement('a');a.href=url;a.textContent='Открыть в 2D';
  const b=document.createElement('button');b.textContent='Повторить запуск 3D';b.onclick=()=>location.reload();
  const home=document.createElement('a');home.href='index.html';home.textContent='Главное меню';
  for(const el of [a,b,home])el.style.cssText='display:block;box-sizing:border-box;width:min(100%,400px);background:#173942;color:#acf4e4;font:600 16px system-ui;padding:13px;border:1px solid #407472;border-radius:12px;text-decoration:none;margin:10px auto';
  panel.append(h,img,p,a,b,home);
  function offerExample(){
   const entry=document.getElementById('formLink18');
   if(!entry)return false;
   const example=document.createElement('button');
   example.type='button';example.textContent='Описание и заключение';
   example.style.cssText=b.style.cssText;
   example.onclick=()=>entry.click();
   a.after(example);
   return true;
  }
  document.body.append(panel);
  if(!offerExample()&&document.readyState!=='complete'){
   window.addEventListener('load',()=>requestAnimationFrame(offerExample),{once:true});
  }
  a.focus({preventScroll:true});
 }
 host?.addEventListener('webglcontextlost',fallback,true);
 try{await import(modulePath)}catch(error){
  if(!/webgl|context/i.test(String(error))&&document.getElementById('failure')?.hidden!==false)throw error;
  fallback();
 }
}
