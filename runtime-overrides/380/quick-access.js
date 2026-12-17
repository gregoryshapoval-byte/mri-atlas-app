// MRIAtlas 1.5. Only configuration supplied by the area module provides navigation targets.
const pinIcon=['#ffd184','M14 3l7 7-3 1-4 5v4L4 10h4l5-4ZM9 15l-6 6'];
const groupIcon=['#8ce0d4','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'];
const activePanels=new WeakMap();

function loadPreferences(storageKey,groups,photos,sizes,capacity,initial){
 const fallback=[...groups.keys()].slice(0,capacity);
 let data;
 try{data=JSON.parse(localStorage.getItem(storageKey))}catch{}
 const order=new Set();
 if(Array.isArray(data?.order)){
  for(const key of data.order)if(groups.has(key)||photos.has(key))order.add(key);
 }
 // Keep valid pins when a route disappears in a later release.
 for(const key of fallback)order.add(key);
 return {order:[...order].slice(0,capacity),size:sizes.includes(data?.size)?data.size:initial,closed:data?.closed===true};
}
function icon([color,path]=groupIcon){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const line=document.createElementNS(svg.namespaceURI,'path');
 line.setAttribute('d',path);svg.style.color=color;line.style.stroke=color;svg.append(line);
 for(const [k,v] of Object.entries({viewBox:'0 0 24 24',width:21,height:21,fill:'none',stroke:color,'stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))svg.setAttribute(k,v);
 return svg;
}
function el(tag,text,cls){
 const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;
}
function btn(text,action,cls){
 const b=el('button',text,cls);b.type='button';b.onclick=action;return b;
}
function styles(){
 if(document.getElementById('atlasQuickStyles'))return;
 const s=el('style');s.id='atlasQuickStyles';
 s.textContent=`
 .atlasQuick{display:block;grid-column:1/-1;min-width:0;width:100%;margin:0 0 3px}
 .atlasQuick .qGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
 .atlasQuick .qGrid[hidden]{display:none}
 .atlasQuick .qHead,.qSheet .qHead{display:flex;align-items:center;justify-content:space-between;gap:6px}
 .atlasQuick .qHead button,.qSheet button,.atlasQuick .qGrid>*{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:0;min-height:44px;padding:5px;gap:4px;color:#e5f1f7;background:#162e3b;border:1px solid #345464;border-radius:11px;font:600 14px/1.2 system-ui;cursor:pointer;touch-action:manipulation}
 .atlasQuick .qHead button{background:none;border:0;color:#90dfd4;padding:3px;font-size:13px}
 .atlasQuick .qHead button:first-child{color:#e0eaf1;font-size:15px}
 .atlasQuick .qGrid>*{position:relative;flex-direction:column;height:auto;min-height:67px;gap:3px;text-decoration:none;text-align:center;font-size:clamp(12px,3.4vw,14px);overflow-wrap:anywhere;text-wrap:balance;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
 .atlasQuick .qGrid>*:active,.qSheet button:active,.qSheet a:active{background:#235461}
 .atlasQuick .qGrid a svg{height:16px}
 dialog.qSheet{box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;width:min(96vw,540px);max-width:96vw;max-height:90vh;max-height:90dvh;border:1px solid #416478;border-radius:17px;background:#0e1c28;color:#edf5f9;overflow:auto;overscroll-behavior:contain;font:14px/1.4 system-ui}
 dialog.qSheet.qGuide{width:min(100vw,640px);max-width:100vw;height:100vh;height:100dvh;max-height:100%;border:0;border-radius:0}
 .qSheet .qTopics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 .qSheet .qTopics button{overflow-wrap:anywhere;min-width:0;align-items:flex-start;flex-direction:column;text-align:left;padding:12px;min-height:96px;border-top:3px solid var(--tone)}
 .qSheet .qTopics small{font-weight:400;color:#bed3df}
 .qSheet.qGuide .qTool{min-height:58px;font-size:16px;gap:8px}
 .qSheet .qBadge{color:#ffda99;font-size:12px;margin-left:auto}
 .qSheet::backdrop{background:#020a11bf}
 .qSheet .qHead{position:sticky;top:0;background:#102330;border-bottom:1px solid #345464;z-index:1;padding:8px 11px}
 .qSheet .qHead strong{font-size:16px;overflow-wrap:anywhere}
 .qSheet .qHead button{flex:none;width:44px;font-size:22px}
 .qSheet .qBody{padding:10px;display:grid;gap:8px}
 .qSheet .qTool{display:flex;align-items:center;justify-content:space-between;min-height:44px;background:#1a3b46;border:1px solid #447782;border-radius:10px;padding-inline:12px;color:#a6f1e4;font-weight:600;text-decoration:none}
 .qSheet .qTool::after{content:"→"}
 .qSheet .qRow{display:flex;align-items:center;gap:4px;min-width:0;border:1px solid #2c4658;border-radius:12px;background:#142835;padding:4px}
 .qSheet .qRow a{display:flex;flex:1;align-items:center;gap:9px;min-width:0;padding:0;background:none;color:#eef6fa;text-decoration:none;font-weight:600;line-height:1.25;overflow-wrap:anywhere}
 .qSheet .qRow.qNormal{border-color:#326b69;background:#102e34}
 .qSheet .qNormal small{color:#93e5d3}
 .qSheet .qRow.qLast{box-shadow:inset 3px 0 #7ae9d2}
 .qSheet .qRow small,.qSheet .qNote{display:block;color:#adc5d4;font:400 13px/1.35 system-ui}
 .qSheet small{margin-top:4px}
 .qSheet .qPhoto{position:relative;flex:none;width:clamp(65px,21vw,94px);aspect-ratio:1;overflow:hidden;background:black;border-radius:8px}
 .qSheet .qPhoto img{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;padding:0;margin:0;border:0;border-radius:0}
 .qSheet .qRow button{flex:none;width:44px;background:none;border:none}
 .qSheet .qRow button[aria-pressed=false] svg path{stroke:#91afbe!important}
 .qSheet button[aria-pressed=true]{color:#94f1db;background:#20494c;border-color:#58c7b4}
 .qSheet .qRow .qName{flex:1;text-align:left;justify-content:flex-start;color:#e1f3f6;width:auto;overflow-wrap:anywhere}
 .qSheet .qSizes{display:flex;gap:6px}
 .qSheet .qSizes button{flex:1}
 .qSheet button:disabled{opacity:.3;cursor:default}
 .qSheet .qBody>button{justify-content:flex-start;gap:10px;padding:9px;text-align:left}
 @media(min-width:740px){.atlasQuick .qGrid{grid-template-columns:repeat(6,minmax(0,1fr))}}
 `;
 document.head.append(s);
}

// A group has a stable key, title, optional head/icon/note and arrays of normal and clinical entries.
// Each entry provides title, caption, url, file and an optional [width,height,left,top] in preview units.
function findingTopics(group,routes){
 const available=new Set(group.items.map(r=>r.url)),topics=[];
 function add(title,rows,color,hint){
  if(rows.length)topics.push({title,rows,color,hint:hint||rows.length+' '+(rows.length===1?'пример':rows.length<5?'примера':'примеров')});
 }
 add('Норма на МРТ',(group.normal||[]).map(r=>r.url),'#83decb','Анатомические ориентиры');
 const colors=['#8fc5ff','#ffcd88','#dfadef','#ffa899','#8ed8de'];
 for(const [i,[title,...urls]] of routes.entries()){
  add(title,urls.filter(url=>available.delete(url)),colors[i%colors.length]);
 }
 add('Другие примеры',[...available],'#b4c8db');
 return topics;
}

export function mountQuickAccess(host,{area,id=area+'Start',groups:input,routes,defaultSize,heading='По находке'}){
 const groups=new Map(),photos=new Map();
 for(const group of input){
  const {key,title,head=title,normal=[],items=[]}=group;
  if(!key||!title||groups.has(key))continue;
  const rows=[...normal.map(row=>({...row,normal:true})),...items].filter(r=>r?.title&&r.url&&r.file);
  if(!rows.length&&!group.links?.length)continue;
  const topics=group.topics||(routes?.[key]&&findingTopics(group,routes[key]));
  groups.set(key,{...group,head,rows,topics});
  for(const row of rows)if(!photos.has(row.url))photos.set(row.url,row);
 }
 activePanels.get(host)?.destroy();
 if(!area||!groups.size)return;
 const capacity=Math.min(12,groups.size);
 const sizes=[6,9,12].filter(n=>n<=capacity);
 if(!sizes.length)sizes.push(capacity);
 const initial=sizes.includes(defaultSize)?defaultSize:sizes[sizes.length-1];
 const storageKey='atlas.'+area+'.findings.v1';
 const positionKey=storageKey+'.position';
 const defaults=()=>({order:[...groups.keys()].slice(0,capacity),size:initial,closed:false});
 let prefs=loadPreferences(storageKey,groups,photos,sizes,capacity,initial);
 styles();
 const nav=el('nav'),head=el('div','','qHead'),grid=el('div','','qGrid'),status=el('small');
 nav.id=id;nav.className='atlasQuick';nav.setAttribute('aria-label','Быстрый доступ по находке');
 status.setAttribute('role','status');
 const info=key=>groups.get(key)||photos.get(key);
 const fold=btn('',()=>{prefs.closed=!prefs.closed;save()});
 head.append(fold,btn('Настроить',()=>settings()));
 nav.append(head,grid,status);host.prepend(nav);
 function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(prefs));status.textContent=''}
  catch{status.textContent='Настройки доступны только до обновления страницы.'}
  draw();
 }
 function setSlot(index,key){
  const old=prefs.order.indexOf(key);
  if(old>=0)prefs.order[old]=prefs.order[index];
  prefs.order[index]=key;save();
 }
 const dlg=el('dialog','','qSheet');
 const titleId=id+'Title';
 dlg.setAttribute('aria-labelledby',titleId);
 dlg.addEventListener('close',()=>{if(!dlg.open){dlg.remove();dlg.replaceChildren()}});
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 function sheet(title,back){
  dlg.classList.remove('qGuide');
  const bar=el('div','','qHead'),name=el('strong',title),body=el('div','','qBody');
  name.id=titleId;
  const close=btn('×',()=>dlg.close());close.setAttribute('aria-label','Закрыть');
  if(back){const b=btn('‹',back);b.setAttribute('aria-label','Назад');bar.append(b)}
  bar.append(name,close);dlg.replaceChildren(bar,body);
  if(!dlg.open){document.body.append(dlg);dlg.showModal()}
  dlg.scrollTop=0;return body;
 }
 function chooseSlot(key,groupKey){
  const top=dlg.scrollTop;
  const body=sheet('Куда закрепить?',()=>cards(groupKey,top,key));
  body.append(el('div','Снимок откроется одним нажатием. Выберите кнопку для замены.','qNote'));
  prefs.order.slice(0,prefs.size).forEach((item,i)=>{
   body.append(btn((i+1)+' · '+info(item).title,()=>{setSlot(i,key);dlg.close()}));
  });
 }
 function replace(index,fromSettings){
  const body=sheet('Заменить · '+info(prefs.order[index]).title,fromSettings?()=>settings(index):null);
  body.append(el('div','Если раздел уже на панели, кнопки поменяются местами. Чтобы закрепить снимок, нажмите на булавку у примера.','qNote'));
  for(const [key,g] of groups){
   const b=btn(g.head,()=>{setSlot(index,key);if(fromSettings)settings(index);else dlg.close()});
   b.prepend(icon(g.icon));b.setAttribute('aria-pressed',String(prefs.order[index]===key));body.append(b);
  }
 }
 function settings(focus){
  const body=sheet('Быстрый доступ'),sizeRow=el('div','','qSizes');
  if(sizes.length>1)body.append(el('div','Количество кнопок','qNote'),sizeRow);
  for(const n of sizes){
   const b=btn(String(n),()=>{prefs.size=n;save();settings()});
   b.setAttribute('aria-pressed',String(n===prefs.size));sizeRow.append(b);
  }
  body.append(el('div','Нажмите название для замены или переместите кнопку стрелками. На главном экране можно удерживать кнопку для замены.','qNote'));
  prefs.order.slice(0,prefs.size).forEach((key,i)=>{
   const row=el('div','','qRow'),name=btn((i+1)+' · '+info(key).title,()=>replace(i,true),'qName');
   row.append(name);
   for(const step of [-1,1]){
    const b=btn(step<0?'↑':'↓',()=>{setSlot(i,prefs.order[i+step]);settings(i+step)});
    b.setAttribute('aria-label',(step<0?'Выше · ':'Ниже · ')+info(key).title);
    b.disabled=i+step<0||i+step>=prefs.size;row.append(b);
   }
   body.append(row);
  });
  body.append(btn('Вернуть стандартные '+initial+' кнопок',()=>{prefs=defaults();forget();save();dlg.close()}));
  if(focus!=null)body.querySelectorAll('.qName')[focus]?.scrollIntoView({block:'center'});
 }

 // The history entry restores a browser Back even if the WebView rebuilt the page.
 // Session state also covers the area's explicit header link from a clinical case.
 function remember(key,url){
  const state={key,url,top:dlg.scrollTop};
  try{history.replaceState({...history.state,[positionKey]:state},'')}catch{}
  try{sessionStorage.setItem(positionKey,JSON.stringify(state))}catch{}
 }
 function forget(){
  try{sessionStorage.removeItem(positionKey)}catch{}
  if(history.state?.[positionKey]){
   const next={...history.state};delete next[positionKey];
   try{history.replaceState(next,'')}catch{}
  }
 }
 function knownTarget(state){
  const group=groups.get(state?.key);
  return !!(group&&state.url&&(group.action?.url===state.url||group.links?.some(a=>a.url===state.url)||group.topics?.some(t=>t.links?.some(a=>a.url===state.url))||group.rows.some(row=>row.url===state.url)));
 }
 function restore(){
  let state=history.state?.[positionKey];
  if(!state)try{
   const candidate=JSON.parse(sessionStorage.getItem(positionKey));
   if(document.referrer&&knownTarget(candidate)&&
      new URL(document.referrer).pathname===new URL(candidate.url,location.href).pathname)state=candidate;
  }catch{}
  forget();
  if(!prefs.closed&&knownTarget(state)){
   cards(state.key,state.top,state.url);
  }
 }
 function cards(key,top=0,last,topic){
  const group=groups.get(key);
  const section=topic||group.topics?.find(t=>last&&(t.rows?.includes(last)||t.links?.some(a=>a.url===last)));
  const body=sheet(section?.title||group.head,section?()=>cards(key):null);
  if(group.topics)dlg.classList.add('qGuide');
  function jump({title,url}){
   const a=el('a',title,'qTool');a.href=url;
   a.onclick=()=>remember(key,url);body.append(a);
  }
  if(group.links?.length){
   dlg.classList.add('qGuide');
   group.links.forEach(jump);return;
  }
  if(group.topics&&!section){
   if(group.action)jump(group.action);
   const tiles=el('div','','qTopics');
   for(const t of group.topics){
    const b=btn(t.title,()=>cards(key,0,null,t));
    b.style.setProperty('--tone',t.color);b.append(el('small',t.hint));tiles.append(b);
   }
   body.append(tiles);return;
  }
  if(section)for(const a of section.links||[])jump(a);
  if(!section&&group.action){
   const {title,url}=group.action;
   const link=el('a',title,'qTool');
   link.href=url;
   link.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey)remember(key,url)};
   body.append(link);
  }
  if(group.note)body.append(el('div',group.note,'qNote'));
  for(const {title:label,caption,url,file,crop,normal,flipY,badge} of group.rows){
   if(section&&!section.rows?.includes(url))continue;
   const row=el('div','','qRow'),link=el('a'),photo=el('span','','qPhoto'),img=el('img'),desc=el('span',label);
   if(normal)row.classList.add('qNormal');
   if(last===url)row.classList.add('qLast');
   link.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey)remember(key,url)};
   link.href=url;img.alt='';img.decoding='async';img.src=file;
   if(crop){
    const [w,h,x,y]=crop;
    img.style.cssText='width:'+100*w+'%;height:'+100*h+'%;left:'+(-100*x)+'%;top:'+(-100*y)+'%';
   }
   if(flipY)photo.style.transform="scaleY(-1)";
   photo.append(img);desc.append(el('small',caption));link.append(photo,desc);if(badge)link.append(el('span',badge,'qBadge'));
   const pinned=prefs.order.slice(0,prefs.size).includes(url);
   const pin=btn('',()=>chooseSlot(url,key));pin.append(icon(pinIcon));
   pin.setAttribute('aria-label',(pinned?'Переместить':'Закрепить')+' · '+label);
   pin.setAttribute('aria-pressed',String(pinned));
   row.append(link,pin);body.append(row);
  }
  dlg.scrollTop=Number.isFinite(top)?top:0;
  const marked=body.querySelector('.qLast');
  if(marked){
   const r=marked.getBoundingClientRect(),box=dlg.getBoundingClientRect();
   if(r.top<box.top+65||r.bottom>box.bottom)dlg.scrollTop+=r.top-box.top-(box.height-r.height)/2;
  }
 }
 function draw(){
  fold.textContent=(prefs.closed?'▸ ':'▾ ')+heading;
  fold.setAttribute('aria-expanded',String(!prefs.closed));
  grid.hidden=prefs.closed;grid.replaceChildren();
  prefs.order.slice(0,prefs.size).forEach((key,i)=>{
   const g=info(key),direct=g.links?.length===1?g.links[0]:null,tile=el(g.url||direct?'a':'button');
   if(direct){tile.href=direct.url;tile.title=direct.title}else if(g.url){tile.href=g.url;tile.title=g.caption}else tile.type='button';
   tile.append(icon(g.url?pinIcon:g.icon),el('span',g.title));
   let timer,x,y,held=false;
   function stop(){clearTimeout(timer)}
   tile.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary)return;
    held=false;x=e.clientX;y=e.clientY;stop();
    timer=setTimeout(()=>{if(tile.isConnected){held=true;replace(i,false)}},540);
   };
   tile.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>9)stop()};
   tile.onpointerup=tile.onpointercancel=tile.onpointerleave=stop;
   tile.oncontextmenu=e=>e.preventDefault();
   tile.onclick=e=>{
    if(held){e.preventDefault();held=false;return}
    if(!g.url&&!direct)cards(key);
   };
   grid.append(tile);
  });
 }
 draw();
 const panel={nav,destroy(){
  if(dlg.open)dlg.close();
  dlg.remove();nav.remove();activePanels.delete(host);
 }};
 activePanels.set(host,panel);
 restore();
 return panel;
}
