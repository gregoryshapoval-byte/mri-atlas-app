export const coneRoute='orbit-navigator.html?compartment=mass&pattern=cone';
const routes=[
 ['Неврит','optic-pathway.html?topic=optic-neuritis&frame=2','неврит зрительного нерва зрительный нерв высокий сигнал t2 усиление'],
 ['Образование',coneRoute,'ретробульбарное образование образования орбиты за глазом узел опухоль масса интракональное экстракональное внутрикональное внекональное мышечный конус локализация'],
 ['Мышцы','orbit-muscles.html?topic=ted','утолщение мышц эндокринная офтальмопатия тиреоидная эоп ted'],
 ['Воспаление','orbit-inflammation.html?topic=cellulitis','целлюлит отек клетчатки инфекция флегмона'],
 ['Верхушка','orbit-apex.html?topic=compression','компрессия нерва верхушки орбиты сдавление'],
 ['Слёзная железа','orbit-lacrimal.html?topic=dacryoadenitis','дакриоаденит увеличение слезной железы'],
 ['Периневрит','optic-pathway.html?topic=perineuritis','оболочки зрительного нерва периневральное усиление'],
 ['Менингиома оболочки','orbit-tumors.html?topic=sheath-meningioma','менингиома зрительного нерва'],
 ['Кавернозная венозная мальформация','orbit-vascular.html?topic=cvm','гемангиома кавернома cvm интракональный узел'],
 ['Шваннома','orbit-tumors.html?topic=schwannoma','невринома'],
 ['Миозит','orbit-muscles.html?topic=myositis','мышца сухожилие'],
 ['Каротидно-кавернозное соустье','orbit-vascular.html?topic=ccf','соустье ккс расширение верхней глазной вены фистула'],
 ['Абсцесс','orbit-inflammation.html?topic=abscess','полость гной'],
 ['Лимфома','orbit-tumors.html?topic=lymphoma','низкий adc ограничение диффузии'],
 ['Ретинобластома','orbit-globe.html?topic=retinoblastoma','лейкокория ребенок'],
 ['Меланома','orbit-globe.html?topic=melanoma','сосудистая оболочка хориоидея'],
 ['MOG-ассоциированный неврит','optic-pathway.html?topic=mog-pattern','mogad мог'],
 ['Оптиконейромиелит','optic-pathway.html?topic=aqp4-pattern','aqp4 nmosd девик'],
 ['Неврит при рассеянном склерозе','optic-pathway.html?topic=ms-pattern','рс ms'],
 ['IgG4-ассоциированное поражение','orbit-inflammation.html?topic=igg4','igg4'],
 ['Мышечный конус в норме','brain.html?set=multiplanar&series=cor&frame=25&orbit=5823','анатомия конуса'],
 ['Отслойка сетчатки','orbit-globe.html?topic=retinal-detachment','глазное яблоко']
];
const fold=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
export function orbitHits(s){
 const q=fold(s);if(!q)return [];
 return routes.filter(([name,,words])=>q.split(' ').every(w=>fold(name+' '+words).includes(w)))
 .map(([title,url])=>({title:url===coneRoute?'Образование · внутри или вне конуса':title,url,kind:'К разбору'}))
}
export function orbitHome(host){
 const box=document.createElement('nav');box.id='orbitStart';box.setAttribute('aria-label','Быстрый доступ');
 box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(126px,100%),1fr));gap:5px;grid-column:1/-1';
 for(const [name,url] of routes.slice(0,6)){
  const a=document.createElement('a');a.textContent=name;a.href=url;
  a.style.cssText='display:grid;place-items:center;min-height:44px;background:#153137;border:1px solid #335661;color:#a6e8df;font:600 14px/1.2 system-ui;text-decoration:none;border-radius:11px;text-align:center';box.append(a)
 }
 host.prepend(box)
}
