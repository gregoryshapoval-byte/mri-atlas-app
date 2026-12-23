import {kneeFrameReport} from './knee-examples421.js';
// Coordinates within a published panel are fractions of its own width/height.
export function photo(button,frame,[cx,cy,zoom],toggle){
 const panel=button.firstElementChild,img=panel.firstElementChild;
 let full=false;
 function fit(){
  if(!img.naturalWidth)return;
  const [x,y,w,h]=frame.box||[0,0,img.naturalWidth,img.naturalHeight];
  const W=button.clientWidth,H=button.clientHeight;
  const k=Math.min(W/w,H/h)*(full?1:zoom);
  const position=(size,span,focus)=>span<size?(size-span)/2:Math.min(0,Math.max(size-span,size/2-focus*span));
  Object.assign(panel.style,{width:w*k+'px',height:h*k+'px',left:position(W,w*k,cx)+'px',top:position(H,h*k,cy)+'px'});
  Object.assign(img.style,{width:img.naturalWidth*k+'px',height:img.naturalHeight*k+'px',left:-x*k+'px',top:-y*k+'px'});
 }
 button.onclick=toggle.onclick=()=>{full=!full;toggle.textContent=full?'Приблизить':'Весь кадр';fit()};
 img.onload=fit;img.src=frame.file;img.alt=frame.note;
 const observer=new ResizeObserver(fit);observer.observe(button);
 return ()=>observer.disconnect();
}
export function plate(paths,labels){
 return `<svg viewBox="0 0 340 248" role="img" aria-label="${labels.map(l=>l[0]).join(', ')}">
 <g fill="#425e70" stroke="#829aaa" stroke-width="1.5">${paths}</g>
 ${labels.map(([label,x,y,a,b,color])=>`<path d="M${x} ${y} L${a} ${b}" stroke="${color}" stroke-width="1.4"/><circle cx="${x}" cy="${y}" r="3" fill="${color}" stroke="#0f2432"/><text x="${a}" y="${b<115?b-6:b+16}" font-size="13" text-anchor="${a<170?'start':'end'}" fill="${color}" font-weight="600">${label}</text>`).join('')}</svg>`;
}
export async function guide(data,number,entries,describe,options={}){
 const root=document.querySelector('#ligGuide'),q=s=>root.querySelector(s);
 const items=entries.map(([key,profiles])=>({...data.cases.find(c=>c.id===key),profiles}));
 root.innerHTML='<label>Сравнить с нормой<select></select></label><div class="lgRow"><button id="lgPrev">‹ Назад</button><span aria-live="polite"></span><button id="lgNext">Далее ›</button></div><div id="lgModel"></div><div id="lgPair"></div>';
 root.style.scrollMarginTop='64px';
 const select=q('select');
 items.forEach(c=>select.add(new Option(c.title,c.id)));
 if(options.profiles){
  for(const c of items){
   if(c.frames.length!==c.profiles.length)throw Error('Missing focus: '+c.id);
   const card=document.getElementById('case'+number+'-'+c.id);
   card?.querySelectorAll('figure[data-frame]').forEach(fig=>{
    const i=Number(fig.dataset.frame),btn=fig.querySelector('.imageButton');
    const [,x,y,z]=c.profiles[i];
    const panel=btn.firstElementChild;
    panel.style.transformOrigin=(x*100)+'% '+(y*100)+'%';
    btn.style.overflow='hidden';
    const toggle=document.createElement('button');
    toggle.type='button';
    function zoom(active){
     panel.style.transform=active?'scale('+z+')':'none';
     toggle.textContent=active?'Весь кадр':'Приблизить';
    }
    toggle.onclick=()=>zoom(toggle.textContent==='Приблизить');
    zoom(true);btn.after(toggle);
   });
  }
 }
 const {series}=await fetch('knee-mri-data.json').then(r=>r.json());
 const canvas=document.createElement('canvas'),gl=canvas.getContext('webgl2');
 gl?.getExtension('WEBGL_lose_context')?.loseContext();
 const firstURL=new URL(location.href),params=firstURL.searchParams;
 const key=params.get('guide')||params.get('case'+number)||(number===325&&params.get('case271'))||
  (firstURL.hash.startsWith('#case'+number+'-')?firstURL.hash.slice(9):'');
 const zone={323:'cruciate',324:'collateral',325:'subchondral',326:'cartilage'}[number];
 let clear=[],index=0,offset=0,initial=true;
 function save(c){
  const u=new URL(location.href);
  u.searchParams.delete('case'+number);
  u.searchParams.set('guide',c.id);u.searchParams.set('frame',index);u.hash='ligGuide';
  history.replaceState(history.state,'',u);
 }
 function load(){
  const c=items[select.selectedIndex],info=describe(c);
  index=offset=0;
  if(initial&&key===c.id){
   const requested=Number(firstURL.searchParams.get('frame'));
   if(Number.isInteger(requested)&&c.frames[requested])index=requested;
  }
  q('.lgRow span').textContent=(select.selectedIndex+1)+' / '+items.length;
  if(options.model){options.model(q('#lgModel'),c,!!gl);draw();return}
  const href='ligaments-model.html?ligament='+info.model+'&state='+(info.state||'normal')+'&view='+info.view+(info.proximal?'&level=proximal':'');
  q('#lgModel').innerHTML=info.model?`<div class="lgRow"><b>3D · ${info.state==='partial'?'частичный разрыв':info.state==='complete'?'полный разрыв':'норма'}</b><a href="${href}">Развернуть</a></div>
  ${gl?`<iframe title="Объёмная схема связки" src="${href}&preview=1"></iframe>`:'Для вращения модели нужен WebGL 2.'}<small>${info.name} · условная схема, уровень дефекта может отличаться от снимка.</small>`:'';
  draw();
 }
 function draw(){
  clear.forEach(fn=>fn());
  const c=items[select.selectedIndex],info=describe(c),f=c.frames[index];
  if(!initial)save(c);
  initial=false;
  root.dataset.variant=c.id;root.dataset.frame=index;
  const exact=kneeFrameReport(zone+'-'+c.id,f);
  root.report23=exact?{...exact,title:c.title+' · '+f.label}:null;
  const [n,x,y,z]=c.profiles[index],num=n+offset;
  const t1=options.profiles&&/T1/.test(f.label);
  const s=series.find(t=>t.id.endsWith(t1?'_':'_dp')&&t.frames.some(a=>a.sourceFrame===n));
  const normal=s.frames.find(a=>a.sourceFrame===num);
  const block=(cls,title)=>`<div class="lgRow"><b class="${cls}">${title}</b><button id="${cls}Fit">Весь кадр</button></div><button class="lgPhoto" id="${cls}"><span><img></span></button>`;
  const report=data.reports[c.report];
  q('#lgPair').innerHTML=`${block('lgNorm','Норма · '+s.plane.toLowerCase()+' срез')}
  <div class="lgRow"><button id="lgMinus" aria-label="Предыдущий срез нормы">−</button><a href="knee-mri.html?series=${s.id}&frame=${num}">${t1?'T1':'PD-SPIR'} · № ${num}</a><button id="lgPlus" aria-label="Следующий срез нормы">+</button></div>
  <small>${info.normal}</small>
  ${block('lgCase',c.id==='arcuate-uncertain'?'Зона оценки':'Пример · '+(index+1)+' из '+c.frames.length)}
  <button type="button" class="lgReport23" style="min-height:44px;width:100%">Описание и заключение</button>
  <small>${f.label} · ${f.note} ${f.context||''}</small>
  ${c.frames.length>1?`<div class="lgRow" style="flex-wrap:wrap" role="group" aria-label="Панели примера">${c.frames.map((_,i)=>`<button data-panel="${i}" aria-pressed="${index===i}">${i+1}</button>`).join('')}</div>`:''}
  <small>Разные исследования. Сторона, масштаб и контраст могут различаться. Пример не привязан к 1,5 Т. ${c.context}</small>
  <h3>${c.title}</h3>${info.scheme}
  <p><b>Отличие от нормы.</b> ${c.sign} ${info.diff}</p>
  <div class="lgTip"><b>1,5 Т · PD FS, 3 мм</b><p>${info.tip}</p>Ловушка — ${c.trap}</div>
  ${info.extra}
  ${report&&!exact?`<details><summary>${info.conclusion?'Описание и заключение':'Пример описания'}</summary><p>${info.report||report[1]}</p>${info.conclusion?'<p><b>Пример заключения.</b> '+info.conclusion+'</p><small>Учебная формулировка для соответствующей картины. Размеры уточните по своей серии.</small>':''}</details>`:''}
  <div class="lgRow"><a id="lgOriginal" href="#case${number}-${c.id}">Исходная карточка</a><button type="button" id="lgExamples">Примеры раздела</button></div>
  <small><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC7571514/">Chien и соавт. · МРТ колена</a> · ${info.source}</small>`;
  const show=async e=>{
   const opener=e.currentTarget;
   const {openForms}=await import('./report-forms18.js');
   if(root.report23)openForms([root.report23],opener,root.report23.id);
   else document.getElementById('formLink18')?.click();
  };
  q('.lgReport23').onclick=show;
  q('#lgExamples').onclick=async e=>{
   const opener=e.currentTarget;
   const {openForms,pageExamples}=await import('./report-forms18.js');
   openForms(pageExamples(location.pathname.split('/').pop().split('.')[0]),opener);
  };
  q('#lgOriginal').textContent='Все панели и источники';
  q('#lgOriginal').onclick=()=>{
   document.querySelector('#reset'+number)?.click();
   const archive=document.querySelector('#case'+number+'-'+c.id+' > details');
   if(archive)archive.open=true;
  };
  const focus=options.focus?options.focus(n,c,index):n<51?[info.medial ? .71 : .29,.53,1.9]:n<83?[n<60 ? .59 : .51,.58,2]:[number===323 ? .5 : info.medial ? .70 : .30,.58,1.95];
  clear=[photo(q('#lgNorm'),{file:normal.src,note:info.normal},focus,q('#lgNormFit')),photo(q('#lgCase'),f,[x,y,z],q('#lgCaseFit'))];
  for(const d of [-1,1]){
   const btn=q(d<0?'#lgMinus':'#lgPlus');
   btn.disabled=!s.frames.some(a=>a.sourceFrame===num+d)||Math.abs(offset+d)>3;
   btn.onclick=()=>{offset+=d;draw()};
  }
  root.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>{index=Number(b.dataset.panel);offset=0;draw()});
 }
 const linked=items.some(c=>c.id===key);
 if(linked)select.value=key;
 // The archive keeps its search and series filters. Each result opens the same viewer.
 for(const item of items){
  const card=document.getElementById('case'+number+'-'+item.id);
  if(!card)continue;
  const archive=document.createElement('details'),summary=document.createElement('summary');
  summary.textContent='Все исходные панели и подписи';
  summary.style.cssText='padding:12px 0;color:#a6e9db;cursor:pointer';
  archive.append(summary,...card.children);
  const jump=document.createElement('button');
  jump.type='button';jump.textContent=item.title+' ›';
  jump.style.cssText='width:100%;text-align:left;padding:8px;min-height:44px;font:600 16px system-ui;color:#dcedfa;background:#172e3e;border:1px solid #375367;border-radius:9px';
  jump.onclick=()=>{
   select.value=item.id;
   const panel=card.querySelector('figure[data-frame]:not([hidden])');
   load();if(panel&&+panel.dataset.frame)q('[data-panel="'+panel.dataset.frame+'"]')?.click();
   root.scrollIntoView({block:'start'});
  };
  card.append(jump,archive);
 }
 select.onchange=load;
 for(const d of [-1,1])q(d<0?'#lgPrev':'#lgNext').onclick=()=>{select.selectedIndex=(select.selectedIndex+d+items.length)%items.length;load()};
 load();
 if(linked&&(!location.hash||location.hash==='#ligGuide'||location.hash.startsWith('#case'+number+'-'))){
  save(items[select.selectedIndex]);
  requestAnimationFrame(()=>root.scrollIntoView({block:'start'}));
 }
}
