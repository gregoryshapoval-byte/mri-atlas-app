// Canonical clinical routes. Keep the pelvis of origin on shared pages.
const cases=[
 ['PI-RADS · периферическая зона','prostate-cancer.html?case338=esur-pz3&frame=0#real338','пи радс pirads простата первичное исследование pz периферическая зона',1],
 ['PI-RADS · переходная зона','prostate-cancer.html?case338=TZ-3&frame=0#real338','пи радс pirads простата tz переходная зона',1],
 ['Ограничение диффузии · простата','male-pelvis-navigator.html?finding=restriction','низкий adc высокий dwi ограничение диффузии простата',1],
 ['После простатэктомии · PI-RR','prostate-recurrence.html?case338=pirr-6&frame=4#real338','ложе простаты после операции рпэ рецидив анастомоз pi rr',1],
 ['После облучения простаты · PI-RR','prostate-recurrence.html?case338=pirr-3&frame=4#real338','после лучевой терапии лт рецидив простаты',1],
 ['На фоне гормонотерапии','prostate-adt.html?case338=adt-response&frame=3#real338','простата адт гт андрогенная депривация',1],
 ['Мошонка · образование яичка','testis-benign.html?testisCase=epidermoid&frame=0#case305-epidermoid','яичко мошонка киста',1],
 ['VI-RADS · граница 3 и 4','virads.html?urinaryCase=vi3&frame=0#examples','вирадс virads инвазия мышечного слоя мочевой пузырь'],
 ['Изменение стенки мочевого пузыря','virads.html?urinaryCase=underfill#examples','утолщение стенки пузыря слабое наполнение складка имитаторы'],
 ['Уретра · стриктура','male-urethra.html?urinaryCase=stricture&frame=0#examples','сужение мужской уретры',1],
 ['Рак прямой кишки · стадирование','rectal-cancer.html?case252=t3b-depth&tab252=cases&frame=0#cases','рпк мрт первичный рак прямой кишки t3 crm mrf мезоректальная фасция'],
 ['Экстрамуральная венозная инвазия','rectal-cancer.html?case252=emvi-vessels&tab252=cases&frame=0#cases','emvi mrEMVI рпк'],
 ['После ХЛТ · фиброз и остаточная опухоль','rectal-post-treatment.html?postCase=fibrosis&frame=0#cases','контроль рак прямой кишки рубец рестадирование ответ после лечения'],
 ['После операции · ложе прямой кишки','rectal-post-treatment.html?postCase=anatomy-15&frame=0#cases','изменение ложа после операции рпк анастомоз рецидив'],
 ['Parks · межсфинктерный свищ','perianal-cases.html?case252=aly-1&frame=0#cases','паркс parks перианальный свищ ход наружное отверстие внутреннее отверстие сфинктер'],
 ['Свищ · динамика','perianal-cases.html#followup','свищ после лечения динамика контроль активность'],
 ['Эпителиальный копчиковый ход','pilonidal-sinus.html?from=pelvis&case270=tract&frame=0#photos270','экх пилонидальный синус свищ копчик'],
 ['Затёки и полости','perianal-cases.html?case252=aly-2&frame=0#cases','затек абсцесс перианальный свищ'],
 ['Пресакральное образование','presacral-masses.html?presacralCase=tailgut&frame=0#presacralCases','пресакральная киста позади прямой кишки']
];
export function originURL(path,origin){
 if(!origin)return path;
 const u=new URL(path,location.href);u.searchParams.set('pelvisOrigin',origin);
 if(origin==='female'&&path.startsWith('pilonidal-'))u.searchParams.set('from','female-pelvis');
 return u.pathname.split('/').pop()+u.search+u.hash
}
const norm=v=>v.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
export function pelvicHits(text,area){
 const q=norm(text),words=q.split(' ');
 const vi=q.match(/^(?:vi *rads|ви *радс) *([1-5])$/);
 if(vi)return [{title:'VI-RADS '+vi[1],url:originURL('virads.html?urinaryCase=vi'+vi[1]+'&frame=0#examples',area.split('-')[0]),kind:'К разбору'}];
 const pi=q.match(/^(?:pi *rads|пи *радс) *([1-5])$/);
 if(pi&&area==='male-pelvis'){
  const n=pi[1],zones=[['Периферическая зона',({2:'esur-pz2',3:'esur-pz3',4:'esur-pz4'})[n]||'PZ-'+n]];
  if(n!=='1')zones.push(['Переходная зона','TZ-'+n]);
  return zones.map(([zone,id])=>({title:'PI-RADS '+n+' · '+zone,url:originURL('prostate-cancer.html?case338='+id+'&frame=0#real338','male'),kind:'К разбору'}))
 }
 return words[0]?cases.filter(([title,,tags,male])=>(!male||area==='male-pelvis')&&words.every(w=>norm(title+' '+tags).includes(w))).map(([title,url])=>({title,url:originURL(url,area.split('-')[0]),kind:'К разбору'})):[]
}
export function pelvicHome(host){
 const box=document.createElement('nav');box.className='pelvicStart';box.setAttribute('aria-label','Частые задачи');
 box.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(126px,100%),1fr));gap:5px;grid-column:1/-1';
 for(const [i,name] of [[0,'PI-RADS'],[3,'PI-RR'],[7,'VI-RADS'],[10,'Прямая кишка'],[12,'После ХЛТ'],[14,'Свищи · Parks']]){
  const a=document.createElement('a');a.textContent=name;a.href=originURL(cases[i][1],'male');
  a.style.cssText='display:grid;place-items:center;min-height:44px;background:#153137;border:1px solid #335661;color:#9ce7de;font:600 14px/1.2 system-ui;text-decoration:none;border-radius:11px;text-align:center';
  box.append(a)
 }
 host.children[1]?.after(box)
}
