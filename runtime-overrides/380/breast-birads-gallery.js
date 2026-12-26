import {cases,biCases} from './breast-quick.js';
import {atlasExamples} from './breast-atlas.js';
import {categoryExamples} from './breast-birads-examples.js';

// Only scores explicitly given for that example. The comparison links below
// must never supply a BI-RADS assessment to the original clinical record.
const publications={
 'pmc8531154-2.jpg':['2','Узел · на МРТ 2, ранее 3'],
 'pmc8531154-6.jpg':['4','Растущий узел · фиброаденома'],
 'pmc8531154-8.jpg':['5','Инвазивная протоковая карцинома']
};
const graded={'segmental-dcis':['4','Учебная оценка до биопсии'],adenosis:['5','Оценка в публикации']};
const related={
 '2':['fibroadenoma','fat-necrosis','scar','seroma'],
 '3':['fibroadenoma','invasive-mass','pmc8531154-2.jpg','pmc13266119-4.jpg'],
 '4':['linear-idc','clumped-ilc','linear-inflammation','papilloma','recurrence','enhancing-fat-necrosis','pmc4841862-2.jpg','pmc4841862-3.jpg'],
 '5':['invasive-mass','rim-cancer','abscess','pmc9975519-11.jpg','pmc13266119-2.jpg']
};
const sections={real:'Узлы и NME',mimics:'Имитаторы',postop:'После операции',implants:'Импланты',bpe:'Фон и структура',staging:'Распространение',response:'Ответ на лечение'};
const station={background:'Симметричный фон',vessel:'Сосуд и ROI',cysts:'Простые кисты',fibro:'Фиброаденома',invasive:'Инвазивная карцинома',nme:'Сегментарное NME',adenosis:'Аденоз · цветовая карта'};
const reports={mass:'4',nme:'4','v22-3':'4','v22-132':'2','v22-8':'2'};
const rows=[
 ...biCases.map(c=>({...c,group:'МР-примеры BI-RADS'})),
 ...Object.values(cases).map(c=>({...c,group:sections[c.page],score:graded[c.id]?.[0],note:graded[c.id]?.[1]||c.sign})),
 ...atlasExamples.map(c=>({id:c.file,title:publications[c.file]?.[1]||c.title,group:'Атлас сравнений',note:c.topic,score:publications[c.file]?.[0],open:c.open})),
 ...Object.entries(station).map(([pattern,title])=>({group:'Станция GE',id:'ge-'+pattern,title,url:'breast-station.html?geCase='+pattern+'#geCases'})),
 ...['Минимальное','Слабое','Умеренное','Выраженное'].map((title,i)=>({group:'Фоновое усиление',title:title+' · 3 примера',url:'bpe-series.html?grade='+i})),
 ...Object.entries(categoryExamples).flatMap(([score,examples])=>examples.map(([title],index)=>({
   title,score,group:'Учебные схемы',url:'breast-mri.html?birads='+score+'&scheme='+index+'#bi-scheme-'+index
 }))),
 ...[
  ['3','Когда уместна категория 3','breast-birads.html#category3-example'],
  ['4','Сегментарное усиление на фоне BPE','breast-bpe.html#bpe-birads4'],
  ['4','Новое усиление в ложе резекции','breast-postop.html#postop-birads4'],
  ['4','Узел слева · заключение на станции GE','breast-station.html?reportBI=4#errors']
 ].map(([score,title,url])=>({score,title,url,group:'Примеры формулировок'}))
];
const peers={2:['ge-cysts'],3:['ge-fibro','ge-vessel'],4:['ge-nme'],5:['ge-adenosis','ge-invasive']};
const make=(tag,text='')=>{const el=document.createElement(tag);el.textContent=text;return el};
const style=make('style',`
body:has(#birads:not([hidden])) .tabs{top:0!important}
body:has(#birads:not([hidden])) :is(#atlasTasks,#clinicalKeys,#formLink18,[data-quick-report]){display:none!important}
.biLinks{display:flex;gap:6px;margin:6px 0}
.biLinks :is(button,a),.biList :is(a,button,input){font:600 14px/1.3 system-ui;color:#b1eee4;background:#193540;border:1px solid #41626b;border-radius:10px;box-sizing:border-box;padding:8px;min-height:44px;white-space:normal;text-decoration:none}
.biLinks :is(button,a){flex:1;display:grid;place-items:center;text-align:center;margin:0}
dialog.biList{max-width:min(94vw,600px);width:100%;padding:0;background:#111f2a;color:#ecf5fa;border:1px solid #406171;border-radius:16px;max-height:88dvh;overscroll-behavior:contain}
.biList::backdrop{background:#010710bc}
.biList .biTop{position:sticky;top:0;background:#152733;display:grid;grid-template-columns:1fr auto;align-items:center;gap:6px;padding:8px;z-index:1}
.biList .biTop input{width:100%;grid-column:1/-1;font-weight:400;background:#0d1922;color:white}
.biList .biTop input::placeholder{color:#acbdc9}
.biList .biItems{padding:0 10px 12px}
.biList h3{margin:14px 0 6px;font:650 15px/1.35 system-ui;color:#ffcf95}
.biList .biItems :is(a,button){display:block;width:100%;text-align:left;margin:5px 0;color:#e3eff4;background:#182c3a}
.biList small{display:block;color:#a6cecd;font:400 13px/1.35 system-ui;margin-top:3px}
`);
document.head.append(style);
async function browse(score,opener,previous){
 const {pageExamples,openForms}=await import('./report-forms18.js');
 if(!opener.isConnected||document.querySelector('.biList[open]'))return;
 const dlg=make('dialog'),top=make('div'),items=make('div'),search=make('input'),close=make('button','Закрыть');
 const title=score?'Примеры BI-RADS '+score:'Все примеры МЖ';
 dlg.className='biList';dlg.setAttribute('aria-label',title);items.className='biItems';top.className='biTop';
 search.type='search';search.placeholder='Поиск по примерам';search.setAttribute('aria-label',search.placeholder);
 close.onclick=()=>dlg.close();top.append(make('strong',title),close,search);dlg.append(top,items);
 const forms=new Map(['birads','mri',...Object.keys(sections)].flatMap(page=>pageExamples('breast-'+page)).map(r=>[r.id,r]));
 const records=[...rows,...[...forms.values()].map(form=>({
   title:form.title.replace(/ · BI-RADS [2-5]$/,''),score:reports[form.id],group:'Примеры формулировок',open:()=>openForms([form],opener,form.id)
 }))];
 const normalize=s=>s.toLowerCase().replaceAll('ё','е').replace(/би[ -]?радс|bi[ -]?rads/g,'birads').replace(/нме/g,'nme');
 function draw(){
  const terms=normalize(search.value).trim().split(/\s+/),groups=new Map();
  for(const r of records){
   const grade=r.score?'BI-RADS '+r.score:'';
   const haystack=normalize([grade,r.title,r.group,r.note,r.aliases,r.id,...(r.tags||[])].join(' '));
   if(!terms.every(t=>haystack.includes(t)))continue;
   let heading=r.group;
   if(score){
    if(r.score?.[0]===score)heading=r.group==='МР-примеры BI-RADS'||r.group==='Атлас сравнений'||r.page?'МР-наблюдения':r.group;
    else if(related[score].includes(r.id))heading='Для сравнения по морфологии';
    else if(peers[score].includes(r.id))heading='Сопоставить на станции GE';
    else continue;
   }
   const item=make(r.url?'a':'button',(grade?grade+' · ':'')+r.title);
   if(r.note)item.append(make('small',r.note));
   if(r.id)item.dataset.example=r.id;
   if(r.url)item.href=r.url;
   item.onclick=()=>{
    if(r.url&&item.pathname!==location.pathname){
     const biReturn={score,query:search.value,y:dlg.scrollTop};
     history.replaceState({...history.state,biReturn},'');
    }
    dlg.close();r.open?.();
   };
   if(!groups.has(heading))groups.set(heading,[]);
   groups.get(heading).push(item);
  }
  items.replaceChildren();
  const order=score?['МР-наблюдения','Примеры формулировок','Учебные схемы','Для сравнения по морфологии','Сопоставить на станции GE']:groups.keys();
  for(const h of order)if(groups.has(h))items.append(make('h3',h),...groups.get(h));
  if(!groups.size)items.append(make('p','Нет совпадений'));
  dlg.scrollTop=0;
 }
 search.value=previous?.query||'';search.oninput=draw;draw();
 dlg.onclose=()=>dlg.remove();document.body.append(dlg);dlg.showModal();
 if(previous)dlg.scrollTop=previous.y;
}
export function exampleLinks(host,primary,category){
 const button=make('button','Все примеры МЖ');
 button.type='button';button.setAttribute('aria-haspopup','dialog');
 button.onclick=()=>browse(null,button);
 const more=make('button','Ещё по BI-RADS '+primary.score);
 more.type='button';more.setAttribute('aria-haspopup','dialog');
 more.onclick=()=>browse(primary.score,more);
 host.className='biLinks';
 if(category){
  if(category==='4B'||category==='4C'){
   more.textContent='Все примеры BI-RADS 4';
   const note=make('small','Отдельного МР-примера '+category+' нет.');
   note.style.gridColumn='1/-1';host.append(note,more,button);return;
  }
  const first=make('a','МР-пример · '+(primary.score==='3'?'3 · ловушка':primary.score==='4'?'4A':primary.score));
  first.href=primary.url;
  host.append(first);
 }
 host.append(more,button);
}

