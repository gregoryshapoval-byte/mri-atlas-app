import {worked423} from './case-pairs423.js';
import {bindViewer221,appendCasePair} from './report-forms18.js';
import {cases as atlasCases,leadingFrame as leadFrame} from './female-pelvis-navigator-data.js';
import {diagnostic,material} from './diagnostic-pairs.js';
import {review as foldCase, following} from './clinical-review.js';
// One panel per native case. Resolve the matching published comparison only on demand.
const guides={
 adeno:['Переходная зона и стенка на одном уровне, мелкие кисты и границы очага.','Сокращение может имитировать утолщение. Сверьте повторную серию.','Стенка […], переходная зона […] мм, миометрий […] мм, кисты […], распространённость […].'],
 myoma:['Контур узла, деформация полости, отношение к эндометрию и серозе.','Один признак на диффузии не определяет гистологию.','Стенка […], узел […] × […] × […] мм, полость […], сероза […], тип FIGO при применимости […].'],
 ov:['Сопоставьте T1 с жироподавлением, T2 и усиление солидной ткани.','Проверьте орган происхождения и пригодность протокола для O-RADS MRI.','Сторона […], источник […], размер […], содержимое […], стенки и перегородки […], солидная ткань и усиление […].'],
 endo:['Определите компартмент, глубину и вовлечённый орган.','Сверьте находку в другой плоскости и на T1 с подавлением жира.','Компартмент […], очаг […] мм, глубина […], связь с органами […], мочеточники […].'],
 ec:['Оцените полость и границу эндометрия с миометрием.','Сопоставьте с фазой цикла и лечением.','Эндометрий […] мм, локализация […], граница с миометрием […], шейка […].'],
 cc:['Уточните эпицентр и сохранность наружной стромы на косоаксиальных T2.','Проверьте границы в двух плоскостях.','Эпицентр […], размеры […], строма […], параметрий […], влагалище […].'],
 'stage-cc':['Сохранность стромы и узловая ткань за контуром шейки.','Отёк после биопсии может имитировать распространение.','Опухоль […] мм, строма […], параметрий […], влагалище […], стенки таза […], смежные органы […], узлы […].'],
 'stage-ec':['Глубина инвазии относительно толщины миометрия в том же участке.','Стадия из публикации требует сверки с актуальной классификацией и морфологией.','Локализация […], инвазия […] из […] мм, строма шейки […], сероза […], придатки […], узлы […].'],
 vag:['Уровень относительно уретры, стенки влагалища и промежностной мембраны.','Контакт с уретрой сам по себе не доказывает сообщения.','Уровень […], сторона […], размер […], содержимое […], связь с уретрой […], распространение […].'],
 anomaly:['Сопоставьте внутренний и наружный контуры дна в истинной корональной плоскости.','Оцените также шейку, влагалище и доступные отделы мочевых путей.','Контур дна […], полости […], шейка […], влагалище […], обструкция […], почки […].'],
 floor:['Сравните покой и максимальное опущение относительно лобково-копчиковой линии.','Укажите фазу и достаточность усилия.','Фаза […], усилие […], дно пузыря […], шейка или свод […], аноректальное соединение […] см относительно линии.'],
 fist:['Проследите ход до обоих концов, проверьте затёки.','Прилежание органов не подтверждает свищ.','Отверстия […], ход […], ветви […], полости […] мм, отношение к сфинктерам […].'],
 post:['Сопоставьте с типом и датой лечения, прежними T2, DWI и ADC.','Высокий сигнал DWI проверяйте по карте ADC и морфологии.','Лечение и дата […], зона […], размеры […], T2 […], DWI/ADC […], усиление […], динамика […].']
};
const focus={
 'adeno-adenomyoma':'Нечёткая граница и мелкие кисты поддерживают аденомиому, чёткий контур и смещение тканей — миому.',
 'myoma-typical':'Сравните чёткость контура и смещение тканей с неясной границей аденомиомы.',
 'adeno-diffuse':'Сопоставьте толщину переходной зоны и всей стенки на одном уровне. Проверьте мелкие кисты.',
 'adeno-contraction':'Проверьте, сохраняется ли утолщение на повторной серии.',
 'ov-endo':'Кровь остаётся яркой на T1 с жироподавлением, сигнал макроскопического жира снижается.',
 'ov-dermoid-confirmed':'Подтвердите подавление жира, сопоставив одинаковые участки до и после жироподавления.',
 'stage-cc-6':'Ищите узловой компонент за пределами стромы, отличайте его от отёка.',
 'stage-cc-4':'Проверьте непрерывность наружного стромального кольца на косоаксиальных T2.',
 'stage-cc-bladder':'Отделите нарушение слизистой от изолированного буллёзного отёка.',
 'stage-cc-edema':'Буллёзный отёк сам по себе не подтверждает инвазию слизистой.',
 'vag-skene':'Киста рядом с наружным отверстием уретры. Ищите канал сообщения с просветом.',
 'vag-diverticulum':'Проследите шейку к просвету уретры на тонких T2 в двух плоскостях.',
 'anomaly-septate':'Сопоставьте глубину внутренней перегородки с наружным контуром дна.',
 'anomaly-bicornuate':'Измерьте наружную выемку дна и оцените расхождение рогов.',
 'post-hysterectomy':'Сравните ровный контур культи с появлением узловой ткани в динамике.',
 'post-cuff-recurrence':'Проверьте, совпадает ли новый узел с зоной ограничения диффузии.',
 'post-residual':'Сопоставьте фокус высокого сигнала на DWI с ADC и ложем исходной опухоли.',
 'floor-rectocele':'Проверьте выпячивание стенки прямой кишки и опорожнение в конце пробы.'
};
const pairs=`adeno-adenomyoma myoma-typical|myoma-adenomyoma myoma-typical|adeno-diffuse adeno-normal|adeno-focal adeno-contraction|adeno-myoma adeno-adenomyoma|ov-endo ov-dermoid-confirmed|ov-hematosalpinx ov-hydrosalpinx|ov-pyosalpinx ov-hydrosalpinx|endo-ovary ov-dermoid-confirmed|endo-adenomyosis endo-contraction|endo-rectum endo-mushroom|stage-cc-6 stage-cc-4|stage-cc-bladder stage-cc-edema|stage-ec-1 stage-ec-2|ec-polyp ec-fibroid|ec-hyperplasia ec-normal|cc-nabothian cc-tunnel|vag-skene vag-diverticulum|vag-gartner vag-bartholin|vag-abscess-bartholin vag-bartholin|anomaly-septate anomaly-bicornuate|anomaly-unicornuate anomaly-rudimentary|floor-rectocele floor-enterocele|floor-uterine floor-vault|fist-ano fist-recto|fist-vesico fist-urethra|post-hysterectomy post-cuff-recurrence|post-radiation-edema post-residual|post-complete post-cervix-recurrence|post-granulation post-cuff-recurrence|post-lymphocele post-abscess`.split('|').map(s=>s.split(' '));
const normal={adeno:'adeno-normal',myoma:'adeno-normal',endo:'ov-normal-atlas',ov:'ov-normal-atlas',cc:'cc-normal',ec:'ec-normal',vag:'vag-normal',anomaly:'anomaly-plane',floor:'floor-normal',fist:'vag-normal',post:'post-hysterectomy','stage-cc':'cc-normal','stage-ec':'ec-normal'};
const node=(tag,s='')=>{const n=document.createElement(tag);n.textContent=s;return n};
const button=(s,fn)=>{const b=node('button',s);b.type='button';b.onclick=fn;return b};
const brief=s=>String(s||'').split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z])/)[0];
const initial=new URLSearchParams(globalThis.location?.search);
let positioned=false;
export function femalePanel(kind,c,anchor,after=anchor,extra={}){
 const id=kind+'-'+c.id,key=kind==='stage'?id.slice(0,8):kind;
 const [general,trap,fields]=guides[key];
 const diff=focus[id]||general;
 const peer=pairs.find(p=>p.includes(id))?.find(v=>v!==id)||normal[key];
 const sign=c.finding||c.signs||c.why||c.key||c.title, caution=c.trap||c.limit||trap;
 const title=c.title||(key==='stage-cc'?'Шейка матки':'Эндометрий')+' · '+c.stage;
 const [report,end]=String(extra.report||c.report||sign).split(/\s*Заключение\s*[:.]\s*/i);
 if(!document.getElementById('femaleConsoleStyle')){
  const style=node('style',`
  body:has(.fcStrip):not(:has(#vaginal[hidden])) :is(#clinicalKeys,#clinicalBrief,#caseKeys,.atlasCaseBrief){display:none!important}
  .fcStrip,.fcBelow{min-width:0;grid-column:1/-1;max-width:100%;overflow-wrap:anywhere;box-sizing:border-box}
  .fcStrip{background:#122530;color:#e5f1f5;border:1px solid #335361;border-radius:12px;padding:8px;margin:6px 0;scroll-margin-top:8px;text-align:left;font:14px/1.3 system-ui}
  .fcStrip strong{color:#fff;font-size:15px}.fcStrip b,.fcStrip small{color:#8fe3d2}
  .fcStrip p{font:14px/1.3 system-ui;color:#e2eef3;margin:4px 0}
  .fcStrip nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px;margin-top:6px}
  .fcStrip button,.fcBelow button,.fcStrip a{width:auto;min-width:0;min-height:40px;padding:5px 3px;border-radius:8px;border:1px solid #426375;font:600 13px/1.2 system-ui;background:#1a3642;color:#b9f1e7;white-space:normal;overflow-wrap:anywhere}
  .fcStrip a{display:block;margin:6px 0}.fcStrip button[aria-pressed=true]{background:#265950;color:white}
  .fcStrip textarea{width:100%;min-height:110px;box-sizing:border-box;color:white;background:#0d1924;font:15px/1.3 system-ui}
  .fcBelow{margin:4px 0}.fcBelow button{padding:7px 12px}
  .fcStrip .fcPeer{display:block;width:100%;max-height:42vh;object-fit:contain;position:static}
  @media(max-width:360px){.fcStrip nav button{font-size:11px;overflow-wrap:anywhere}}
  @media(orientation:landscape) and (min-width:690px) and (max-height:520px){.fcStrip.fcBrief{float:left;width:42%;margin:0 10px 0 0}.fcStrip.fcBrief+*{display:flow-root}.fcBelow{clear:both}}
  `);style.id='femaleConsoleStyle';document.head.append(style)
 }
 const host=anchor.parentElement;
 const cyst=id==='ov-endo'||id==='endo-ovary';
 const reference=cyst?'ov-dysgerminoma':id==='floor-normal'?'floor-rectocele':peer;
 const item=atlasCases.find(x=>x.id===reference);
 const ref=reference===id?null:cyst?item?.frames[0]:material(atlasCases,reference,leadFrame);
 diagnostic(host,{caseId:id,currentNormal:id===normal[key],normal:!!reference&&reference===normal[key]&&reference.includes('normal'),noPair:!cyst&&!pairs.some(p=>p.includes(id))&&['endo','fist','post'].includes(kind),sign,peerSign:cyst?'Справа у пациентки — киста':item?.finding||item?.sign,axis:cyst?'Сравните содержимое кист. На втором снимке оцените кисту справа у пациентки.':diff,limit:caution,title:cyst?'Геморрагическая киста справа':item?.title,
  frame:cyst&&ref?{...ref,zoom:[.39,.72,1.5],label:'Справа киста, слева дисгерминома'}:ref});
 host.querySelectorAll(':scope > .fcStrip,:scope > .fcBelow').forEach(n=>n.remove());
 const root=node('div'),bar=node('nav'),body=node('div'),below=node('div');
 const normalView=id===normal[key]||kind==='ec'&&['normal-premenopause','normal-postmenopause'].includes(c.id);
 const sample=worked423(kind,c.id,{title,description:report,conclusion:extra.conclusion||c.conclusion||end});
 if(kind==='cc'&&!c.panels?.length)sample.notice='Учебная формулировка к схеме. Данных конкретной пациентки нет.';
 if(extra.limitation)sample.notice='По этой подборке категория O-RADS MRI не присваивается. '+extra.limitation;
 bindViewer221(root,c.id,sample,normalView);
 root.dataset.context423=kind;
 root.dataset.fc=id;root.className='fcStrip';below.className='fcBelow';
 const jump=()=>{const tabs=[...document.querySelectorAll('header,.sectionTabs,.tabs')].filter(n=>n.offsetHeight&&['sticky','fixed'].includes(getComputedStyle(n).position));root.style.scrollMarginTop=(8+tabs.reduce((s,n)=>s+n.offsetHeight,0))+'px';root.scrollIntoView({block:'start',behavior:'instant'})};
 root.append(node('strong',title),body,bar);anchor.before(root);after.after(below);
 let current=0;
 function show(i){
  current=i;body.replaceChildren();root.classList.toggle('fcBrief',!i);
  [...bar.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
  if(!i){
   if(extra.limitation)body.append(node('small','Неполная подборка · без категории O-RADS MRI'));
   const method=c.panels?.[0]?.modality;
   if(method&&method!=='МРТ')body.append(node('small','Первый кадр · '+method));
   if(!c.panels?.length&&kind!=='endo')body.append(node('small','Нет отдельного клинического снимка'));
   for(const [name,value] of [['Признак',sign],['Отличие',c.check||c.comparison||diff],['Ловушка',extra.limitation||caution]]){
    const p=node('p',brief(value));p.prepend(node('b',name+' · '));body.append(p)
   }
  }else{
   body.append(button('‹ К снимкам и признакам',()=>{show(0);jump()}));
   if(i===1){
    if(extra.compare){extra.compare(body);return}
    body.append(node('p',sign),node('p',diff),node('p',caution));
    const box=node('div','Загрузка сравнения…');body.append(box);
    import('./female-pelvis-navigator-data.js').then(({cases,leadingFrame,normalLinks})=>{
     const src=cases.find(x=>x.id===id),other=cases.find(x=>x.id===peer);
     box.replaceChildren();
     if(!src)return;
     const a=node('a');
     if(!other||peer===id||(!pairs.some(p=>p.includes(id))&&['endo','fist','post'].includes(kind))){
      const u=new URL(normalLinks(src)[0],location.href);if(!initial.has('fromNavigator14')){u.searchParams.delete('fromNavigator14');u.searchParams.delete('returnNavigator14')}a.href=u.href;a.textContent='Сопоставить с нормальной анатомией';box.append(a);return
     }
     const index=leadingFrame(other),f=other.frames[index];
     box.append(node('strong',other.title),node('p',other.description));
     if(f){
      const img=node('img');img.className='fcPeer';img.src=f.file;img.alt=f.label;
      if(f.crop){
       const [w,h,x,y,cw,ch]=f.crop,frame=node('div');
       frame.style.cssText='position:relative;overflow:hidden;margin:auto;width:100%;aspect-ratio:'+cw+'/'+ch+';max-width:'+42*cw/ch+'vh';
       img.style.cssText='position:absolute;max-width:none;max-height:none;height:auto;width:'+100*w/cw+'%;left:'+(-100*x/cw)+'%;top:'+(-100*y/ch)+'%';
       frame.append(img);box.append(frame)
      }else box.append(img);
      box.append(node('small',f.method+' · '+f.label+' · '+(f.credit||other.source)))
     }
     const url=new URL(other.dest(index),location.href);if(!initial.has('fromNavigator14'))url.searchParams.delete('fromNavigator14');
     a.href=url.href;a.textContent='Открыть сравниваемый случай';box.append(a)
    }).catch(()=>{box.textContent='Сравнение недоступно. Откройте норму из галереи.'})
   }else{
    if(normalView)body.append(node('p','Открыта норма. Заключение по патологии не формируется.'));
    else if(!appendCasePair(body,title,sample.description,sample.conclusion,c.id,sample.notice,sample.refs)){
     body.append(node('strong',title),node('p',sign));
    }
    if(kind==='ov'||extra.limitation||kind==='cc'&&!c.panels?.length)return;
    const more=node('details');
    more.append(node('summary','Дополнительно · шаблон для заполнения'));
    const area=node('textarea'),status=node('small');area.value=i===2?fields:'МР-признаки […]. Локализация […]. Степень уверенности и ограничения […].';
    area.setAttribute('aria-label','Шаблон для заполнения');status.setAttribute('role','status');
    more.append(area,button('Копировать шаблон',async()=>{try{await navigator.clipboard.writeText(area.value);status.textContent=' Скопировано'}catch{area.focus();area.select();status.textContent=' Текст выделен для копирования'}}),status)
    body.append(more);
   }
  }
 }
 bar.append(button('Снимки',()=>{show(0);jump()}));
 for(const [i,s] of ['Отличия','Описание','Заключение'].entries())bar.append(button(s,()=>{show(current===i+1?0:i+1);jump()}));
 below.append(button('Сопоставить с '+(pairs.some(p=>p.includes(id))?'похожим случаем':'нормой'),()=>{show(1);jump()}));
 show(0);
 queueMicrotask(()=>{
  if(!root.isConnected)return;
  if(kind==='adeno'||kind==='myoma'){
   const grid=host.parentElement.querySelector('.figogrid');
   const end=kind==='myoma'&&c.figo===null?document.getElementById('myomaDetail'):grid;
   const notes=document.getElementById(kind+'Finding')?.closest('.card');
   const caption=host.querySelector('#'+kind+'Caption');
   if(end){
    foldCase(host,end,[below,caption,notes,host.querySelector('#'+kind+'Credit'),host.querySelector('#'+kind+'Norm'),host.querySelector('.'+kind+'Compare'),grid?.children[1]],id);
    return;
   }
  }
  const scope=kind==='ov'?host.parentElement:host;
  const plate=scope.querySelector('.case-scheme,.ec-scheme,.f12-scheme,.a11-scheme,.endoScheme,.ovGuideFigure,[data-case-scheme],.ovScheme');
  const end=plate||after;
  const extra=following(end).filter(n=>!n.matches('.ec8-controls,.endoChoices,.ovPager,#adenoFrames,#myomaFrames,select,.fcStrip'));
  foldCase(host,end,[below,...extra],id);
 });
 const param={adeno:'caseAdeno',myoma:'caseMyoma',ov:'ovcase',endo:'endocase',stage:'ucase281',cc:'ccdiff',ec:'ecdiff',vag:'vagcase',anomaly:'anomaly',floor:'floorCase',fist:'fistCase',post:'postCase'}[kind];
 if(!extra.compare&&!positioned&&initial.get(param)===c.id){
  const align=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!positioned&&root.isConnected&&root.offsetHeight){positioned=true;jump()}}));
  if(document.readyState==='complete')align();else window.addEventListener('load',align,{once:true})
 }
}
