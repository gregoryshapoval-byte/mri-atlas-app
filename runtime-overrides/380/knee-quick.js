// Direct entries share the navigator's stable case IDs. The full regional
// catalogue remains available, including older links with a fragment.
export const quick=[
 ['meniscus-posterior-root-three-planes','Задний корень','дефект корня разрыв корня медиального мениска заднего корня'],
 ['meniscus-ramp','Ramp','рамп менискокапсулярный заднемедиальное прикрепление'],
 ['meniscus-zip-lateral','ZIP','зип латеральный мениск'],
 ['meniscus-bucket-handle','Ручка лейки','ручки лейки смещенный фрагмент'],
 ['cruciate-acl-partial','ПКС · частичный','передняя крестообразная связка пкс частичное повреждение acl'],
 ['cruciate-acl-complete','ПКС · полный','передняя крестообразная связка пкс полный разрыв acl'],
 ['cruciate-pcl-partial','ЗКС · частичный','задняя крестообразная связка зкс pcl'],
 ['collateral-mcl-partial','МКС · частичный','медиальная коллатеральная связка мкс mcl'],
 ['cartilage-deep','Дефект хряща','хрящ глубокий дефект хряща'],
 ['subchondral-sifk','SIFK','сифк субхондральный недостаточностный перелом отек костного мозга'],
 ['subchondral-sif-on','SIF-ON','сиф он сиф-он sif on остеонекроз'],
 ['motion-6','Вывих надколенника','латеральный вывих надколенника'],
 ['motion-0','Разрыв сухожилия','разрыв сухожилия четырехглавой мышцы'],
 ['spaces-0','Киста Бейкера','бейкер киста бейкера подколенная'],
 ['inflammation-0','Выпот или синовит','выпот синовит'],
 ['nerves-0','Ганглий нерва','ганглий интраневральный малоберцовый нерв'],
 ['post-node','Узел «циклоп»','циклоп cyclops узел после пластики пкс'],
 ['focal-0','Энхондрома','энхондрома костные очаги']
];
export const normalizeKnee=s=>s.toLowerCase().replaceAll('ё','е').replace(/[-‑–]/g,' ').trim();
export const caseLink=id=>'knee-navigator.html#case='+id;
export function kneeHits(term){
 const words=normalizeKnee(term).split(/\s+/);
 return quick.filter(([,name,aliases])=>words.every(w=>normalizeKnee(name+' '+aliases).includes(w)))
 .map(([id,title])=>({title,url:caseLink(id),kind:'Снимки'}));
}
export function kneeHome(host){
 const box=document.createElement('section');
 box.className='kQuick';
 const style=document.createElement('style');
 style.textContent=`
 .kQuick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;grid-column:1/-1}
 .kQuick a,.kQuick+details > summary{box-sizing:border-box;display:flex;align-items:center;min-height:44px;background:#172b3a;color:#dceffa;padding:7px 10px;font:600 14px/1.2 system-ui;border:1px solid #335364;border-radius:11px;text-decoration:none;overflow-wrap:anywhere;cursor:pointer}
 .kQuick a:first-of-type,.kQuick+details{grid-column:1/-1}
 .kQuick a:first-of-type{background:#83dfcf;color:#0b2430;justify-content:center}
 .kQuick a:active{border-color:#82dfcf}
 .kQuick b{grid-column:1/-1;color:#92e4d7;margin:5px 0 0;font:600 13px system-ui}
 .kQuick+details > summary{margin:6px 0;color:#9be5d9}
 .kQuick+details > summary:before{content:'＋';margin-right:5px}
 .kQuick+details[open] > summary:before{content:'−'}
 @media(min-width:700px){.kQuick{grid-template-columns:repeat(4,minmax(0,1fr))}}
 `;
 box.append(style);
 function link(name,url){const a=document.createElement('a');a.textContent=name;a.href=url;box.append(a)}
 link('Подобрать по признакам','knee-navigator.html');
 link('Норма · МРТ','knee-mri.html');link('3D · ориентиры','knee-3d.html?set=vascular');
 link('Протокол 1,5 Т','knee-navigator.html#scan');link('Черновик','knee-navigator.html#report');
 const groups={0:'Мениски',4:'Связки',8:'Хрящ, кость и надколенник',12:'Мягкие ткани и другие находки'};
 quick.forEach(([id,title],i)=>{
  if(groups[i]){const h=document.createElement('b');h.textContent=groups[i];box.append(h)}
  link(title,caseLink(id));
 });
 const all=document.createElement('details'),head=document.createElement('summary');
 head.textContent='Все разделы и исходные материалы';
 all.append(head,...host.children);host.append(box,all);
 const key='knee-full-menu';
 try{all.open=sessionStorage.getItem(key)==='1'}catch{}
 all.ontoggle=()=>{try{sessionStorage.setItem(key,all.open?'1':'0')}catch{}};
}
