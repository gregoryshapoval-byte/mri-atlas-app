import {readList} from './bone-tools.js';
import {catalog} from './search252-catalog.js';

const sections={
  signs:['Не знаю, что это','Подбор по МР-признакам','guideMarrow'],
  lesion:['Случайный очаг','Границы, матрикс, кортикальный слой','mimicsMarrow','description mimics cartilage cysts'],
  swelling:['Отёк костного мозга','Травма, перегрузка, воспаление','edemaMarrow','edema fractures infection patterns subchondral'],
  plate:['Субхондральные изменения','Хрящ, перелом, остеонекроз','subchondralMarrow','subchondral patterns'],
  signal:['Изменение сигнала костного мозга','Норма, реконверсия, замещение','redMarrow','red diffuse normal patterns multiple'],
  danger:['Подозрение на опухоль','Распространение, метастазы, имитаторы','danger','spread multiple primary cartilage infection'],
  ssr:['SSR Bone-RADS','Одиночная случайная находка у взрослого','ssrMarrow'],
  catalog:['Все патологии','Полный справочник по темам','features']
};
const labels={
 t1:['Т1',['Т1 низкий','Т1 высокий','Как жир']],
 t2:['Т2 / Т2 FS',['Т2 низкий','Т2 высокий']],
 site:['Область',['Колено','Позвоночник','Бедро','Стопа','Таз','Плечо','Голень','Локоть']],
 zone:['Отдел',['Эпифиз','Метафиз','Диафиз','Позвонок','Субхондрально']],
 extra:['Признаки',['Отёк','Тёмная линия','Дольчатость','Склеротический ободок','Деструкция','Мягкотканный компонент','Уровни жидкости','Множественные очаги']]
};
// Index of teaching topics. Tags are not a diagnostic rule or a claim that every panel shows every sign.
const tags={
 'subchondral/sifk':'Колено Субхондрально Отёк Тёмная линия Т1 низкий SIFK недостаточностный перелом мыщелка бедренной кости',
 'subchondral/root':'Колено Субхондрально Тёмная линия перелом плато',
 'subchondral/sif-on':'Колено Субхондрально Отёк Тёмная линия Т2 низкий остеонекроз мыщелка',
 'subchondral/border':'Колено Субхондрально Т2 низкий',
 'subchondral/cartilage':'Колено Субхондрально Отёк мыщелка хрящ',
 'subchondral/systemic':'Колено Множественные очаги',
 'subchondral/hip':'Бедро Эпифиз Субхондрально Тёмная линия',
 'patterns/oa':'Колено Субхондрально Т1 низкий Т2 низкий артроз',
 'patterns/modic':'Позвоночник Позвонок Т1 низкий Т2 высокий Отёк модик',
 'patterns/active':'Таз Отёк КПС','patterns/postpartum':'Таз Отёк КПС',
 'edema/knee':'Колено Отёк Т2 высокий','edema/hip':'Бедро Отёк Т2 высокий',
 'edema/talus':'Стопа Отёк Субхондрально','edema/heel':'Стопа Отёк',
 'edema/disuse':'Стопа Отёк','edema/child':'Стопа','edema/vessel':'Стопа',
 'fractures/fatigue':'Голень Тёмная линия Отёк','fractures/reaction':'Голень Отёк',
 'fractures/sacrum':'Таз Отёк Тёмная линия','fractures/neck':'Бедро Таз Тёмная линия',
 'fractures/bruise':'Стопа Отёк','red/residual':'Колено','red/focal':'Позвонок Позвоночник',
 'mimics/typical':'Позвонок Позвоночник Т1 высокий Т2 высокий Как жир',
 'mimics/atypical':'Позвонок Позвоночник Т1 низкий Т2 высокий',
 'mimics/extension':'Позвонок Позвоночник Мягкотканный компонент',
 'mimics/island':'Позвонок Позвоночник Т1 низкий Т2 низкий костный островок',
 'mimics/fat':'Бедро Т1 высокий Как жир очаг бедренной кости','mimics/shoulder':'Плечо',
 'mimics/heel':'Стопа Как жир Т1 высокий','mimics/triangle':'Стопа',
 'cartilage/matrix':'Колено Метафиз Дольчатость Т1 низкий Т2 высокий хрящевой очаг',
 'cartilage/act':'Дольчатость Т1 низкий Т2 высокий АХО',
 'cartilage/grade':'Дольчатость Деструкция','cartilage/pelvis':'Таз',
 'cartilage/epiphysis':'Эпифиз Отёк','cysts/knee':'Колено Т1 низкий Т2 высокий',
 'cysts/elbow':'Локоть Т1 низкий Т2 высокий','cysts/simple':'Бедро Т1 низкий Т2 высокий',
 'cysts/levels':'Уровни жидкости','cysts/abc':'Уровни жидкости','cysts/danger':'Уровни жидкости Деструкция',
 'cysts/nof':'Метафиз Склеротический ободок','cysts/defect':'Метафиз Склеротический ободок',
 'infection/heel':'Стопа Т1 низкий Отёк','infection/early':'Стопа Отёк','infection/brodie':'Склеротический ободок',
 'primary/nidus':'Колено Отёк','primary/giant':'Эпифиз','primary/ewing':'Диафиз Мягкотканный компонент',
 'primary/central':'Метафиз Деструкция','primary/telangiectatic':'Уровни жидкости',
 'spread/mass':'Мягкотканный компонент','spread/solid':'Деструкция Мягкотканный компонент',
 'multiple/blastic':'Множественные очаги Т1 низкий Т2 низкий','multiple/intertrabecular':'Множественные очаги Т1 низкий Т2 высокий',
 'multiple/lymphoma':'Мягкотканный компонент','multiple/myeloma':'Множественные очаги',
 'diffuse/anemia':'Позвоночник Позвонок Т1 низкий','diffuse/dark':'Позвоночник Позвонок Т1 низкий Т2 низкий',
 'diffuse/replacement':'Позвоночник Позвонок Т1 низкий','normal/spine':'Позвонок Позвоночник','normal/hip':'Бедро Как жир'
};
const clean=s=>s.toLowerCase().replace(/ё/g,'е').replace(/t([12])/g,'т$1').replace(/гипоинтенсив[а-я]*/g,'низкий').replace(/гиперинтенсив[а-я]*/g,'высокий').replace(/колен[аеу]/g,'колено').replace(/отек[а-я]*/g,'отек');
const keyOf=url=>url.replace(/^bone-/,'').replace('.html#','/');
export function keywords(url) {return clean(tags[keyOf(url)]||'')}
export function words(term){
  return (clean(term).match(/т[12] (?:низкий|высокий)|(?:низкий|высокий) т[12]|\S+/g)||[])
    .map(w=>w.replace(/^(низкий|высокий) (т[12])$/,'$2 $1'));
}
const modules='normal red diffuse edema fractures subchondral patterns infection description mimics cysts cartilage primary multiple spread'.split(' ');
const topics=catalog.filter(i=>i.url.includes('.html#')&&modules.includes(keyOf(i.url).split('/')[0])).map(i=>{
 const key=keyOf(i.url),[mod,id]=key.split('/');
 return {...i,key,mod,id,text:clean([i.title,...(i.aliases||[]),tags[key]||''].join(' '))};
});
const el=(tag,text,cls)=>{const a=document.createElement(tag);if(text)a.textContent=text;if(cls)a.className=cls;return a};
function btn(label,fn){const b=el('button',label);b.type='button';b.onclick=fn;return b}
function link(title,url){const a=el('a',title);a.href=url;return a}
const stats={
 'cartilage/matrix':['Случайные энхондромы на МРТ колена · 2,9% из 449 рутинных исследований','18492914'],
 'mimics/typical':['Гемангиомы позвонков всех типов · 41% из 1000 пациентов с повторными МРТ через ≥3 года','35507423']
};

