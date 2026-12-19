import {femalePanel} from './female-console.js';
import {data} from './endometriosis-data.js';
import {figures} from './endometriosis-figures.js';
import {panelGuides} from './panel-guides256-data.js';
import {cases as legacy,source} from './endometriosis-cases-data.js';
import {esurCases,legacyPanels} from './endo-stage5-data.js';
const el=id=>document.getElementById(id);
const make=(tag,text,cls)=>{const n=document.createElement(tag);if(text!==undefined&&text!==null)n.textContent=text;if(cls)n.className=cls;return n;};
const btn=(text,fn)=>{const b=make('button',text);b.type='button';b.onclick=fn;return b;};
const legacyGroups={usl:'Средний компартмент',kissing:'Средний компартмент',anterior:'Передний компартмент',ureter:'Латеральный компартмент · нервы',nerve:'Латеральный компартмент · нервы'};
const cases=[...legacy.map(c=>({...c,group:legacyGroups[c.id]||c.group,panels:legacyPanels[c.id]})),...esurCases];
const params=new URLSearchParams(location.search);
let selected=cases.find(c=>c.id===params.get('endocase'))||cases[0],frame=Math.max(0,Math.min(selected.panels.length-1,Number(params.get('frame'))||0)),filter='Все',full=false;
const groups=['Все',...new Set(cases.map(c=>c.group))];
function remember(){const u=new URL(location.href);u.searchParams.set('tab','cases');u.searchParams.set('endocase',selected.id);u.searchParams.set('frame',frame);history.replaceState(null,'',u);}
function renderFilters(){el('caseFilters').replaceChildren(...groups.map(g=>{const b=btn(g,()=>{filter=g;const visible=cases.filter(c=>g==='Все'||c.group===g);if(!visible.includes(selected)){selected=visible[0];frame=0;}renderFilters();renderChoices();renderCase();});b.setAttribute('aria-pressed',String(g===filter));return b;}));}
function renderChoices(){const visible=cases.filter(c=>filter==='Все'||c.group===filter),label=make('label','Клинический пример'),select=make('select');select.id='caseSelect';label.htmlFor=select.id;for(const c of visible){const o=make('option',c.title);o.value=c.id;o.dataset.case=c.id;select.append(o);}select.value=selected.id;const choose=c=>{selected=c;frame=0;select.value=c.id;renderCase();};select.onchange=()=>choose(cases.find(c=>c.id===select.value));const step=d=>choose(visible[(visible.indexOf(selected)+d+visible.length)%visible.length]);el('caseChoices').replaceChildren(label,select,btn('←',()=>step(-1)),btn('→',()=>step(1)));}
function cropBox(p,focused){let [x,y,w,h]=p.box;if(!focused)return [x,y,w,h];const [cx,cy,f]=p.focus;const ww=w*f,hh=h*f;return [x+Math.max(0,Math.min(w-ww,cx*w-ww/2)),y+Math.max(0,Math.min(h-hh,cy*h-hh/2)),ww,hh];}
function display(container,p,focused){const ph=make('img');ph.src=p.src;ph.alt=p.label;const region=make('span',null,'endoCrop');container.replaceChildren(region);region.append(ph);const [x,y,w,h]=cropBox(p,focused);region.style.aspectRatio=w+'/'+h;
 function fit(){if(!ph.naturalWidth)return;const W=container.clientWidth,H=container.clientHeight;const scale=Math.min(W/w,H/h);region.style.width=w*scale+'px';region.style.height=h*scale+'px';Object.assign(ph.style,{width:ph.naturalWidth/w*100+'%',height:ph.naturalHeight/h*100+'%',left:-x/w*100+'%',top:-y/h*100+'%'});}
 ph.onload=fit;if(ph.complete)fit();const ro=new ResizeObserver(()=>{if(container.isConnected)fit();else ro.disconnect();});ro.observe(container);const old=container._endoObserver;old?.disconnect();container._endoObserver=ro;}
