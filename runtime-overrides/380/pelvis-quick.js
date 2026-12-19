import {mountQuickAccess} from './quick-access.js';
// Canonical clinical routes. Keep the pelvis of origin on shared pages.
const cases=[
 ['PI-RADS · оценить очаг','prostate-cancer.html#assessment','пи радс pirads простата калькулятор',1],
 ['Плотность ПСА','prostate-cancer.html#primaryVolume','пса псад psad объем простаты плотность калькулятор',1],
 ['PI-RR · оценить рецидив','prostate-recurrence.html#assessment','pi rr pirr рецидив простаты после лечения',1],
 ['VI-RADS · оценить инвазию','virads.html#u9rules','вирадс virads мышечный слой',1],
 ['Прямая кишка · оценить глубину инвазии','rectal-cancer.html?tab252=staging#staging','рпк рак прямой кишки стадирование mrt mrf crm фасция',1],
 ['Оценить EMVI и лимфоузлы','rectal-cancer.html?tab252=nodes#nodes','emvi mremvi рпк венозная инвазия',1],
 ['Ход свища относительно сфинктеров','male-pelvis-navigator.html?finding=fistula','перианальный свищ сфинктеры parks паркс',1],
 ['PI-RADS · периферическая зона','prostate-cancer.html?scoreZone=PZ#assessment','пи радс pirads простата первичное исследование pz периферическая зона',1],
 ['PI-RADS · переходная зона','prostate-cancer.html?scoreZone=TZ#assessment','пи радс pirads простата tz переходная зона',1],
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
const women=[
 ['УЦ женского таза','female-pelvis-navigator.html?school=1','учебный центр уроки обучение самопроверка женский таз'],
 ['Миома · определить тип FIGO','fibroids.html#myomaGuide','узел матки миома фиго классификация миометрий'],
 ['O-RADS MRI · оценка придатков','orads-mri.html#score','орадс о радс orads яичники киста солидная ткань'],
 ['Аденомиоз','adenomyosis.html?caseAdeno=diffuse','переходная зона утолщение jz'],
 ['Узел миометрия','fibroids.html?caseMyoma=typical','миома лейомиома узел матки миометрий figo'],
 ['Эндометриома','orads-mri.html?ovcase=endo&frame=2#real','высокий сигнал на t1 т1 яичник придатки жир кровь дермоид о радс o rads'],
 ['Глубокий эндометриоз','endometriosis.html?endocase=esur-rectum&tab=cases','кишка эндометриоз компартменты прямая кишка'],
 ['Рак шейки матки','cervical-cancer.html?stageGuide=1#ccGuide','стадирование стадия рака шейка матки figo ршм изменение параметрия параметрий инвазия'],
 ['Рецидив в культе','female-post-treatment.html?postCase=cuff-recurrence','культя влагалища после операции'],
 ['Аденомиома и миома','adenomyosis.html?caseAdeno=adenomyoma','очаговый аденомиоз'],
 ['Рак эндометрия','endometrial-cancer.html#ec8-assessment','инвазия миометрия эндометрий'],
 ['Киста Скина и дивертикул','female-pelvis-clinical.html?vagcase=skene#cysts','парауретральная область уретра влагалище'],
 ['Киста бартолиновой железы','female-pelvis-clinical.html?vagcase=bartholin#cysts','вульва вход влагалище'],
 ['Перегородка и двурогая матка','mullerian-anomalies.html?anomaly=septate','аномалия матки'],
 ['Пролапс','pelvic-prolapse.html?floorCase=cystocele','тазовое дно цистоцеле опущение'],
 ['После операции','female-post-treatment.html?postCase=hysterectomy','культя рецидив послеоперационные изменения гистерэктомия'],
 ['Ректовагинальный свищ','perianal-cases.html?fistCase=recto#vaginal','влагалищный свищ'],
 ['Эндометриоз яичников','endometriosis.html?endocase=esur-ovaries&tab=cases','эндометриома яичников'],
 ['После ХЛТ','female-post-treatment.html?postCase=residual','остаточная опухоль лучевая терапия']
];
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
 return words[0]?(area==="female-pelvis"?[...women,...cases]:cases).filter(([title,,tags,male])=>(!male||area==='male-pelvis')&&words.every(w=>norm(title+' '+tags).includes(w))).map(([title,url])=>({title,url:originURL(url,area.split('-')[0]),kind:'К разбору'})):[]
}

