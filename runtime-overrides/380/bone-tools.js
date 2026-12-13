// Store only atlas links. Never persist free text or patient data.
export function readList(key) {
  try {
    const list=JSON.parse(localStorage.getItem('bones-'+key)||'[]');
    return Array.isArray(list)?list.filter(x=>/^bone-[a-z]+\.html#[\w-]+$/.test(x)):[];
  } catch {return []}
}
function save(key,list) {
  try {localStorage.setItem('bones-'+key,JSON.stringify(list));return true}
  catch {return false}
}
const byId=id=>document.getElementById(id);
function button(label,action) {
  const b=document.createElement('button');
  b.type='button'; b.textContent=label; b.onclick=action; return b;
}
const templates={
  edema:'В [кость, отдел, сторона] зона отёкоподобного сигнала [размеры, распределение]. На Т1 [сигнал]. Субхондральная пластинка [состояние]. Линия перелома [данные]. Прилежащие структуры [изменения].',
  fractures:'В [кость, отдел, сторона] [локализация и направление линии, протяжённость]. Смещение [данные]. Суставная поверхность [состояние]. Костный мозг и мягкие ткани [изменения].',
  subchondral:'В [локализация, сторона] субхондрально [сигнал и размеры]. Линия перелома [данные]. Сигнал между линией и суставной поверхностью [характер]. Контур поверхности [состояние]. Хрящ и смежные структуры [изменения].',
  diffuse:'В [область] костный мозг [распределение, симметрия]. Сигнал на Т1 относительно [ориентир] [характер], на жидкостно-чувствительных сериях [характер]. Дополнительные серии [данные]. Очаговые изменения [данные].',
  infection:'В [область, сторона] изменения костного мозга [Т1, Т2 с подавлением жира, протяжённость]. Кортикальный слой [состояние]. Мягкие ткани, жидкостные скопления и свищевые ходы [данные].',
  focus:'В [кость, отдел, сторона] определяется [число и тип изменений] размерами [три размера] мм. Контуры [характер], сигнал на Т1 [характер], на Т2 с подавлением жира [характер]. Кортикальный слой [состояние]. Перифокальный отёк и мягкотканный компонент [данные].'
};
export function essentials(anchor) {
  const panel=document.createElement('section');
  panel.id='boneEssentials';
  panel.style.cssText='background:#122c31;border-left:3px solid #82ddcd;border-radius:8px;margin:6px 0;padding:8px 10px;font:14px/1.35 system-ui;color:#e5edf5';
  const heading=document.createElement('strong');
  heading.textContent='Что проверить на снимке';
  heading.style.color='#87ead6';
  const sign=document.createElement('div'),trap=document.createElement('div');
  trap.style.cssText='color:#ffdaaa;margin-top:4px';
  const more=button('Подробнее',()=>{expanded=!expanded;paint()});
  more.style.cssText='font-size:13px;padding:2px 6px;min-height:32px;margin-top:4px';
  panel.append(heading,sign,trap,more);
  if(anchor.matches('.switch'))panel.style.cssText+=';height:156px;overflow:auto';
  anchor.after(panel);
  let current,expanded=false;
  function lead(text,n){
    const sentences=text.split(/(?<=[.!?])\s+(?=[А-ЯЁA-Z])/u);
    return sentences.slice(0,n).join(' ');
  }
  function paint(){
    const {pattern,pitfall}=current;
    const brief=pattern.length<=260 || / или | и | против /i.test(current.title||'') ? pattern : lead(pattern,2);
    const warning=lead(pitfall,1);
    sign.textContent=expanded?pattern:brief;
    trap.textContent='Ловушка · '+(expanded?pitfall:warning);
    more.hidden=brief===pattern&&warning===pitfall;
    more.textContent=expanded?'Свернуть':'Все признаки';
    more.setAttribute('aria-expanded',String(expanded));
  }
  return group=>{current=group;expanded=false;panel.scrollTop=0;paint()};
}
export function tools(page) {
  const nav=document.createElement('nav');
  nav.style.cssText='position:sticky;top:0;z-index:10;display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) 38px;gap:3px;padding:4px 0;background:#10171f';
  nav.setAttribute('aria-label','Быстрый переход');
  const guide=page==='guide';
  const actions=[['Снимки',guide?'comparison':'topic'],['Отличия','pattern'],['Описание','description'],['Вывод','conclusion']];
  for(const [label,id] of actions){
    const b=button(label,()=>{
      const el=byId(id);
      const detail=el.closest('details'); if(detail)detail.open=true;
      const target=id==='topic'?byId('frame').parentElement:id==='comparison'?document.querySelector('.panels'):el.previousElementSibling||el;
      target.style.scrollMarginTop=nav.offsetHeight+6+'px';
      target.scrollIntoView({block:'start'});
    });
    if(id==='conclusion')b.setAttribute('aria-label','Заключение');
    nav.append(b);
  }
  let link;
  const star=button('☆',()=>{
    const list=readList('stars');
    if(!save('stars',list.includes(link)?list.filter(x=>x!==link):[link,...list])){star.title='Хранилище недоступно';return}
    sync();
  });
  function sync(){
    const on=readList('stars').includes(link);
    star.textContent=on?'★':'☆';star.setAttribute('aria-pressed',String(on));
    star.setAttribute('aria-label',on?'Убрать из избранного':'В избранное');
  }
  nav.append(star);
  for(const b of nav.children)b.style.cssText='padding:2px;min-width:0;font-size:clamp(11px,3.35vw,14px);overflow-wrap:anywhere';
  document.querySelector('h1').after(nav);
  const template=page==='guide'?'В [область и сторона] выявлено [изменение, распределение и размеры]. Сигнал на Т1 [характер], на Т2 с подавлением жира [характер]. Отличительные признаки [данные]. Сопутствующие находки [данные].':templates[page]||(['red','patterns','normal','multiple'].includes(page)?templates.diffuse:templates.focus);
  for(const id of ['description','conclusion']){
    const el=byId(id);
    const box=document.createElement('div');
    box.className='context';
    const draft=id==='description'?template:'МР-картина [изменения, сторона и локализация]. [Степень уверенности и дифференциальный ряд]. [Ограничения исследования и рекомендации по показаниям].';
    const out=document.createElement('textarea');
    out.readOnly=true;out.hidden=true;out.rows=5;out.style.width='100%';
    const status=document.createElement('div');status.setAttribute('role','status');
    async function copy(value){
      out.hidden=true;
      try{await navigator.clipboard.writeText(value);status.textContent='Скопировано'}
      catch{
        out.value=value;out.hidden=false;out.focus();out.select();
        try{if(document.execCommand('copy')){out.hidden=true;status.textContent='Скопировано';return}}catch{}
        status.textContent='Выделите текст и скопируйте вручную';
      }
    }
    const label=id==='description'?'Описание':'Заключение';
    box.append('Учебный пример. Сверьте все данные с исследованием.',document.createElement('br'),
      button('Копировать пример',()=>copy('Учебный пример · '+label+'\n'+el.textContent)),
      button('Пустой шаблон',()=>{out.hidden=!out.hidden;out.value=draft;status.textContent=''}),
      button('Копировать шаблон',()=>copy(draft)),out,status);
    el.after(box);
  }
  const practice=byId('practice');
  if(practice && !practice.contains(byId('conclusion'))) {
    const fold=document.createElement('details'); const summary=document.createElement('summary');
    summary.textContent='Самопроверка';fold.append(summary,practice);byId('conclusion').nextElementSibling.after(fold);

  }
  return id=>{
    link='bone-'+page+'.html#'+id;
    save('recent',[link,...readList('recent').filter(x=>x!==link)].slice(0,5));sync();
    for(const box of nav.parentElement.querySelectorAll('textarea[readonly]'))box.hidden=true;
    for(const el of nav.parentElement.querySelectorAll('.context [role=status]'))el.textContent='';
  };
}