function zoom(p){const dialog=el('caseZoom');el('caseZoomTitle').textContent=p.label;const area=dialog.querySelector('.caseZoomScroll');const image=make('img');image.src=p.src;image.alt=p.label;area.replaceChildren(image);const range=el('caseZoomScale');range.value=1;range.oninput=()=>image.style.width=Number(range.value)*100+'%';dialog.showModal();}
el('caseZoom').querySelector('.close').onclick=()=>el('caseZoom').close();
const profiles={endometrioma:'adnexa',tube:'adnexa',usl:'ligaments',douglas:'spaces',rectovag:'vagina',bowel:'rectum',bladder:'urinary',ureter:'parametrium',lateral:'nerves',scar:'overview',adenomyosis:'uterus'};
const structureNames={endometrioma:/яичник$/i,tube:/маточная труба/i,usl:/крестцово.маточная|прямокишечно.маточная связка/i,douglas:/прямокишечно.маточ/i,rectovag:/влагалище|задний свод/i,bowel:/прямая кишка/i,bladder:/мочевой пузырь/i,ureter:/мочеточник/i,lateral:/седалищный нерв/i,scar:/прямая мышца живота/i,adenomyosis:/миометрий|тело матки/i};
function normalLinks(host,c){if(['esur-cecum','esur-appendix','esur-umbilical','esur-inguinal'].includes(c.id)){host.append(make('p','Эта локализация не представлена полностью в тазовой серии нормы; не подменяется другой анатомией.','hint'));return;}const round=c.id==='esur-round';const nerveTarget={'nerve-ihp':/нижнее гипогастральное сплетение/i,'nerve-roots':/крестцовое сплетение/i,'nerve-pudendal':/половой нерв/i,'nerve-obturator':/запирательный нерв/i,'nerve-femoral':/бедренный нерв/i,'nerve-gluteal':/верхний ягодичный нерв/i};const regex=round?/круглая связка матки/i:nerveTarget[c.id]||structureNames[c.feature];Promise.all([fetch('female-pelvis-mri-data.json').then(r=>r.json()),fetch('female-pelvis-mri-labels.json').then(r=>r.json())]).then(([atlas,labels])=>{if(!host.isConnected)return;for(const [idx,plane] of atlas.series.slice(0,3).entries()){const candidates=plane.frames.flatMap(f=>(labels.slices[f.annotation]?.points||[]).filter(p=>regex?.test(p.name)).map(p=>({f,p})));const target=candidates[Math.floor(candidates.length/2)];const a=make('a','Норма · '+['AX','SAG','COR'][idx]);const q=new URLSearchParams({series:plane.id,profile:round?'ligaments':profiles[c.feature]||'overview',returnEndo:c.id,returnFrame:frame,pelvisOrigin:'female'});if(target){q.set('frame',target.f.sourceFrame);q.set('structure',target.p.structure);}else{a.textContent+=' (обзор, без метки цели)';}a.href='female-pelvis-mri.html?'+q;a.onclick=()=>{q.set('returnFrame',frame);a.href='female-pelvis-mri.html?'+q;};host.append(a);}}).catch(()=>{if(host.isConnected)host.append(make('p','Нормальная анатомия доступна из меню таза.'));});}
function scheme(c){if(c.nerve){const chain={
 'nerve-ihp':['Заднелатеральный параметрий','Нижнее гипогастральное сплетение','Органные ветви'],
 'nerve-roots':['Крестцовые отверстия','Корешки S3–S4','Крестцовое сплетение'],
 'nerve-sciatic':['Крестцовое сплетение','Седалищный нерв · большая вырезка','Задняя поверхность бедра'],
 'nerve-gluteal':['Крестцовое сплетение','Верхний ягодичный нерв','Средняя / малая ягодичные мышцы'],
 'nerve-pudendal':['S2–S4','Половой нерв · седалищная ость','Канал Алькока'],
 'nerve-obturator':['Латеральный параметрий','Запирательный нерв · канал','Приводящие мышцы'],
 'nerve-femoral':['Подвздошно-поясничная область','Бедренный нерв · под паховой связкой','Передняя группа мышц бедра']
 }[c.id];return '<div class="endoTopology">'+chain.map((s,i)=>'<span class="'+(i===1?'endoTarget':'')+'">'+s+'</span>').join('<b aria-hidden="true">↓</b>')+'</div><p class="hint">Условная топография хода нерва, не МР-карта инфильтрации.</p>';}if(['esur-round','esur-inguinal','esur-umbilical','esur-cecum','esur-appendix'].includes(c.id)){
 const labels={'esur-round':['Рог матки','Круглая связка','Паховое кольцо'],'esur-inguinal':['Матка','Круглая связка','Паховый канал'],'esur-umbilical':['Кожа / пупок','Подкожная клетчатка','Фасция / брюшина'],'esur-cecum':['Подвздошная кишка','Слепая кишка','Аппендикс'],'esur-appendix':['Слепая кишка','Основание аппендикса','Аппендикс']}[c.id];
 const idx=c.id==='esur-inguinal'?2:c.id==='esur-umbilical'?0:1;
 return '<div class="endoTopology">'+labels.map((s,i)=>'<span class="'+(i===idx?'endoTarget':'')+'">'+s+'</span>').join('<b aria-hidden="true">↓</b>')+'</div><p class="hint">Условная топографическая схема; выделена целевая зона, не реконструкция пациентки.</p>';
 }return figures[c.feature]||'';}
