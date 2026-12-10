// Catalog shortcuts, not diagnostic rules. Only existing context and location IDs.
export const presets={
 male:[
 ['prostate-primary','Простата · первичная оценка (PI-RADS)',['primary'],['prostate','pz','tz']],
 ['prostate-rp','После простатэктомии',['rp'],['prostate','urethra']],
 ['prostate-rt','После лучевой терапии простаты',['rt'],['prostate']],
 ['prostate-adt','Простата на фоне АДТ',['adt'],['prostate']],
 ['rectum-primary','Прямая кишка · первичное стадирование',['primary'],['rectum']],
 ['rectum-after','Прямая кишка после ХЛТ / операции',['crt','postop'],['rectum','presacral']],
 ['fistula','Свищи и воспаление',['fistula'],['anal','presacral']],
 ['bladder','Мочевой пузырь (VI-RADS)',['primary'],['bladder']],
 ['urethra','Уретра и анастомоз',[],['urethra']],
 ['testis','Мошонка и яичко',[],['testis']],
 ['presacral','Пресакральная область / крестец',[],['presacral']],
 ['nodes','Лимфоузлы',[],['nodes']]
 ],
 female:[
 ['adnexa','Придатки · O-RADS',['adnexal','normal'],['ovary']],
 ['endo','Эндометриоз (все локализации)',['endo'],[]],
 ['myometrium','Аденомиоз / миомы / имитаторы',['myometrium'],[]],
 ['endometrium','Эндометрий: опухоли и имитаторы',['primary','differential','normal'],['endometrium','uterus']],
 ['cervix','Шейка матки: опухоли и имитаторы',['primary','differential','normal'],['cervix']],
 ['vagina','Вульва, влагалище, парауретральная область',['vaginal','normal'],['vagina','urinary']],
 ['anomaly','Врождённые аномалии',['anomaly'],[]],
 ['floor','Тазовое дно / динамические серии',['functional','normal'],['floor']],
 ['fistula','Свищи и воспаление',['fistula'],[]],
 ['postop','После операции',['postop'],[]],
 ['rt','После ЛТ / ХЛТ',['rt'],[]],
 ['recurrence','Рецидив / остаточная опухоль',['recurrence'],[]]
 ]
};
const fold=s=>String(s||'').toLocaleLowerCase('ru').replaceAll('ё','е').replaceAll('т1','t1').replaceAll('т2','t2').replace(/[‐‑–—]/g,'-').trim();
const terms=s=>fold(s).split(/\s+/).filter(Boolean);
const aliases={
 pz:'периферическая зона peripheral PZ',tz:'переходная зона транзиторная transition TZ',prostate:'простата предстательная железа ложе семенные пузырьки',rectum:'прямая кишка РПК rectal мезоректум',nodes:'LU LNs лимфоузлы узлы',anal:'анальный канал сфинктер перианальный парапроктит',bladder:'мочевой пузырь urothelial уротелий',urethra:'уретра мочеиспускательный канал анастомоз',testis:'мошонка яичко придаток testis',presacral:'пресакральный ретроректальный крестец',rp:'РПЭ радикальная простатэктомия',rt:'лучевая терапия облучение',adt:'андрогендепривационная терапия гормонотерапия АДТ',crt:'химиолучевая терапия ХЛТ watch and wait',ovary:'яичник придатки труба adnexa',uterus:'матка миометрий аденомиоз',endometrium:'эндометрий полость матки',cervix:'шейка матки параметрий cervical',vagina:'влагалище вульва бартолин гартнер',urinary:'мочевой пузырь уретра мочеточник',floor:'тазовое дно леватор пролапс',nerves:'нервы боковая стенка сплетение',bone:'кости крестец',extra:'брюшина вне таза',endo:'эндометриоз DIE',myometrium:'миометрий миома лейомиома аденомиоз',adnexal:'придатки O-RADS ORADS',recurrence:'рецидив остаточная опухоль',restriction:'диффузия ДВИ ИКД DWI ADC',enhance:'контраст усиление DCE',dark:'низкий Т2 гипоинтенсивный',blood:'кровь геморрагический T1',shading:'шейдинг shading'
};
export function scopeMatches(c,ctx=[],loc=[]){return (!ctx.length||ctx.includes(c.context))&&(!loc.length||loc.some(id=>c.location.includes(id)));}
export function makePelvisIndex(cases,filters){
 const labels=new Map(filters.flatMap(g=>g[1]));
 const indexed=cases.map(c=>({case:c,hasMRI:c.frames.some(f=>f.method==='МРТ'),corpus:fold([c.title,c.description,c.trap,labels.get(c.context),aliases[c.context],...c.location.flatMap(id=>[labels.get(id),aliases[id]]),...c.positive.flatMap(id=>[labels.get(id),aliases[id]]),...c.frames.map(f=>[f.label,f.method,f.sequence].join(' '))].filter(Boolean).join(' '))}));
 return {
  count(ctx,loc){return indexed.filter(x=>scopeMatches(x.case,ctx,loc)).length;},
  query(q,ctx,loc,picturesOnly=false){const w=terms(q);return indexed.filter(x=>(!picturesOnly||x.hasMRI)&&scopeMatches(x.case,ctx,loc)&&w.every(t=>x.corpus.includes(t))).map(x=>x.case);}
 };
}
export function presetSelection(filters,entry){
 const [, ,ctx,loc]=entry;const valid=(ids,i)=>ids.filter(id=>filters[i][1].some(([key])=>key===id));return filters.map((g,i)=>i===0?valid(ctx,0):i===1?valid(loc,1):[]);
}
const el=(tag,text,cls)=>{const n=document.createElement(tag);if(text!=null)n.textContent=text;if(cls)n.className=cls;return n};
export function mountPresets(host,{sex,index,filters,onChoose}){
 const section=el('section',null,'pconsole-presets');section.append(el('h3','Быстрые сценарии'),el('p','Сценарий заменяет контекст и локализацию, сбрасывает признаки и поисковый запрос. Сравнение сохраняется. Числа — количество материалов до уточнений.','muted'));
 const grid=el('div',null,'pconsole-grid');
 for(const entry of presets[sex]){const selection=presetSelection(filters,entry),count=index.count(selection[0],selection[1]);const b=el('button',entry[1]+' · '+count);b.type='button';b.dataset.preset=entry[0];b.disabled=count===0;b.onclick=()=>onChoose(selection);grid.append(b);}
 section.append(grid);host.before(section);return section;
}
export function renderActiveCriteria(host,filters,selection,absent,onRemove){
 host.replaceChildren();let count=0;
 for(const [i,[group,items]]of filters.entries())for(const [id,label]of items){const no=absent.has(id);if(!no&&!selection[i].includes(id))continue;const b=el('button',(no?'Нет: ':'')+label+' ×');b.type='button';b.setAttribute('aria-label','Снять уточнение: '+label);b.onclick=()=>onRemove(i,id);host.append(b);count++;}
 host.hidden=!count;
}