// Only the displayed slices are indexed here. Keep the diagnostic libraries out of the home screen.
function shot(title,caption,url,file,crop){
 return {title,caption,url,file,crop};
}
function maleFindings(){
 const atlas={
  "pz":shot("Периферическая зона","Атлас · Аксиальная · 23","male-pelvis-mri.html?series=312-contraste_&frame=23&structure=9661","male-pelvis-mri-images/ax-023.jpg",[1.85185,1.93852,0.29737,0.51693]),
  "tz":shot("Переходная зона","Атлас · Аксиальная · 23","male-pelvis-mri.html?series=312-contraste_&frame=23&structure=9662","male-pelvis-mri-images/ax-023.jpg",[1.85185,1.93852,0.36092,0.42737]),
  "ax":shot("Простата · средняя треть","Атлас · Аксиальная · 23","male-pelvis-mri.html?series=312-contraste_&frame=23&structure=3616","male-pelvis-mri-images/ax-023.jpg",[1.85185,1.93852,0.36959,0.47359]),
  "sag":shot("Простата · сагиттальный срез","Атлас · Сагиттальная · 6","male-pelvis-mri.html?series=313-contraste_&frame=71&structure=3616","male-pelvis-mri-images/sag-006.jpg",[1.85185,1.93852,0.41293,0.35515]),
  "cor":shot("Простата · корональный срез","Атлас · Корональная · 38","male-pelvis-mri.html?series=314-contraste_&frame=183&structure=3616","male-pelvis-mri-images/cor-038.jpg",[1.85185,1.93852,0.36959,0.68738]),
  "base":shot("Основание простаты","Атлас · Аксиальная · 18","male-pelvis-mri.html?series=312-contraste_&frame=18&structure=3617","male-pelvis-mri-images/ax-018.jpg",[1.85185,1.93852,0.48804,0.36092]),
  "vesicles":shot("Семенные пузырьки","Атлас · Аксиальная · 12","male-pelvis-mri.html?series=312-contraste_&frame=12&structure=3609","male-pelvis-mri-images/ax-012.jpg",[1.85185,1.93852,0.19914,0.67871]),
  "neck":shot("Шейка мочевого пузыря","Атлас · Аксиальная · 19","male-pelvis-mri.html?series=312-contraste_&frame=19&structure=3374","male-pelvis-mri-images/ax-019.jpg",[1.85185,1.93852,0.4187,0.33203]),
  "bladder":shot("Мочевой пузырь","Атлас · Аксиальная · 14","male-pelvis-mri.html?series=312-contraste_&frame=14&structure=3370","male-pelvis-mri-images/ax-014.jpg",[1.85185,1.93852,0.42159,0.3407]),
  "rectum":shot("Прямая кишка","Атлас · Аксиальная · 23","male-pelvis-mri.html?series=312-contraste_&frame=23&structure=2822","male-pelvis-mri-images/ax-023.jpg",[1.85185,1.93852,0.3927,0.67582]),
  "fascia":shot("Фасция Денонвилье","Атлас · Аксиальная · 23","male-pelvis-mri.html?series=312-contraste_&frame=23&structure=2104","male-pelvis-mri-images/ax-023.jpg",[1.85185,1.93852,0.40426,0.56026]),
  "pubo":shot("Лобково-прямокишечная мышца","Атлас · Аксиальная · 31","male-pelvis-mri.html?series=312-contraste_&frame=31&structure=2130","male-pelvis-mri-images/ax-031.jpg",[1.85185,1.93852,0.29737,0.71916]),
  "ias":shot("Внутренний анальный сфинктер","Атлас · Аксиальная · 36","male-pelvis-mri.html?series=312-contraste_&frame=36&structure=2848","male-pelvis-mri-images/ax-036.jpg",[1.85185,1.93852,0.35515,0.67294]),
  "eas":shot("Наружный анальный сфинктер","Атлас · Аксиальная · 36","male-pelvis-mri.html?series=312-contraste_&frame=36&structure=2135","male-pelvis-mri-images/ax-036.jpg",[1.85185,1.93852,0.33492,0.74805]),
  "fossa":shot("Седалищно-анальная ямка","Атлас · Аксиальная · 38","male-pelvis-mri.html?series=312-contraste_&frame=38&structure=3722","male-pelvis-mri-images/ax-038.jpg",[1.85185,1.93852,0.19625,0.78561]),
  "nodes":shot("Запирательные лимфоузлы","Атлас · Аксиальная · 14","male-pelvis-mri.html?series=312-contraste_&frame=14&structure=5488","male-pelvis-mri-images/ax-014.jpg",[1.85185,1.93852,0.85185,0.34937]),
  "meso":shot("Околопрямокишечные лимфоузлы","Атлас · Аксиальная · 23","male-pelvis-mri.html?series=312-contraste_&frame=23&structure=5501","male-pelvis-mri-images/ax-023.jpg",[1.85185,1.93852,0.50826,0.6556]),
  "urethra":shot("Мембранозная уретра","Атлас · Сагиттальная · 6","male-pelvis-mri.html?series=313-contraste_&frame=71&structure=9735","male-pelvis-mri-images/sag-006.jpg",[1.85185,1.93852,0.35226,0.56893])
 };
 const examples={
  "p-esur-pz3":shot("PI-RADS 3 · фокальный DWI 3, DCE−","T2 AX","prostate-cancer.html?pelvisOrigin=male&case338=esur-pz3&frame=0#real338","prostate-stage4/esur-5.jpg"),
  "p-esur-pz4":shot("PI-RADS 4 · DWI 4, DCE+","T2 AX","prostate-cancer.html?pelvisOrigin=male&case338=esur-pz4&frame=0#real338","prostate-stage4/esur-9.jpg"),
  "p-esur-pz2":shot("PI-RADS 2 · клиновидное изменение, DCE−","T2 AX","prostate-cancer.html?pelvisOrigin=male&case338=esur-pz2&frame=0#real338","prostate-stage4/esur-1.jpg"),
  "p-PZ-5":shot("Периферическая зона · PI-RADS 5","DWI · высокий b-фактор","prostate-cancer.html?pelvisOrigin=male&case338=PZ-5&frame=0#real338","prostate338/scott-PZ-5-1.jpg"),
  "p-diffuse-prostatitis":shot("Диффузный простатит","T2 AX · общий снимок","prostate-cancer.html?pelvisOrigin=male&case338=diffuse-prostatitis&frame=0#real338","pelvis-clinical/prostatitis.jpg",[1.99721,2.08101,0.0,0.02095]),
  "p-focal-prostatitis":shot("Фокальный простатит — имитатор рака","T2 AX · общий снимок","prostate-cancer.html?pelvisOrigin=male&case338=focal-prostatitis&frame=0#real338","pelvis-clinical/prostatitis-focal-a.jpg",[2.0,1.06806,0.0,0.03403]),
  "p-pz-cancer":shot("Аденокарцинома периферической зоны","DWI b2000 · общий снимок","prostate-cancer.html?pelvisOrigin=male&case338=pz-cancer&frame=0#real338","pelvis-clinical/pz-cancer.jpg",[3.88482,1.98429,1.68586,0.98429]),
  "p-TZ-2":shot("TZ PI-RADS 2","T2","prostate-cancer.html?pelvisOrigin=male&case338=TZ-2&frame=0#real338","prostate338/scott-TZ-2-1.jpg"),
  "p-TZ-3":shot("TZ PI-RADS 3","T2","prostate-cancer.html?pelvisOrigin=male&case338=TZ-3&frame=0#real338","prostate338/scott-TZ-3-1.jpg"),
  "p-TZ-4":shot("TZ PI-RADS 4","T2","prostate-cancer.html?pelvisOrigin=male&case338=TZ-4&frame=0#real338","prostate338/scott-TZ-4-1.jpg"),
  "p-TZ-5":shot("TZ PI-RADS 5","T2","prostate-cancer.html?pelvisOrigin=male&case338=TZ-5&frame=0#real338","prostate338/scott-TZ-5-1.jpg"),
  "p-bph":shot("Стромальный узел ДГПЖ","T2 AX · общий снимок","prostate-cancer.html?pelvisOrigin=male&case338=bph&frame=0#real338","pelvis-clinical/bph-a.jpg",[1.99737,3.17368,0.0,0.02895]),
  "p-tz-cancer":shot("Опухоль переходной зоны","T2 AX · общий снимок","prostate-cancer.html?pelvisOrigin=male&case338=tz-cancer&frame=0#real338","pelvis-clinical/tz-a.jpg",[2.0,2.07368,0.0,0.01842]),
  "p-normal-9":shot("Передняя фибромускулярная строма · нормальный низкий сигнал","T2 AX","prostate-cancer.html?pelvisOrigin=male&case338=normal-9&frame=0#real338","prostate338/scott-9-1.jpg"),
  "p-PZ-1":shot("PZ PI-RADS 1","T2","prostate-cancer.html?pelvisOrigin=male&case338=PZ-1&frame=2#real338","prostate338/scott-PZ-1-3.jpg"),
  "p-esur-pz3:1":shot("Фокальное изменение на DWI","DWI 3 · PI-RADS 3","prostate-cancer.html?pelvisOrigin=male&case338=esur-pz3&frame=1#real338","prostate-stage4/esur-6.jpg"),
  "p-dce-upgrade":shot("DWI 3 и положительное DCE","Периферическая зона · PI-RADS 4","prostate-cancer.html?pelvisOrigin=male&case338=dce-upgrade&frame=4#real338","prostate-stage4/hamm-5.jpg"),
  "p-normal-8":shot("Нормальная центральная зона · имитатор опухоли","T2 AX","prostate-cancer.html?pelvisOrigin=male&case338=normal-8&frame=0#real338","prostate338/scott-8-1.jpg"),
  "p-svi":shot("Инвазия семенного пузырька","T2 AX · общий снимок","prostate-cancer.html?pelvisOrigin=male&case338=svi&frame=0#real338","pelvis-clinical/svi.jpg",[1.99704,1.06509,0.0,0.03254]),
  "p-svi-hemorrhage":shot("Кровоизлияние в семенной пузырёк","T1 AX · общий снимок","prostate-cancer.html?pelvisOrigin=male&case338=svi-hemorrhage&frame=0#real338","pelvis-clinical/svi-hemorrhage.jpg",[2.65693,1.0,0.16423,0.0]),
  "p-esur-pz3:3":shot("Нет очагового раннего усиления","DCE− · PI-RADS 3","prostate-cancer.html?pelvisOrigin=male&case338=esur-pz3&frame=3#real338","prostate-stage4/esur-8.jpg"),
  "p-esur-pz4:3":shot("Очаговое раннее усиление","DCE+ · DWI 4","prostate-cancer.html?pelvisOrigin=male&case338=esur-pz4&frame=3#real338","prostate-stage4/esur-12.jpg"),
  "p-focal-prostatitis:3":shot("Фокальный простатит — имитатор рака","DCE · общий снимок","prostate-cancer.html?pelvisOrigin=male&case338=focal-prostatitis&frame=1#real338","pelvis-clinical/prostatitis-focal-b.jpg",[2.0,2.06842,1.0,0.01711]),
  "pp-rp-scar":shot("Ожидаемый рубец и остатки семенных пузырьков","T2 SAG","prostate-recurrence.html?pelvisOrigin=male&case338=rp-scar&frame=0#real338","prostate-stage5/rp-scar-1.jpg"),
  "pp-rp-low-1":shot("PI-RR 1 после РПЭ","T2","prostate-recurrence.html?pelvisOrigin=male&case338=rp-low-1&frame=0#real338","pelvis-stage12b/pirr-1-t2.jpg"),
  "pp-rp-low-2":shot("PI-RR 2 после РПЭ","T2","prostate-recurrence.html?pelvisOrigin=male&case338=rp-low-2&frame=0#real338","pelvis-stage12b/pirr-2-t2.jpg"),
  "pp-rp-low-3":shot("PI-RR 3 после РПЭ","T2","prostate-recurrence.html?pelvisOrigin=male&case338=rp-low-3&frame=0#real338","pelvis-stage12b/pirr-3-t2.jpg"),
  "pp-pirr-6":shot("После РПЭ · PI-RR 4","ADC","prostate-recurrence.html?pelvisOrigin=male&case338=pirr-6&frame=4#real338","prostate338/pirr-6-5.jpg"),
  "pp-pirr-5":shot("После РПЭ · PI-RR 5","DCE","prostate-recurrence.html?pelvisOrigin=male&case338=pirr-5&frame=5#real338","prostate338/pirr-5-6.jpg"),
  "pp-rp-anastomosis":shot("Локальный рецидив у анастомоза","DCE","prostate-recurrence.html?pelvisOrigin=male&case338=rp-anastomosis&frame=3#real338","prostate-stage5/rp-recurrence-4.jpg"),
  "pp-rt-change":shot("Постлучевые изменения без очагового усиления","После ЛТ","prostate-recurrence.html?pelvisOrigin=male&case338=rt-change&frame=4#real338","prostate-stage5/rt-after-1.jpg"),
  "pp-pirr-3":shot("После ЛТ · PI-RR 5","DCE","prostate-recurrence.html?pelvisOrigin=male&case338=pirr-3&frame=5#real338","prostate338/pirr-3-6.jpg"),
  "pp-adt-response":shot("На фоне андрогенной депривации","T2 · после начала лечения","prostate-adt.html?pelvisOrigin=male&case338=adt-response&frame=4#real338","prostate-stage5/adt-response-5.jpg"),
  "r-early-t1":shot("Ранняя полиповидная опухоль · T1/T2","T1sm3 / ранний T2","rectal-cancer.html?pelvisOrigin=male&case252=early-t1&tab252=cases&frame=0#cases","rectal-cases/staging-12.png",[2.3248,4.34449,0.1122,0.0]),
  "r-intramural-t2":shot("T2 · инвазия мышечной оболочки","T2","rectal-cancer.html?pelvisOrigin=male&case252=intramural-t2&tab252=cases&frame=0#cases","rectal-cases/staging-12.png",[2.06108,3.85166,0.04276,0.88656]),
  "r-t3b-depth":shot("Выход за мышечный слой на 4 мм","T3b · инвазия мезоректума","rectal-cancer.html?pelvisOrigin=male&case252=t3b-depth&tab252=cases&frame=0#cases","rectal-cases/staging-12.png",[2.05749,3.84495,0.04181,1.88328]),
  "r-t4a-peritoneum":shot("T4a · инвазия брюшины (исходное стадирование)","МРТ T2 SAG","rectal-cancer.html?pelvisOrigin=male&case252=t4a-peritoneum&tab252=cases&frame=0#cases","rectal-post-images/rec-06.png",[4.56081,1.98649,0.03547,0.0]),
  "r-t4b-vesicles":shot("T4b · инвазия семенных пузырьков","T4b","rectal-cancer.html?pelvisOrigin=male&case252=t4b-vesicles&tab252=cases&frame=0#cases","rectal-cases/staging-12.png",[2.13949,3.99819,0.06341,2.99819]),
  "r-low-ias":shot("Низкая опухоль · внутренний сфинктер","Корональная T2","rectal-cancer.html?pelvisOrigin=male&case252=low-ias&tab252=cases&frame=0#cases","rectal-cases/anatomy-05.png",[3.26667,1.0,1.2425,0.0]),
  "r-low-eas":shot("Низкая опухоль · наружный сфинктер и леватор","Корональная T2","rectal-cancer.html?pelvisOrigin=male&case252=low-eas&tab252=cases&frame=0#cases","rectal-cases/anatomy-05.png",[3.26667,1.0,2.26,0.0]),
  "r-t3d-mrf":shot("Вовлечение мезоректальной фасции","T3d · MRF","rectal-cancer.html?pelvisOrigin=male&case252=t3d-mrf&tab252=cases&frame=0#cases","rectal-cases/staging-13.png",[2.21217,1.0,0.05304,0.0]),
  "r-emvi-vessels":shot("Опухоль в экстрамуральных венах","EMVI · пример A","rectal-cancer.html?pelvisOrigin=male&case252=emvi-vessels&tab252=cases&frame=0#cases","rectal-stage6/emvi14.jpg",[2.19165,2.0,0.04791,0.0]),
  "r-emvi-vessels:2":shot("Венозная инвазия","EMVI · сагиттальный срез","rectal-cancer.html?pelvisOrigin=male&case252=emvi-vessels&tab252=cases&frame=2#cases","rectal-stage6/emvi14.jpg",[2.19165,2.0,0.04791,1.0]),
  "r-mucin-fatplane":shot("Муцинозная опухоль · граница с леватором","T2","rectal-cancer.html?pelvisOrigin=male&case252=mucin-fatplane&tab252=cases&frame=0#cases","rectal-cases/staging-21.png",[2.15502,3.0,0.03875,2.0]),
  "r-deposit":shot("Неровный депозит или лимфоузел?","МРТ","rectal-cancer.html?pelvisOrigin=male&case252=deposit&tab252=cases&frame=0#cases","rectal-cases/staging-16.png",[2.22956,1.0,0.05739,0.0]),
  "fibrosis":shot("Фиброз после ХЛТ","T2 · контроль после лечения","rectal-post-treatment.html?pelvisOrigin=male&postCase=fibrosis&frame=1#cases","rectal-cases/anatomy-13.jpg",[2.52298,2.0,1.39223,0.0]),
  "rr-complete":shot("Полный ответ: рубец и отсутствие убедительного DWI-очага","T2 после лечения","rectal-post-treatment.html?pelvisOrigin=male&postCase=complete&frame=1#cases","rectal-cases/mdpi-02.png",[4.00745,1.0,1.01331,0.0]),
  "rr-residual-dwi:1":shot("Остаточный высокий сигнал","DWI после ХЛТ","rectal-post-treatment.html?pelvisOrigin=male&postCase=residual-dwi&frame=2#cases","rectal-cases/mdpi-03.png",[4.13535,1.0,2.08277,0.0]),
  "rr-residual-dwi:2":shot("Соответствующий участок низкого сигнала","Карта ИКД после ХЛТ","rectal-post-treatment.html?pelvisOrigin=male&postCase=residual-dwi&frame=3#cases","rectal-cases/mdpi-03.png",[4.13535,1.0,3.11745,0.0]),
  "rr-ww-scar":shot("Устойчивый ответ: сокращение рубца","Первое рестадирование","rectal-post-treatment.html?pelvisOrigin=male&postCase=ww-scar&frame=3#cases","rectal-stage7/ww-6.jpg",[3.83117,3.34848,0.24784,1.24242]),
  "rr-ww-node":shot("Динамика мезоректального лимфоузла: 8,4 → 2,6 мм → исчезновение","Первое рестадирование","rectal-post-treatment.html?pelvisOrigin=male&postCase=ww-node&frame=4#cases","rectal-stage7/ww-7.jpg",[3.82289,3.33909,1.4892,1.23542]),
  "rr-ww-deposits":shot("Внепросветный рецидив после полипэктомии и ХЛТ","DWI b1400 через 18 месяцев, уровень 1","rectal-post-treatment.html?pelvisOrigin=male&postCase=ww-deposits&frame=9#cases","rectal-stage7/ww-10.jpg",[5.07772,4.81865,1.48705,2.62176]),
  "rr-anatomy-15":shot("Выраженный фиброз после брюшно-промежностной экстирпации","МРТ SAG","rectal-post-treatment.html?pelvisOrigin=male&postCase=anatomy-15&frame=0#cases","rectal-post-images/anatomy-15.jpg",[2.01646,1.15696,0.0,0.07848]),
  "rr-rec-07":shot("Пресакральный рецидив с поражением крестца и нервов","МРТ T2","rectal-post-treatment.html?pelvisOrigin=male&postCase=rec-07&frame=1#cases","rectal-post-images/rec-07.png",[6.16438,2.0,1.70776,0.0]),
  "rr-comp-05":shot("Послеоперационный свищ в пресакральные ткани","T2 AX","rectal-post-treatment.html?pelvisOrigin=male&postCase=comp-05&frame=1#cases","rectal-post-images/comp-05.png",[2.08834,1.0,1.00429,0.0]),
  "f-aly-1":shot("Межсфинктерный ход","STIR, аксиально","perianal-cases.html?pelvisOrigin=male&case252=aly-1&frame=0#cases","perianal-cases/aly-1.jpg",[2.98986,2.19088,0.0,0.05743]),
  "f-aly-2":shot("Межсфинктерная полость","STIR, аксиально","perianal-cases.html?pelvisOrigin=male&case252=aly-2&frame=1#cases","perianal-cases/aly-2.jpg",[3.0,1.09661,1.0,0.04831]),
  "f-aly-3":shot("Восходящая слепая ветвь","STIR, аксиально","perianal-cases.html?pelvisOrigin=male&case252=aly-3&frame=1#cases","perianal-cases/aly-3.jpg",[3.0,1.08136,1.0,0.04068]),
  "f-aly-4":shot("Транссфинктерный ход + межсфинктерная ветвь","STIR, аксиально","perianal-cases.html?pelvisOrigin=male&case252=aly-4&frame=1#cases","perianal-cases/aly-4.jpg",[2.63742,2.08444,1.46026,0.0]),
  "f-aly-5":shot("Высокий ход через тазовое дно","STIR, коронарно","perianal-cases.html?pelvisOrigin=male&case252=aly-5&frame=2#cases","perianal-cases/aly-5.jpg",[2.33431,2.14076,0.12317,1.14076]),
  "f-arkenbosch-1":shot("Абсцесс: до и после дренирования","МРТ после дренирования","perianal-cases.html?pelvisOrigin=male&case252=arkenbosch-1&frame=1#cases","perianal-cases/arkenbosch-1.jpg",[3.30456,1.0,1.15228,0.0]),
  "f-arkenbosch-2":shot("Сетон и фиброзные остатки","T2, эндоанальная катушка","perianal-cases.html?pelvisOrigin=male&case252=arkenbosch-2&frame=1#cases","perianal-cases/arkenbosch-2.jpg",[2.96637,1.0,0.9598,0.0]),
  "f-aly-6":shot("Пилонидальный синус","STIR, коронарно","perianal-cases.html?pelvisOrigin=male&case252=aly-6&frame=1#cases","perianal-cases/aly-6.jpg",[3.03952,1.0,1.01976,0.0]),
  "b-vi1":shot("VI-RADS 1 · мышечная инвазия крайне маловероятна","T2","virads.html?pelvisOrigin=male&urinaryCase=vi1&frame=0#examples","virads339/cat1-t2.jpg"),
  "b-vi2":shot("VI-RADS 2 · мышечная инвазия маловероятна","T2","virads.html?pelvisOrigin=male&urinaryCase=vi2&frame=0#examples","virads339/cat2-t2.jpg"),
  "b-vi3":shot("VI-RADS 3 · мышечная инвазия неопределённа","T2","virads.html?pelvisOrigin=male&urinaryCase=vi3&frame=0#examples","virads339/cat3-t2.jpg"),
  "b-vi4":shot("VI-RADS 4 · мышечная инвазия вероятна","T2","virads.html?pelvisOrigin=male&urinaryCase=vi4&frame=0#examples","virads339/cat4-t2.jpg"),
  "b-vi5":shot("VI-RADS 5 · инвазия мышцы и выход за стенку весьма вероятны","T2","virads.html?pelvisOrigin=male&urinaryCase=vi5&frame=0#examples","virads339/cat5-t2.jpg"),
  "b-pitfall3":shot("Ловушка · VI-RADS 3, но гистология pT2","T2","virads.html?pelvisOrigin=male&urinaryCase=pitfall3&frame=0#examples","virads339/pitfall3-t2.jpg"),
  "b-extra1dce":shot("VI-RADS 1 · DCE другого пациента","DCE","virads.html?pelvisOrigin=male&urinaryCase=extra1dce&frame=0#examples","virads339/cat1-dce-other.jpg"),
  "r-lateral":shot("Подозрительный мезоректальный и обтураторный узлы","МРТ","rectal-cancer.html?pelvisOrigin=male&case252=lateral&tab252=cases&frame=1#cases","rectal-cases/staging-15.png",[2.23307,1.0,1.1748,0.0]),
  "r-reactive":shot("Крупный узел: пример переоценки N-категории","МРТ","rectal-cancer.html?pelvisOrigin=male&case252=reactive&tab252=cases&frame=0#cases","rectal-cases/staging-10.png",[3.4021,1.0,0.06731,0.0]),
  "pp-lymphocele":shot("Лимфоцеле после лимфодиссекции","Рис. 1A","prostate-recurrence.html?pelvisOrigin=male&case338=lymphocele&frame=0#real338","pelvis-stage12b/lymph-mri-pre-1.jpg"),
  "u-stricture":shot("Бульбарная стриктура на МРТ и уретрографии","SAG T2","male-urethra.html?pelvisOrigin=male&urinaryCase=stricture&frame=0#examples","urinary-stage9/stricture-b.jpg"),
  "u-anastomosis-scar":shot("Рубец в области анастомоза","SAG T2","male-urethra.html?pelvisOrigin=male&urinaryCase=anastomosis-scar&frame=0#examples","urinary-stage9/scar-a.jpg"),
  "u-fistula-abscess":shot("Пенильный и промежностный абсцесс","SAG T2","male-urethra.html?pelvisOrigin=male&urinaryCase=fistula-abscess&frame=0#examples","urinary-stage9/abscess-b.jpg"),
  "u-anastomosis":shot("Рубцовое сужение после РПЭ","SAG T2","male-urethra.html?pelvisOrigin=male&urinaryCase=anastomosis&frame=0#examples","urinary-stage9/vua-a.jpg")
 };
 const captions={
  'p-TZ-2':['Преимущественно инкапсулированный узел','PI-RADS 2'],
  'p-TZ-3':['Неоднородная ткань с нечёткими границами','PI-RADS 3'],
  'p-TZ-4':['Линзовидный очаг','PI-RADS 4'],
  'p-TZ-5':['Обширный неинкапсулированный очаг','PI-RADS 5'],
  'p-PZ-1':['Нет фокальных изменений на диффузии','PI-RADS 1'],
  'p-esur-pz2':['Клиновидное изменение без раннего усиления','PI-RADS 2'],
  'p-esur-pz3':['Фокус на DWI без раннего усиления','PI-RADS 3'],
  'p-esur-pz4':['Ограничение диффузии и очаговое усиление','PI-RADS 4'],
  'p-PZ-5':['Протяжённое ограничение диффузии','PI-RADS 5'],
  'r-intramural-t2':['Инвазия мышечной оболочки','T2'],
  'r-t4a-peritoneum':['Инвазия брюшины','T4a'],
  'r-t4b-vesicles':['Инвазия семенных пузырьков','T4b']
 };
 for(const [id,[title,badge]] of Object.entries(captions))Object.assign(examples[id],{title,badge});
 for(let i=1;i<=5;i++){
  const row=examples['b-vi'+i];
  row.title=row.title.split(' · ')[1];row.title=row.title[0].toUpperCase()+row.title.slice(1);
  row.badge='VI-RADS '+i;
 }
 return [
  {key:"pz",title:"ПЗ простаты",head:"Периферическая зона простаты",icon:["#7be1d4","M3 12a9 8 0 1 0 18 0a9 8 0 1 0-18 0M6 12Q12 23 18 12"],
   normal:[atlas["pz"]],
   items:[examples["p-esur-pz3"],examples["p-esur-pz4"],examples["p-esur-pz2"],examples["p-PZ-5"],examples["p-diffuse-prostatitis"],examples["p-focal-prostatitis"],examples["p-pz-cancer"]]},
  {key:"tz",title:"Переходная зона",head:"Переходная зона простаты",icon:["#88bdf3","M4 12a8 9 0 1 0 16 0a8 9 0 1 0-16 0M9 12a3 5 0 1 0 6 0a3 5 0 1 0-6 0"],
   normal:[atlas["tz"]],
   items:[examples["p-TZ-2"],examples["p-TZ-3"],examples["p-TZ-4"],examples["p-TZ-5"],examples["p-bph"],examples["p-tz-cancer"],examples["p-normal-9"]]},
  {key:"pirads",title:"PI-RADS",head:"PI-RADS · категории и имитаторы",icon:["#ffc985","M3 19H21M5 15V11M10 15V8M15 15V5M20 15V3"],
   normal:[atlas["pz"],atlas["tz"]],
   items:[examples["p-PZ-1"],examples["p-esur-pz2"],examples["p-esur-pz3:1"],examples["p-dce-upgrade"],examples["p-PZ-5"],examples["p-TZ-3"],examples["p-TZ-4"],examples["p-normal-8"],examples["p-svi"],examples["p-svi-hemorrhage"]]},
  {key:"dce",title:"Усиление",head:"Динамическое контрастирование простаты",icon:["#eaa8d4","M2 19L6 18L10 5L14 9L22 12M2 3V21H22"],
   normal:[atlas["pz"],atlas["tz"]],
   items:[examples["p-esur-pz3:3"],examples["p-esur-pz4:3"],examples["p-dce-upgrade"],examples["p-focal-prostatitis:3"]]},
  {key:"pirr",title:"После лечения",head:"Простата после РПЭ, облучения и гормонотерапии",icon:["#9cdaca","M5 6A9 9 0 1 1 3 12M3 3V8H8M12 7V12L16 15"],
   normal:[atlas["base"],atlas["neck"],atlas["vesicles"]],
   items:[examples["pp-rp-scar"],examples["pp-rp-low-1"],examples["pp-rp-low-2"],examples["pp-rp-low-3"],examples["pp-pirr-6"],examples["pp-pirr-5"],examples["pp-rp-anastomosis"],examples["pp-rt-change"],examples["pp-pirr-3"],examples["pp-adt-response"]]},
  {key:"psad",title:"Плотность ПСА",head:"Плотность ПСА и размеры простаты",icon:["#efad96","M5 3H19V21H5ZM8 6H16V10H8ZM9 14H10M14 14H15M9 17H10M14 17H15"],
   normal:[atlas["ax"],atlas["sag"],atlas["cor"]],
   items:[examples["p-bph"],examples["p-TZ-3"],examples["p-esur-pz3"]]},
  {key:"rectum",title:"Прямая кишка",head:"Прямая кишка · местное распространение",icon:["#7be1d4","M6 3C20 3 4 14 11 21M12 3C26 4 10 15 17 21M9 10L16 12"],
   normal:[atlas["rectum"],atlas["pubo"]],
   items:[examples["r-early-t1"],examples["r-intramural-t2"],examples["r-t3b-depth"],examples["r-t4a-peritoneum"],examples["r-t4b-vesicles"],examples["r-low-ias"],examples["r-low-eas"]]},
  {key:"mrf",title:"CRM / EMVI",head:"Мезоректальная фасция и венозная инвазия",icon:["#88bdf3","M3 5Q10 10 11 21M19 4L10 15M13 12L21 15M8 4L9 10"],
   normal:[atlas["rectum"],atlas["fascia"]],
   items:[examples["r-t3d-mrf"],examples["r-emvi-vessels"],examples["r-emvi-vessels:2"],examples["r-mucin-fatplane"],examples["r-deposit"]]},
  {key:"crt",title:"После ХЛТ",head:"Прямая кишка · после ХЛТ и операции",icon:["#ffc985","M4 4H20V20H4ZM7 12H10L12 8L14 16L16 12H18"],
   normal:[atlas["rectum"]],
   items:[examples["fibrosis"],examples["rr-complete"],examples["rr-residual-dwi:1"],examples["rr-residual-dwi:2"],examples["rr-ww-scar"],examples["rr-ww-node"],examples["rr-ww-deposits"],examples["rr-anatomy-15"],examples["rr-rec-07"],examples["rr-comp-05"]]},
  {key:"fistula",title:"Свищи",head:"Перианальные свищи и затёки",icon:["#eaa8d4","M5 3V9L17 21M19 3V9L7 21M9 3V7L20 18"],
   normal:[atlas["ias"],atlas["eas"],atlas["fossa"]],
   items:[examples["f-aly-1"],examples["f-aly-2"],examples["f-aly-3"],examples["f-aly-4"],examples["f-aly-5"],examples["f-arkenbosch-1"],examples["f-arkenbosch-2"],examples["f-aly-6"]]},
  {key:"bladder",title:"Мочевой пузырь",head:"Мочевой пузырь · VI-RADS",icon:["#9cdaca","M4 6C1 16 8 17 10 18V21M20 6C23 16 16 17 14 18V21M4 6Q12 2 20 6M7 12Q12 15 17 12"],
   normal:[atlas["bladder"],atlas["neck"]],
   items:[examples["b-vi1"],examples["b-vi2"],examples["b-vi3"],examples["b-vi4"],examples["b-vi5"],examples["b-pitfall3"],examples["b-extra1dce"]]},
  {key:"nodes",title:"Лимфоузлы",head:"Лимфоузлы и депозиты",icon:["#efad96","M6 3a4 4 0 1 0 .1 0M16 12a4 4 0 1 0 .1 0M15 5a3 3 0 1 0 .1 0M7 11L12 15"],
   normal:[atlas["nodes"],atlas["meso"]],
   items:[examples["r-lateral"],examples["r-reactive"],examples["r-deposit"],examples["rr-ww-node"],examples["pp-lymphocele"]]},
  {key:"urethra",title:"Уретра",head:"Уретра и анастомоз",icon:["#7be1d4","M3 11Q12 20 21 11M4 16Q12 24 20 16M12 3V12M9 9L12 12L15 9"],
   normal:[atlas["urethra"],atlas["neck"]],
   items:[examples["u-stricture"],examples["u-anastomosis-scar"],examples["u-fistula-abscess"],examples["u-anastomosis"],examples["pp-rp-anastomosis"]]}
 ].map(group=>maleMenu(group,examples));
}