const prompts={
 signs:'Сначала выберите область и сигнал. Сопоставьте Т1 с жиром и мышцей, проверьте кортикальный слой и мягкие ткани.',
 lesion:'Уточните возраст, локализацию и границы очага. Проверьте матрикс, кортикальный слой, перелом и внекостный компонент.',
 swelling:'Проследите распределение отёка на жидкостно-чувствительной серии. На Т1 проверьте замещение жира и линию перелома.',
 plate:'Проверьте контур суставной поверхности, линию перелома и сигнал между ней и пластинкой. Сопоставьте с состоянием хряща.',
 signal:'Оцените симметрию, распределение и сохранность жира. Сравните Т1 с мышцей, в позвоночнике также с диском.',
 danger:'Проверьте разрушение кортикального слоя, перелом и мягкотканную массу. Оцените сустав, сосудисто-нервный пучок и другие очаги.'
};
const style=`
#cards .work{display:grid;gap:7px;min-width:0;color:#e5edf5;font:14px/1.35 system-ui}
#cards .work :is(button,a){color:#9fe6d9;background:#172b38;border:1px solid #33505e;border-radius:10px;font:inherit;min-height:42px;padding:8px;cursor:pointer;text-decoration:none;box-sizing:border-box;overflow-wrap:anywhere}
#cards .work .row{display:flex;gap:5px;flex-wrap:wrap;align-items:center}
#cards .work button[aria-pressed=true]{background:#86e2cf;color:#102129}
#cards .work .pick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
#cards .work select{font:inherit;background:#182b38;color:inherit;border:1px solid #33505e;padding:6px;border-radius:9px;width:100%;height:43px}
#cards .work .lead{background:#123036;border-left:3px solid #8ce4d6;padding:9px}
#cards .work small{display:block;color:#b5c8d8;font-size:12px}
#cards .work .alert{color:#ffd39e}
#cards .work .cases{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,290px),1fr));gap:8px}
#cards .work .case{background:#172632;padding:9px;border-radius:12px;min-width:0}
#cards .work .case a{display:block;font-weight:650}
#cards .work .scan{background:#05080c;height:168px;position:relative;overflow:hidden;border-radius:8px;margin:6px 0}
#cards .work .scan div{position:absolute;overflow:hidden}
#cards .work .scan img{position:absolute;max-width:none;max-height:none;pointer-events:none}
#cards .work .duo{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px}
#cards .work .duo .case{font-size:13px;padding:5px;overflow-wrap:anywhere}
#cards .work .duo .scan{height:140px}
#cards .work .case small a{display:inline;padding:0;border:none}
#cards .work .case button{margin-top:5px}
`;
const data=new Map();
async function lesson(mod){
 if(!data.has(mod))data.set(mod,import('./bone-'+mod+'.js').then(m=>m.cases));
 return data.get(mod);
}
function row(...children){const r=el('div','','row');r.append(...children);return r}
function saved(){
 try{return JSON.parse(sessionStorage.getItem('boneWork')||'{}')||{}}catch{return {}}
}
export function work(host,brainRow,icon,render){
 if(!document.getElementById('workStyle')){const css=el('style',style);css.id='workStyle';document.head.append(css)}
 let state=saved();
 if(location.hash==='#signs'){state={mode:'signs'};history.replaceState(null,'',location.pathname+location.search)}
 const persist=()=>{try{sessionStorage.setItem('boneWork',JSON.stringify(state))}catch{}};
 const go=mode=>{state={mode};persist();render();host.scrollIntoView({block:'start'})};
 const root=el('div','','work');host.append(root);
 const mode=state.mode;
 if(mode==='catalog'){root.append(btn('‹ По клинической задаче',()=>go('')));return false}
 if(!mode){
   root.append(row(link('Протокол','bone-protocol.html'),link('Сравнения','bone-guide.html'),link('Галерея','bone-lesions.html?from=bones#b282photos')));
   for(const [key,[title,description,id]] of Object.entries(sections)){
     const a=brainRow('a',{title,description,thumb:icon(id),url:key==='ssr'?'bone-ssr.html':undefined});
     if(key!=='ssr'){a.href='#'+key;a.onclick=e=>{e.preventDefault();go(key)}}
     a.dataset.task=key;
     root.append(a);
   }
   root.append(row(btn('★ Избранное',()=>go('stars')),btn('Последние 5',()=>go('recent'))));
   return true;
 }
 root.append(row(btn('‹ Задачи',()=>go('')),el('strong',sections[mode]?.[0]||(mode==='stars'?'Избранное':'Последние 5'))));
 if(['stars','recent'].includes(mode)){
   const list=readList(mode);
   if(!list.length)root.append(el('small','Откройте разбор. Нажмите ☆, чтобы сохранить его.'));
   for(const url of list)root.append(link(catalog.find(i=>i.url===url)?.title||url,url));
   return true;
 }
 root.append(el('div',prompts[mode],'lead'),link('Не пропустить · перелом, деструкция, мягкотканная масса','bone-spread.html#solid'));
 const selected=state.selected||={}, pair=state.pair||[];
 const pick=el('div','','pick'),extras=el('div','','row'),results=el('div'),compare=el('div');
 for(const [key,[name,opts]] of Object.entries(labels)){
  if(key==='extra')continue;
  const sel=el('select');sel.setAttribute('aria-label',name);sel.add(new Option(name,''));
  opts.forEach(x=>sel.add(new Option(x,x)));sel.value=selected[key]||'';
  sel.onchange=()=>{selected[key]=sel.value;refresh()};pick.append(sel);
 }
 for(const name of labels.extra[1]){
  const b=btn(name,()=>{selected[name]=selected[name]?'':name;b.setAttribute('aria-pressed',String(!!selected[name]));refresh()});
  b.setAttribute('aria-pressed',String(!!selected[name]));extras.append(b);
 }
 root.append(pick,extras,row(btn('Сбросить',()=>go(mode)),link('Сравнения А/Б','bone-guide.html')),compare,results);
 async function fill(card,item){
  try{
   const {groups,src,sources}=await lesson(item.mod);
   if(!card.isConnected)return;
   const g=groups.find(g=>g.id===item.id),f=g.frames[0];
   const scan=el('div','','scan'),crop=el('div'),img=el('img');
   img.alt=f[1];crop.append(img);scan.append(crop);
   img.onload=()=>{
    const [l,r,t=0,b=img.naturalHeight]=f[6]||[0,img.naturalWidth],w=r-l,h=b-t;
    const scale=Math.min(scan.clientWidth/w,scan.clientHeight/h);
    crop.style.cssText='width:'+w*scale+'px;height:'+h*scale+'px;left:50%;top:50%;transform:translate(-50%,-50%)';
    img.style.cssText='width:'+img.naturalWidth*scale+'px;height:'+img.naturalHeight*scale+'px;left:'+(-l*scale)+'px;top:'+(-t*scale)+'px';
   };
   const watch=new ResizeObserver(()=>{if(img.naturalWidth)img.onload()});
   watch.observe(scan);
   const cleanup=new MutationObserver(()=>{if(!scan.isConnected){watch.disconnect();cleanup.disconnect()}});
   cleanup.observe(host,{childList:true,subtree:true});
   img.onerror=()=>{scan.replaceChildren('Снимок недоступен')};
   
   const a=card.querySelector('a');a.append(scan,el('small',f[1]));
   img.src=src(g,f[0]);
   const [author,doi,license,ver='4.0']=sources[g.source];
   const credit=el('small');credit.append(link(author,'https://doi.org/'+doi),' · ',link('CC '+license.toUpperCase(),'https://creativecommons.org/licenses/'+license+'/'+ver+'/'));
   card.append(el('p',g.pattern),el('div',g.pitfall,'alert'),credit);
   if(stats[item.key]){
    const [text,id]=stats[item.key];card.append(link(text+' · данные выборки, не вероятность диагноза','https://pubmed.ncbi.nlm.nih.gov/'+id+'/'));
   }
  }catch{card.append(el('small','Откройте полный разбор по ссылке.'))}
 }
 function card(item,duo=false){
   const c=el('article','','case');c.append(link(item.title,item.url));
   if(!duo){
    const b=btn(pair.includes(item.key)?'Убрать из сравнения':'Сравнить',()=>{
     const i=pair.indexOf(item.key);if(i>=0)pair.splice(i,1);else{if(pair.length===2)pair.shift();pair.push(item.key)}
     refresh();compare.scrollIntoView({block:'start'});
    });c.append(b);
   }
   fill(c,item);return c;
 }
 function refresh(){
  state={mode,selected,pair};persist();
  compare.replaceChildren();
  if(pair.length){
   compare.append(row(el('strong',pair.length===1?'Выберите второй разбор':'Сравнение'),btn('Очистить',()=>{pair.length=0;refresh()})));
   const duo=el('div','','duo');compare.append(duo);
   if(pair.length===2)duo.append(...pair.map(k=>topics.find(i=>i.key===k)).filter(Boolean).map(i=>card(i,true)));
  }
  const filters=Object.values(selected).filter(Boolean);
  if(!filters.length&&mode==='signs'){results.replaceChildren(el('small','Выберите хотя бы один признак. Можно начать с любой серии.'));return}
  const scope=sections[mode][3]?.split(' ')||modules;
  const ranked=topics.filter(i=>scope.includes(i.mod)).map(i=>({...i,hit:filters.filter(t=>clean(tags[i.key]||'').includes(clean(t)))}))
    .sort((a,b)=>b.hit.length-a.hit.length||scope.indexOf(a.mod)-scope.indexOf(b.mod));
  const exact=ranked.filter(i=>i.hit.length===filters.length);
  const items=exact.length?exact:ranked.filter(i=>i.hit.length);
  results.replaceChildren(el('strong',exact.length?'Разборы по теме · '+items.length:'Точных совпадений нет'),el('small','Совпадение по теме разбора, не диагноз. Признаки могут относиться к разным кадрам.'));
  if(!exact.length)results.append(el('div',items.length?'Частичные совпадения · указаны только совпавшие признаки':'Уберите условие или смените раздел.','alert'));
  const grid=el('div','','cases');results.append(grid);
  let count=0;
  const next=btn('Ещё разборы',()=>{
    for(const i of items.slice(count,count+4)){
      const c=card(i);if(i.hit.length)c.prepend(el('small',i.hit.join(' · ')));grid.append(c);
    }
    count+=4;next.hidden=count>=items.length;
  });results.append(next);next.click();
 }
 refresh();return true;
}
