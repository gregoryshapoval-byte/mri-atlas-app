const routes=[
 ['ТФХК · норма','tfcc-normal.html#disc','tfcc тфхк диск норма анатомия'],
 ['Центральный дефект','clinical.html#central','tfcc тфхк разрыв диска центральный дефект перфорация palmer 1a 1а'],
 ['Фовеальный отрыв','clinical.html#fovea','tfcc тфхк фовеа глубокое прикрепление периферический разрыв palmer 1b 1б'],
 ['Локтевая боль','navigator.html#ulnar','локтевая боль по локтевой стороне запястья болит со стороны мизинца'],
 ['Шиловидное прикрепление','clinical.html#styloid','tfcc тфхк поверхностный периферический отрыв шиловидного отростка'],
 ['Предшиловидный карман','clinical.html#recess','жидкость карман рецессус'],
 ['Дистальный лучелоктевой сустав','druj.html#position','дллс druj нестабильность'],
 ['Локтезапястная импакция','cartilage-atlas.html#ulnar-impaction','импакция локтевой конфликт'],
 ['Локтевой разгибатель кисти','tendon-atlas.html#ecu-subsheath','ecu подвывих сухожилия'],
 ['Ладьевидно-полулунная связка','interosseous.html#sl-dorsal','slil sl тыльный пучок разрыв'],
 ['Перелом ладьевидной кости','bone-atlas.html#occult-scaphoid','скрытый перелом'],
 ['Канал Гийона','nerve-atlas.html#guyon-normal','локтевой нерв канал гийона'],
 ['Карпальный канал','nerve-atlas.html#carpal-tunnel','срединный нерв запястный канал'],
 ['Болезнь де Кервена','tendon-atlas.html#de-quervain','теносиновит первый канал'],
 ['Тыльный ганглий','mass-atlas.html#dorsal','ганглион киста гигрома']
].map(([title,path,tags])=>({title,url:'wrist-'+path,tags,kind:'К разбору'}));
const norm=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
export function wristHits(q){
 const words=norm(q).split(' ');
 return words[0]?routes.filter(r=>words.every(w=>norm(r.title+' '+r.tags).includes(w))):[];
}
export function wristHome(host){
 const box=document.createElement('nav');box.setAttribute('aria-label','Быстрый доступ к запястью');
 box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(128px,100%),1fr));gap:5px;grid-column:1/-1';
 for(const {title,url} of routes.slice(0,4)){
  const a=document.createElement('a');a.textContent=title;a.href=url;
  a.style.cssText='display:grid;place-items:center;text-align:center;min-height:44px;background:#153137;border:1px solid #335661;color:#9ce7de;font:600 14px/1.2 system-ui;text-decoration:none;border-radius:11px;padding:4px;box-sizing:border-box';box.append(a)
 }
 host.children[1]?.after(box)
}
