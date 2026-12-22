// Some pages still populate the original form fields when the selected case changes.
// Keep those data sources alive. Never convert a numeric measurement or a clinical selector.
const labels=new Map([
 ['Шаблон протокола','Описание и заключение'],
 ['Шаблоны и контроль описания','Примеры и контроль описания'],
 ['Редактируемый учебный пример описания','Пример описания'],
 ['Редактируемые примеры','Клинические примеры'],
 ['Поиск, избранное и конструктор описания','Поиск и избранное'],
 ['Сформировать редактируемый текст','Показать результат'],
 ['Классификации, прежние схемы, протокол','Классификации, схемы и протокол'],
 ['Черновик структурированного описания','Карта находок']
]);
const reviewFields='#cc9-draft,#ec8-draft,#cc9-notes,#ccGuide>textarea';
const textOutputs='.ec8-report textarea,.ec-worked textarea,#adenoReport,#myomaReport,#sectorLocation,#post7-draft,#reportText[readonly]';
const controls='button,a,summary,label,h2,h3,textarea,blockquote';
export function modernize(page,openExample){
 const css=document.createElement('style');
 css.textContent=`
 [data-retired427]{display:none!important}
 textarea[data-reading427]{display:block;width:100%;box-sizing:border-box;resize:none;field-sizing:content;min-height:44px;max-height:none;padding:10px;font:16px/1.45 system-ui;color:#e3eff4;background:#122835;border:0;border-left:3px solid #6cc9bb;border-radius:6px}
 .action427{display:block;width:100%;min-height:44px;font:600 15px system-ui;white-space:normal;color:#a6e8df;background:#17323f;border:1px solid #39616c;border-radius:10px;margin:6px 0}

 `;
 document.head.append(css);
 const hide=n=>{if(n&&!n.hasAttribute('data-retired427')){n.dataset.retired427='';n.hidden=true}};
 function replace(n){
  if(!n||n.hasAttribute('data-retired427'))return;
  const b=document.createElement('button');b.type='button';b.className='action427';
  b.textContent='Описание и заключение';b.setAttribute('aria-haspopup','dialog');
  b.onclick=()=>openExample(page,b);
  n.before(b);hide(n);
 }
 const one=s=>document.querySelector(s);
 if(page==='orads-mri'){
  hide(one('#twReport'));
  hide(one('label[for="ovReport"]'));
  replace(one('#ovReport')?.closest('details'));
 }
 if(page==='bone-lesions'){
  const section=one('#b282report');
  if(section){
   for(const n of section.children)hide(n);
   const b=document.createElement('button');b.type='button';b.className='action427';
   b.textContent='Примеры описаний и заключений';b.onclick=()=>openExample(page,b);section.append(b);
  }
 }
 if(page==='spine-guide'&&location.hash==='#report'&&one('#formLink18'))one('#formLink18').hidden=true;
 if(page==='spinal-cord')replace(one('#cordReport'));
 if(page==='rectal-cancer')hide(one('#makeReport')?.closest('details'));

 // On small screens the case action belongs inside the sticky toolbar.
 const bar=one('#clinicalKeys'),entry=one('#formLink18');
 if(bar&&entry&&entry.parentElement!==bar&&/^(ankle-|talar-olt|heel-pain)/.test(page)){
  const sample=[...bar.children].find(b=>b.textContent==='Пример');
  if(sample){
   entry.style.cssText='min-height:44px;min-width:0';entry.textContent='Пример';
   entry.setAttribute('aria-label','Пример описания и заключения');
   entry.onclick=()=>{const current=one('#report274');if(current)current.click();else openExample(page,entry)};
   sample.replaceWith(entry);
  }
 }
 function clean(n){
  if(n.closest('[data-retired427],[data-worksheets22],template'))return;
  if(n.matches('textarea')){
   if(n.matches(reviewFields)){
    hide(n.closest('label')||n);
    if(n.id)hide(one('label[for="'+n.id+'"]'));
   }else if(n.matches(textOutputs)){
    n.readOnly=true;n.dataset.reading427='';
   }
   return;
  }
  const title=n.textContent.trim();
  if(n.matches('button')&&/^(?:с?копировать|вставить в (?:описание|заключение)|сформировать черновик)(?:\s|$)/i.test(title)){hide(n);return}
  if(n.matches('blockquote')&&n.closest('#response-report,#staging-report,#postop-report')&&/\[|__/.test(title)){
   const section=n.parentElement;
   if(!section.querySelector('.action427'))replace(n);else hide(n);
   return;
  }
  if(n.matches('h2,h3')&&title==='Дополнительный шаблон'&&n.closest('.oncologyReport')){
   replace(n.closest('.oncologyReport'));return;
  }
  if(n.childElementCount||!title)return;
  const label=labels.get(title)||title
   .replace('и шаблоны описания','и примеры описания')
   .replace('Прежняя галерея после ХЛТ','МР-примеры после ХЛТ')
   .replace('Дополнительные примеры из прежних подборок','Другие клинические примеры')
   .replace('Поиск, избранное и конструктор','Поиск и избранное')
   .replace(/^Редактируемый черновик$/,'Результат')
   .replace(/^Черновик структурированного описания.*/,'Карта находок')
   .replace(/прежн(?:ий|яя|ие|юю) (?=справочник|схемы|темы|3D-модель|клинические примеры|подборка|подробная)/i,'');
  if(label!==title)n.textContent=label[0].toUpperCase()+label.slice(1);
 }
 document.querySelectorAll(controls).forEach(clean);
 // Watch only inserted subtrees. Series changes replace individual cards in place.
 new MutationObserver(records=>{
  for(const record of records){
   if(record.target.matches?.('button,summary,h2,h3'))clean(record.target);
   for(const n of record.addedNodes)if(n.nodeType===1){
    if(n.matches(controls))clean(n);
    n.querySelectorAll(controls).forEach(clean);
   }
  }
 }).observe(document.body,{childList:true,subtree:true});
}
