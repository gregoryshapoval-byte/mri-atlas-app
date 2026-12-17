import {mountQuickAccess} from './quick-access.js';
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

// Keep the regional menu independent of the full diagnostic libraries.
function landmark(caption,frame,structure,title,file,crop,series){
 return {title,file,crop,caption:'Атлас · '+caption,url:'shoulder-mri.html?series='+series+'&frame='+frame+'&structure='+structure};
}
function scan(kind,id,title,caption,file,crop){
 return {title,caption,file,crop,url:shoulderRoute(kind,id)};
}
const atlas={
 "97:9316":landmark("Фро. PD-SPIR · 19/37",97,9316,"Сухожилие надостной мышцы","shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",[1.9492,2.3577,0.0,0.0],"658-contraste_dp"),
 "18:9318":landmark("Акс. PD-SPIR · 18/42",18,9318,"Сухожилие подлопаточной мышцы","shoulder-mri-source/bdeb465621a8082fad90068b2ae4cad2e9e857e0263a7187f900e5a968745c83.jpg",[1.9492,2.3577,0.1937,0.398],"656-contraste_dp"),
 "14:9344":landmark("Акс. PD-SPIR · 14/42",14,9344,"Сухожилие длинной головки бицепса","shoulder-mri-source/1a7cd67ae148f97d49a42dea8df037d4716e3713e40557c021a0718669368d74.jpg",[1.9492,2.3577,0.083,0.5086],"656-contraste_dp"),
 "18:146301":landmark("Акс. PD-SPIR · 18/42",18,146301,"≈ Передняя суставная губа","shoulder-mri-source/bdeb465621a8082fad90068b2ae4cad2e9e857e0263a7187f900e5a968745c83.jpg",[1.9492,2.3577,0.5427,0.7086],"656-contraste_dp"),
 "18:146302":landmark("Акс. PD-SPIR · 18/42",18,146302,"≈ Задняя суставная губа","shoulder-mri-source/bdeb465621a8082fad90068b2ae4cad2e9e857e0263a7187f900e5a968745c83.jpg",[1.9492,2.3577,0.432,0.998],"656-contraste_dp"),
 "19:1060":landmark("Акс. PD-SPIR · 19/42",19,1060,"Суставная впадина","shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg",[1.9492,2.3577,0.5171,0.815],"656-contraste_dp"),
 "17:1078":landmark("Акс. PD-SPIR · 17/42",17,1078,"Головка плечевой кости","shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",[1.9492,2.3577,0.3171,0.8108],"656-contraste_dp"),
 "18:1081":landmark("Акс. PD-SPIR · 18/42",18,1081,"Большой бугорок","shoulder-mri-source/bdeb465621a8082fad90068b2ae4cad2e9e857e0263a7187f900e5a968745c83.jpg",[1.9492,2.3577,0.0,0.6661],"656-contraste_dp"),
 "98:1600":landmark("Фро. PD-SPIR · 20/37",98,1600,"Акромиально-ключичный сустав","shoulder-mri-source/807fdf778a2af8d0c504e3ffd92e35b30e72230be47bc461f78afd4ae3859785.jpg",[1.9492,2.3577,0.1511,0.0],"658-contraste_dp"),
 "94:143206":landmark("Фро. PD-SPIR · 16/37",94,143206,"≈ Аксиллярный карман · капсулярная складка","shoulder-mri-source/c06e912653f44035f1b0256aa67b50b270b0eac3a69e0714f18d0064b6b1b4f9.jpg",[1.9492,2.3577,0.1299,0.4916],"658-contraste_dp"),
 "94:143101":landmark("Фро. PD-SPIR · 16/37",94,143101,"≈ Подакромиально-поддельтовидная сумка","shoulder-mri-source/c06e912653f44035f1b0256aa67b50b270b0eac3a69e0714f18d0064b6b1b4f9.jpg",[1.9492,2.3577,0.0,0.0022],"658-contraste_dp"),
 "63:2158":landmark("Саг. PD-SPIR · 21/36",63,2158,"Надостная мышца","shoulder-mri-source/c4c6c185ca356ecd29c6620f0e6a2afba039f530647f71eac4f7422e076936a4.jpg",[1.9492,2.3577,0.7895,0.0],"657-contraste_dp"),
 "64:2160":landmark("Саг. PD-SPIR · 22/36",64,2160,"Подостная мышца","shoulder-mri-source/2209334fd6fa4a6b5fab9eec882c3ba6a4507cd8b9cae10b2f8e001b9e6e0a9c.jpg",[1.9492,2.3577,0.9492,0.2575],"657-contraste_dp"),
 "15:1056":landmark("Акс. PD-SPIR · 15/42",15,1056,"Вырезка лопатки","shoulder-mri-source/8db4d71990b86d48c615660eaca1a691c4f4454a9b5e1d00718fc95b8cdd3e09.jpg",[1.9492,2.3577,0.9299,0.8789],"656-contraste_dp"),
 "24:7317":landmark("Акс. PD-SPIR · 24/42",24,7317,"Надлопаточный нерв","shoulder-mri-source/3daa3a12a50526a09c0a0aa06e5e2076e935075583a67479ea217d86f212563e.jpg",[1.9492,2.3577,0.7555,1.0704],"656-contraste_dp")
};
const cases={
 "cuff:tendinosis":scan("cuff","tendinosis","Тендинопатия","Косая корональная PD FS","cuff279/1a.jpg",[1.1864,1.659,0.1864,0.0972]),
 "cuff:articular":scan("cuff","articular","Частичный разрыв со стороны сустава","Косая корональная PD FS","cuff279/2a.jpg",[1.1017,1.5405,0.0178,0.0238]),
 "cuff:bursal":scan("cuff","bursal","Частичный разрыв со стороны сумки","Косая корональная PD FS","cuff279/2c.jpg",[1.1864,1.5624,0.0102,0.0]),
 "cuff:intrasubstance":scan("cuff","intrasubstance","Разрыв в толще сухожилия","Косая корональная PD FS","cuff279/2b.jpg",[1.1864,1.5322,0.1169,0.0]),
 "cuff:full":scan("cuff","full","Полнослойный разрыв сухожилия надостной мышцы","Косая корональная PD FS","cuff279/1c.jpg",[1.2712,1.674,0.0,0.0]),
 "cuff:isp-layer":scan("cuff","isp-layer","Деламинация подостного","МРТ","shoulder380/infraspinatus.jpg",[2.2052,1.0,0.6026,0.0]),
 "cuff:ssc-part":scan("cuff","ssc-part","Подлопаточная мышца · частичный разрыв","Аксиальная T2 FS","shoulder-capsule-mri/8767392-fig7-a.png",[1.1864,1.2637,0.0,0.0]),
 "cuff:ssc-full":scan("cuff","ssc-full","Подлопаточная мышца · полнослойный разрыв верхней части","Нативная аксиальная PD FS","shoulder-stage11/ssc-full-b.jpg",[1.3305,1.0,0.2584,0.0]),
 "cuff:patte3":scan("cuff","patte3","Patte 3","Косая корональная PD FS","shoulder-review/patte-b.png",[1.0169,1.0819,0.0169,0.0]),
 "biceps:tendinopathy":scan("biceps","tendinopathy","Тендинопатия","Нативная МРТ","biceps-mri/3.jpg",[1.2455,1.1017,0.0,0.0]),
 "biceps:partial":scan("biceps","partial","Частичный разрыв","Нативная МРТ","biceps-mri/4.jpg",[1.3,1.2288,0.163,0.0]),
 "biceps:complete":scan("biceps","complete","Полный разрыв","Нативная МРТ","biceps-mri/5-1.jpg",[1.2137,1.1864,0.0219,0.0]),
 "biceps:pulley-lesion":scan("biceps","pulley-lesion","Подозрение на повреждение удерживающего комплекса бицепса","Нативная МРТ","shoulder-capsule-mri/8767392-fig9-a.png",[1.0,1.0866,0.0,0.0]),
 "biceps:subluxation":scan("biceps","subluxation","Медиальный подвывих","Нативная МРТ","shoulder-capsule-mri/8767392-fig9-a.png",[1.0,1.0866,0.0,0.0]),
 "biceps:dislocation":scan("biceps","dislocation","Медиальный вывих","Нативная МРТ","shoulder-capsule-mri/8767392-fig8-a.png",[1.1441,1.2354,0.0,0.0]),
 "labrum:recess-pd":scan("labrum","recess-pd","Подгубная борозда на обычной PD · два пациента","Корональная PD FS","shoulder-review/recess-pdfs.png",[1.0169,1.0209,0.0,0.0]),
 "labrum:buford-pd":scan("labrum","buford-pd","Комплекс Буфорда на нативной МРТ · три плоскости","Аксиальная T1","shoulder-stage11/buford-ax.jpg",[1.0,1.0716,0.0,0.0251]),
 "labrum:slap-curve":scan("labrum","slap-curve","SLAP: линия уходит в вещество губы","Корональная IW","labrum267/slap-fig5-a.jpg",[1.1017,1.1494,0.0178,0.0]),
 "labrum:slap-branch":scan("labrum","slap-branch","SLAP: разветвлённая линия","Корональная T2 FS","labrum267/slap-fig6-a.jpg",[1.1091,1.1017,0.0767,0.0]),
 "labrum:cyst":scan("labrum","cyst","Паралабральная киста: искать сообщение","Корональная IW","labrum267/slap-fig8-a.jpg",[1.0847,1.0939,0.0847,0.0]),
 "labrum:bankart-conventional":scan("labrum","bankart-conventional","Bankart на обычной МРТ и МР-артрографии","Аксиальная T2 GRE","shoulder380/bankart-native.webp",[1.0847,1.1208,0.0424,0.1208]),
 "labrum:glad-conventional":scan("labrum","glad-conventional","GLAD · повреждение губы и хряща","Аксиальная T2 FS","shoulder380/glad-native.webp",[1.0169,1.0729,0.0169,0.0729]),
 "labrum:reverse-bankart":scan("labrum","reverse-bankart","Задний лабральный разрыв после заднего вывиха","Аксиальная МРТ после заднего вывиха","shoulder-followup-mri/posterior-2.png",[1.319,1.0339,0.1199,0.0339]),
 "bone:hill":scan("bone","hill","Хилл–Сакс","Аксиальная МРТ","shoulder380/hill.jpg",[1.03,1.0,0.03,0.0]),
 "bone:bony":scan("bone","bony","Костный Bankart · биполярный дефект","Аксиальная МРТ","shoulder-capsule-mri/8767392-fig9-a.png",[1.0,1.0866,0.0,0.0]),
 "bone:reverse":scan("bone","reverse","Обратный Хилл–Сакс","Аксиальная МРТ","shoulder-followup-mri/posterior-1.png",[1.2839,1.0169,0.0,0.0]),
 "labrum:polpsa-example":scan("labrum","polpsa-example","POLPSA · задний надкостничный рукав","PD FS TSE","shoulder380/polpsa.jpg",[1.9528,1.0,0.4764,0.0]),
 "labrum:gagl-example":scan("labrum","gagl-example","GAGL · гленоидальное прикрепление IGHL","Корональная STIR","shoulder380/gagl.jpg",[1.0612,1.0339,0.0,0.0]),
 "other:fracture":scan("other","fracture","Перелом большого бугорка / проксимального плеча","Корональная инверсионная последовательность","shoulder-stage11/greater-tuberosity-fracture.jpg",[1.0526,1.0,0.0,0.0]),
 "other:osteochondral":scan("other","osteochondral","Остеохондральный дефект","Аксиальная МРТ","shoulder-followup-mri/posterior-1.png",[1.2839,1.0169,0.0,0.0]),
 "other:on":scan("other","on","Остеонекроз головки · Cruess I–V","Корональная T2","shoulder-stage11/on-stage1.jpg",[1.1371,1.0169,0.0458,0.0]),
 "joint:osteo":scan("joint","osteo","Дистальный остеолиз ключицы","МРТ","shoulder-ac-review/dco-stir.webp",[1.3136,1.3195,0.1042,0.0]),
 "joint:sprain":scan("joint","sprain","Отёк без дефекта","корональная PD, отёк верхнего пучка","ac314/bagnoud-5-1.png",[1.1864,1.4348,0.022,0.0]),
 "joint:ac-normal":scan("joint","ac-normal","АКС · норма","аксиальная PD","ac314/bagnoud-2-3.png",[1.1186,1.2723,0.1186,0.0089]),
 "joint:ac-tear":scan("joint","ac-tear","Полный разрыв АКС","корональная PD, неконгруэнтность","ac314/bagnoud-5-3.png",[1.1441,1.3836,0.0606,0.0]),
 "joint:cc-partial":scan("joint","cc-partial","Частичный разрыв КК-связок","сагиттальная PD","ac314/bagnoud-4-1.png",[1.1017,1.3617,0.0508,0.0]),
 "joint:cc-tear":scan("joint","cc-tear","Разрыв одного или обоих пучков","МРТ","ac317/white-fig2.jpg",[1.0,1.068,0.0,0.034]),
 "joint:oa":scan("joint","oa","Артроз АКС","МРТ","shoulder-ac-review/oa-t1.webp",[1.2344,1.2288,0.1048,0.0]),
 "joint:ac-septic":scan("joint","ac-septic","Септический артрит АКС · исключить срочно","МРТ","shoulder-ac-review/septic-1.webp",[1.1017,1.3314,0.0,0.2323]),
 "joint:axillary":scan("joint","axillary","Аксиллярный карман · капсулит","Косая корональная T2 FS","shoulder-stage11/capsulitis-a.jpg",[1.1319,1.1017,0.1319,0.1017]),
 "joint:interval":scan("joint","interval","Ротаторный интервал · подклювовидный жир","Косая сагиттальная T2","shoulder-stage11/capsulitis-b.jpg",[1.0847,1.0998,0.0,0.0]),
 "joint:anterior":scan("joint","anterior","Передняя капсула","Аксиальная PD FS","shoulder-stage11/capsulitis-c.jpg",[1.0485,1.0169,0.0485,0.0]),
 "joint:mimic":scan("joint","mimic","Капсулит или разрыв подлопаточного","Нативная косая сагиттальная T1","subcoracoid-triangle/picasso-3c.webp",[1.0,1.0271,0.0,0.0]),
 "joint:hagl":scan("joint","hagl","Капсулит или травматический отрыв HAGL","Нативная косая корональная T2 FS","shoulder321/axillary-capsulitis.jpg",[1.1213,1.0593,0.0046,0.0593]),
 "joint:sas":scan("joint","sas","Подакромиально-поддельтовидная сумка","Корональная PD FS","shoulder-stage11/bursa-calcium-a.jpg",[1.0448,1.0169,0.0448,0.0]),
 "joint:subcoracoid":scan("joint","subcoracoid","Подклювовидная сумка","PD-SPIR","shoulder-mri-source/8db4d71990b86d48c615660eaca1a691c4f4454a9b5e1d00718fc95b8cdd3e09.jpg",[2.0763,2.5115,0.0849,0.5608]),
 "joint:subscap":scan("joint","subscap","Подлопаточный заворот · не отдельный бурсит","PD-SPIR","shoulder-mri-source/d7b4faf13640d29e4b7c8269f76fc4959f758e0c1181935858e3060534637cff.jpg",[2.0763,2.5115,0.0531,0.5518]),
 "joint:recess":scan("joint","recess","Аксиллярный заворот и влагалище бицепса","PD-SPIR","shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",[1.4831,1.7939,0.0,0.0023]),
 "other:bicepsfluid":scan("other","bicepsfluid","Влагалище бицепса · жидкость против теносиновита","Аксиальная STIR","shoulder-inflammation/biceps-axial.png",[1.2702,1.2288,0.097,0.0]),
 "biceps:subacromial":scan("biceps","subacromial","Субакромиальный импинджмент","Нативная корональная PD FS","cuff279/2c.jpg",[1.1864,1.5624,0.0102,0.0]),
 "cuff:tangent":scan("cuff","tangent","Атрофия надостной","Кососагиттальная T1","shoulder380/tangent.jpg",[1.0,1.2089,0.0,0.0]),
 "cuff:goutallier":scan("cuff","goutallier","Жировая инфильтрация 0–4","Кососагиттальная T1","shoulder380/goutallier-series.webp",[1.3379,1.0,0.169,0.0]),
 "other:axillary":scan("other","axillary","Подмышечный нерв · четырёхстороннее отверстие","Сагиттальная T1","shoulder-nerve-mri/fig9.png",[1.0,1.0905,0.0,0.0125]),
 "other:plexus":scan("other","plexus","Мультифокальная денервация · сплетение","T2 FS","shoulder-stage11/plexus-198.jpg",[1.0,1.0373,0.0,0.0]),
 "postop:muscle":scan("postop","muscle","Повторный разрыв · мышцы и жировая инфильтрация","МРТ","shoulder381/retear-muscles.jpg",[3.0769,1.0,1.0385,0.0]),
 "other:distal":scan("other","distal","Надлопаточный нерв · спиногленоидальная вырезка","Косая сагиттальная T2 FS","shoulder-stage11/notch-cyst-t2.jpg",[1.0231,1.0169,0.0,0.0]),
 "other:proximal":scan("other","proximal","Надлопаточный нерв · проксимальный уровень","Киста на уровне надлопаточной вырезки.","shoulder321/nerve-1.jpg",[1.0593,1.2238,0.0191,0.0]),
 "other:mrn":scan("other","mrn","Подмышечный нерв · МР-нейрография","Специальная МР-нейрография","shoulder-nerve-mri/fig10.png",[1.3353,1.0,0.1943,0.0]),
 "postop:sugaya-i":scan("postop","sugaya-i","I · достаточная толщина, низкий сигнал","Манжета · Sugaya","shoulder-stage9/sugaya-i-v.png",[2.0486,1.0,0.5243,0.0]),
 "postop:sugaya-iii":scan("postop","sugaya-iii","III · истончение без прерывания","Манжета · Sugaya","shoulder-stage9/sugaya-iii.png",[1.1441,1.1441,0.0,0.0]),
 "postop:sugaya-v":scan("postop","sugaya-v","V · большой дефект непрерывности","Манжета · Sugaya","shoulder-stage9/sugaya-v.jpg",[1.1886,1.0339,0.0586,0.0]),
 "postop:retear":scan("postop","retear","Повторный разрыв · жидкость и ретракция","Корональная PD FS","shoulder-followup-mri/post-18.jpg",[1.1884,1.0593,0.011,0.0]),
 "postop:slap-retear":scan("postop","slap-retear","Повторный разрыв верхней губы (SLAP)","МР-артрография","shoulder-stage9/chapter-16.jpeg",[1.0593,1.0847,0.0593,0.0]),
 "postop:bankart-retear":scan("postop","bankart-retear","Несостоятельность Bankart","МР-артрография","shoulder-stage9/chapter-18.jpeg",[1.0169,1.0819,0.0,0.0518]),
 "postop:tenodesis":scan("postop","tenodesis","Тенодез длинной головки · ожидаемая картина","МРТ","shoulder-followup-mri/post-23.jpg",[1.6095,1.0,0.3048,0.0]),
 "postop:hardware":scan("postop","hardware","Фиксатор · миграция, перианкерная киста","МРТ после шва манжеты: A","shoulder-stage11/anchor-cyst.jpg",[2.0,1.0,0.5,0.0]),
 "other:cartilage":scan("other","cartilage","Хондральные дефекты гленоида и головки · расслоение · GLAD","Косая корональная T2 FS","shoulder-stage11/glenoid-cart-a.jpg",[1.0593,1.5338,0.0508,0.0522]),
 "other:oa":scan("other","oa","Гленогумеральный артроз","Корональная T2 FS","shoulder-stage11/oa-b.jpg",[1.0,1.3579,0.0,0.1654]),
 "other:loose":scan("other","loose","Свободные тела и синовиальный хондроматоз","Аксиальная T2","shoulder-stage11/chondromatosis.jpg",[1.0,1.0011,0.0,0.0011]),
 "other:effusion":scan("other","effusion","Выпот без доказанного синовита","PD FS","shoulder-review/patte-b.png",[1.0169,1.0819,0.0169,0.0]),
 "other:ra":scan("other","ra","Эрозивный синовит · ревматоидный паттерн","МРТ","shoulder-inflammation/gr1.jpg",[3.16,1.0,1.08,0.0]),
 "other:tgct":scan("other","tgct","Теносиновиальная гигантоклеточная опухоль (ТГКО)","Корональная МРТ","shoulder-stage11/tgct-1-a.jpg",[1.0593,1.179,0.0593,0.1603])
};
const groups=[
 {key:"cuff",title:"Манжета",head:"Вращательная манжета",icon:["#73ded2","M3 11Q10 1 21 7M3 15Q10 5 21 11M7 17Q12 10 18 15L18 21"],
  normal:[atlas["97:9316"],atlas["18:9318"]],
  items:[cases["cuff:tendinosis"],cases["cuff:articular"],cases["cuff:bursal"],cases["cuff:intrasubstance"],cases["cuff:full"],cases["cuff:isp-layer"],cases["cuff:ssc-part"],cases["cuff:ssc-full"],cases["cuff:patte3"]]},
 {key:"tendon",title:"Бицепс",icon:["#8ebefa","M4 3Q11 12 4 21M20 3Q13 12 20 21M9 3Q14 12 9 21M15 3Q10 12 15 21"],
  normal:[atlas["14:9344"]],
  items:[cases["biceps:tendinopathy"],cases["biceps:partial"],cases["biceps:complete"],cases["biceps:pulley-lesion"],cases["biceps:subluxation"],cases["biceps:dislocation"]]},
 {key:"labrum",title:"Суставная губа",icon:["#efb3db","M15 3Q6 12 15 21L20 17L16 15Q14 12 16 9L20 7ZM4 5Q12 12 4 19"],
  normal:[atlas["18:146301"],atlas["18:146302"]],
  items:[cases["labrum:recess-pd"],cases["labrum:buford-pd"],cases["labrum:slap-curve"],cases["labrum:slap-branch"],cases["labrum:cyst"],cases["labrum:bankart-conventional"],cases["labrum:glad-conventional"],cases["labrum:reverse-bankart"]]},
 {key:"instability",title:"Нестабиль\u00adность",head:"Нестабильность",icon:["#ffc77c","M5 5Q12 12 5 19M14 7A6 6 0 1 0 14 17M12 12H22L19 9M22 12L19 15"],
  normal:[atlas["19:1060"]],
  items:[cases["labrum:bankart-conventional"],cases["bone:hill"],cases["bone:bony"],cases["labrum:reverse-bankart"],cases["bone:reverse"],cases["labrum:polpsa-example"],cases["labrum:gagl-example"]]},
 {key:"bone",title:"Костные дефекты",icon:["#9adbd4","M3 7Q5 1 10 5L19 14Q24 20 17 21L4 10ZM8 6L5 9"],
  normal:[atlas["17:1078"],atlas["19:1060"]],
  items:[cases["bone:hill"],cases["bone:reverse"],cases["bone:bony"],cases["other:fracture"],cases["other:osteochondral"],cases["other:on"]]},
 {key:"edema",title:"Отёк кости",icon:["#eba4a0","M12 2Q5 11 5 15A7 7 0 0 0 19 15Q19 11 12 2ZM8 15Q8 18 12 19"],
  normal:[atlas["18:1081"]],
  items:[cases["other:fracture"],cases["other:on"],cases["joint:osteo"],cases["joint:sprain"],cases["bone:hill"]]},
 {key:"ac",title:"АКС",icon:["#73ded2","M2 7H10V12H2M14 7Q21 7 22 17L18 18L14 12ZM8 4H16"],
  normal:[atlas["98:1600"]],
  items:[cases["joint:ac-normal"],cases["joint:sprain"],cases["joint:ac-tear"],cases["joint:cc-partial"],cases["joint:cc-tear"],cases["joint:osteo"],cases["joint:oa"],cases["joint:ac-septic"]]},
 {key:"capsule",title:"Капсула",icon:["#8ebefa","M7 3Q1 11 7 20Q11 23 17 20Q23 11 17 3M10 6Q5 12 11 17L16 13"],
  normal:[atlas["94:143206"]],
  items:[cases["joint:axillary"],cases["joint:interval"],cases["joint:anterior"],cases["joint:mimic"],cases["joint:hagl"]]},
 {key:"cyst",title:"Сумки",icon:["#efb3db","M14 12a6 6 0 1 0 0 1ZM15 4a4 4 0 1 1 3 7M15 14a3 3 0 1 1-1 5"],
  normal:[atlas["94:143101"]],
  items:[cases["joint:sas"],cases["joint:subcoracoid"],cases["joint:subscap"],cases["joint:recess"],cases["other:bicepsfluid"],cases["biceps:subacromial"]]},
 {key:"muscle",title:"Атрофия мышц",icon:["#ffc77c","M3 20Q7 6 21 4Q18 18 3 20ZM7 16L17 8"],
  normal:[atlas["63:2158"],atlas["64:2160"]],
  items:[cases["cuff:tangent"],cases["cuff:goutallier"],cases["other:axillary"],cases["other:plexus"],cases["postop:muscle"]]},
 {key:"nerve",title:"Нервы и кисты",icon:["#9adbd4","M4 3Q15 11 10 21M11 14L20 9M15 11L16 5M11 17L19 20"],
  normal:[atlas["15:1056"],atlas["24:7317"]],
  items:[cases["other:distal"],cases["other:proximal"],cases["other:axillary"],cases["other:plexus"],cases["other:mrn"],cases["labrum:cyst"]]},
 {key:"post",title:"После операции",icon:["#eba4a0","M3 12H21M6 9L9 15M11 9L14 15M16 9L19 15"],
  normal:[atlas["97:9316"],atlas["18:146301"],atlas["18:146302"]],
  items:[cases["postop:sugaya-i"],cases["postop:sugaya-iii"],cases["postop:sugaya-v"],cases["postop:retear"],cases["postop:slap-retear"],cases["postop:bankart-retear"],cases["postop:tenodesis"],cases["postop:hardware"]]},
 {key:"cartilage",title:"Хрящ и синовия",icon:["#73ded2","M3 6Q12 17 21 6M3 10Q12 21 21 10M4 17Q12 23 20 17"],
  normal:[atlas["19:1060"]],
  items:[cases["other:cartilage"],cases["other:oa"],cases["other:loose"],cases["other:effusion"],cases["other:ra"],cases["other:tgct"]]}
];
export function shoulderHome(host){
 const panel=mountQuickAccess(host,{routes:findingRoutes,area:'shoulder',groups});
 panel.nav.classList.add('shQuick');
 const style=document.createElement('style');style.textContent=`
 #shoulderStart .qGrid>*{padding-inline:2px}
 .shRegion .brainRowDescription{font-size:12px!important}
 .shRegion .brainRow{min-height:46px!important;padding:7px 10px!important}
 .shRegion .brainRow img{max-width:34px;max-height:34px}
 `;
 panel.nav.append(style);
 host.classList.add('shRegion');
}