// The fragment selects a clinical observation, including its report and scheme.
(()=>{
 const cards=[...document.querySelectorAll('.birads-case')];
 const extra=document.getElementById('category3-example');
 const nav=document.getElementById('biMode');
 if(!nav)return;
 const links=make('div');
 nav.after(links);
 const criteria=document.getElementById('biCriteria');
 function display(){
  const target=document.getElementById(location.hash.slice(1));
  const card=target?.closest('.birads-case')||(extra.contains(target)?cards[1]:cards[0]);
  for(const item of cards)item.hidden=item!==card;
  extra.hidden=card.id!=='follow-up';
  for(const a of nav.children){
   if(a.hash==='#'+card.id)a.setAttribute('aria-current','page');
   else a.removeAttribute('aria-current');
  }
  links.replaceChildren();
  exampleLinks(links,biCases.find(c=>c.id===card.id));
  criteria.href='breast-mri.html?birads='+card.dataset.category+'#birads';
  criteria.textContent='Критерии BI-RADS '+card.dataset.category+' · справочник 0–6 ›';
  if(target?.closest('.case-answer'))card.querySelector('.case-answer').open=true;
  if(target===extra){
   const reveal=()=>requestAnimationFrame(()=>{
    if(location.hash==='#category3-example')extra.scrollIntoView({block:'start',behavior:'instant'});
   });
   if(document.readyState==='complete')reveal();else window.addEventListener('load',reveal,{once:true});
  }
  if(target===card)nav.scrollIntoView({block:'start',behavior:'instant'});
 }
 display();window.addEventListener('hashchange',display);
})();

// Restore the filtered directory when returning from another breast page.
window.addEventListener('pageshow',()=>{
 const {biReturn,...rest}=history.state||{};
 if(!biReturn)return;
 history.replaceState(rest,'');
 const buttons=document.querySelectorAll('.biLinks button');
 const opener=buttons[biReturn.score?0:buttons.length-1];
 if(opener)browse(biReturn.score,opener,biReturn);
});
