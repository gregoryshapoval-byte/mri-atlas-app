import {navTarget} from './topic-routes23.js';
import * as profiles23 from './knee-profiles.js';
import {appendDifferential} from './differential22.js';
import {kneeExamples,kneeFrameReport} from './knee-examples421.js';
import {bindViewer221,kneeForm,openForms,showPair} from './report-forms18.js';
import {diagnostic} from './diagnostic-pairs.js';
import {rememberCase,favoriteButton} from './personal252.js';
import {attachmentCard} from './knee-attachments.js';
import {photo} from './knee-ligament-guide.js';
import * as findings from './knee-findings.js';

const axes={
 meniscus:'Где дефект относительно корня, капсулы и свободного края?',
 cruciate:'Проследите сохранные волокна от одного прикрепления до другого.',
 collateral:'Уточните уровень и слой повреждения.',
 motion:'Сопоставьте ход волокон и окружающие ткани в двух плоскостях.',
 cartilage:'Сравните глубину дефекта с толщиной соседнего хряща.',
 subchondral:'Оцените участок между линией и суставной поверхностью.',
 spaces:'Проследите границы и сообщение с суставом.',
 inflammation:'Разделите жидкость и изменённую синовиальную оболочку.',
 nerves:'Проследите отношение находки к нерву и сосудам на соседних срезах.',
 focal:'Сопоставьте локализацию, границы и состояние кортикального слоя.',
 post:'Уточните вид операции, срок и изменения в сравнении с предыдущей МРТ.'
};
const pairs=new Map();
function pair(a,b,axis){
 pairs.set(a,[b,axis]);pairs.set(b,[a,axis]);
}
pair('meniscus-posterior-root-three-planes','meniscus-ramp','Корень у плато или периферия заднего рога у капсулы?');
pair('meniscus-root-avulsion','meniscus-extrusion','Сверьте непрерывность корня и положение тела мениска по отдельности.');
pair('meniscus-meniscofemoral','meniscus-zip-lateral','Проследите ход связки Врисберга относительно заднего рога.');
pair('meniscus-longitudinal','meniscus-bucket-handle','Есть ли смещение фрагмента в межмыщелковую вырезку?');
pair('meniscus-horizontal','meniscus-horizontal-flap','Проследите оба листка и положение лоскута.');
pair('subchondral-sifk','subchondral-sif-on','На T2 FS оцените сигнал между линией перелома и пластинкой.');
pair('cartilage-deep','cartilage-full','Сохранился ли слой хряща на дне дефекта?');
pair('cartilage-shallow','cartilage-signal','Есть ли нарушение поверхности хряща?');
pair('spaces-0','spaces-4','Проследите шейку и анатомические границы скопления жидкости.');
pair('inflammation-0','inflammation-1','Сопоставьте жидкость и синовиальную оболочку до и после усиления.');
pair('nerves-0','nerves-1','Нерв расширен изнутри или оттеснён кистой?');
pair('post-intact','post-tear','Проследите трансплантат между каналами.');
pair('post-repair','post-retear','Сверьте зону шва с исходным разрывом и сроком после операции.');
pair('collateral-mcl-partial','collateral-mcl-full','Остаётся ли непрерывный мостик волокон?');
for(const key of ['acl','pcl']){
 pair('cruciate-'+key+'-partial','cruciate-'+key+'-complete','Прослеживаются ли непрерывные волокна через зону дефекта?');
 pair('cruciate-'+key+'-normal','cruciate-'+key+'-mucoid','Сравните толщину связки и ход пучков.');
}
export function caseDetails(c){
 const row=findings[c.zone]?.[c.key];
 const [peer,axis]=pairs.get(c.id)||[];
 const diff=axis||(Array.isArray(row)?row[1]:row)||axes[c.zone];
 const example=kneeExamples[c.id];
 if(example)return {peer,diff,report:example[0],conclusion:example[1]};
 const conclusion=c.conclusion||(Array.isArray(row)?row[2]:null)||examples[c.zone]?.[c.key];
 return {peer,diff,conclusion,report:c.report||descriptions[c.id]};
}
const node=(tag,text='')=>{const el=document.createElement(tag);el.textContent=text;return el};
function action(text,fn){
 const b=node('button',text);b.type='button';b.onclick=fn;return b;
}
export function installReader(library){
 const byId=new Map(library.map(c=>[c.id,c]));
 const dlg=node('dialog');dlg.id='kReader';dlg.setAttribute('aria-labelledby','kTitle');
 document.body.append(dlg);
 let dispose=()=>{},current,initial,previousFocus;
 const index=new Map();
 const close=()=>{
  dispose();dlg.close();document.documentElement.classList.remove('kReading');
  previousFocus?.focus?.({preventScroll:true});
 };
 function open(c){
  const incoming=location.hash==='#case='+c.id;
  const frame=incoming?(new URLSearchParams(location.search).get('quickFrame')??new URLSearchParams(location.search).get('frame')):null;
  let dest=navTarget(c.id,frame);
  if(c.id==='meniscus-ramp'&&(!frame||frame==='0'))dest='knee.html?guide419=rampClassification335#rampClassification335';
  const target={cruciate:'cruciate-ligaments',collateral:'collateral-ligaments',cartilage:'cartilage',subchondral:'knee-sif'}[c.zone];
  if(target&&profiles23[c.zone].some(([key])=>key===c.key))
   dest=target+'.html?guide='+c.key+'&frame='+(Number(frame)||0)+'#ligGuide';
  if(dest){
   if(incoming){
    // A legacy case link is replaced before the reader opens. Its parent
    // remains the original search, guide or finding sheet, not this redirect.
    const entry=history.state?.atlasEntry;
    if(entry?.panel||entry?.search||entry?.filtered){
     try{
      const scope=window.frameElement?.dataset.entryScope;
      const key='atlas-entry-433'+(scope?':'+scope:'');
      sessionStorage.setItem(key,JSON.stringify({...entry,to:dest.split(/[?#]/)[0],time:Date.now()}));
     }catch{}
    }
    location.replace(dest);
   }else location.assign(dest);
   return;
  }
  dispose();current=c;
  const title=node('h2',c.title);title.id='kTitle';title.dataset.id=c.id;
  const head=node('div');head.className='kHead';
  const back=action('‹ Назад',()=>{
   if(initial!==current){open(initial);return}
   if(history.state?.kFromList)history.back();
   else if(document.referrer.split('?')[0].endsWith('/region.html'))history.back();
   else {history.replaceState(null,'',location.pathname+location.search);close()}
  });
  const home=node('a','Колено');home.href='region.html?area=knee';
  head.append(back,title,home);
  const tabs=node('div');tabs.className='kTabs';
  const body=node('div');body.className='kBody';
  const main=node('section'),detail=node('section');detail.hidden=true;
  const brief=node('div');brief.className='kBrief';
  const short=c.zone==='nerves'&&c.frames.length;
  const sign=short?c.sign.split('. ')[0]+'.':c.sign;
  const trap=short?'Контакт кисты с нервом сам по себе не доказывает компрессию.':c.trap;
  for(const [name,value] of [['Признак',sign],['Отличие',c.diff],['Ловушка',trap]]){
   const line=node('p');line.append(node('b',name+' · '),value);brief.append(line);
  }
  main.append(brief);
  const more=node('div');more.className='kMore';
  const peer=byId.get(c.peer||related.get(c.id));
  const visibility={
   'meniscus-ramp':'Ищите разрыв контура. Изолированная жидкость в завороте неспецифична.',
   'meniscus-zip-lateral':'Проследите линию за местом слияния со связкой Врисберга.'
  };
  const fs=peer?.id==='subchondral-sif-on'&&peer.frames.find(f=>/T2 FS/.test(f.label));
  diagnostic(main,{caseId:c.id,sign,peerSign:peer?.sign,title:peer?.title,frame:c.peer&&(fs||peer?.frames[0]),axis:c.diff,limit:visibility[c.id]||c.trap});
  if(peer)more.append(action((c.peer?'Сравнить · ':'По теме · ')+peer.title,()=>open(peer)));
  const source=node('a','Открыть исходный раздел');source.href=c.route;more.append(source);
  const entry=rememberCase('knee-navigator.html#case='+c.id);
  const frameKey='knee-frame:'+c.id;
  if(!index.has(c.id))try{
   const i=Number(sessionStorage.getItem(frameKey));
   if(Number.isInteger(i)&&i>=0&&i<c.frames.length)index.set(c.id,i);
  }catch{}
  const review=node('details');review.className='kReview';
  review.append(node('summary','Полный разбор'));
  if(c.frames.length){
   const panel=node('button'),crop=node('span'),img=node('img'),tools=node('div'),label=node('span'),note=node('p'),credit=node('small');
   panel.className='kPhoto';panel.setAttribute('aria-label','Переключить масштаб');
   crop.append(img);panel.append(crop);tools.className='kTools';
   const fit=action('Весь кадр',()=>{});
   function draw(delta){
    dispose();
    const length=c.frames.length,i=((index.get(c.id)||0)+delta+length)%length;
    index.set(c.id,i);
    try{sessionStorage.setItem(frameKey,String(i))}catch{}
    const f=c.frames[i];
    const linked=kneeFrameReport(c.id,f);
    if(linked)bindViewer221(title,linked.id,{...linked,notice:'По выбранному кадру.'});
    else{delete title.dataset.viewer221;delete title.viewerReport221}
    label.textContent=(i+1)+'/'+length+' · '+(f.label||'МРТ');
    note.textContent=[f.note,f.context].filter(Boolean).join(' ');
    credit.textContent=(f.source||'').replace(/<[^>]*>/g,'');
    fit.textContent='Весь кадр';
    dispose=photo(panel,f,f.zoom,fit);
    img.alt=f.note||c.title;
    img.onerror=()=>{note.textContent='Кадр недоступен. Откройте полный раздел.'};
   }
   if(c.frames.length>1){
    const prev=action('‹',()=>draw(-1)),next=action('›',()=>draw(1));
    prev.setAttribute('aria-label','Предыдущий кадр');next.setAttribute('aria-label','Следующий кадр');
    tools.append(prev,label,next,fit);
   }else tools.append(label,fit);
   main.append(panel,tools);
   if(c.zone==='meniscus' && /^(zip-lateral|ramp|ramp-type[12345][ab]?)$/.test(c.key)){
    main.append(attachmentCard(c.key,review));
   }else if(c.diagram){
    const plate=node('div');plate.className='kPlate';plate.innerHTML=c.diagram;
    main.append(plate);
   }
   review.append(note,credit);draw(0);
  }else main.append(node('p','Только ориентиры. Для этого примера нет МР-кадра.'));
  if(c.supplement)review.insertAdjacentHTML('beforeend',c.supplement);
  review.append(more);
  if(entry)review.append(favoriteButton(entry));
  main.append(review);
  body.append(main,detail);dlg.replaceChildren(head,tabs,body);
  const show=mode=>{
   main.hidden=mode>0;detail.hidden=!mode;detail.replaceChildren();
   for(const [i,b] of [...tabs.children].entries())b.setAttribute('aria-pressed',String(i===mode));
   if(mode===1){
    detail.append(node('h3',c.title),node('p',c.sign),node('b','Что сопоставить'),node('p',c.diff),node('p',c.trap));
    if(peer){
     detail.append(node('h3',(c.peer?'Сравнение · ':'По теме · ')+peer.title),node('p',peer.sign),node('p',peer.trap),
      action('Открыть пример',()=>open(peer)));
    }
   }
   if(mode>=2){
    const form=kneeForm(c.id);
    const i=index.get(c.id)??0,f=c.frames[i],row=kneeFrameReport(c.id,f);
    const example=node('details');
    example.dataset.sourceKind='teaching';
    example.append(node('summary','Учебный пример · сторона и размеры условны'),
      node('b','Описание'),node('p',c.report||form?.description||c.sign),
      node('b','Заключение'),node('p',c.conclusion||form?.conclusion||c.title));
    if(row){
     const linked=node('div');
     showPair(linked,row);
     detail.append(node('small','По материалам иллюстрации · кадр '+(i+1)+' из '+c.frames.length),linked);
     if(f.source)detail.append(node('small',f.source.replace(/<[^>]*>/g,'')));
    }else{
     detail.append(node('small',f?'Для этого кадра нет связанного описания.':'Карточка без МР-кадра.'));
     appendDifferential(detail,c.id);
     example.open=true;
    }
    if(form)example.append(action('Если есть сомнения · что проверить',e=>openForms([{...form,title:c.title,description:c.report,conclusion:c.conclusion}],e.currentTarget,form.id,true)));
    detail.append(example);
   }
   body.scrollTop=0;
  };
  [c.frames.length?'Снимки':'Ориентиры','Отличия','Описание и заключение'].forEach((label,i)=>tabs.append(action(label,()=>show(i))));
  show(0);
  if(!dlg.open){previousFocus=document.activeElement;dlg.showModal();document.documentElement.classList.add('kReading')}
  back.focus({preventScroll:true});
 }
 function sync(){
  initial=byId.get(location.hash.slice(6));
  if(location.hash.startsWith('#case=')&&initial)open(initial);
  else if(dlg.open)close();
 }
 document.getElementById('results').addEventListener('click',e=>{
  const a=e.target.closest('a[href*="#case="]');
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();history.pushState({kFromList:true},'',a.href);sync();
 });
 dlg.oncancel=e=>{e.preventDefault();dlg.querySelector('.kHead button').click()};
 // Only an explicit preview link selects its frame before the reader restores session state.
 const requested=new URLSearchParams(location.search).get('quickFrame');
 const target=location.hash.startsWith('#case=')&&byId.get(location.hash.slice(6));
 if(target&&requested==='0'&&target.frames.length)index.set(target.id,0);
 window.addEventListener('hashchange',sync);sync();
}
// Findings and wording apply only to the named teaching cases.
// No side, measurement or surgical stability is inferred from the case title.
const examples={
 meniscus:{
 horizontal:'Горизонтальный разрыв [отдел, мениск].',
 longitudinal:'Продольный вертикальный разрыв [отдел, мениск] с выходом на обе суставные поверхности.',
 'partial-thickness':'Вертикальный разрыв заднего рога [мениск] на часть толщины.',
 radial:'Радиальный разрыв [отдел, мениск] на [часть ширины / всю ширину].',
 'root-avulsion':'МР-признаки отрыва заднего корня [мениск] у места прикрепления.',
 extrusion:'Экструзия тела [мениск] на [ ] мм.',
 ramp:'МР-признаки периферического повреждения заднего рога медиального мениска в менискокапсулярной зоне.',
 'vertical-flap':'Радиально-косой разрыв [отдел, мениск] со смещением лоскута.',
 'horizontal-flap':'Лоскутный разрыв тела медиального мениска со смещением фрагмента в менискотибиальный карман.',
 'bucket-handle':'Разрыв [мениск] по типу «ручки лейки» со смещением фрагмента в межмыщелковую вырезку.',
 'transverse-ligament':'Видимая щель соответствует границе поперечной связки колена и переднего рога мениска.',
 meniscofemoral:'Линейный сигнал в зоне заднего рога соответствует границе мениска и менискофеморальной связки.',
 'ramp-type1':'Повреждение верхнего менискокапсулярного прикрепления заднего рога медиального мениска.',
 'ramp-type2':'Частичный периферический разрыв заднего рога медиального мениска с выходом на бедренную поверхность.',
 'ramp-type3a':'Нижний периферический разрыв заднего рога медиального мениска с сохранённым менискотибиальным прикреплением.',
 'ramp-type3b':'Нижний периферический разрыв заднего рога медиального мениска с повреждением менискотибиального прикрепления.',
 'ramp-type4a':'Сквозной вертикальный разрыв периферической части заднего рога медиального мениска.',
 'ramp-type4b':'Полное нарушение заднего менискокапсулярного соединения медиального мениска.',
 'ramp-type5':'Двойной вертикальный разрыв периферической части заднего рога медиального мениска.',
 'zip-lateral':'Периферический разрыв заднего рога латерального мениска у связки Врисберга (ZIP).',
 'flipped-posterior-horn':'Смещение заднего рога латерального мениска кпереди.',
 'posterior-root-three-planes':'МР-признаки разрыва заднего корня медиального мениска.'
 },
 cruciate:{
 'acl-normal':'Непрерывность передней крестообразной связки сохранена.',
 'pcl-normal':'Непрерывность задней крестообразной связки сохранена.',
 'acl-avulsion':'Костный отрыв в области большеберцового прикрепления передней крестообразной связки.',
 'pcl-avulsion':'Костный отрыв в области большеберцового прикрепления задней крестообразной связки.'
 },
 collateral:{
 'mcl-edema':'Отёк вокруг медиальной коллатеральной связки с сохранённой непрерывностью волокон.',
 'mcl-partial':'Частичный разрыв медиальной коллатеральной связки [уровень].',
 'mcl-full':'Полный разрыв медиальной коллатеральной связки у бедренного прикрепления.',
 'mcl-both':'Проксимальное повреждение поверхностной и глубокой порций медиальной коллатеральной связки.',
 'deep-mcl':'Повреждение менискобедренной части глубокой порции медиальной коллатеральной связки.',
 pol:'Задняя косая связка — [характер и уровень изменений, сохранность волокон].',
 stener:'Дистальный отрыв медиальной коллатеральной связки со смещением поверх сухожилий гусиной лапки.',
 entrapment:'Отрыв медиальной коллатеральной связки со смещением волокон под медиальный мениск.',
 'lcl-partial':'Частичный разрыв малоберцовой коллатеральной связки в средней трети.',
 'lcl-distal':'Дистальный отрыв малоберцовой коллатеральной связки с ретракцией. Отрыв шиловидного отростка малоберцовой кости.',
 pfl:'Частичное повреждение подколенно-малоберцовой связки.',
 popliteus:'Повреждение подколенного комплекса в сочетании с частичным повреждением коллатеральной связки.',
 multi:'Сочетанное повреждение заднелатерального комплекса [перечислить достоверно изменённые структуры].',
 'proximal-avulsion':'Костный отрыв в зоне бедренного прикрепления малоберцовой коллатеральной связки и сухожилия подколенной мышцы.',
 'arcuate-uncertain':'Оценка дугообразной связки ограничена. Уверенно судить о её целостности по представленным срезам затруднительно.'
 }
};
const descriptions={
 'meniscus-transverse-ligament':'У переднего рога прослеживается граница между мениском и поперечной связкой колена. На соседних срезах виден ход связки.',
 'meniscus-meniscofemoral':'Рядом с задним рогом определяется линейная структура, на соседнем срезе прослеживаемая позади задней крестообразной связки.',
 'meniscus-zip-lateral':'В месте соединения заднего рога латерального мениска со связкой Врисберга определяется щель протяжённостью [ ] мм.',
 'meniscus-flipped-posterior-horn':'Задний рог латерального мениска смещён кпереди. Положение фрагмента [ ], размеры [ ] мм.',
 'cruciate-acl-normal':'Волокна передней крестообразной связки непрерывно прослеживаются между бедренным и большеберцовым прикреплениями.',
 'cruciate-pcl-normal':'Задняя крестообразная связка имеет ровный контур, низкий сигнал и непрерывный ход волокон.'
};
// Neighbouring topics are explicit, not a differential diagnosis inferred
// from menu order. A confirmed comparison above always takes precedence.
const related=new Map();
function group(zone,keys){
 const ids=keys.split(' ').map(key=>zone+'-'+key);
 ids.forEach((id,i)=>related.set(id,ids[(i+1)%ids.length]));
}
group('meniscus','partial-thickness longitudinal radial root-avulsion posterior-root-three-planes extrusion');
group('meniscus','vertical-flap horizontal-flap flipped-posterior-horn bucket-handle');
group('meniscus','transverse-ligament meniscofemoral');
group('meniscus','ramp-type1 ramp-type2 ramp-type3a ramp-type3b ramp-type4a ramp-type4b ramp-type5 ramp');
group('cruciate','acl-avulsion acl-complete');
group('cruciate','pcl-avulsion pcl-complete pcl-chronic pcl-normal');
group('collateral','mcl-edema mcl-partial mcl-full mcl-both deep-mcl pol stener entrapment');
group('collateral','lcl-partial lcl-distal proximal-avulsion multi popliteus pfl arcuate-uncertain');
group('cartilage','normal signal shallow deep full');
group('cartilage','patella-chondropathy patella-full dislocation');
group('cartilage','medial-full full-femoral mosaic full');
group('cartilage','chondral-fragment osteochondral ocd delamination');
group('subchondral','sifk-root sif-plateau2025 sifk sifk-healing borderline sif-early sif-osteomalacia');
group('subchondral','pd-zone pd-progression early-on on-evolution on-enhancement on-dissect on-and-sif on-late on-small on-pd2025 sif-on');
group('subchondral','avn sif-on cartilage sifk');
group('motion','0 1 4 6');
group('motion','2 3 5');
group('spaces','1 2 7 8 5 6');
group('spaces','3 0');
group('inflammation','2 0 1 3 4 5');
group('nerves','2 7 0 5 6 1 8');
group('nerves','3 4');
group('focal','0 1 2 5 6');
group('focal','3 4');
group('post','node roof cyst intact');
group('post','ramp repair retear resection');
group('post','mosaic flap');
