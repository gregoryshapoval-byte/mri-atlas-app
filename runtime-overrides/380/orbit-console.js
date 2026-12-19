import {diagnostic} from './diagnostic-pairs.js';
import {review as foldCase, following} from './clinical-review.js';
import {modules,material} from './orbit-navigator-materials.js';
import {coneRoute} from './orbit-quick.js';
const $=id=>document.getElementById(id);
const node=(tag,text='')=>{const el=document.createElement(tag);el.textContent=text;return el};
const action=(text,handler)=>{const b=node('button',text);b.type='button';b.onclick=handler;return b};
const link=(text,href)=>{const a=node('a',text);a.href=href;return a};
const pages={n:'optic-pathway',m:'orbit-muscles',i:'orbit-inflammation',t:'orbit-tumors',v:'orbit-vascular',l:'orbit-lacrimal',g:'orbit-globe',a:'orbit-apex'};
const route=key=>pages[key[0]]+'.html?topic='+key.slice(2);
const groups=[
 'n:optic-neuritis n:perineuritis t:sheath-meningioma','n:ms-pattern n:mog-pattern n:aqp4-pattern',
 'n:meningioma t:sheath-meningioma','n:mimics n:optic-neuritis','n:atrophy n:nerve',
 'm:normal m:ted','m:ted m:myositis',
 'm:activity m:ted','m:fat m:ted','m:apex a:localization','m:mimics i:igg4','m:denervation m:normal',
 'i:cellulitis i:preseptal','i:subperiosteal i:abscess','i:complications v:cs-thrombosis','i:idiopathic t:lymphoma',
 'i:myositis m:ted','i:igg4 i:dacryoadenitis','i:sclerosing i:idiopathic','i:scleritis i:cellulitis',
 'i:gpa i:fungal','i:sarcoid i:igg4','t:dlbcl i:idiopathic','t:glioma t:sheath-meningioma',
 't:secondary-meningioma t:sheath-meningioma','t:schwannoma v:cvm','t:neurofibroma t:schwannoma',
 't:metastasis t:lymphoma','t:rms t:lymphoma','t:dermoid t:epidermoid',
 't:pleomorphic t:adenoid-cystic','t:lacrimal-carcinoma t:pleomorphic',
 'v:lymphatic v:vlm','v:varix v:thrombosed-vm','v:avm v:ccf','v:sov-thrombosis v:cs-thrombosis',
 'v:hemangioma v:cvm','l:dacryoadenitis l:igg4','l:lymphoma l:dacryoadenitis','l:pleomorphic l:adenoid-cystic',
 'l:carcinoma l:pleomorphic','l:dacryocystitis l:dacryocystocele','l:dacryops l:pleomorphic','l:sac-tumor l:dacryocystocele','l:obstruction l:dacryocystocele',
 'g:retinoblastoma g:coats g:pfv','g:rb-invasion g:retinoblastoma','g:trilateral g:retinoblastoma',
 'g:melanoma g:choroid-metastasis','g:choroidal-detachment g:retinal-detachment','g:retinal-detachment g:melanoma',
 'g:coloboma g:pfv','g:scleritis g:melanoma','g:endophthalmitis g:scleritis','g:pediatric-extraocular g:retinoblastoma',
 'g:medulloepithelioma g:retinoblastoma','a:compression a:localization','a:tolosa a:fungal-apex','a:fungal-apex a:infection',
 'a:meningioma a:localization','a:perineural a:localization','a:thrombosis a:fistula','a:trauma a:localization'
].map(x=>x.split(' '));
const prompts={
 n:'Сторона […], сегмент […], длина […] мм, калибр […], T2 […], усиление нерва и оболочек […], хиазма […].',
 m:'Сторона […], мышцы […], толщина […] мм, брюшки и сухожилия […], отёк […], верхушка и зрительный нерв […].',
 i:'Сторона […], отдел относительно перегородки […], клетчатка […], полость […] мм, диффузия […], пазухи […], верхушка и венозные синусы […].',
 t:'Орбита […], компартмент […], размеры […] × […] × […] мм, границы […], T2 […], DWI/ADC […], усиление […], нерв и мышцы […], кости и верхушка […].',
 v:'Сторона […], компартмент […], размеры […], кровоток […], характер усиления […], глазные вены […], кавернозный синус […].',
 l:'Сторона […], железа или слёзоотводящие пути […], размеры […], контур […], усиление […], кость […], распространение […].',
 g:'Сторона […], отдел глазного яблока […], размеры […], сигнал […], усиление […], оболочки […], зрительный нерв […], выход за пределы глаза […].',
 a:'Сторона […], верхушка […], зрительный канал […], верхняя глазничная щель […], нерв […], кавернозный синус […], пазухи […].'
};
const tips={
 'n:optic-neuritis':['Повышен T2-сигнал в самом нерве. Проверьте его усиление на T1 с жироподавлением.','При периневрите усиление преимущественно окружает нерв.','Изолированный высокий T2 не доказывает активность.'],
 'n:perineuritis':['Усиление преимущественно вокруг зрительного нерва.','При неврите ищите усиление в толще самого нерва.','Кольцо усиления бывает и при менингиоме оболочки.'],
 'm:ted':['Проверьте брюшки прямых мышц и тесноту верхушки.','При миозите чаще вовлечено и сухожилие.','Сохранность сухожилия не специфична.'],
 'i:cellulitis':['Ищите воспалительные изменения жира позади перегородки.','При пресептальном процессе позади перегородки жир сохранён.','Проверьте поднадкостничную полость, верхушку и кавернозный синус.'],
 'v:cvm':['Чёткий узел внутри мышечного конуса с высоким T2.','Постепенное заполнение контрастом поддерживает венозную мальформацию.','Один поздний кадр не показывает динамику усиления.'],
 'a:compression':['Оцените остаточную жировую прослойку вокруг нерва у верхушки.','Сопоставьте с нормальной верхушкой в той же плоскости.','Теснота верхушки сама по себе не подтверждает нейропатию.']
};
const sentences=text=>text.split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z])/);
export function clipImage(svg,im){
 const [x,y,w,h]=svg.getAttribute('viewBox').split(' ').map(Number);
 const right=Math.max(0,+im.getAttribute('width')-x-w),bottom=Math.max(0,+im.getAttribute('height')-y-h);
 im.style.clipPath='inset('+y+'px '+right+'px '+bottom+'px '+x+'px)';
}
function thumbnail(f){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),im=document.createElementNS(ns,'image');
 const [w,h,...rect]=f.crop;svg.setAttribute('viewBox',rect.join(' '));svg.setAttribute('role','img');svg.setAttribute('aria-label',f.label);
 svg.style.cssText='display:block;width:100%;height:clamp(140px,34vh,300px);background:black';
 im.setAttribute('href',f.file);im.setAttribute('width',w);im.setAttribute('height',h);svg.append(im);clipImage(svg,im);return svg
}
export function coneGuide(host){
 const grid=node('div');grid.id='coneGuide';grid.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;overflow-wrap:anywhere;font-size:14px';
 for(const [key,name,detail] of [['v:cvm','Внутри конуса','Между прямыми мышцами, рядом с нервом.'],['l:pleomorphic','Вне конуса','Между мышцами и стенкой, в слёзной ямке.']]){
  const m=material(route(key)),f=m.frames[m.leading],a=link('',route(key));a.append(node('b',name),thumbnail(f),node('span',detail),node('p',m.title+' →'));grid.append(a)
 }
 const draft=node('div'),tools=node('div');tools.style.cssText='display:flex;flex-wrap:wrap;gap:6px;margin:6px 0';
 for(const [label,value] of [['Описание',prompts.t],['Заключение','Образование […] орбиты, эпицентр […], распространение […]. Отношение к зрительному нерву […]. Дифференциальный ряд […].']]){
  tools.append(action(label,()=>{
   const area=node('textarea'),status=node('small');area.value=value;area.style.cssText='display:block;width:100%;height:100px;font:15px system-ui';area.setAttribute('aria-label',label);
   draft.replaceChildren(node('b',label+' · шаблон'),area,action('Копировать шаблон',async()=>{
    try{await navigator.clipboard.writeText(area.value);status.textContent=' Скопировано'}catch{area.focus();area.select();status.textContent=' Текст выделен для копирования'}
   }),status,action('Закрыть',()=>draft.replaceChildren()))
  }))
 }
 host.append(grid,tools,draft,link('Норма · границы мышечного конуса','brain.html?set=multiplanar&series=cor&frame=25&orbit=5823'),
 node('p','Признак · Найдите эпицентр на корональных срезах и проверьте его на аксиальных.'),
 node('p','Отличие · При поражении самой мышцы проследите брюшко и сухожилие.'),
 node('p','Ловушка · Ретробульбарное положение не определяет компартмент. При переходе через конус укажите оба отдела.'))
}
export function mountOrbit(){
 const page=location.pathname.split('/').pop(),prefix=Object.keys(pages).find(k=>pages[k]+'.html'===page);
 const select=$('topic'),media=$('media'),viewer=$('viewer'),bar=node('nav'),brief=node('div'),detail=node('section');
 document.body.classList.add('orbitDesk');
 document.head.append(node('style',`
 .orbitDesk main{padding:0 10px 24px}.orbitDesk header{padding:6px 10px;font-size:14px}
 .orbitDesk h1,.orbitDesk main>p.muted:first-of-type,.orbitDesk label[for=topic],.orbitDesk #topicTitle{position:absolute;clip-path:inset(100%);height:1px;width:1px;margin:0;overflow:hidden}
 .orbitDesk #topic{font-size:15px;margin:4px 0;text-overflow:ellipsis}
 #orbitBrief,#orbitDetail,#orbitBar{border-radius:10px;padding:7px;background:#142833;color:#ebf4fb;font:14px/1.3 system-ui;overflow-wrap:anywhere}
 #orbitBrief b,#orbitDetail b{color:#92e3d3}#orbitBrief div+div{margin-top:4px}
 #orbitBar{display:grid;grid-template-columns:0.83fr 0.94fr 1.05fr 1.22fr;gap:4px;margin:4px 0;padding:3px}
 #orbitBar button,.orbitDesk #media button{font:600 13px/1.15 system-ui;min-width:0;padding:5px 2px;white-space:normal;overflow-wrap:anywhere}
 #orbitDetail textarea{display:block;width:100%;height:112px;background:#0d1924;color:white;font:15px/1.35 system-ui;padding:8px;margin:6px 0}
 .orbitDesk #media{padding:5px;margin:4px 0}.orbitDesk #frameTitle{font-size:13px;font-weight:500;margin:2px 0 5px}
 .orbitDesk .controls{gap:4px;margin:4px 0}.orbitDesk #media .controls button{flex:1}
 .orbitDesk #viewer{height:clamp(245px,40vh,460px)}.orbitDesk #caption{min-height:0;margin:6px 0}
 #orbitCompare{width:100%;color:#9ce7de}.orbitDesk #credit{min-height:0}
 @media(max-width:365px){#orbitBar button{font-size:12px}}
 @media(orientation:landscape) and (min-width:680px) and (max-height:520px){
 .orbitDesk main{display:grid;grid-template-columns:minmax(0,43fr) minmax(0,57fr);gap:4px 10px;align-items:start}
 .orbitDesk main>*{grid-column:1/-1}.orbitDesk #topic,.orbitDesk #orbitBrief,.orbitDesk #orbitBar,.orbitDesk #orbitDetail{grid-column:1}
 .orbitDesk #media{grid-column:2;grid-row:1/6}.orbitDesk #viewer{height:65vh}
 }
 `));
 bar.id='orbitBar';brief.id='orbitBrief';detail.id='orbitDetail';detail.hidden=true;
 select.after(brief,bar,detail);
 const applyCrop=()=>clipImage(viewer,$('image'));
 new MutationObserver(applyCrop).observe(viewer,{attributes:true,attributeFilter:['viewBox']});
 applyCrop();
 const [paging,sizing]=media.querySelectorAll('.controls');
 viewer.after(paging,sizing);
 const compare=action('Сопоставить',()=>show(1));compare.id='orbitCompare';paging.after(compare);
 let topic,peer,active=0;
 function show(i){
  active=i;detail.replaceChildren();detail.hidden=!i;brief.hidden=!!i;
  [...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  if(i===1){
   detail.append(node('b',topic.title),node('p',topic.diff),node('p','На 1,5 Т · '+topic.limit));
   if(peer){
    detail.append(node('b',peer.title));
    const f=peer.frames[peer.leading];
    if(f)detail.append(thumbnail(f),node('p',peer.check),node('p',f.method+' · '+f.label),node('small',f.source));
    else detail.append(node('p','Второй разбор без отдельного клинического снимка.'));
    detail.append(node('p'),link('Открыть второй разбор →',f?.route||peer.id))
   }
  }else if(i>1){
   const area=node('textarea'),status=node('small');
   area.value=i===2?prompts[prefix]:'МР-признаки […]. Сторона и локализация […]. Распространение […]. Ограничения […].';
   area.setAttribute('aria-label','Редактируемый шаблон');status.setAttribute('role','status');
   detail.append(node('b',i===2?'Описание · учебный пример':'Заключение · учебный пример'),node('p',i===2?topic.report:topic.conclusion),node('b','Шаблон для заполнения'),area,
    action('Копировать шаблон',async()=>{try{await navigator.clipboard.writeText(area.value);status.textContent=' Скопировано'}catch{area.focus();area.select();status.textContent=' Текст выделен для копирования'}}),status)
  }
  if(i)detail.append(node('p'),action('К исходному кадру',()=>show(0)));
  select.scrollIntoView({block:'start',behavior:'instant'})
 }
 for(const [i,s] of ['Снимки','Отличия','Описание','Заключение'].entries())bar.append(action(s,()=>show(active===i?0:i)));
 function update(){
  topic=modules[page].topics.find(t=>t.id===select.value);if(!topic)return;
  const key=prefix+':'+topic.id;
  const choices=groups.flatMap(g=>g.includes(key)?g.filter(k=>k!==key):[]).map(k=>material(route(k)));
  const alt=choices.find(m=>m?.frames.length&&m.title!==topic.title&&m.check);
  peer=alt;compare.hidden=!alt||!topic.diff;
  compare.textContent=alt?.id?.includes('topic=normal')||topic.id==='normal'?'Норма / Патология':'С чем перепутать?';
  diagnostic(document,{noPair:!!alt,caseId:topic.id,sign:topic.signs,peerSign:alt?.check,title:alt?.title,frame:alt?.frames[alt.leading]||alt?.frames[0],axis:topic.diff,limit:topic.limit});
  const lines=sentences(topic.diff),values=tips[key]||[sentences(topic.signs)[0],lines[0],lines[1]||sentences(topic.limit)[0]];
  brief.replaceChildren();
  ['Признак','Отличие','Ловушка'].forEach((label,i)=>{const row=node('div');row.append(node('b',label+' · '),values[i]);brief.append(row)});
  if(!topic.frames.length)brief.append(node('b','Разбор без собственного снимка'));
  const plate=$('scheme')?.closest('.panel');
  if(plate)foldCase(media,plate,[compare,$('caption'),$('credit'),$('normalLink'),...following(plate).filter(n=>n.matches('.panel'))],topic.id);
  if(active)show(0);
  bar.firstChild.textContent=topic.frames.length?'Снимки':'Разбор';
  bar.firstChild.setAttribute('aria-pressed','true')
 }
 select.addEventListener('change',update);update();
 const back=node('p');back.id='orbitBack';
 try{
  const path=sessionStorage.getItem('orbit-last-branch');
  if(path&&/^orbit-navigator[.]html[?]compartment=[a-z]+&pattern=[a-z-]+$/.test(path))back.append(link('‹ К выбранной находке',path))
 }catch{}
 if(back.childElementCount)document.querySelector('header').append(back.firstChild);
 const links=node('p');
 import('./personal252.js').then(m=>m.caseTools(links));
 links.append(link('Сопоставить компартменты',coneRoute),' · ',link('Все темы орбит','orbit-navigator.html'));
 const plate=$('scheme')?.closest('.panel');
 if(plate){links.className='panel';plate.after(links);update()}
 else $('missing').after(links)
}