const malePaths={
 pz:['Оценить PI-RADS · периферическая зона','prostate-cancer.html?scoreZone=PZ#assessment',
 ['Клиновидное изменение','Форма и раннее усиление','p-esur-pz2'],
 ['Фокус на DWI','Сравнить выраженность и протяжённость','p-esur-pz3 p-esur-pz4 p-PZ-5'],
 ['Воспаление или опухоль','Диффузный процесс и очаговые изменения','p-diffuse-prostatitis p-focal-prostatitis p-pz-cancer']],
 tz:['Оценить PI-RADS · переходная зона','prostate-cancer.html?scoreZone=TZ#assessment',
 ['Округлый узел','Контуры и стромальная гиперплазия','p-bph p-TZ-2'],
 ['Нечёткие границы','Неоднородная ткань на T2','p-TZ-3'],
 ['Линзовидный очаг','Сравнить форму и протяжённость','p-TZ-4 p-TZ-5 p-tz-cancer'],
 ['Спереди низкий T2','Фибромускулярная строма','p-normal-9']],
 pirads:['Оценить очаг по PI-RADS','prostate-cancer.html#assessment',
 ['ПЗ · нет чёткого фокуса','Сравнить однородную зону и клиновидное изменение','p-PZ-1 p-esur-pz2'],
 ['ПЗ · виден фокус','DWI, ИКД и раннее усиление','p-esur-pz3:1 p-dce-upgrade p-PZ-5',[['Подбор по ограничению диффузии','male-pelvis-navigator.html?finding=restriction']]],
 ['Переходная зона','Морфология на T2','p-TZ-3 p-TZ-4',[['Оценить очаг переходной зоны','prostate-cancer.html?scoreZone=TZ#assessment']]],
 ['У основания простаты','Центральная зона и имитаторы','p-normal-8'],
 ['Семенные пузырьки','Инвазия или кровоизлияние','p-svi p-svi-hemorrhage']],
 dce:['Сопоставить раннее усиление и DWI','prostate-station.html#cases',
 ['Нет раннего фокуса','Сопоставление серий','p-esur-pz3:3'],
 ['Есть ранний фокус','Связь с категорией по DWI','p-esur-pz4:3 p-dce-upgrade'],
 ['Имитатор опухоли','Очаговый простатит','p-focal-prostatitis:3']],
 pirr:['Оценить рецидив по PI-RR','prostate-recurrence.html#assessment',
 ['Ложе после удаления простаты','Рубец и малоподозрительные изменения','pp-rp-scar pp-rp-low-1 pp-rp-low-2'],
 ['Очаг в ложе','Неопределённый и подозрительный очаги','pp-rp-low-3 pp-pirr-6 pp-pirr-5'],
 ['У анастомоза','Местный рецидив','pp-rp-anastomosis'],
 ['После облучения','Постлучевые изменения и рецидив','pp-rt-change pp-pirr-3'],
 ['Гормонотерапия','Отдельная оценка ответа','pp-adt-response']],
 psad:['Рассчитать плотность ПСА','prostate-cancer.html#primaryVolume',
 ['Узел переходной зоны','Гиперплазия и неоднородный узел','p-bph p-TZ-3'],
 ['Фокус на периферии','Сомнительная находка на DWI','p-esur-pz3']],
 rectum:['Оценить глубину инвазии и категорию mrT','rectal-cancer.html?tab252=staging#staging',
 ['В пределах стенки','Полиповидная опухоль и мышечный слой','r-early-t1 r-intramural-t2'],
 ['Выход в мезоректум','Измерение глубины за мышечной оболочкой','r-t3b-depth'],
 ['Брюшина или соседний орган','Различить пути распространения','r-t4a-peritoneum r-t4b-vesicles'],
 ['Низкая опухоль','Сфинктеры и леватор','r-low-ias r-low-eas']],
 mrf:['Оценить мезоректальную фасцию','rectal-cancer.html?tab252=staging#staging',
 ['Опухоль у фасции','Вовлечение фасции и граница с леватором','r-t3d-mrf r-mucin-fatplane'],
 ['Опухоль по ходу вены','Экстрамуральная венозная инвазия','r-emvi-vessels r-emvi-vessels:2',[['Оценить EMVI по шкале 0–4','rectal-cancer.html?tab252=nodes#nodes']]],
 ['Узел в мезоректуме','Депозит или лимфоузел','r-deposit']],
 crt:['Оценить ответ на лечение','rectal-post-treatment.html#classifications',
 ['В зоне первичной опухоли','Фиброз и полный ответ','fibrosis rr-complete'],
 ['Остаточный очаг','Сопоставить DWI и карту ИКД','rr-residual-dwi:1 rr-residual-dwi:2'],
 ['Наблюдение без операции на прямой кишке','Рубец и динамика узла','rr-ww-scar rr-ww-node'],
 ['Подозрение на рецидив','Внепросветный и пресакральный очаги','rr-ww-deposits rr-rec-07'],
 ['После операции','Фиброз ложа и свищ','rr-anatomy-15 rr-comp-05']],
 fistula:['Определить ход относительно сфинктеров','male-pelvis-navigator.html?finding=fistula',
 ['Между сфинктерами','Основной ход и полость','f-aly-1 f-aly-2'],
 ['Через наружный сфинктер','Ход и межсфинктерная ветвь','f-aly-4'],
 ['Распространение вверх','Слепая ветвь и тазовое дно','f-aly-3 f-aly-5'],
 ['После лечения','Дренирование, сетон и фиброз','f-arkenbosch-1 f-arkenbosch-2',[['Сравнить до и после лечения','perianal-cases.html#followup']]],
 ['В межъягодичной складке','Пилонидальный синус','f-aly-6']],
 bladder:['Оценить мышечную инвазию по VI-RADS','virads.html#u9rules',
 ['Мышечный слой сохранён','Сравнить основание опухоли','b-vi1 b-vi2'],
 ['Граница сомнительна','Неопределённая инвазия и ловушка','b-vi3 b-pitfall3'],
 ['Подозрение на инвазию','Мышца и выход за стенку','b-vi4 b-vi5'],
 ['Контрастирование','Раннее усиление · отдельный случай','b-extra1dce']],
 nodes:['Карта лимфоузлов таза','male-pelvis-mri.html?nodes=all&series=312-contraste_&frame=10',
 ['Мезоректальные и боковые','Станции и морфология','r-lateral r-reactive',[['Оценить лимфоузел','rectal-cancer.html?tab252=nodes#nodes']]],
 ['Неровный контур','Лимфоузел или депозит','r-deposit'],
 ['После лечения','Динамика узла и лимфоцеле','rr-ww-node pp-lymphocele']],
 urethra:['Подобрать по локализации в уретре','male-pelvis-navigator.html?finding=urethra',
 ['Сужение просвета','Бульбарная стриктура и анастомоз','u-stricture u-anastomosis'],
 ['Ткань у анастомоза','Рубец или местный рецидив','u-anastomosis-scar pp-rp-anastomosis'],
 ['Периуретральная жидкость','Абсцесс промежности','u-fistula-abscess']]
};
function maleMenu(group,examples){
 const [title,path,...parts]=malePaths[group.key];
 const target=url=>url.startsWith('male-pelvis-')?url:originURL(url,'male');
 const topics=[{title:'Норма на МРТ',hint:group.key==='psad'?'Три плоскости':group.normal.map(r=>r.title).join(' · '),color:'#7be1d4',rows:group.normal.map(r=>r.url)}];
 parts.forEach(([title,hint,ids,links=[]],i)=>{
  topics.push({title,hint,color:['#88bdf3','#ffcc8c','#eda9c8','#c7b5ff','#89dce9'][i],
   rows:ids.split(' ').map(id=>examples[id].url),links:links.map(([title,url])=>({title,url:target(url)}))});
 });
 return {...group,action:{title,url:target(path)},topics};
}

