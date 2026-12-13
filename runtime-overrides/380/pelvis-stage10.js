import {pelvicCase} from './pelvis-console.js';
import {extras12b} from './pelvis-stage12b-data.js';
import {reports,scrotalTopics,presacralTopics,spaceMap,normalLink} from './pelvis-stage10-data.js';
import {setMalePelvisBreadcrumbs} from './male-pelvis-navigation.js';
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
const add=(host,tag,text,cls)=>host.appendChild(el(tag,text,cls));
const button=(text,action)=>{const b=el('button',text);b.type='button';b.onclick=action;return b};
const link=(text,url)=>{const a=el('a',text);a.href=url;return a};
const params=()=>new URLSearchParams(location.search);
export function boundedFrame(input,length){const n=Number(input);return Math.min(Math.max(0,length-1),Math.max(0,Number.isFinite(n)?Math.trunc(n):0));}
export function putState(key,id,frame,hash){const u=new URL(location.href);u.searchParams.set(key,id);u.searchParams.set('frame',String(frame));if(hash)u.hash=hash;history.replaceState(null,'',u);}
export function normalLinks(host,family,page,id,frame){
 const row=add(host,'div',null,'p10-links');
 const female=page==='spaces'?(document.getElementById('sex')?.value||params().get('sex262'))==='female':params().get('pelvisOrigin')==='female';
 if(female&&family!=='testis'){row.append(link('Нормальная анатомия женского таза','female-pelvis-mri.html'));return row;}
 ['AX · аксиальная','SAG · сагиттальная','COR · корональная'].forEach((p,i)=>row.append(link(p,normalLink(family,page,id,frame,i,'male'))));return row;
}
export function report(host,body){if(!body)return;add(host,'h3','Условный пример описания и заключения');add(host,'p','Учебный текст, не отчёт по опубликованному пациенту. Размеры, сторону, серии и распространение указывайте по фактическому исследованию.','p10-note');add(host,'p','Описание: '+body[0]+'\n\nЗаключение: '+body[1],'p10-report');}
export function slideFigures(host,figures,start,changed){
 if(!figures.length)return;
 const first=figures[0],wrap=el('div',null,'p10-viewer');first.before(wrap);
 const stage=add(wrap,'div',null,'p10-stage');const bar=add(wrap,'div',null,'p10-controls');const prev=button('‹ Назад',()=>show(i-1));bar.append(prev);const count=add(bar,'output');const next=button('Далее ›',()=>show(i+1));bar.append(next);
 const caption=add(wrap,'div',null,'p10-caption');caption.setAttribute('aria-live','polite');
 const buttons=add(wrap,'div',null,'p10-controls');
 const rows=figures.map((f,n)=>{const b=f.querySelector('button'),cap=f.querySelector('figcaption')?.textContent||'Кадр '+(n+1);const opt=button(String(n+1),()=>show(n));opt.setAttribute('aria-label',cap);buttons.append(opt);f.remove();return {b,cap,opt};});
 let i=0;
 function show(n,notify=true){i=boundedFrame(n,rows.length);const p=rows[i];stage.replaceChildren(p.b);caption.textContent=p.cap;count.textContent=(i+1)+' / '+rows.length;prev.disabled=i===0;next.disabled=i===rows.length-1;rows.forEach((r,j)=>r.opt.setAttribute('aria-pressed',String(i===j)));const crop=p.b.querySelector('.panelCrop');if(crop){const [w,h]=crop.style.aspectRatio.split('/').map(Number);crop.style.setProperty('--p10-width','min(100%, calc(clamp(220px, 55vw, 400px) * '+(w/h)+'))');}if(notify)changed(i);}
 show(start,false);return {show,get frame(){return i}};
}
function schematic(host,family,kind,title){
 const f=add(host,'figure',null,'p10-card'),svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 320 180');svg.setAttribute('role','img');svg.setAttribute('aria-label','Условная схема: '+title);
 const base=family==='testis'?'<ellipse cx="95" cy="101" rx="49" ry="61" fill="#263e56" stroke="#b6d3dd" stroke-width="4"/><ellipse cx="224" cy="101" rx="49" ry="61" fill="#263e56" stroke="#b6d3dd" stroke-width="4"/><path d="M57 63q-30 34 0 89M262 63q30 34 0 89M95 40V9m129 31V9" fill="none" stroke="#8bc1b2" stroke-width="8"/>':'<path d="M64 20Q53 85 72 168" stroke="#d3c9ad" stroke-width="26" fill="none"/><path d="M228 18Q200 87 230 169" stroke="#b8d0dc" stroke-width="35" fill="none"/><path d="M107 15v150" stroke="#5c9f9c" stroke-width="3" stroke-dasharray="6 4"/>';
 const x=family==='testis'?({intra:95,extra:45,cord:95}[kind]||95):({cyst:155,neural:92,bone:66,rectal:211}[kind]||155),y=family==='testis'&&kind==='cord'?23:92;
 svg.innerHTML='<rect width="320" height="180" rx="8" fill="#102030"/>'+base+'<ellipse cx="'+x+'" cy="'+y+'" rx="18" ry="22" fill="#e5aa6c" fill-opacity=".85" stroke="#ffdfb1" stroke-width="2"/>';
 f.append(svg);add(f,'figcaption',(family==='testis'?'Яички и придатки; семенные канатики сверху. ':'Схема SAG: крестец слева (зад), прямая кишка справа (перед). ')+'Оранжевым — условный центр изменения; не МР-снимок и не сегментация.');
}
function topicCard(host,family,row){
 const [id,title,kind,why,description,conclusion]=row;host.replaceChildren();add(host,'h3',title);
 const extra=extras12b[id];let normal,viewer;
 if(extra){
  add(host,'h3',extra.title);add(host,'p','Опубликованные клинические МР-кадры; подписи и атрибуция ниже.','p10-note');
  const dialog=add(host,'dialog',null,'p10-card'),big=el('img'),label=el('p');
  big.style.maxWidth='100%';big.style.objectFit='contain';dialog.append(button('Закрыть',()=>dialog.close()),big,label);
  const figures=extra.panels.map(p=>{const f=add(host,'figure'),b=button('',()=>{big.src=p.file;big.alt=p.label;label.textContent=p.label;dialog.showModal()});const im=el('img');im.src=p.file;im.alt=p.label;b.append(im);f.append(b,el('figcaption',p.label));return f});
  viewer=slideFigures(host,figures,params().get('frame'),n=>{if(normal){normal.remove();normal=normalLinks(host,family,family,'topic-'+id,n)}putState('topic10',id,n,family==='testis'?'#stage10Topics':'#stage10PresacralTopics')});
 }else add(host,'p','Подтверждённый патологический МР-кадр отсутствует. Только условный учебный ориентир.','p10-note');
 schematic(host,family,kind,title);add(host,'h3','На что смотреть');if(extra)add(host,'p',extra.finding);add(host,'p',why);report(host,[description,conclusion]);
 if(['testis','presacral'].includes(family)){
  pelvicCase(host,{id,title,sign:extra?.finding||why},family,{report:[description,conclusion],picker:host.parentElement.querySelector('select'),missing:!extra,anchor:family==='testis'?'#stage10Topics':'#stage10PresacralTopics'});
 }
 if(extra){const source=add(host,'details');add(source,'summary','Источник и лицензия');add(source,'p',extra.authors+' · рис. '+extra.figure+' · '+extra.license+' · отдельные панели без изменения диагностического контраста.');source.append(link('Публикация',extra.source));}
 add(host,'h3','Исходные анатомические ориентиры');normal=normalLinks(host,family,family,'topic-'+id,viewer?.frame||0);if(family==='presacral'&&kind==='bone')host.append(boneLinks());
}
function boneLinks(){const box=el('div',null,'p10-links');box.append(link('Костные очаги · красный костный мозг крестца','bone-lesions.html?from=pelvis&bcase282=red-marrow&pelvisOrigin=male'),link('Крестец и тазовое кольцо · переломы','pelvis-stress.html?pelvisOrigin=male'),link('Крестцово-подвздошные суставы','sacroiliitis.html?from=pelvis&pelvisOrigin=male'),link('Костный мозг','bone-marrow.html?from=pelvis&pelvisOrigin=male'));return box;}
export function topicPicker(host,family,rows){const sel=add(host,'select',null,'p10-select');sel.setAttribute('aria-label','Выбрать учебную тему');for(const row of rows){const o=add(sel,'option',row[1]);o.value=row[0];}const card=add(host,'div',null,'p10-card');const render=()=>topicCard(card,family,rows.find(r=>r[0]===sel.value)||rows[0]);sel.onchange=()=>{const u=new URL(location.href);u.searchParams.set('topic10',sel.value);u.searchParams.set('frame','0');history.replaceState(null,'',u);render();};if(rows.some(r=>r[0]===params().get('topic10')))sel.value=params().get('topic10');render();}
function bootTestis(){
 const root=document.getElementById('real305');if(!root)return;
 const cases=[...root.querySelectorAll('.case305')],pick=el('select',null,'p10-select');pick.setAttribute('aria-label','МР-сценарий мошонки');
 const search=root.querySelector('input');search.closest('label').hidden=true;root.querySelector('[role=status]').hidden=true;
 root.querySelector('h2').after(pick);
 const viewers=new Map();let active=cases[0],selectedFrame=0;
 const dialog=document.getElementById('zoom305');
 if(dialog){const image=dialog.querySelector('img'),label=el('label','Увеличение 1–4×'),range=el('input');range.type='range';range.min='1';range.max='4';range.step='.25';range.value='1';range.setAttribute('aria-label','Масштаб МР-кадра');label.append(range);image.before(label);range.oninput=()=>{image.classList.remove('expanded305');image.style.maxWidth='none';image.style.width=(Number(range.value)*100)+'%';};dialog.addEventListener('close',()=>{range.value='1';image.style.width='';image.style.maxWidth='';});}
 const start=params().get('testisCase')||location.hash.replace('#case305-','');
 for(const c of cases){const id=c.id.replace('case305-',''),o=add(pick,'option',c.querySelector('h3').textContent);o.value=id;
 const figures=[...c.querySelectorAll(':scope > figure')].filter(f=>f.querySelector('.zoom305'));
 const info=add(c,'div',null,'p10-norm');add(info,'h3','Сопоставить с исходной нормой таза · обзорные ориентиры');normalLinks(info,'testis','testis',id,0);report(c,reports.testis[id]);
 const v=slideFigures(c,figures,0,n=>{selectedFrame=n;info.querySelector('.p10-links').remove();normalLinks(info,'testis','testis',id,n);putState('testisCase',id,n,'#'+c.id);});viewers.set(id,v);
 const t=c.querySelector('h3');
 pelvicCase(c,{id,title:t.textContent,sign:reports.testis[id]?.[0]},'testis',{report:reports.testis[id],picker:pick,anchor:'#'+c.id});t.classList.add('pcOld');
 }
 function choose(id,frame=0,write=true){active=cases.find(c=>c.id==='case305-'+id)||cases[0];const key=active.id.replace('case305-','');pick.value=key;cases.forEach(c=>{c.hidden=c!==active;c.classList.add('p10-hidden')});viewers.get(key).show(frame,false);selectedFrame=viewers.get(key).frame;const info=active.querySelector('.p10-norm');info.querySelector('.p10-links').remove();normalLinks(info,'testis','testis',key,selectedFrame);if(write)putState('testisCase',key,selectedFrame,'#'+active.id);}
 pick.onchange=()=>choose(pick.value);choose(start,params().get('frame'),false);
 window.addEventListener('hashchange',()=>{const id=location.hash.replace('#case305-','');if(cases.some(c=>c.id==='case305-'+id))choose(id,params().get('frame'),false);});
 const compare=el('details');add(compare,'summary','Сравнить внутритестикулярную и паратестикулярную локализацию (разные пациенты)');const row=add(compare,'div',null,'p10-compare');for(const [id,src,label] of [['epidermoid','epidermoid-1.jpg','Т2 · очаг внутри яичка'],['fibrous28','fibrous28-0.jpg','Т2 · узлы по оболочке']]){const f=add(row,'figure'),img=add(f,'img');img.src='recovery305/'+src;img.alt=label;add(f,'figcaption',label);f.append(button('Открыть случай',()=>choose(id)));}root.append(compare);
 topicPicker(document.getElementById('stage10Topics'),'testis',scrotalTopics);
}
function bootSpaces(){
 const host=document.getElementById('stage10Spaces');if(!host)return;const grid=add(host,'div',null,'p10-spaces');
 function render(){
  grid.replaceChildren();
  const sex=document.getElementById('sex')?.value||params().get('sex262')||'male';
  for(const [level,space,title,why,family] of spaceMap){
   const c=add(grid,'article'),female=sex==='female',actualSpace=female&&space==='rectovesical'?'douglas':space;
   add(c,'h3',female&&space==='rectovesical'?'Прямокишечно-маточное углубление':title);add(c,'p',why);
   c.append(link('Карта пространства →','peritoneum-spaces.html?'+new URLSearchParams({level262:level,space262:actualSpace,sex262:sex,...(params().get('pelvisOrigin')?{pelvisOrigin:params().get('pelvisOrigin')}:{})})+'#atlas'));
   normalLinks(c,family,'spaces',level+'-'+space,0);
  }
 }
 render();document.getElementById('sex')?.addEventListener('change',render);
 host.append(boneLinks());
}

if(document.getElementById('real305'))bootTestis();
if(document.getElementById('stage10Spaces'))bootSpaces();
if(document.getElementById('stage10PresacralTopics'))topicPicker(document.getElementById('stage10PresacralTopics'),'presacral',presacralTopics);
setMalePelvisBreadcrumbs();
