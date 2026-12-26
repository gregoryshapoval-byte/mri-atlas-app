// Local atlas navigation only. Never persist free text, report drafts or calculator values.
const recentKey='atlas-work-five-v1',returnKey='atlas-work-return-v1';
const one=(s,root=document)=>root.querySelector(s);
const all=(s,root=document)=>[...root.querySelectorAll(s)];
const visible=n=>!!n?.getClientRects().length;
const first=s=>all(s).find(visible);
const create=(tag,label)=>{const n=document.createElement(tag);if(label)n.textContent=label;return n};
const read=k=>{try{return JSON.parse(sessionStorage.getItem(k))}catch{return null}};
const write=(k,v)=>{try{sessionStorage.setItem(k,JSON.stringify(v))}catch{}};
const current=()=>location.pathname.split('/').pop()+location.search+location.hash;
const valid=url=>typeof url==='string'&&/^[a-z0-9-]+\.html(?:[?#].*)?$/.test(url);
const items=()=>{const entries=read(recentKey);return Array.isArray(entries)?entries.filter(e=>valid(e?.url)&&typeof e.title==='string').slice(0,5):[]};
const groupPicks=['#ankle-topic','#elbow-group','#wrist-group','#condition306','#caseGroup','#vag10-group','#ls4-group'];
const casePicks=['#ankle-case','#elbow-case','#wrist-case','#case306','#caseSelect','#caseSelect270','#topic',
 '#ls4-case','#myomaCase','#adenoCase','#ec-case-select','#cc9-select','#vag10-select','#ovCaseSelect',
 '#presacralCaseSelect','.pcOptions select','#categoryPicker .u9pick','.p10-select','.f12-card select','#postScenarioSelect'];
const toggles='.kTools button,.bTools button,.hepBar button,.tfcc-gallery-bar button,.ec8-controls button,#adenoPager button,#myomaPager button,.shoulder-focus-toggle,button#full';
const route=()=>location.pathname.split('/').pop();
function value(s){const el=one(s);return el?.selectedOptions?.length?el.value:null}
function reference(){
 const knee=first('#kReader[open] #kTitle');
 const article=all('.bCase').filter(visible).find(n=>n.getBoundingClientRect().bottom>100);
 const pick=casePicks.map(s=>one(s)).find(n=>n?.selectedOptions?.length);
 const label=knee||article?.querySelector('h2,h3')||first('.pcHead strong,.fcStrip strong,.shPick summary,.wPick summary,.hepCard h2')||pick?.selectedOptions[0]||first('main h1,h1');
 const title=label?.textContent.trim().replace(/\s+/g,' ').slice(0,115);
 if(!title)return;
 let url=current();
 if(knee?.dataset.id)url=route()+location.search+'#case='+knee.dataset.id;
 if(article?.id)url=url.split('#')[0]+'#'+encodeURIComponent(article.id);
 const area=document.title.split(' · ')[0].slice(0,60);
 return {id:route()+'|'+(knee?.dataset.id||article?.id||title),title,area,url};
}
function remember(){
 if(!first('atlas-ab,.pcStrip,.fcStrip,#kReader[open] #kTitle,.shBar,.wBar')||one('#viewers'))return;
 const entry=reference();if(!entry||!valid(entry.url))return;
 const list=items();
 if(list[0]?.id===entry.id&&list[0].url===entry.url)return;
 write(recentKey,[entry,...list.filter(x=>x.id!==entry.id)].slice(0,5));
}
function historyButton(parent){
 const host=create('atlas-recent'),root=host.attachShadow({mode:'open'});
 const btn=create('button'),dlg=create('dialog'),head=create('div'),list=create('div'),exit=create('button','Закрыть');
 const regional=location.pathname.endsWith('/region.html')&&['brain','orbits','shoulder','wrist','foot','knee','breast','female-pelvis','male-pelvis'].includes(new URLSearchParams(location.search).get('area'));
 btn.type=exit.type='button';btn.title=regional?'Последние случаи во всех областях':'Последние патологии';btn.setAttribute('aria-label',btn.title);
 btn.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" aria-hidden="true"><path d="M3 5v5h5M3 10a9 9 0 1 1 2 8M12 7v5l3 2"/></svg>';
 dlg.setAttribute('aria-label',btn.title);head.append(create('strong',btn.title),exit);dlg.append(head,list);
 root.append(create('style',`
 :host{display:inline-flex;flex:0 0 auto;align-self:center;vertical-align:middle;font:14px/1.35 system-ui}
 button,a{border:1px solid #395769;background:#152d3e;color:#a1e9dd;border-radius:10px;cursor:pointer;font:inherit;padding:7px}
 button{display:grid;place-items:center;min-width:${regional?44:38}px;min-height:${regional?44:38}px}
 dialog{color:#e7f4fa;background:#0b1824;border:1px solid #416578;border-radius:16px;width:min(85vw,420px);margin:auto;padding:13px;max-height:80dvh}
 dialog::backdrop{background:#03090ed9}dialog>div:first-child{display:flex;align-items:center;justify-content:space-between}
 a{display:block;text-decoration:none;margin-top:7px;overflow-wrap:anywhere;font-weight:600;padding:10px}
 small{display:block;color:#bbccdb;font-weight:400}
 `),btn,dlg);
 btn.onclick=()=>{
  list.replaceChildren();const entries=items();
  for(const item of entries){
   const a=create('a',item.title);a.href=item.url;
   if(item.area&&item.area!==item.title)a.append(create('small',item.area));
   a.onclick=()=>{write(returnKey,item.url);dlg.close()};
   list.append(a);
  }
  if(entries.length){
   const clear=create('button','Очистить список');clear.type='button';clear.style.marginTop='12px';
   clear.onclick=()=>{write(recentKey,[]);dlg.close()};
   list.append(clear);
  }
  if(!entries.length)list.append(create('p','Здесь появятся пять последних клинических случаев.'));
  dlg.showModal();
 };
 exit.onclick=()=>dlg.close();
 host.addEventListener('click',e=>e.stopPropagation());
 parent.append(host);
}
function positionKey(url){
 const u=new URL(url,location.href);
 if(/^#(?:neuro306|cases|real338|realCase)$/.test(u.hash))u.hash='';
 u.searchParams.sort();
 return 'atlas-case-view-1:'+u.pathname+u.search+u.hash;
}
function save(){
 remember();
 if(!first('atlas-ab,.pcStrip,.fcStrip,#kReader[open],.shBar,.wBar')||one('#viewers'))return;
 const entry=reference();if(!entry)return;
 const ids=[...groupPicks,...casePicks,'#frame','#wrist-case-photos select'];
 const choices=ids.filter(s=>value(s)!==null).map(s=>[s,value(s)]);
 const full=all(toggles).map(n=>n.textContent.trim());
 const shot=first('#photos274>figure')?.id;
 const data={choices,full,shot,collapsed:all('[data-choice15]').map(group=>one(casePicks.join(','),group)?.id).filter(Boolean),scroll:scrollY,body:one('#kReader[open] .kBody')?.scrollTop,
  expanded:all('.review13').map(n=>n.getAttribute('aria-expanded')==='true'),kReview:one('.kReview')?.open};
 try{history.replaceState({...history.state,atlasCase:{url:current(),data}},'')}catch{}
 write(positionKey(entry.url),data);
 if(entry.url!==current()&&!one('#kReader[open]'))write(positionKey(current()),data);
}
function restore(data,dest){
 // A newer deep link can arrive between pageshow and the first animation frame.
 if(current()!==dest||!Array.isArray(data?.choices))return;
 for(const [s,v] of data.choices){
  if(![...groupPicks,...casePicks,'#frame','#wrist-case-photos select'].includes(s))continue;
  const n=one(s);
  if(n?.options&&n.value!==v&&[...n.options].some(o=>o.value===v)){
   n.value=v;n.dispatchEvent(new Event('change',{bubbles:true}));
  }
 }
 for(const id of data.collapsed||[]){const n=document.getElementById(id);if(n)fold(n)}
 if(/^shot-\d+$/.test(data.shot))one('#photos274')?.dispatchEvent(new CustomEvent('ankle-frame',{detail:Number(data.shot.slice(5))}));
 all('.review13').forEach((n,i)=>{if(data.expanded?.[i]&&n.getAttribute('aria-expanded')==='false')n.click()});
 const review=one('.kReview');if(review&&data.kReview)review.open=true;
 all(toggles).forEach((n,i)=>{
  if(n.textContent.trim()==='Весь кадр'&&/прицел|област|приблиз|фокус|фрагмент|увелич|деталь/i.test(data.full?.[i]||''))n.click();
 });
 requestAnimationFrame(()=>{
  if(current()!==dest)return;
  if(Number.isFinite(data.scroll))window.scrollTo({top:data.scroll,behavior:'instant'});
  const body=one('#kReader[open] .kBody');if(body&&Number.isFinite(data.body))body.scrollTop=data.body;
 });
}
function fold(el){
 if(!el?.matches(casePicks.join(',')+',#compare274 button,.u9pick,.f12-grid button,#cyst-buttons button'))return;
 const toggle=one('.intro14[aria-expanded=true]');
 if(toggle)toggle.click();
 const group=el.closest('.a274-chooser,.elbow-chooser,.neuro-view-controls,#caseChoices,.liver-case-filters')||
  (el.closest('#compare274')&&one('.a274-chooser'));
 if(group&&!group.closest('[data-intro14]')){
  let bar=group.previousElementSibling;
  if(!bar?.matches('.choice15')){
   bar=create('button');bar.type='button';bar.className='choice15';group.before(bar);
   bar.onclick=()=>{
    const show=group.hasAttribute('data-choice15');
    group.toggleAttribute('data-choice15',!show);bar.setAttribute('aria-expanded',String(show));
    if(show)one('select',group)?.focus({preventScroll:true});
   };
  }
  bar.textContent=(one(casePicks.join(','),group)?.selectedOptions?.[0]?.textContent||'Выбор случая').trim()+' ▾';
  bar.setAttribute('aria-expanded','false');group.setAttribute('data-choice15','');
 }
 const brief=first('.pcStrip,.fcStrip,.hepBrief,.brainBrief,#clinicalBrief,.wBrief,.shBrief');
 if(brief&&brief.getBoundingClientRect().top<0)brief.scrollIntoView({block:'start',behavior:'instant'});
}
export function installWork(){
 const dest=current(),back=read(returnKey),kind=performance.getEntriesByType('navigation')[0]?.type;
 const fromAtlas=/\/(brain|[\w-]+-mri|[\w-]+-ct)\.html/.test(document.referrer);
 const record=history.state?.atlasCase;
 const saved=['back_forward','reload'].includes(kind)&&record?.url===dest?record.data:(back===dest||fromAtlas||kind==='back_forward'||kind==='reload')?read(positionKey(dest)):null;
 if(back)write(returnKey,null);
 document.head.append(create('style',`
 [data-choice15]{display:none!important}
 body button.choice15{display:block;box-sizing:border-box;min-width:0;width:100%;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;grid-column:1/-1;background:#152d3e;color:#a1e9dd;border:1px solid #395769;font:600 14px system-ui;min-height:42px;border-radius:10px;margin:4px 0}
 .choice15:has(+.a274-chooser){min-height:36px;margin:1px 0}
 #clinicalKeys:has(>button:nth-child(5)):not(:has(>button:nth-child(6))){grid-template-columns:1fr 1fr 1.12fr 1.28fr .93fr}
 body #clinicalKeys:has(>button:nth-child(5)) button{padding-inline:1px;font-size:clamp(10px,3vw,14px)}
 :is(.kTools,.bTools,.hepBar,.a274-pager,.primary4-paging,.post7-paging,.rectal6-page,.ec8-controls,.tfcc-gallery-bar){align-items:center}
 .kTools span,.hepSeries{display:block;min-height:2.6em;line-height:1.3;overflow-wrap:anywhere}
 .kTools span{max-height:3.9em;overflow:auto}
 .kHead h2{min-width:0;overflow-wrap:anywhere}
 body>header:has(atlas-recent)>:not(atlas-recent){min-width:0;overflow-wrap:anywhere}
 `));
 let loaded=false;
 function check(){
  const panel=one('#kReader[open] .kHead')||one('.viewerTop')||one('body>header')||one('.atlasTools251');
  if(panel&&!one('atlas-recent',panel))historyButton(panel);
  else if(!panel&&!one('atlas-recent')&&one('main h1,h1')){
   const title=one('main h1,h1');
   const holder=create('span');holder.style.cssText='float:right;margin-inline-start:4px';
   title.before(holder);historyButton(holder);
  }
  if(!loaded&&first('atlas-ab,.pcStrip,.fcStrip,#kReader[open],.shBar,.wBar')&&!one('#viewers')){
   loaded=true;
   requestAnimationFrame(()=>{if(saved)restore(saved,dest);remember()});
  }
 }
 document.addEventListener('change',e=>requestAnimationFrame(()=>{fold(e.target);remember()}),true);
 document.addEventListener('click',e=>{
  if(e.target.closest('atlas-recent'))return;
  const button=e.target.closest('button');
  if(button?.matches('.elbow-back')){
   one('.intro14[aria-expanded=false]')?.click();
   one('.choice15[aria-expanded=false]')?.click();
  }
  const pager=button?.closest('.kTools,.hepBar,.bTools,.a274-pager,.ec8-controls,.tfcc-gallery-bar,.primary4-paging,.post7-paging,.rectal6-page,#adenoPager,#myomaPager');
  const y=pager?.getBoundingClientRect().top;
  requestAnimationFrame(()=>{
   if(pager?.isConnected&&/^(‹|›|←|→)$/.test(button.textContent.trim())){
    const diff=pager.getBoundingClientRect().top-y;
    if(Math.abs(diff)>1&&Math.abs(diff)<innerHeight/2)window.scrollBy({top:diff,behavior:'instant'});
   }
   if(button?.matches('#compare274 button,.f12-grid button,#cyst-buttons button'))fold(button);
   check();remember();
  });
 },true);
 document.addEventListener('click',e=>{if(e.target.closest?.('a[href]'))save()},true);
 window.addEventListener('pagehide',save);
 window.addEventListener('pageshow',check);
 window.addEventListener('hashchange',()=>requestAnimationFrame(()=>{check();remember()}));
 check();return check;
}