// Match stable destinations, independent of gallery order.
const findingRoutes={
 cuff:[
  ["Утолщение сухожилия","cuff.html?cuffCase=tendinosis&cuffFrame=0"],
  ["Частичный дефект","cuff.html?cuffCase=articular&cuffFrame=0","cuff.html?cuffCase=bursal&cuffFrame=0","cuff.html?cuffCase=intrasubstance&cuffFrame=0"],
  ["Полный дефект и ретракция","cuff.html?cuffCase=full&cuffFrame=0","cuff.html?cuffCase=patte3&cuffFrame=0"],
  ["Расслоение","cuff.html?cuffCase=isp-layer&cuffFrame=0"],
  ["Подлопаточная мышца","cuff.html?cuffCase=ssc-part&cuffFrame=0","cuff.html?cuffCase=ssc-full&cuffFrame=0"]
 ],
 tendon:[
  ["Утолщение","biceps-tendon.html?case=tendinopathy&frame=0"],
  ["Дефект волокон","biceps-tendon.html?case=partial&frame=0","biceps-tendon.html?case=complete&frame=0"],
  ["Смещение и стабилизаторы","biceps-tendon.html?case=pulley-lesion&frame=0","biceps-tendon.html?case=subluxation&frame=0","biceps-tendon.html?case=dislocation&frame=0"]
 ],
 labrum:[
  ["Варианты нормы","shoulder-labrum.html?labrum267=recess-pd&mode=mri&frame=0","shoulder-labrum.html?labrum267=buford-pd&mode=mri&frame=0"],
  ["Линия у якоря бицепса","shoulder-labrum.html?labrum267=slap-curve&mode=mri&frame=0","shoulder-labrum.html?labrum267=slap-branch&mode=mri&frame=0"],
  ["Передний край","shoulder-labrum.html?labrum267=bankart-conventional&mode=mri&frame=0","shoulder-labrum.html?labrum267=glad-conventional&mode=mri&frame=0"],
  ["Задний край","shoulder-labrum.html?labrum267=reverse-bankart&mode=mri&frame=0"],
  ["Рядом киста","shoulder-labrum.html?labrum267=cyst&mode=mri&frame=0"]
 ],
 instability:[
  ["Передняя нестабильность","shoulder-labrum.html?labrum267=bankart-conventional&mode=mri&frame=0","shoulder-instability.html?bone=hill&frame=0","shoulder-instability.html?bone=bony&frame=0"],
  ["Задняя нестабильность","shoulder-labrum.html?labrum267=reverse-bankart&mode=mri&frame=0","shoulder-instability.html?bone=reverse&frame=0","shoulder-labrum.html?labrum267=polpsa-example&mode=mri&frame=0"],
  ["Отрыв связки","shoulder-labrum.html?labrum267=gagl-example&mode=mri&frame=0"]
 ],
 bone:[
  ["Вдавление головки","shoulder-instability.html?bone=hill&frame=0","shoulder-instability.html?bone=reverse&frame=0"],
  ["Край гленоида","shoulder-instability.html?bone=bony&frame=0"],
  ["Большой бугорок","shoulder-stage8.html?case=fracture&frame=0"],
  ["Суставная поверхность","shoulder-stage8.html?case=osteochondral&frame=0","shoulder-stage8.html?case=on&frame=0"]
 ],
 edema:[
  ["После травмы","shoulder-stage8.html?case=fracture&frame=0","shoulder-instability.html?bone=hill&frame=0"],
  ["В головке плеча","shoulder-stage8.html?case=on&frame=0"],
  ["В области АКС","shoulder-stage7.html?case=osteo&frame=0","shoulder-stage7.html?case=sprain&frame=0"]
 ],
 ac:[
  ["Норма или отёк","shoulder-stage7.html?case=ac-normal&frame=0","shoulder-stage7.html?case=sprain&frame=0"],
  ["Разрыв связок","shoulder-stage7.html?case=ac-tear&frame=0","shoulder-stage7.html?case=cc-partial&frame=0","shoulder-stage7.html?case=cc-tear&frame=0"],
  ["Остеолиз или артроз","shoulder-stage7.html?case=osteo&frame=0","shoulder-stage7.html?case=oa&frame=0"],
  ["Подозрение на инфекцию","shoulder-stage7.html?case=ac-septic&frame=0"]
 ],
 capsule:[
  ["Где изменена капсула","shoulder-stage7.html?case=axillary&frame=0","shoulder-stage7.html?case=interval&frame=0","shoulder-stage7.html?case=anterior&frame=0"],
  ["Отличить от травмы","shoulder-stage7.html?case=mimic&frame=0","shoulder-stage7.html?case=hagl&frame=0"]
 ],
 cyst:[
  ["Под акромионом","shoulder-stage7.html?case=sas&frame=0","biceps-tendon.html?case=subacromial&frame=0"],
  ["У клювовидного отростка","shoulder-stage7.html?case=subcoracoid&frame=0","shoulder-stage7.html?case=subscap&frame=0"],
  ["Заворот и влагалище бицепса","shoulder-stage7.html?case=recess&frame=0","shoulder-stage8.html?case=bicepsfluid&frame=0"]
 ],
 muscle:[
  ["Объём и жировая инфильтрация","cuff.html?cuffCase=tangent&cuffFrame=0","cuff.html?cuffCase=goutallier&cuffFrame=0"],
  ["Денервация","shoulder-stage8.html?case=axillary&frame=0","shoulder-stage8.html?case=plexus&frame=0"],
  ["После шва манжеты","shoulder-stage9.html?case=muscle&frame=0"]
 ],
 nerve:[
  ["Надлопаточный нерв","shoulder-stage8.html?case=distal&frame=0","shoulder-stage8.html?case=proximal&frame=0"],
  ["Подмышечный нерв","shoulder-stage8.html?case=axillary&frame=0","shoulder-stage8.html?case=mrn&frame=0"],
  ["Несколько мышц","shoulder-stage8.html?case=plexus&frame=0"],
  ["Киста у губы","shoulder-labrum.html?labrum267=cyst&mode=mri&frame=0"]
 ],
 post:[
  ["Толщина и целостность манжеты","shoulder-stage9.html?case=sugaya-i&frame=0","shoulder-stage9.html?case=sugaya-iii&frame=0","shoulder-stage9.html?case=sugaya-v&frame=0"],
  ["Повторный разрыв","shoulder-stage9.html?case=retear&frame=0","shoulder-stage9.html?case=slap-retear&frame=0"],
  ["После стабилизации","shoulder-stage9.html?case=bankart-retear&frame=0"],
  ["Тенодез бицепса","shoulder-stage9.html?case=tenodesis&frame=0"],
  ["Смещение фиксатора","shoulder-stage9.html?case=hardware&frame=0"]
 ],
 cartilage:[
  ["Дефект хряща и артроз","shoulder-stage8.html?case=cartilage&frame=0","shoulder-stage8.html?case=oa&frame=0"],
  ["Тела или выпот","shoulder-stage8.html?case=loose&frame=0","shoulder-stage8.html?case=effusion&frame=0"],
  ["Разрастание синовии","shoulder-stage8.html?case=ra&frame=0","shoulder-stage8.html?case=tgct&frame=0"]
 ]
};