const hipLinks={
 'nerve-roots':[['s3','S3'],['s4','S4'],['plexus','Крестцовое сплетение'],['sci','Седалищный нерв']],
 'nerve-gluteal':[['glut','Верхний ягодичный нерв'],['sci','Седалищный нерв']],
 'nerve-sciatic':[['sci','Седалищный нерв'],['plexus','Крестцовое сплетение']],
 'nerve-obturator':[['obt','Запирательный нерв']],
 'nerve-femoral':[['fem','Бедренный нерв']],
 'nerve-pudendal':[['plexus','Крестцовое сплетение'],['s3','S3'],['s4','S4']]
};
function addHipLinks(root,c){
 if(!hipLinks[c.id])return;
 const nav=make('nav');nav.className='hipNerveLinks';nav.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:10px 0';
 const title=make('strong','МР-анатомия · ход нерва');title.style.width='100%';nav.append(title);
 for(const [key,label] of hipLinks[c.id]){
  const a=make('a',label);a.dataset.hip=key;a.style.cssText='display:flex;align-items:center;min-height:44px;padding:6px 10px;box-sizing:border-box;color:#a6e9dc;border:1px solid #406071;background:#162832;border-radius:12px';
  a.href='hip-soft.html?fromCase='+c.id+'&returnFrame='+frame+'#'+key;nav.append(a);
 }
 if(c.id==='nerve-roots'){
  const a=make('a','Позвоночник · конус и S3–S4');a.href='spine-guide.html?fromCase=nerve-roots&returnFrame='+frame+'#tail';nav.append(a);
 }
 root.append(nav);
}
function renderCase(){const c=selected,root=el('realCase');root.replaceChildren();root.append(make('p',`Случай ${cases.indexOf(c)+1} / ${cases.length} · ${c.group}`,'caseCount'),make('h3',c.title),make('p',c.series,'caseMeta'));
 const stage=make('div',null,'endoStage');const page=make('div',null,'endoPager');const count=make('output');const caption=make('p',null,'endoCaption');const choices=make('div',null,'endoChoices');const toggle=btn('Весь кадр',()=>{full=!full;update(false)});const prev=btn('‹',()=>selectFrame(frame-1)),next=btn('›',()=>selectFrame(frame+1));page.append(prev,count,next,toggle,btn('Увеличить оригинал',()=>zoom(c.panels[frame])));
 const buttons=c.panels.map((p,i)=>btn(p.label.split(' · ')[0],()=>selectFrame(i)));choices.append(...buttons);
 function selectFrame(i){frame=Math.max(0,Math.min(c.panels.length-1,i));full=false;update(true);}
 function update(write){const p=c.panels[frame];display(stage,p,!full);count.textContent=(frame+1)+' / '+c.panels.length;caption.textContent=p.label+(panelGuides[p.src]?.cues[frame]?' · '+panelGuides[p.src].cues[frame]:'');toggle.textContent=full?'Прицельно':'Весь кадр';prev.disabled=frame===0;next.disabled=frame===c.panels.length-1;buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===frame)));for(const a of root.querySelectorAll('.endoNorm a,.hipNerveLinks a')){const u=new URL(a.href);u.searchParams.set('returnFrame',frame);a.href=u.href;}if(write)remember();}
 root.append(stage,page,caption,choices);addHipLinks(root,c);femalePanel('endo',c,stage,page);full=false;update(!el("cases").hidden);
 const graphic=make('div',null,'endoScheme');graphic.innerHTML=scheme(c);root.append(make('h4','Учебная схема · не МРТ'),graphic);if(!c.nerve&&!['esur-round','esur-inguinal','esur-umbilical','esur-cecum','esur-appendix'].includes(c.id)){const list=make('ol');for(const text of data.features.find(f=>f.id===c.feature)?.legend||[])list.append(make('li',text));root.append(list);}
 const normals=make('div',null,'endoNorm');root.append(normals);normalLinks(normals,c);
 for(const [title,body] of [['Описание по опубликованным кадрам',c.finding],['Учебное заключение по видимому (не полный протокол)','МР-картина опубликованного наблюдения: '+c.title.toLowerCase()+'. '+c.trap],['Что передать хирургу',c.check],['Диагностическая ловушка',c.trap]])root.append(make('h4',title),make('p',body));
 const f=data.features.find(f=>f.id===c.feature);if(f)root.append(btn('Критерии и дифференциальный ряд →',()=>{el('tab-features').click();document.querySelector(`[data-feature="${c.feature}"]`)?.click()}));
 const attribution=make('p',c.nerve?'Bourg et al. Insights into Imaging 2025;16:131. ':c.esur?'Thomassin-Naggara et al. European Radiology 2025;35:7272–7286. ':'Piccolo et al. Applied Sciences 2023;13:10509. ','caseCredit');const link=make('a','Рисунок '+c.figure+' · публикация');link.href=c.nerve?'https://doi.org/10.1186/s13244-025-02005-6':c.esur?'https://doi.org/10.1007/s00330-025-11611-3':source.url;const license=make('a','CC BY 4.0');license.href='https://creativecommons.org/licenses/by/4.0/';attribution.append(link,' · ',license,' · Панель выделена из исходной композиции; оригинальные стрелки сохранены.');root.append(attribution);const limit=panelGuides[c.panels[0].src]?.limit;if(limit)root.append(make('p',limit,'hint'));
 root.append(btn('Исходная композиция (может включать других пациентов)',()=>zoom({...c.panels[0],label:'Исходная композиция · рис. '+c.figure})));
}
// Direct clinical access from each preserved diagnostic feature.
const featureHost=make('div',null,'endoChoices');document.querySelector('.featureChoices')?.after(featureHost);
function featureLinks(id){featureHost.replaceChildren();const matching=cases.filter(c=>c.feature===id);if(!matching.length){featureHost.append(make('p','Отдельный подтверждённый пример этой локализации пока отсутствует.','hint'));return;}for(const c of matching)featureHost.append(btn(c.title,()=>window.dispatchEvent(new CustomEvent('endo-case',{detail:c.id}))));}
for(const b of document.querySelectorAll('[data-feature]'))b.addEventListener('click',()=>featureLinks(b.dataset.feature));featureLinks('endometrioma');
window.addEventListener('endo-case',e=>{const c=cases.find(x=>x.id===e.detail);if(!c)return;selected=c;filter='Все';frame=0;el('tab-cases').click();renderFilters();renderChoices();renderCase();});
renderFilters();renderChoices();renderCase();if(params.get('tab')==='cases'||params.has('endocase'))el('tab-cases').click();if(params.get('tab')==='location')el('tab-location').click();