function femaleFindings(){
 const atlas={
  "body":shot("Тело матки","Атлас · Сагиттальная T2 · 10","female-pelvis-mri.html?series=630-contraste_&frame=34&structure=3458","female-pelvis-mri-images/630-contraste_-0034.jpg",[1.85185,1.96057,0.07621,0.44223]),
  "myo":shot("Миометрий","Атлас · Сагиттальная T2 · 10","female-pelvis-mri.html?series=630-contraste_&frame=34&structure=3480","female-pelvis-mri-images/630-contraste_-0034.jpg",[1.85185,1.96057,0.1197,0.2864]),
  "endo":shot("Эндометрий","Атлас · Сагиттальная T2 · 12","female-pelvis-mri.html?series=630-contraste_&frame=36&structure=3482","female-pelvis-mri-images/630-contraste_-0036.jpg",[1.85185,1.96057,0.03272,0.34801]),
  "cervix":shot("Шейка матки","Атлас · Сагиттальная T2 · 10","female-pelvis-mri.html?series=630-contraste_&frame=34&structure=3466","female-pelvis-mri-images/630-contraste_-0034.jpg",[1.85185,1.96057,0.26104,0.38787]),
  "param":shot("Параметрий","Атлас · Корональная T2 · 13","female-pelvis-mri.html?series=631-contraste_&frame=59&structure=3476","female-pelvis-mri-images/631-contraste_-0059.jpg",[1.85185,1.96057,0.63068,0.59082]),
  "ovary":shot("Яичник","Атлас · Аксиальная T2 · 5","female-pelvis-mri.html?series=629-contraste_&frame=5&structure=3410","female-pelvis-mri-images/629-contraste_-0005.jpg",[1.85185,1.96057,0.14507,0.36975]),
  "tube":shot("Маточная труба","Атлас · Корональная T2 · 9","female-pelvis-mri.html?series=631-contraste_&frame=55&structure=3434","female-pelvis-mri-images/631-contraste_-0055.jpg",[1.85185,1.96057,0.5582,0.45311]),
  "usl":shot("Крестцово-маточная связка","Атлас · Аксиальная T2 · 8","female-pelvis-mri.html?series=629-contraste_&frame=8&structure=3489","female-pelvis-mri-images/629-contraste_-0008.jpg",[1.85185,1.96057,0.17044,0.61618]),
  "fornix":shot("Задний свод влагалища","Атлас · Сагиттальная T2 · 10","female-pelvis-mri.html?series=630-contraste_&frame=34&structure=9245","female-pelvis-mri-images/630-contraste_-0034.jpg",[1.85185,1.96057,0.36251,0.43861]),
  "douglas":shot("Дугласово пространство","Атлас · Сагиттальная T2 · 10","female-pelvis-mri.html?series=630-contraste_&frame=34&structure=3824","female-pelvis-mri-images/630-contraste_-0034.jpg",[1.85185,1.96057,0.42411,0.39512]),
  "rectum":shot("Прямая кишка","Атлас · Сагиттальная T2 · 10","female-pelvis-mri.html?series=630-contraste_&frame=34&structure=2822","female-pelvis-mri-images/630-contraste_-0034.jpg",[1.85185,1.96057,0.49297,0.52196]),
  "bladder":shot("Пузырно-маточное углубление","Атлас · Сагиттальная T2 · 10","female-pelvis-mri.html?series=630-contraste_&frame=34&structure=3816","female-pelvis-mri-images/630-contraste_-0034.jpg",[1.85185,1.96057,0.03635,0.45673]),
  "levator":shot("Лобково-прямокишечная мышца","Атлас · Аксиальная T2 · 17","female-pelvis-mri.html?series=629-contraste_&frame=17&structure=9249","female-pelvis-mri-images/629-contraste_-0017.jpg",[1.85185,1.96057,0.50747,0.39875])
 };
 const examples={
  "myoma-typical":shot("Типичный фиброзный узел","Косая AX T2","fibroids.html?pelvisOrigin=female&caseMyoma=typical&frame=0","myoma-stage7/esur3.jpg",[4.47967,3.22464,0.26869,0.02747]),
  "myoma-figo-1":shot("Субмукозный, <50% интрамурально","AX T2 · FIGO 1","fibroids.html?pelvisOrigin=female&caseMyoma=figo-1&frame=0","myoma-stage7/esur4.jpg",[3.99743,1.16279,2.7885,0.06977]),
  "myoma-figo-3":shot("Контакт с эндометрием","SAG T2 · FIGO 3","fibroids.html?pelvisOrigin=female&caseMyoma=figo-3&frame=0","myoma-stage7/umd-fig5.png",[7.93308,6.33688,1.37,2.36837]),
  "myoma-figo-4":shot("Интрамуральный","SAG T2 · FIGO 4","fibroids.html?pelvisOrigin=female&caseMyoma=figo-4&frame=0","myoma-stage7/esur4.jpg",[4.04446,1.17647,1.38208,0.0]),
  "myoma-figo-6":shot("Субсерозный, <50% интрамурально","Косая AX T2 · FIGO 6","fibroids.html?pelvisOrigin=female&caseMyoma=figo-6&frame=0","myoma-stage7/esur4.jpg",[4.14191,1.20482,0.0576,0.0]),
  "myoma-figo-7":shot("Субсерозный на ножке","SAG T2 · FIGO 7","fibroids.html?pelvisOrigin=female&caseMyoma=figo-7&frame=0","myoma-stage7/esur5.jpg",[2.26226,1.14943,0.14943,0.01724]),
  "myoma-figo-2-5":shot("Гибридный 2–5","SAG T2 · FIGO 2-5","fibroids.html?pelvisOrigin=female&caseMyoma=figo-2-5&frame=0","myoma-stage7/umd-fig5.png",[6.4598,5.16003,5.15379,3.77002]),
  "myoma-cystic":shot("Кистозная дегенерация","SAG T2","fibroids.html?pelvisOrigin=female&caseMyoma=cystic&frame=0","myoma-stage7/esur1.jpg",[3.51725,4.8303,0.23853,1.7025]),
  "myoma-cellular":shot("Клеточная лейомиома · гистология","Косая AX T2","fibroids.html?pelvisOrigin=female&caseMyoma=cellular&frame=0","myoma-stage7/esur3.jpg",[3.84695,2.76918,0.12129,1.73793]),
  "myoma-lms":shot("Лейомиосаркома · гистология","AX T2","fibroids.html?pelvisOrigin=female&caseMyoma=lms&frame=0","myoma-stage7/esur3.jpg",[5.67214,4.08303,0.41606,1.45506]),
  "adeno-adenomyoma":shot("Солидная интрамуральная аденомиома","SAG T2","adenomyosis.html?pelvisOrigin=female&caseAdeno=adenomyoma&frame=0","female-clinical/focal.png",[1.19884,1.13636,0.08743,0.01136]),
  "adeno-diffuse":shot("Диффузный внутренний аденомиоз","SAG T2","adenomyosis.html?pelvisOrigin=female&caseAdeno=diffuse&frame=0","adeno-stage6/fig01.png",[1.31579,1.5558,0.06579,0.32458]),
  "adeno-focal":shot("Очаговое утолщение JZ","SAG T2","adenomyosis.html?pelvisOrigin=female&caseAdeno=focal&frame=0","adeno-stage6/fig02.png",[1.41188,1.38889,0.00828,0.04167]),
  "adeno-hemorrhagic":shot("Мелкие геморрагические включения","AX T2","adenomyosis.html?pelvisOrigin=female&caseAdeno=hemorrhagic&frame=0","adeno-stage6/fig03.png",[2.99985,1.53194,0.33582,0.17406]),
  "adeno-external":shot("Наружный аденомиоз / инвазия со стороны серозы","COR T2","adenomyosis.html?pelvisOrigin=female&caseAdeno=external&frame=0","adeno-stage6/fig14.png",[1.25,1.25,0.25,0.2375]),
  "adeno-contraction":shot("Локальное сокращение миометрия","Исходная T2","adenomyosis.html?pelvisOrigin=female&caseAdeno=contraction&frame=0","female-clinical/contraction.png",[2.60167,1.2987,0.00658,0.12338]),
  "adeno-contraction:1":shot("Повторный срез при сокращении","Контрольная T2","adenomyosis.html?pelvisOrigin=female&caseAdeno=contraction&frame=1","female-clinical/contraction.png",[2.67199,1.3338,1.37329,0.14022]),
  "adeno-combined-myoma":shot("Сочетание диффузного аденомиоза и миом","AX T2","adenomyosis.html?pelvisOrigin=female&caseAdeno=combined-myoma&frame=0","adeno-stage6/fig12.png",[2.4046,1.19442,0.11905,0.08526]),
  "ec-polyp":shot("Эндометриальный полип","T2 SAG","endometrial-cancer.html?pelvisOrigin=female&ecdiff=polyp&diffFrame=0#ec8-differential","endometrial-stage8/latif2021-fig3.png",[5.22361,5.54041,0.68139,0.40164]),
  "ec-hyperplasia":shot("Гиперплазия и рак · сопоставление","Т2","endometrial-cancer.html?pelvisOrigin=female&ecdiff=hyperplasia&diffFrame=0#ec8-differential","endometrial-lessons/esr-hyperplasia.png",[4.1018,2.62874,0.00599,0.15269]),
  "ec-fibroid":shot("Подслизистая миома · деформация полости","Т2","endometrial-cancer.html?pelvisOrigin=female&ecdiff=fibroid&diffFrame=0#ec8-differential","endometrial-lessons/esr-pitfalls.png",[6.85,4.77,2.075,0.92]),
  "stage-ec-2":shot("Инвазия менее половины миометрия","T2 sagittal","endometrial-cancer.html?pelvisOrigin=female&ucase281=ec-2&frame=0#real281","uterine281/ec-2-A.jpg",[1.27102,1.25,0.17364,0.0]),
  "stage-ec-4":shot("Инвазия не менее половины миометрия","T2 sagittal","endometrial-cancer.html?pelvisOrigin=female&ucase281=ec-4&frame=0#real281","uterine281/ec-4-A.jpg",[1.38889,1.57543,0.25,0.19319]),
  "stage-ec-6":shot("Инвазия стромы шейки","T2 sagittal","endometrial-cancer.html?pelvisOrigin=female&ucase281=ec-6&frame=0#real281","uterine281/ec-6-A.jpg",[1.13636,1.15405,0.09091,0.10011]),
  "stage-ec-nodes":shot("Поражение тазовых лимфоузлов","T2 axial","endometrial-cancer.html?pelvisOrigin=female&ucase281=ec-nodes&frame=4#real281","uterine281/ec-nodes-E.jpg",[1.4313,1.1236,0.21565,0.1236]),
  "cc-tunnel":shot("Tunnel cluster","T2 oblique axial","cervical-cancer.html?pelvisOrigin=female&ccdiff=tunnel&diffFrame=0#cc9-diff","cervical-stage9/fig20.png",[2.78046,2.55031,0.23897,0.18354]),
  "cc-gas":shot("Аденокарцинома желудочного типа (GAS)","T2 oblique axial","cervical-cancer.html?pelvisOrigin=female&ccdiff=gas&diffFrame=0#cc9-diff","cervical-stage9/fig21.png",[2.42276,2.21138,0.10434,0.11111]),
  "stage-cc-3":shot("Рак шейки · IB1","T2 sagittal","cervical-cancer.html?pelvisOrigin=female&ucase281=cc-3&frame=0#real281","uterine281/cc-3-a.jpg",[1.47059,1.84481,0.07353,0.58844]),
  "stage-cc-6":shot("Рак шейки матки · IIB","Сагиттальная T2","cervical-cancer.html?pelvisOrigin=female&ucase281=cc-6&frame=0#real281","uterine281/cc-6-a.jpg",[1.28205,1.36785,0.20513,0.27968]),
  "stage-cc-6:1":shot("Инвазия параметрия","Косая T2 · IIB","cervical-cancer.html?pelvisOrigin=female&ucase281=cc-6&frame=1#real281","uterine281/cc-6-b.jpg",[1.28205,1.40771,0.16667,0.1757]),
  "stage-cc-7":shot("Рак шейки · IIIA","T2 sagittal","cervical-cancer.html?pelvisOrigin=female&ucase281=cc-7&frame=0#real281","uterine281/cc-7-a.jpg",[1.08696,1.13491,0.04348,0.1015]),
  "stage-cc-8":shot("Рак шейки · IIIB","T2 axial","cervical-cancer.html?pelvisOrigin=female&ucase281=cc-8&frame=0#real281","uterine281/cc-8-a.jpg",[1.3633,1.17647,0.2839,0.1]),
  "stage-cc-bladder":shot("Рак шейки · IVA","T2 sagittal","cervical-cancer.html?pelvisOrigin=female&ucase281=cc-bladder&frame=0#real281","uterine281/cc-bladder-b.jpg",[1.19675,1.17647,0.15822,0.11176]),
  "stage-cc-edema":shot("Рак шейки · IVA не доказана","T2 sagittal","cervical-cancer.html?pelvisOrigin=female&ucase281=cc-edema&frame=0#real281","uterine281/cc-edema-a.jpg",[1.14943,1.1583,0.06322,0.06757]),
  "ov-endo":shot("Яркий сигнал сохраняется после жироподавления","Эндометриома · T1 FS","orads-mri.html?pelvisOrigin=female&ovcase=endo&frame=2#real","ovary280/endo-D.jpg",[1.29155,1.0,0.14578,0.0]),
  "ov-dermoid-confirmed":shot("Зрелая тератома · опубликованный O-RADS MRI 2","T2 AX","orads-mri.html?pelvisOrigin=female&ovcase=dermoid-confirmed&frame=0#real","ovary-stage4/elged2.jpg",[3.03951,2.04053,0.0,0.00937]),
  "ov-mucinous":shot("Муцинозные цистаденомы: многокамерность","T2 coronal","orads-mri.html?pelvisOrigin=female&ovcase=mucinous&frame=0#real","ovary280/mucinous-C.jpg",[1.0161,1.0,0.00805,0.0]),
  "ov-inclusion":shot("Перитонеальная инклюзионная киста","МРТ","orads-mri.html?pelvisOrigin=female&ovcase=inclusion&frame=2#real","ovary280/inclusion-3.jpg",[1.63934,1.62479,0.37705,0.2799]),
  "ov-hydrosalpinx":shot("Гидросальпинкс · три плоскости T2","T2 AX","orads-mri.html?pelvisOrigin=female&ovcase=hydrosalpinx&frame=0#real","ovary-stage4/foti3.jpg",[2.48803,2.0622,0.11243,0.00478]),
  "ov-hematosalpinx":shot("Гематосальпинкс при эндометриозе","T2 AX","orads-mri.html?pelvisOrigin=female&ovcase=hematosalpinx&frame=0#real","ovary-stage4/foti8.jpg",[2.23173,3.07721,0.05364,0.00428]),
  "ov-pyosalpinx":shot("Пиосальпинкс · воспалительный имитатор","T2 SAG","orads-mri.html?pelvisOrigin=female&ovcase=pyosalpinx&frame=0#real","ovary-stage4/foti10.jpg",[4.63392,2.6797,0.00653,0.17319]),
  "ov-fibroma":shot("Тёмная солидная ткань","Фиброма яичника · T2","orads-mri.html?pelvisOrigin=female&ovcase=fibroma&frame=0#real","ovary280/fibroma-C.jpg",[1.90842,1.0,0.45421,0.0]),
  "ov-dysgerminoma":shot("Дисгерминома и геморрагическая киста · MRI 4 и 3","T2 AX","orads-mri.html?pelvisOrigin=female&ovcase=dysgerminoma&frame=0#real","ovary-stage4/elged3.jpg",[3.77579,2.14717,0.04749,0.00378]),
  "ov-serous-highgrade":shot("Серозная карцинома высокой степени · MRI 5","T2 AX","orads-mri.html?pelvisOrigin=female&ovcase=serous-highgrade&frame=0#real","ovary-stage4/elged4.jpg",[3.3003,1.99338,0.03465,0.0]),
  "ov-metastasis":shot("Метастатическое поражение яичников","T2 coronal","orads-mri.html?pelvisOrigin=female&ovcase=metastasis&frame=0#real","ovary280/metastasis-D.jpg",[1.09462,1.0,0.04731,0.0]),
  "ov-clearcell-dce:1":shot("Светлоклеточная карцинома · промежуточная TIC","post","orads-mri.html?pelvisOrigin=female&ovcase=clearcell-dce&frame=1#real","ovary-stage4/cabedo4.jpg",[4.96486,4.67028,1.69102,2.65384]),
  "ov-borderline-dce:1":shot("Серозная пограничная опухоль · ловушка DCE","DCE","orads-mri.html?pelvisOrigin=female&ovcase=borderline-dce&frame=1#real","ovary-stage4/cabedo5.jpg",[4.64811,4.02836,1.80037,0.13269]),
  "ov-endo:1":shot("Высокий сигнал до жироподавления","Эндометриома · T1","orads-mri.html?pelvisOrigin=female&ovcase=endo&frame=1#real","ovary280/endo-C.jpg",[1.78195,1.0,0.39098,0.0]),
  "ov-dermoid-confirmed:1":shot("Жировой компонент","Зрелая тератома · T1","orads-mri.html?pelvisOrigin=female&ovcase=dermoid-confirmed&frame=1#real","ovary-stage4/elged2.jpg",[3.02115,2.0282,1.00906,0.00629]),
  "ov-dermoid-confirmed:2":shot("Подавление сигнала от жира","Зрелая тератома · T1 FS","orads-mri.html?pelvisOrigin=female&ovcase=dermoid-confirmed&frame=2#real","ovary-stage4/elged2.jpg",[3.03951,2.04053,2.03647,0.00937]),
  "ov-hematosalpinx:2":shot("Гематосальпинкс при эндометриозе","T1 FS AX","orads-mri.html?pelvisOrigin=female&ovcase=hematosalpinx&frame=2#real","ovary-stage4/foti8.jpg",[2.22222,3.0641,0.05128,1.02991]),
  "endo-esur-usl-blood:2":shot("КМС: узел и геморрагические фокусы","AX T1 FS","endometriosis.html?pelvisOrigin=female&endocase=esur-usl-blood&frame=2&tab=cases","endo-stage5/esur4.jpg",[2.7128,6.92042,0.12976,5.92042]),
  "adeno-hemorrhagic:1":shot("Мелкие геморрагические включения","AX T1 FS","adenomyosis.html?pelvisOrigin=female&caseAdeno=hemorrhagic&frame=1","adeno-stage6/fig03.png",[3.01978,1.54212,1.84814,0.16311]),
  "myoma-hemorrhage":shot("Геморрагическая дегенерация после эмболизации","AX T1 FS до контраста","fibroids.html?pelvisOrigin=female&caseMyoma=hemorrhage&frame=0","myoma-stage7/esur1.jpg",[3.32825,4.57074,0.30111,0.20423]),
  "endo-esur-usl-cor":shot("Асимметричное двустороннее поражение КМС","COR T2","endometriosis.html?pelvisOrigin=female&endocase=esur-usl-cor&frame=0&tab=cases","endo-stage5/esur4.jpg",[2.9106,7.42501,0.2027,1.6188]),
  "endo-esur-rectum":shot("Кишечный узел с распространением на влагалище","SAG T2","endometriosis.html?pelvisOrigin=female&endocase=esur-rectum&frame=0&tab=cases","endo-stage5/esur5.jpg",[3.43348,2.19099,0.06438,0.0]),
  "myoma-cellular:1":shot("Клеточная лейомиома · гистология","DWI b800","fibroids.html?pelvisOrigin=female&caseMyoma=cellular&frame=1","myoma-stage7/esur3.jpg",[4.29427,3.09118,1.69267,1.98653]),
  "myoma-cellular:2":shot("Клеточная лейомиома · гистология","ADC","fibroids.html?pelvisOrigin=female&caseMyoma=cellular&frame=2","myoma-stage7/esur3.jpg",[4.24491,3.05565,3.06777,1.95795]),
  "myoma-lms:1":shot("Лейомиосаркома · гистология","DWI b800","fibroids.html?pelvisOrigin=female&caseMyoma=lms&frame=1","myoma-stage7/esur3.jpg",[5.67214,4.08303,2.34124,1.46548]),
  "myoma-lms:2":shot("Лейомиосаркома · гистология","ADC","fibroids.html?pelvisOrigin=female&caseMyoma=lms&frame=2","myoma-stage7/esur3.jpg",[5.61367,4.04094,4.19132,1.44522]),
  "ov-pyosalpinx:2":shot("Пиосальпинкс · воспалительный имитатор","DWI b800 AX","orads-mri.html?pelvisOrigin=female&ovcase=pyosalpinx&frame=2#real","ovary-stage4/foti10.jpg",[4.02836,2.32952,1.98292,0.08522]),
  "ov-pyosalpinx:3":shot("Пиосальпинкс · воспалительный имитатор","ADC AX","orads-mri.html?pelvisOrigin=female&ovcase=pyosalpinx&frame=3#real","ovary-stage4/foti10.jpg",[4.02836,2.32952,3.02268,0.08522]),
  "ov-serous-highgrade:4":shot("Серозная карцинома высокой степени · MRI 5","DWI b1000 AX","orads-mri.html?pelvisOrigin=female&ovcase=serous-highgrade&frame=4#real","ovary-stage4/elged4.jpg",[3.38983,2.04746,1.17797,1.04406]),
  "ov-serous-highgrade:5":shot("Серозная карцинома высокой степени · MRI 5","ADC AX","orads-mri.html?pelvisOrigin=female&ovcase=serous-highgrade&frame=5#real","ovary-stage4/elged4.jpg",[3.38983,2.04746,2.32373,1.04406]),
  "endo-esur-ovaries":shot("Двусторонние эндометриомы и спайки","AX T2","endometriosis.html?pelvisOrigin=female&endocase=esur-ovaries&frame=0&tab=cases","endo-stage5/esur1.jpg",[4.10397,1.17647,0.22793,0.11176]),
  "endo-esur-usl-blood":shot("КМС: узел и геморрагические фокусы","SAG T2","endometriosis.html?pelvisOrigin=female&endocase=esur-usl-blood&frame=0&tab=cases","endo-stage5/esur4.jpg",[3.4188,8.72144,0.53175,3.89867]),
  "endo-esur-rvs":shot("Ректовагинальная перегородка","SAG T2","endometriosis.html?pelvisOrigin=female&endocase=esur-rvs&frame=0&tab=cases","endo-stage5/esur4.jpg",[3.34425,8.53126,2.31723,0.37879]),
  "endo-esur-multibowel":shot("Мультифокальный ректосигмоидный эндометриоз","SAG T2","endometriosis.html?pelvisOrigin=female&endocase=esur-multibowel&frame=0&tab=cases","endo-stage5/esur5.jpg",[4.34546,2.77295,0.42857,1.51114]),
  "endo-esur-bladder":shot("Узел стенки мочевого пузыря","COR T2","endometriosis.html?pelvisOrigin=female&endocase=esur-bladder&frame=0&tab=cases","endo-stage5/esur3.jpg",[3.38371,3.08595,0.35134,0.33871]),
  "endo-ureter":shot("Левый параметрий и стеноз мочеточника","Аксиальная T2","endometriosis.html?pelvisOrigin=female&endocase=ureter&frame=0&tab=cases","endometriosis-cases/figure-16.png",[3.6841,3.01765,0.78757,0.51562]),
  "endo-nerve-sciatic":shot("Изолированный эндометриоз седалищной вырезки","AX T2","endometriosis.html?pelvisOrigin=female&endocase=nerve-sciatic&frame=0&tab=cases","endo-stage5/nerve5.jpg",[3.78251,1.0,0.10757,0.0]),
  "endo-kissing":shot("Сближенные яичники","Аксиальная T2 · эндометриоз","endometriosis.html?pelvisOrigin=female&endocase=kissing&frame=0&tab=cases","endometriosis-cases/figure-04.png",[4.40635,1.28205,0.24889,0.24359]),
  "endo-kissing:2":shot("Взаимное положение яичников","Корональная T2 · эндометриоз","endometriosis.html?pelvisOrigin=female&endocase=kissing&frame=2&tab=cases","endometriosis-cases/figure-04.png",[4.09161,1.19048,2.90985,0.07143]),
  "post-cuff-recurrence":shot("Рецидив в культе влагалища","SAG T2","female-post-treatment.html?pelvisOrigin=female&postCase=cuff-recurrence&frame=0","female-post-stage13/mic4.png",[4.69086,1.32979,0.4255,0.25]),
  "post-complete:1":shot("Полный МР-ответ","T2 после ХЛТ","female-post-treatment.html?pelvisOrigin=female&postCase=complete&frame=1","female-post-stage13/mic1.png",[2.64527,1.659,1.54577,0.42008]),
  "post-residual:2":shot("Остаточная опухоль","T2 после ХЛТ","female-post-treatment.html?pelvisOrigin=female&postCase=residual&frame=2","female-clinical/residual.webp",[2.76339,2.5,0.21848,1.5]),
  "post-residual:3":shot("Остаточная опухоль","DWI после ХЛТ","female-post-treatment.html?pelvisOrigin=female&postCase=residual&frame=3","female-clinical/residual.webp",[2.76339,2.5,1.57254,1.4375]),
  "post-radiation-edema":shot("ХЛТ · отёк и остаточная опухоль в одном исследовании","AX T2","female-post-treatment.html?pelvisOrigin=female&postCase=radiation-edema&frame=0","female-clinical/edema.webp",[3.65854,1.2439,0.12195,0.22146]),
  "post-cervix-recurrence":shot("Рецидив в сохранённой шейке","SAG T2","female-post-treatment.html?pelvisOrigin=female&postCase=cervix-recurrence&frame=0","female-clinical/recurrence.webp",[2.43902,1.82836,0.17073,0.57874]),
  "post-fistula":shot("Лучевой ректовагинальный свищ","SAG T2","female-post-treatment.html?pelvisOrigin=female&postCase=fistula&frame=0","floor-stage12/ton5.png",[2.51791,1.21951,1.41361,0.21951]),
  "post-fracture":shot("Недостаточностный перелом крестца после ЛТ","AX T1","female-post-treatment.html?pelvisOrigin=female&postCase=fracture&frame=0","female-post-stage13/zh2.jpg",[5.74024,2.35294,0.49497,0.17647]),
  "vag-skene":shot("Киста железы Скина","AX","female-pelvis-clinical.html?pelvisOrigin=female&vagcase=skene&frame=0#cysts","vaginal-stage10/hood20.jpg",[2.97818,1.44928,0.27433,0.44203]),
  "vag-diverticulum":shot("Дивертикул уретры","AX T2","female-pelvis-clinical.html?pelvisOrigin=female&vagcase=diverticulum&frame=0#cysts","vaginal-stage10/hood18.jpg",[4.01517,2.40964,0.1692,0.1988]),
  "vag-gartner":shot("Киста Гартнера","SAG T2 FS","female-pelvis-clinical.html?pelvisOrigin=female&vagcase=gartner&frame=0#cysts","vaginal-stage10/hood5.jpg",[3.07692,1.59392,0.42308,0.5759]),
  "vag-bartholin":shot("Киста бартолиновой железы","AX T2 FS","female-pelvis-clinical.html?pelvisOrigin=female&vagcase=bartholin&frame=0#cysts","vaginal-stage10/hood16.jpg",[4.44444,1.39611,0.18,0.37257]),
  "vag-inclusion":shot("Эпидермальная киста включения","МРТ","female-pelvis-clinical.html?pelvisOrigin=female&vagcase=inclusion&frame=0#cysts","female-clinical/inclusion.jpg",[1.00322,1.0,0.00161,0.0]),
  "vag-vaginal-endo":shot("Эндометриоз заднего свода","AX T2","female-pelvis-clinical.html?pelvisOrigin=female&vagcase=vaginal-endo&frame=0#cysts","endo-stage5/esur4.jpg",[3.626,9.25001,2.32947,5.32947])
 };
 return [
  {key:"myoma",title:"Узел матки",head:"Узел миометрия",icon:["#7be1d4","M4 8Q12 3 20 8L17 15L14 17V21H10V17L7 15ZM4 8L2 6M20 8L22 6"],
   normal:[atlas["myo"],atlas["body"]],
   items:[examples["myoma-typical"],examples["myoma-figo-1"],examples["myoma-figo-3"],examples["myoma-figo-4"],examples["myoma-figo-6"],examples["myoma-figo-7"],examples["myoma-figo-2-5"],examples["myoma-cystic"],examples["myoma-cellular"],examples["myoma-lms"],examples["adeno-adenomyoma"]]},
  {key:"junction",title:"Переходная зона",head:"Переходная зона матки · аденомиоз",icon:["#88bdf3","M3 12A9 8 0 1 0 21 12A9 8 0 1 0 3 12M8 12A4 4 0 1 0 16 12A4 4 0 1 0 8 12"],
   normal:[atlas["myo"],atlas["endo"]],
   items:[examples["adeno-diffuse"],examples["adeno-focal"],examples["adeno-adenomyoma"],examples["adeno-hemorrhagic"],examples["adeno-external"],examples["adeno-contraction"],examples["adeno-contraction:1"],examples["adeno-combined-myoma"]]},
  {key:"lining",title:"Эндометрий",head:"Эндометрий и глубина инвазии",icon:["#ffc985","M4 5C9 2 15 2 20 5L14 13V20H10V13ZM12 6V12"],
   normal:[atlas["endo"],atlas["myo"]],
   items:[examples["ec-polyp"],examples["ec-hyperplasia"],examples["ec-fibroid"],examples["stage-ec-2"],examples["stage-ec-4"],examples["stage-ec-6"],examples["stage-ec-nodes"]]},
  {key:"cervix",title:"Шейка матки",
   action:{title:'Определить стадию рака шейки матки',url:'cervical-cancer.html?pelvisOrigin=female&stageGuide=1#ccGuide'},
   topics:cervixTopics(atlas,examples),head:"Шейка матки и параметрий",icon:["#eaa8d4","M5 5Q12 11 19 5M7 7V16Q12 22 17 16V7M10 14H14"],
   normal:[atlas["cervix"],atlas["param"],atlas.fornix],
   items:[examples["cc-tunnel"],examples["cc-gas"],examples["stage-cc-3"],examples["stage-cc-6"],examples["stage-cc-6:1"],examples["stage-cc-7"],examples["stage-cc-8"],examples["stage-cc-bladder"],examples["stage-cc-edema"],examples["post-complete:1"],examples["post-residual:2"],examples["post-cervix-recurrence"],examples["post-radiation-edema"]]},
  {key:"cyst",title:"Киста",head:"Кистозные образования придатков",icon:["#9cdaca","M12 2C10 6 5 10 5 15A7 7 0 0 0 19 15C19 10 14 6 12 2ZM8 14Q8 17 11 18"],
   normal:[atlas["ovary"],atlas["tube"]],
   items:[examples["ov-endo"],examples["ov-dermoid-confirmed"],examples["ov-mucinous"],examples["ov-inclusion"],examples["ov-hydrosalpinx"],examples["ov-hematosalpinx"],examples["ov-pyosalpinx"]]},
  {key:"solid",title:"Солидная ткань",head:"Яичник · солидная ткань и усиление",icon:["#efad96","M3 12A9 9 0 1 0 21 12A9 9 0 1 0 3 12M12 9A5 5 0 1 1 11 18L9 15Z"],
   normal:[atlas["ovary"]],
   items:[examples["ov-fibroma"],examples["ov-dysgerminoma"],examples["ov-serous-highgrade"],examples["ov-metastasis"],examples["ov-clearcell-dce:1"],examples["ov-borderline-dce:1"]]},
  {key:"t1",title:"Высокий T1",head:"Высокий сигнал на T1",icon:["#7be1d4","M5 19L19 5M8 5H19V16"],
   normal:[atlas["ovary"]],
   items:[examples["ov-endo:1"],examples["ov-endo"],examples["ov-dermoid-confirmed:1"],examples["ov-dermoid-confirmed:2"],examples["ov-hematosalpinx:2"],examples["endo-esur-usl-blood:2"],examples["adeno-hemorrhagic:1"],examples["myoma-hemorrhage"]]},
  {key:"t2",title:"Низкий T2",head:"Низкий сигнал на T2",icon:["#88bdf3","M5 5L19 19M8 19H19V8"],
   normal:[atlas["ovary"],atlas["myo"]],
   items:[examples["ov-fibroma"],examples["myoma-typical"],examples["adeno-adenomyoma"],examples["endo-esur-usl-cor"],examples["endo-esur-rectum"]]},
  {key:"dwi",title:"DWI / ИКД",head:"Диффузия · сопоставление DWI и ИКД",icon:["#ffc985","M3 12H10L6 8M10 12L6 16M21 12H14L18 8M14 12L18 16"],
   normal:[],
   items:[examples["myoma-cellular:1"],examples["myoma-cellular:2"],examples["myoma-lms:1"],examples["myoma-lms:2"],examples["ov-pyosalpinx:2"],examples["ov-pyosalpinx:3"],examples["ov-serous-highgrade:4"],examples["ov-serous-highgrade:5"]]},
  {key:"endo",title:"Эндо­метриоз",head:"Эндометриоз по локализации",icon:["#eaa8d4","M3 11Q12 3 21 11M4 14Q12 7 20 14M9 16a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],
   normal:[atlas["usl"],atlas["fornix"],atlas["rectum"]],
   items:[examples["endo-esur-ovaries"],examples["endo-esur-usl-blood"],examples["endo-esur-rvs"],examples["endo-esur-rectum"],examples["endo-esur-multibowel"],examples["endo-esur-bladder"],examples["endo-ureter"],examples["endo-nerve-sciatic"]]},
  {key:"adhesions",title:"Спайки",head:"Взаиморасположение органов и спайки",icon:["#9cdaca","M3 10a5 5 0 1 0 10 3M21 10a5 5 0 1 1-10 3M4 5L20 19M20 5L4 19"],
   normal:[atlas["douglas"],atlas["bladder"]],
   items:[examples["endo-kissing"],examples["endo-kissing:2"],examples["ov-inclusion"],examples["endo-esur-rvs"],examples["endo-esur-rectum"]]},
  {key:"post",title:"После лечения",head:"После операции и химиолучевой терапии",icon:["#efad96","M5 6A9 9 0 1 1 3 12M3 3V8H8M12 7V12L16 15"],
   normal:[atlas["fornix"],atlas["cervix"]],
   items:[examples["post-cuff-recurrence"],examples["post-complete:1"],examples["post-residual:2"],examples["post-residual:3"],examples["post-radiation-edema"],examples["post-cervix-recurrence"],examples["post-fistula"],examples["post-fracture"]]},
  {key:"vag",title:"Влагалище",head:"Влагалище и парауретральная область",icon:["#7be1d4","M3 11Q12 20 21 11M4 16Q12 24 20 16M12 3V12M9 9L12 12L15 9"],
   normal:[atlas["fornix"],atlas["levator"]],
   items:[examples["vag-skene"],examples["vag-diverticulum"],examples["vag-gartner"],examples["vag-bartholin"],examples["vag-inclusion"],examples["vag-vaginal-endo"]]}
 ].map(g=>organizeFemale(g,examples));
}

export function pelvicHome(host,female=false){
 const area=female?'female-pelvis':'male-pelvis';
 const panel=mountQuickAccess(host,{area,groups:female?femaleFindings():maleFindings()});
 panel.nav.classList.add('pelvicStart');
 if(female)femaleShortcuts(panel.nav);
}

function cervixTopics(a,e){
 const byId=(...ids)=>ids.map(id=>e[id].url);
 const diff=(title,id)=>({title,url:'cervical-cancer.html?pelvisOrigin=female&ccdiff='+id+'#cc9-diff'});
 const example=(title,id)=>({title,url:'cervical-cancer.html?pelvisOrigin=female&ucase281=cc-'+id+'#real281'});
 const labels={
  '3':['В пределах шейки · 15 мм','IB1*'],'6':['Выход в оба параметрия','IIB'],
  '6:1':['Параметрий на косоаксиальной T2','IIB'],'7':['Нижняя треть влагалища','IIIA'],
  '8':['Обструкция мочеточника · проверить почку','IIIB?'],
  bladder:['Вовлечение мочевого пузыря','IVA?'],edema:['Отёк стенки пузыря без доказанной инвазии','']
 };
 for(const [id,[title,badge]] of Object.entries(labels)){
  const item=e['stage-cc-'+id];Object.assign(item,{title,badge});
  if(id==='3')item.caption='* Размерный диапазон при подтверждённой IB';
  if(id==='6:1')item.caption='Сравнить с сохранной стромой';
 }
 e['cc-tunnel'].title='Группа эндоцервикальных кист';
 return [
  {title:'Нормальная анатомия',hint:'Шейка, свод, параметрий',color:'#7be1d4',rows:[a.cervix.url,a.param.url,a.fornix.url]},
  {title:'Доброкачественные изменения',hint:'Кисты, полип, миома',color:'#88bdf3',links:[diff('Наботовы кисты','nabothian'),diff('Полип','polyp'),diff('Миома шейки','myoma'),diff('Цервицит','cervicitis')],rows:byId('cc-tunnel')},
  {title:'Как различить?',hint:'Кисты или опухоль',color:'#ffd184',links:[diff('Дольковая гиперплазия желёз','legh'),diff('Шейка или тело матки?','origin')],rows:byId('cc-tunnel','cc-gas')},
  {title:'Строма и параметрий',hint:'Сохранённый ободок или выход за шейку',color:'#f59a9f',rows:byId('stage-cc-3','stage-cc-6','stage-cc-6:1'),links:[example('Сохранная наружная строма · 28 мм','4')]},
  {title:'Свод и влагалище',hint:'Деформация или инвазия стенки',color:'#f59a9f',rows:byId('stage-cc-7'),links:[example('Деформация свода · 45 мм','5'),example('Инвазия стенки влагалища','vagina')]},
  {title:'Соседние органы',hint:'Мочеточник, мочевой пузырь, прямая кишка',color:'#f59a9f',rows:byId('stage-cc-8','stage-cc-bladder','stage-cc-edema'),links:[diff('Прямая кишка · критерии','rectum')]},
  {title:'После лечения',hint:'Ответ, остаточная опухоль, рецидив',color:'#cba6f6',rows:byId('post-complete:1','post-residual:2','post-cervix-recurrence','post-radiation-edema')},
  {title:'Лимфоузлы',hint:'Карта и примеры метастазов',color:'#f4bf81',links:[{title:'Карта лимфоузлов таза',url:'female-pelvis-mri.html?nodes=all&series=629-contraste_&frame=9'},example('Запирательный узел слева','9'),example('Парааортальные узлы','10')]}
 ];
}

const femaleRoutes={
 myoma:['Определить тип миомы по расположению','fibroids.html#myomaGuide',
 ['Со стороны полости','Выступание или контакт с эндометрием','myoma-figo-1 myoma-figo-3'],
 ['В толще стенки','Сравнить с аденомиомой','myoma-figo-4 myoma-typical adeno-adenomyoma'],
 ['Снаружи матки','Широкое основание или ножка','myoma-figo-6 myoma-figo-7'],
 ['Обе поверхности','Гибридный узел','myoma-figo-2-5'],
 ['Неоднородный узел','Дегенерация и солидная ткань','myoma-cystic myoma-cellular myoma-lms']],
 junction:['Сопоставить изменения миометрия','@myometrium',
 ['Утолщение зоны','Диффузное или очаговое','adeno-diffuse adeno-focal'],
 ['Локальная деформация','Сравнить с повторным срезом','adeno-contraction adeno-contraction:1'],
 ['Узел в стенке','Аденомиома или сочетание с миомой','adeno-adenomyoma adeno-combined-myoma'],
 ['Яркие включения','Кровоизлияния','adeno-hemorrhagic'],
 ['Наружный миометрий','Изменения со стороны серозы','adeno-external']],
 lining:['Оценить глубину инвазии и распространение','endometrial-cancer.html#ec8-assessment',
 ['Образование полости','Полип или подслизистая миома','ec-polyp ec-fibroid'],
 ['Утолщение эндометрия','Гиперплазия и рак','ec-hyperplasia'],
 ['Инвазия миометрия','Сравнить глубину относительно 50%','stage-ec-2 stage-ec-4'],
 ['Распространение на шейку','Строма шейки','stage-ec-6'],
 ['Тазовые лимфоузлы','Случай и карта групп','stage-ec-nodes',[['Карта лимфоузлов таза','female-pelvis-mri.html?nodes=all&series=629-contraste_&frame=9']]]],
 cyst:['Оценить образование по O-RADS MRI','orads-mri.html#score',
 ['Кровь или жир','Эндометриома и тератома','ov-endo ov-dermoid-confirmed'],
 ['Многокамерное','Муцинозные образования','ov-mucinous'],
 ['Вокруг яичника','Инклюзионная киста','ov-inclusion'],
 ['Трубчатое','Жидкость, кровь или гной','ov-hydrosalpinx ov-hematosalpinx ov-pyosalpinx']],
 solid:['Оценить солидную ткань по O-RADS MRI','orads-mri.html#score',
 ['Низкий сигнал на T2','Фиброзная ткань','ov-fibroma'],
 ['Кривая усиления','Динамика и ловушки','ov-clearcell-dce:1 ov-borderline-dce:1'],
 ['Опухоли яичника','Сравнить морфологию','ov-dysgerminoma ov-serous-highgrade'],
 ['Вторичное поражение','Метастазы в яичники','ov-metastasis']],
 t1:['Сопоставить T1 и T1 с жироподавлением','@t1,t1fs',
 ['Сигнал сохраняется','До и после жироподавления','ov-endo:1 ov-endo'],
 ['Сигнал подавляется','Жировой компонент','ov-dermoid-confirmed:1 ov-dermoid-confirmed:2'],
 ['Труба или связка','Кровь вне яичника','ov-hematosalpinx:2 endo-esur-usl-blood:2'],
 ['Миометрий','Аденомиоз и изменения узла','adeno-hemorrhagic:1 myoma-hemorrhage']],
 t2:['Подобрать примеры с низким T2','@dark',
 ['В яичнике','Фиброма','ov-fibroma'],
 ['В матке','Миома и аденомиома','myoma-typical adeno-adenomyoma'],
 ['За маткой','Крестцово-маточные связки и кишка','endo-esur-usl-cor endo-esur-rectum']],
 dwi:['Сопоставить диффузию с другими признаками','@dwi,adc',
 ['Клеточная миома','DWI и карта ИКД','myoma-cellular:1 myoma-cellular:2'],
 ['Подозрительный узел матки','Лейомиосаркома · пара серий','myoma-lms:1 myoma-lms:2'],
 ['Содержимое трубы','Воспалительный имитатор','ov-pyosalpinx:2 ov-pyosalpinx:3'],
 ['Солидная ткань яичника','Серозная карцинома','ov-serous-highgrade:4 ov-serous-highgrade:5']],
 endo:['Уточнить локализацию эндометриоза','@endo',
 ['Яичники','Эндометриомы и спайки','endo-esur-ovaries'],
 ['За шейкой','Связки и ректовагинальная перегородка','endo-esur-usl-blood endo-esur-rvs'],
 ['Кишечник','Один или несколько узлов','endo-esur-rectum endo-esur-multibowel'],
 ['Мочевые пути','Пузырь и мочеточник','endo-esur-bladder endo-ureter'],
 ['Боковая стенка','Седалищная вырезка','endo-nerve-sciatic']],
 adhesions:['Оценить задний отдел таза','@endo,rectum',
 ['Сближение яичников','Сравнить срезы','endo-kissing endo-kissing:2'],
 ['Отграниченная жидкость','Инклюзионная киста','ov-inclusion'],
 ['Деформация за маткой','Перегородка и прямая кишка','endo-esur-rvs endo-esur-rectum']],
 post:['Открыть карту после лечения','female-post-treatment.html#post-map',
 ['Ответ на лечение','Полный ответ и остаточная опухоль','post-complete:1 post-residual:2 post-residual:3'],
 ['Новый узел','Культя влагалища или сохранённая шейка','post-cuff-recurrence post-cervix-recurrence'],
 ['После облучения','Отёк и остаточная ткань','post-radiation-edema'],
 ['Осложнения','Свищ и перелом крестца','post-fistula post-fracture']],
 vag:['Уточнить локализацию образования','@vaginal',
 ['Около уретры','Киста железы Скина или дивертикул','vag-skene vag-diverticulum'],
 ['Стенка влагалища','Киста Гартнера и киста включения','vag-gartner vag-inclusion'],
 ['Преддверие влагалища','Бартолинова железа','vag-bartholin'],
 ['Задний свод','Эндометриоз','vag-vaginal-endo']]
};
function organizeFemale(g,ex){
 if(g.key==='cervix')return g;
 const [title,path,...parts]=femaleRoutes[g.key];
 const url=path.startsWith('@')?'female-pelvis-navigator.html?focus='+path.slice(1):originURL(path,'female');
 const topics=parts.map(([title,hint,keys,links=[]],i)=>({
  title,hint,color:['#88bdf3','#ffcc8c','#eda9c8','#c7b5ff','#89dce9'][i],
  rows:keys.split(' ').map(k=>ex[k].url),links:links.map(([title,url])=>({title,url}))
 }));
 if(g.normal.length)topics.unshift({title:'Норма на МРТ',hint:g.normal.map(r=>r.title).join(' · '),color:'#7be1d4',rows:g.normal.map(r=>r.url)});
 const scheme=g.key==='myoma'?{title:'Интерактивная схема FIGO',url:originURL('fibroids.html#figoPicker','female')}:null;
 return {...g,topics,action:{title,url},scheme};
}
function femaleShortcuts(nav){
 const box=document.createElement('div');box.className='fpDirect';
 box.style.cssText='display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-bottom:8px';
 for(const [name,hint,url] of [['УЦ женского таза','Учебный центр · МР-срезы','female-pelvis-navigator.html?school=1'],['Навигатор','Подобрать по признакам','female-pelvis-navigator.html']]){
  const a=document.createElement('a'),caption=document.createElement('small');
  a.href=url;a.textContent=name;caption.textContent=hint;
  a.style.cssText='display:block;background:#172d40;color:#e3f3ff;border:1px solid #446075;border-radius:12px;padding:11px 9px;text-decoration:none;font:650 15px/1.25 system-ui;overflow-wrap:anywhere';
  if(!box.children.length)a.style.cssText+=';background:#14343c;color:#a7f2e3;border-color:#47726f';
  caption.style.cssText='display:block;color:#bfd6e2;font:400 12px/1.35 system-ui;margin-top:4px';
  a.append(caption);box.append(a);
 }
 nav.prepend(box);
}
