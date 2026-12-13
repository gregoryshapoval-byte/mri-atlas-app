// Canonical routes. A scan method belongs to a specific labrum example.
export function shoulderRoute(kind,id,mode){
 const page={cuff:'cuff',biceps:'biceps-tendon',labrum:'shoulder-labrum',bone:'shoulder-instability',joint:'shoulder-stage7',other:'shoulder-stage8',postop:'shoulder-stage9'}[kind];
 const param={cuff:'cuffCase',labrum:'labrum267',bone:'bone'}[kind]||'case';
 return page+'.html?'+param+'='+encodeURIComponent(id)+(kind==='labrum'?'&mode='+(mode||'mri'):'')+(kind==='cuff'?'&cuffFrame=0':'&frame=0');
}
const shortcuts=[
 ['labrum','bankart-conventional','Bankart · обычная МРТ','банкарт банкарта повреждение передненижней губы отрыв передняя нестабильность'],
 ['bone','hill','Хилл–Сакс','хилла сакса hill sachs импрессия головки'],
 ['labrum','slap-curve','SLAP · верхняя губа','слап слэп якорь бицепса разрыв верхней губы'],
 ['labrum','recess-pd','Подгубный карман','подгубная щель сублабральный карман recess'],
 ['other','distal','Спиногленоидальная вырезка · подостная','киста у вырезки подостной отек изолированный атрофия ганглий нерв лопатки спиногленоидной вырезке'],
 ['other','proximal','Вырезка лопатки · надостная и подостная','киста у вырезки лопатки надостной подостной отек надлопаточный нерв ганглий денервация'],
 ['other','axillary','Подмышечный нерв','четырехстороннее отверстие малая круглая дельтовидная'],
 ['labrum','cyst','Паралабральная киста','паралабр киста задневерхней губы'],
 ['cuff','articular','Частичный разрыв · суставная сторона','надостная надостной частичный разрыв суставной дефект'],
 ['cuff','bursal','Частичный разрыв · бурсальная сторона','надостная надостной бурсальный дефект'],
 ['cuff','full','Полнослойный разрыв','надостная надостной полный разрыв манжеты ретракция сквозной дефект'],
 ['biceps','subluxation','Подвывих бицепса','подвывих сухожилия длинной головки бицепса сгдб дгб'],
 ['biceps','pulley-lesion','Удерживающий комплекс бицепса','pulley блок бицепса повреждение'],
 ['joint','osteo','Остеолиз ключицы','остеолиз акc акс дистального конца ключицы'],
 ['joint','oa','Артроз АКС','остеоартроз акромиально ключичного сочленения'],
 ['joint','axillary','Капсулит · аксиллярный карман','капсулит адгезивный утолщение капсулы'],
 ['joint','sas','Субакромиальная сумка','субакромиальный бурсит жидкость в сумке'],
 ['other','on','Остеонекроз','cruess асептический некроз головки'],
 ['postop','retear','Повторный разрыв после шва','после операции повторный разрыв манжеты шов'],
 ['postop','sugaya-i','Sugaya · после шва','сугая сугайя после шва']
];
const clean=s=>s.toLowerCase().replaceAll('ё','е').replace(/[-–‑·]/g,' ').replace(/\s+/g,' ').trim();
export function shoulderHits(term){
 const words=clean(term).split(' ').filter(Boolean);
 if(!words.length)return [];
 return shortcuts.filter(([,,title,tags])=>words.every(w=>clean(title+' '+tags).includes(w)))
  .map(([kind,id,title])=>({title,url:shoulderRoute(kind,id),kind:'К разбору'}));
}
export function shoulderHome(host){
 const box=document.createElement('nav');box.className='shQuick';box.setAttribute('aria-label','Частые задачи');
 const style=document.createElement('style');style.textContent=`
 .shQuick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;grid-column:1/-1}
 .shQuick a{display:flex;align-items:center;justify-content:center;text-align:center;min-height:44px;background:#153137;border:1px solid #335661;color:#9ce7de;font:600 14px/1.2 system-ui;text-decoration:none;border-radius:11px;padding:4px;box-sizing:border-box}
 .shQuick a:active{background:#265361}
 @media(min-width:650px){.shQuick{grid-template-columns:repeat(4,minmax(0,1fr))}}
 .shRegion .brainRowDescription{font-size:12px!important}
 .shRegion .brainRow{min-height:46px!important;padding:7px 10px!important}
 .shRegion .brainRow img{max-width:34px;max-height:34px}
 `;box.append(style);
 for(const [i,name] of [[0,'Bankart'],[1,'Хилл–Сакс'],[2,'SLAP'],[4,'Киста у вырезки']]){
  const a=document.createElement('a');a.textContent=name;a.href=shoulderRoute(...shortcuts[i].slice(0,2));box.append(a);
 }
 host.classList.add('shRegion');host.children[1]?.after(box);
}
