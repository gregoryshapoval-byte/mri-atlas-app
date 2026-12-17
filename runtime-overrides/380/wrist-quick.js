import {mountQuickAccess} from './quick-access.js';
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

// Local frame crops use the viewer's orientation and original source coordinates.
function preview(title,caption,url,file,crop,flipY=false){
 return {title,caption,url,file,crop,flipY};
}
const landmarks={
 "tfcc":preview("≈ Диск ТФХК и оба локтевых прикрепления","Атлас · Корональная PD FS · 12","wrist-mri.html?series=668-contraste_dpfs&frame=36&landmark=tfcc","wrist-images/pd-ax-036.jpg",[1.81818,1.90341,0.74242,0.16619],true),
 "radioulnar":preview("≈ Лучелоктевые связки и удерживающее влагалище","Атлас · Аксиальная PD FS · 6","wrist-mri.html?series=667-contraste_dpfs&frame=6&landmark=radioulnar","wrist-images/pd-ax-006.jpg",[1.81818,1.90341,0.68352,0.65455]),
 "distal-radioulnar":preview("Дистальный лучелоктевой сустав","Атлас · Аксиальная PD FS · 6","wrist-mri.html?series=667-contraste_dpfs&frame=6&landmark=distal-radioulnar","wrist-images/pd-ax-006.jpg",[1.81818,1.90341,0.55966,0.63352]),
 "intercarpal-coronal":preview("≈ Межкостные связки проксимального ряда","Атлас · Корональная PD FS · 13","wrist-mri.html?series=668-contraste_dpfs&frame=37&landmark=intercarpal-coronal","wrist-images/pd-ax-037.jpg",[1.81818,1.90341,0.63295,0.26307],true),
 "intercarpal-dorsal":preview("≈ Тыльные пучки межкостных связок","Атлас · Корональная PD FS · 16","wrist-mri.html?series=668-contraste_dpfs&frame=40&landmark=intercarpal-dorsal","wrist-images/pd-ax-040.jpg",[1.81818,1.90341,0.62405,0.25947],true),
 "intercarpal-volar":preview("≈ Ладонные пучки межкостных связок","Атлас · Корональная PD FS · 9","wrist-mri.html?series=668-contraste_dpfs&frame=33&landmark=intercarpal-volar","wrist-images/pd-ax-033.jpg",[1.81818,1.90341,0.62074,0.29688],true),
 "alignment":preview("Карпальное выравнивание · сагиттально","Атлас · Сагиттальная PD FS · 12","wrist-mri.html?series=669-contraste_dpfs&frame=56&landmark=alignment","wrist-images/pd-cor-012.jpg",[1.25455,1.31335,0.23165,0.0469],true),
 "tendon-overview":preview("Шесть каналов разгибателей","Атлас · Аксиальная PD FS · 4","wrist-mri.html?series=667-contraste_dpfs&frame=4&landmark=tendon-overview","wrist-images/pd-ax-004.jpg",[1.25455,1.31335,0.13707,0.31335]),
 "tendon-i":preview("I канал разгибателей","Атлас · Аксиальная PD FS · 4","wrist-mri.html?series=667-contraste_dpfs&frame=4&landmark=tendon-i","wrist-images/pd-ax-004.jpg",[1.81818,1.90341,0.01136,0.50473]),
 "tendon-vi":preview("VI канал · локтевой разгибатель кисти","Атлас · Аксиальная PD FS · 4","wrist-mri.html?series=667-contraste_dpfs&frame=4&landmark=tendon-vi","wrist-images/pd-ax-004.jpg",[1.81818,1.90341,0.81818,0.75568]),
 "tendon-flex":preview("Сухожилия сгибателей в карпальном канале","Атлас · Аксиальная PD FS · 11","wrist-mri.html?series=667-contraste_dpfs&frame=11&landmark=tendon-flex","wrist-images/pd-ax-011.jpg",[1.25455,1.31335,0.18978,0.02164]),
 "median-inlet":preview("≈ Карпальный канал · вход","Атлас · Аксиальная PD FS · 11","wrist-mri.html?series=667-contraste_dpfs&frame=11&landmark=median-inlet","wrist-images/pd-ax-011.jpg",[1.81818,1.90341,0.49432,0.30256]),
 "guyon-outlet":preview("≈ Канал Гийона · выход и ветви","Атлас · Аксиальная PD FS · 16","wrist-mri.html?series=667-contraste_dpfs&frame=16&landmark=guyon-outlet","wrist-images/pd-ax-016.jpg",[1.81818,1.90341,0.71591,0.21023]),
 "overview-bones-668":preview("Кости запястья","Атлас · Корональная PD FS · 10","wrist-mri.html?series=668-contraste_dpfs&frame=34&landmark=overview-bones-668","wrist-images/pd-ax-034.jpg",[1.25455,1.31335,0.2377,0.08763],true),
 "overview-joints-668":preview("Суставные ориентиры","Атлас · Корональная PD FS · 11","wrist-mri.html?series=668-contraste_dpfs&frame=35&landmark=overview-joints-668","wrist-images/pd-ax-035.jpg",[1.81818,1.90341,0.6733,0.22585],true),
 "radiocarpal-dorsal":preview("≈ Тыльная лучезапястная и тыльная межзапястная · коронально","Атлас · Корональная PD FS · 16","wrist-mri.html?series=668-contraste_dpfs&frame=40&landmark=radiocarpal-dorsal","wrist-images/pd-ax-040.jpg",[1.81818,1.90341,0.72869,0.30114],true)
};
const examples={
 "tfcc-normal:disc":preview("Диск и лучевое прикрепление","Нормальная анатомия ТФХК","wrist-tfcc-normal.html#disc","wrist-images/pd-ax-036.jpg",[2.0,2.09375,0.82188,0.30625],true),
 "clinical:recess":preview("Предшиловидный карман","Норма · имитатор разрыва","wrist-clinical.html?quickPhoto=recess#recess","wrist316/recess.webp",[1.25188,1.43609,0.22556,0.01692]),
 "clinical:central":preview("Дефект в центре диска","Palmer 1A · перфорация · 3 Т","wrist-clinical.html?quickPhoto=borstel-11#central","wrist-comparisons/borstel-fig11.jpg",[3.03839,1.0,1.0192,0.0]),
 "clinical:palmer-1d":preview("Отрыв у лучевой кости","Palmer 1D · после перелома · 3 Т","wrist-clinical.html?quickPhoto=radial-avulsion#palmer-1d","wrist-comparisons/radial-avulsion.webp",[1.68416,2.1286,0.35905,0.41564]),
 "clinical:palmer-2b":preview("Истончение диска и хондропатия","Palmer 2B · импакция","wrist-clinical.html?quickPhoto=impaction-wear#palmer-2b","wrist-comparisons/impaction-wear.jpg",[1.53821,1.38862,0.5,0.38862]),
 "clinical:palmer-2c":preview("Дегенеративная перфорация","Palmer 2C · хондропатия","wrist-clinical.html?quickPhoto=mixed-disc#palmer-2c","wrist-comparisons/mixed-disc.webp",[1.33498,1.4335,0.00493,0.36207]),
 "clinical:palmer-2d":preview("Дефект диска и межкостной связки","Palmer 2D · 3 Т","wrist-clinical.html?quickPhoto=borstel-14#palmer-2d","wrist-comparisons/borstel-fig14.jpg",[3.01307,1.0,1.00654,0.0]),
 "clinical:ulnar-attachment":preview("Периферический дефект","Palmer 1B · оба прикрепления · 1,5 Т","wrist-clinical.html?quickPhoto=nevalainen-1a#ulnar-attachment","wrist-comparisons/nevalainen-fig1a.jpg",[1.38951,1.38951,0.0,0.30524]),
 "clinical:fovea":preview("Вовлечение фовеального прикрепления","Полный отрыв локтевого комплекса","wrist-clinical.html?quickPhoto=complete-ulnar#fovea","wrist-comparisons/complete-ulnar.webp",[1.31553,1.42233,0.0,0.31311]),
 "clinical:styloid":preview("Частичный шиловидный отрыв","Поверхностное прикрепление","wrist-clinical.html?quickPhoto=styloid#styloid","wrist316/styloid.jpg",[1.5165,1.51845,0.01553,0.48641]),
 "clinical:palmer-1c":preview("Дистальное повреждение","Сочетание Palmer 1C и 2A · 3 Т","wrist-clinical.html?quickPhoto=borstel-13#palmer-1c","wrist-comparisons/borstel-fig13.jpg",[3.00541,1.0,1.0027,0.0]),
 "clinical:split":preview("Продольная щель","Локтево-трёхгранная связка","wrist-clinical.html?quickPhoto=split#split","wrist316/split.webp",[1.21818,1.46818,0.15682,0.33636]),
 "cartilage-atlas:ulnar-impaction":preview("Изменения с локтевой стороны","Локтезапястная импакция","wrist-cartilage-atlas.html#ulnar-impaction","wrist-comparisons/impaction-wear.jpg",[1.97083,1.77917,0.8125,0.6875]),
 "tendon-atlas:ecu-subsheath":preview("Подвывих сухожилия VI канала","Повреждение удерживающего влагалища","wrist-tendon-atlas.html#ecu-subsheath","wrist-comparisons/ecu-subsheath.webp",[1.10357,1.08571,0.0,0.0]),
 "druj:position":preview("Положение головки локтевой кости","Норма · влияние ротации","wrist-druj.html#position","wrist-images/pd-ax-006.jpg",[1.93939,2.0303,0.74242,0.71212]),
 "druj:dorsal":preview("Тыльное смещение головки","Дисконгруэнтность · МР-артрография","wrist-druj.html#dorsal","wrist-comparisons/druj-axial.webp",[1.49535,1.15814,0.41279,0.07442]),
 "druj:tfcc":preview("Периферический дефект ТФХК","Фовеальное прикрепление · 1,5 Т","wrist-druj.html#tfcc","wrist-comparisons/nevalainen-fig1a.jpg",[1.37407,1.37407,0.0,0.33333]),
 "druj:ecu":preview("Смещение сухожилия и жидкость","Локтевой разгибатель кисти · 1,5 Т","wrist-druj.html#ecu","wrist-comparisons/nevalainen-fig1b.jpg",[1.325,1.325,0.0,0.0]),
 "druj:synovitis":preview("Жидкость и утолщение синовии","Воспалительный артрит","wrist-druj.html#synovitis","wrist-comparisons/effusion-synovitis.webp",[1.0,1.11178,0.0,0.05589]),
 "interosseous:sl-dorsal":preview("Сохранный тыльный пучок","Ладьевидно-полулунная связка · 3 Т","wrist-interosseous.html#sl-dorsal","wrist-comparisons/sl-dorsal-intact.webp",[1.81515,1.14545,0.41667,0.0]),
 "interosseous:sl-complete":preview("Расширение межкостного интервала","Разрыв ладьевидно-полулунной связки","wrist-interosseous.html#sl-complete","wrist-comparisons/sl-tilt.jpg",[1.15565,1.0,0.07783,0.0]),
 "interosseous:lt-volar":preview("Сохранный ладонный пучок","Полулунно-трёхгранная связка · МР-артрография","wrist-interosseous.html#lt-volar","wrist-comparisons/lt-volar-normal.webp",[1.27273,1.24675,0.11688,0.18182]),
 "interosseous:lt-tear":preview("Дефект полулунно-трёхгранной связки","С тракцией и без неё · МР-артрография","wrist-interosseous.html#lt-tear","wrist-comparisons/lt-disruption.jpeg",[1.74476,1.0,0.37238,0.0]),
 "instability:dorsal-ic":preview("Отёк и нечёткость волокон","Тыльная межзапястная связка","wrist-instability.html#dorsal-ic","wrist-comparisons/secondary-stabilizer.jpg",[1.76822,1.37196,0.71963,0.03738]),
 "instability:ulnocarpal":preview("Частичный дефект волокон","Локтево-трёхгранная связка","wrist-instability.html#ulnocarpal","wrist-comparisons/distal-avulsion.png",[1.19048,1.0,0.09524,0.0]),
 "instability:angles":preview("Карпальные углы","Норма · методика измерения","wrist-instability.html#angles","wrist-images/pd-cor-012.jpg",[1.64103,1.71795,0.33333,0.30769],true),
 "instability:disi":preview("Тыльный наклон полулунной кости","DISI · карпальная нестабильность","wrist-instability.html#disi","wrist-comparisons/sl-tilt.jpg",[1.15565,1.0,0.07783,0.0]),
 "cartilage-atlas:slac":preview("Артроз и расширенный интервал","SLAC · ладьевидно-полулунная диссоциация","wrist-cartilage-atlas.html#slac","wrist-comparisons/carpal-cartilage.jpg",[1.81081,1.0,0.01469,0.0]),
 "cartilage-atlas:snac":preview("Артроз при несращении","SNAC · ладьевидная кость","wrist-cartilage-atlas.html#snac","wrist-comparisons/wrist-snac.webp",[3.05344,1.0,0.00891,0.0]),
 "tendon-atlas:de-quervain":preview("Утолщение сухожилий I канала","Теносиновит де Кервена","wrist-tendon-atlas.html#de-quervain","wrist-comparisons/de-quervain.jpg",[1.68929,1.46607,0.0,0.0]),
 "tendon-atlas:intersection-proximal":preview("Отёк у перекрёста I и II каналов","Проксимальный синдром перекрёста","wrist-tendon-atlas.html#intersection-proximal","wrist-comparisons/proximal-intersection.webp",[1.55429,1.02286,0.02143,0.0]),
 "tendon-atlas:intersection-distal":preview("Жидкость у перекрёста II и III каналов","Дистальный синдром перекрёста","wrist-tendon-atlas.html#intersection-distal","wrist-comparisons/distal-intersection.jpg",[1.63103,1.22414,0.06034,0.0]),
 "tendon-atlas:epl-rupture":preview("Перерыв сухожилия III канала","Разрыв длинного разгибателя большого пальца","wrist-tendon-atlas.html#epl-rupture","wrist-comparisons/epl-rupture.webp",[1.7,1.18621,0.65517,0.0]),
 "tendon-atlas:ecu-split":preview("Продольное расщепление","Локтевой разгибатель кисти","wrist-tendon-atlas.html#ecu-split","wrist-comparisons/ecu-split.webp",[1.99672,1.0,0.49836,0.0]),
 "tendon-atlas:ecu-position":preview("Смещение при супинации","Сравнение с нейтральным положением","wrist-tendon-atlas.html#ecu-position","wrist-comparisons/ecu-pose.jpg",[1.0,1.44186,0.0,0.22093]),
 "nerve-atlas:carpal-tunnel":preview("Срединный нерв в карпальном канале","Компрессионная невропатия","wrist-nerve-atlas.html#carpal-tunnel","wrist-comparisons/median-compression.jpg",[1.28067,1.0,0.14033,0.0]),
 "nerve-atlas:median-measure":preview("Изменение калибра срединного нерва","Измерение площади сечения","wrist-nerve-atlas.html#median-measure","wrist-comparisons/median-compression.jpg",[1.28067,1.0,0.14033,0.0]),
 "nerve-atlas:guyon-normal":preview("Канал Гийона","Норма · ход локтевого нерва","wrist-nerve-atlas.html#guyon-normal","wrist-images/pd-ax-012.jpg",[2.5098,2.62745,0.93137,0.61961]),
 "nerve-atlas:guyon-zone2":preview("Ганглий рядом с крючком","Сдавление глубокой ветви локтевого нерва","wrist-nerve-atlas.html#guyon-zone2","wrist-comparisons/guyon-compression.webp",[2.37624,1.34059,1.37624,0.1703]),
 "nerve-atlas:thenar-fat":preview("Жировая атрофия тенара","Срединный нерв","wrist-nerve-atlas.html#thenar-fat","wrist-comparisons/median-compression.jpg",[2.64335,2.06404,1.49163,1.06404]),
 "nerve-atlas:ulnar-denervation":preview("Денервация мышц кисти","Локтевой нерв · сравнение с нормой · 3 Т","wrist-nerve-atlas.html#ulnar-denervation","wrist-comparisons/ulnar-denervation.webp",[1.0,1.30174,0.0,0.15087]),
 "bone-atlas:occult-scaphoid":preview("Линия и перифокальный отёк","Скрытый перелом ладьевидной кости","wrist-bone-atlas.html#occult-scaphoid","wrist-comparisons/scaphoid-occult.webp",[1.59259,1.67407,0.59259,0.42593]),
 "bone-atlas:triquetral":preview("Тыльный отрывной фрагмент","Перелом трёхгранной кости","wrist-bone-atlas.html#triquetral","wrist-comparisons/triquetral.jpg",[2.28889,1.33037,1.28889,0.16519]),
 "bone-atlas:hamate-hook":preview("Дефект крючка","Перелом крючковидной кости","wrist-bone-atlas.html#hamate-hook","wrist-comparisons/hamate.webp",[3.68421,1.0,1.35526,0.0]),
 "bone-atlas:nonunion":preview("Сохраняющаяся щель перелома","Несращение ладьевидной кости","wrist-bone-atlas.html#nonunion","wrist-comparisons/wrist-snac.webp",[3.07692,1.00769,1.0641,0.00385]),
 "bone-atlas:viable":preview("Однородное усиление","Проксимальный фрагмент ладьевидной кости","wrist-bone-atlas.html#viable","wrist-comparisons/scaphoid-viability.webp",[3.0,1.115,0.0,0.0575]),
 "bone-atlas:partial":preview("Неоднородное усиление","Проксимальный фрагмент ладьевидной кости","wrist-bone-atlas.html#partial","wrist-comparisons/scaphoid-viability.webp",[3.0,1.115,1.0,0.0575]),
 "bone-atlas:avascular":preview("Нет усиления фрагмента","Проксимальный полюс ладьевидной кости","wrist-bone-atlas.html#avascular","wrist-comparisons/scaphoid-viability.webp",[3.0,1.115,2.0,0.0575]),
 "bone-atlas:impaction":preview("Контактные субхондральные изменения","Локтезапястная импакция","wrist-bone-atlas.html#impaction","wrist-comparisons/impaction-wear.jpg",[1.97083,1.77917,0.8125,0.6875]),
 "bone-atlas:kienbock":preview("Низкий сигнал на T1 в полулунной кости","Болезнь Кинбека","wrist-bone-atlas.html#kienbock","wrist-comparisons/kienbock.jpg",[2.17465,2.0,0.04225,1.0]),
 "arthritis-atlas:osteitis":preview("Отёк костного мозга","Остеит при артрите","wrist-arthritis-atlas.html#osteitis","wrist-comparisons/carpal-erosions.webp",[3.15412,1.38351,2.15412,0.19176]),
 "cartilage-atlas:geodes":preview("Субхондральные кисты и отёк","Сравнение с внутрикостным ганглием","wrist-cartilage-atlas.html#geodes","wrist-comparisons/ulnocarpal-cyst.webp",[1.61071,1.725,0.47321,0.69643]),
 "arthritis-atlas:effusion":preview("Жидкость в суставе","Выпот или синовит","wrist-arthritis-atlas.html#effusion","wrist-comparisons/effusion-synovitis.webp",[1.64262,1.82623,0.32131,0.0]),
 "arthritis-atlas:synovitis":preview("Усиление утолщённой синовии","Активный синовит · 3 Т","wrist-arthritis-atlas.html#synovitis","wrist-comparisons/radiocarpal-synovitis.webp",[1.39706,1.0,0.19853,0.0]),
 "arthritis-atlas:erosion":preview("Краевой дефект","Эрозия или субхондральная киста","wrist-arthritis-atlas.html#erosion","wrist-comparisons/carpal-erosions.webp",[3.15412,1.38351,2.15412,0.19176]),
 "arthritis-atlas:ra":preview("Изменения в динамике","Ревматоидный артрит","wrist-arthritis-atlas.html#ra","wrist-comparisons/carpal-erosions.webp",[2.92359,1.28239,0.0,0.1412]),
 "mass-atlas:dorsal":preview("Тыльная киста","Ганглий · 3 Т","wrist-mass-atlas.html#dorsal","wrist-comparisons/dorsal-ganglion.webp",[2.67857,1.0,0.96652,0.0]),
 "mass-atlas:volar":preview("Многокамерная ладонная киста","Ладонно-лучевой ганглий","wrist-mass-atlas.html#volar","wrist-comparisons/volar-ganglion.jpeg",[2.01548,1.0,0.0031,0.0]),
 "mass-atlas:intraosseous":preview("Очаги в костях запястья","Внутрикостные ганглии","wrist-mass-atlas.html#intraosseous","wrist-comparisons/lunate-ganglia.webp",[3.57143,2.29143,0.34286,0.0]),
 "mass-atlas:guyon":preview("Киста в канале Гийона","Компрессия локтевого нерва","wrist-mass-atlas.html#guyon","wrist-comparisons/guyon-compression.webp",[2.37624,1.34059,1.37624,0.1703]),
 "mass-atlas:post-release":preview("Рубец в карпальном канале","После декомпрессии · 3 Т","wrist-mass-atlas.html#post-release","wrist-comparisons/thenar-denervation.webp",[2.84848,1.0,0.92424,0.0]),
 "mass-atlas:post-tfcc":preview("Диск и прикрепления в норме","Ориентир для оценки после шва ТФХК","wrist-mass-atlas.html#post-tfcc","wrist-images/pd-ax-036.jpg",[1.75342,1.83562,0.52055,0.31507],true),
 "mass-atlas:post-sl":preview("Межкостные интервалы в норме","Ориентир после восстановления связок","wrist-mass-atlas.html#post-sl","wrist-images/pd-ax-037.jpg",[1.68421,1.76316,0.40789,0.30263],true)
};
const findings=[
 {key:"disc",title:"Диск ТФХК",head:"Треугольный фиброзно-хрящевой комплекс · диск",icon:["#76e1d3","M3 8Q12 2 21 8V16Q12 10 3 16ZM3 12Q12 6 21 12"],
  normal:[landmarks["tfcc"]],
  items:[examples["tfcc-normal:disc"],examples["clinical:recess"],examples["clinical:central"],examples["clinical:palmer-1d"],examples["clinical:palmer-2b"],examples["clinical:palmer-2c"],examples["clinical:palmer-2d"]]},
 {key:"side",action:{title:"Подобрать по признакам",url:routes.find(r=>r.url.endsWith('#ulnar')).url},title:"Локтевая боль",head:"Локтевая сторона запястья",icon:["#92bffd","M4 3V16Q8 21 12 16V3M16 3V16L20 21V3M6 9H10"],
  normal:[landmarks["tfcc"],landmarks["radioulnar"]],
  items:[examples["clinical:ulnar-attachment"],examples["clinical:fovea"],examples["clinical:styloid"],examples["clinical:palmer-1c"],examples["clinical:split"],examples["cartilage-atlas:ulnar-impaction"],examples["tendon-atlas:ecu-subsheath"]]},
 {key:"joint",title:"ДЛЛС",head:"Дистальный лучелоктевой сустав",icon:["#f1b3d6","M3 6H9V18H3M21 6H15V18H21M12 3V21"],
  normal:[landmarks["distal-radioulnar"]],
  items:[examples["druj:position"],examples["druj:dorsal"],examples["druj:tfcc"],examples["druj:ecu"],examples["druj:synovitis"]]},
 {key:"cross",title:"Связки",head:"Межкостные и наружные связки",icon:["#ffce83","M5 3L19 21M19 3L5 21M9 3L20 17M15 3L4 17"],
  normal:[landmarks["intercarpal-coronal"],landmarks["intercarpal-dorsal"],landmarks["intercarpal-volar"]],
  items:[examples["interosseous:sl-dorsal"],examples["interosseous:sl-complete"],examples["interosseous:lt-volar"],examples["interosseous:lt-tear"],examples["instability:dorsal-ic"],examples["instability:ulnocarpal"]]},
 {key:"tilt",title:"Оси костей",head:"Карпальная нестабильность и оси костей",icon:["#97dcd9","M4 19H20M8 16L4 9L11 5L15 12ZM15 5L20 9L18 14"],
  normal:[landmarks["alignment"]],
  items:[examples["instability:angles"],examples["instability:disi"],examples["interosseous:sl-complete"],examples["interosseous:lt-tear"],examples["cartilage-atlas:slac"],examples["cartilage-atlas:snac"]]},
 {key:"tendon",title:"Сухожилия",icon:["#ffa5a1","M4 3Q11 12 4 21M20 3Q13 12 20 21M9 3Q14 12 9 21M15 3Q10 12 15 21"],
  normal:[landmarks["tendon-overview"],landmarks["tendon-i"],landmarks["tendon-vi"],landmarks["tendon-flex"]],
  items:[examples["tendon-atlas:de-quervain"],examples["tendon-atlas:intersection-proximal"],examples["tendon-atlas:intersection-distal"],examples["tendon-atlas:epl-rupture"],examples["tendon-atlas:ecu-split"],examples["tendon-atlas:ecu-subsheath"],examples["tendon-atlas:ecu-position"]]},
 {key:"nerve",title:"Нервы",head:"Нервы и туннельные синдромы",icon:["#76e1d3","M4 3Q15 11 10 21M11 14L20 9M15 11L16 5M11 17L19 20"],
  normal:[landmarks["median-inlet"],landmarks["guyon-outlet"]],
  items:[examples["nerve-atlas:carpal-tunnel"],examples["nerve-atlas:median-measure"],examples["nerve-atlas:guyon-normal"],examples["nerve-atlas:guyon-zone2"],examples["nerve-atlas:thenar-fat"],examples["nerve-atlas:ulnar-denervation"]]},
 {key:"bone",title:"Переломы",head:"Переломы и жизнеспособность фрагментов",icon:["#92bffd","M3 7Q5 1 10 5L19 14Q24 20 17 21L4 10ZM8 6L5 9"],
  normal:[landmarks["overview-bones-668"]],
  items:[examples["bone-atlas:occult-scaphoid"],examples["bone-atlas:triquetral"],examples["bone-atlas:hamate-hook"],examples["bone-atlas:nonunion"],examples["bone-atlas:viable"],examples["bone-atlas:partial"],examples["bone-atlas:avascular"]]},
 {key:"edema",title:"Отёк кости",head:"Отёк и изменение сигнала костного мозга",icon:["#f1b3d6","M12 2Q5 11 5 15A7 7 0 0 0 19 15Q19 11 12 2ZM8 15Q8 18 12 19"],
  normal:[landmarks["overview-bones-668"]],
  items:[examples["bone-atlas:occult-scaphoid"],examples["bone-atlas:impaction"],examples["bone-atlas:kienbock"],examples["arthritis-atlas:osteitis"],examples["cartilage-atlas:geodes"]]},
 {key:"cartilage",title:"Артроз",head:"Хрящ, артроз и импакция",icon:["#ffce83","M3 6Q12 17 21 6M3 10Q12 21 21 10M4 17Q12 23 20 17"],
  normal:[landmarks["overview-joints-668"]],
  items:[examples["cartilage-atlas:ulnar-impaction"],examples["cartilage-atlas:slac"],examples["cartilage-atlas:snac"],examples["cartilage-atlas:geodes"]]},
 {key:"synovia",title:"Синовия",head:"Синовия и воспалительные изменения",icon:["#97dcd9","M4 4Q1 12 5 20M20 4Q23 12 19 20M8 5C16 9 6 12 15 19M15 5L12 8"],
  normal:[landmarks["overview-joints-668"]],
  items:[examples["arthritis-atlas:effusion"],examples["arthritis-atlas:synovitis"],examples["arthritis-atlas:osteitis"],examples["arthritis-atlas:erosion"],examples["arthritis-atlas:ra"]]},
 {key:"cyst",title:"Ганглии",head:"Ганглии и внутрикостные кисты",icon:["#ffa5a1","M14 12a6 6 0 1 0 0 1ZM15 4a4 4 0 1 1 3 7M15 14a3 3 0 1 1-1 5"],
  normal:[landmarks["radiocarpal-dorsal"]],
  items:[examples["mass-atlas:dorsal"],examples["mass-atlas:volar"],examples["mass-atlas:intraosseous"],examples["mass-atlas:guyon"]]},
 {key:"post",title:"После операции",icon:["#76e1d3","M3 12H21M6 9L9 15M11 9L14 15M16 9L19 15"],
  normal:[landmarks["median-inlet"],landmarks["tfcc"]],
  items:[examples["mass-atlas:post-release"],examples["mass-atlas:post-tfcc"],examples["mass-atlas:post-sl"]]}
];
export function wristHome(host){
 mountQuickAccess(host,{routes:findingRoutes,area:'wrist',groups:findings});
}

// Match stable destinations, independent of gallery order.
const findingRoutes={
 disc:[
  ["Прикрепление и карман","wrist-tfcc-normal.html#disc","wrist-clinical.html?quickPhoto=recess#recess"],
  ["Центральный или краевой дефект","wrist-clinical.html?quickPhoto=borstel-11#central","wrist-clinical.html?quickPhoto=radial-avulsion#palmer-1d"],
  ["Износ и перфорация","wrist-clinical.html?quickPhoto=impaction-wear#palmer-2b","wrist-clinical.html?quickPhoto=mixed-disc#palmer-2c","wrist-clinical.html?quickPhoto=borstel-14#palmer-2d"]
 ],
 side:[
  ["Где повреждён ТФХК","wrist-clinical.html?quickPhoto=nevalainen-1a#ulnar-attachment","wrist-clinical.html?quickPhoto=complete-ulnar#fovea","wrist-clinical.html?quickPhoto=styloid#styloid","wrist-clinical.html?quickPhoto=borstel-13#palmer-1c"],
  ["Щель или подвывих сухожилия","wrist-clinical.html?quickPhoto=split#split","wrist-tendon-atlas.html#ecu-subsheath"],
  ["Изменения костей","wrist-cartilage-atlas.html#ulnar-impaction"]
 ],
 joint:[
  ["Положение головки","wrist-druj.html#position","wrist-druj.html#dorsal"],
  ["Дефект ТФХК","wrist-druj.html#tfcc"],
  ["Сухожилие и влагалище","wrist-druj.html#ecu","wrist-druj.html#synovitis"]
 ],
 cross:[
  ["Ладьевидно-полулунная","wrist-interosseous.html#sl-dorsal","wrist-interosseous.html#sl-complete"],
  ["Полулунно-трёхгранная","wrist-interosseous.html#lt-volar","wrist-interosseous.html#lt-tear"],
  ["Тыльная межзапястная и локтево-трёхгранная","wrist-instability.html#dorsal-ic","wrist-instability.html#ulnocarpal"]
 ],
 tilt:[
  ["Измерить углы","wrist-instability.html#angles","wrist-instability.html#disi"],
  ["Межкостные связки","wrist-interosseous.html#sl-complete","wrist-interosseous.html#lt-tear"],
  ["Артроз и коллапс","wrist-cartilage-atlas.html#slac","wrist-cartilage-atlas.html#snac"]
 ],
 tendon:[
  ["Утолщение и жидкость","wrist-tendon-atlas.html#de-quervain","wrist-tendon-atlas.html#intersection-proximal","wrist-tendon-atlas.html#intersection-distal"],
  ["Перерыв или расщепление","wrist-tendon-atlas.html#epl-rupture","wrist-tendon-atlas.html#ecu-split"],
  ["Смещение сухожилия","wrist-tendon-atlas.html#ecu-subsheath","wrist-tendon-atlas.html#ecu-position"]
 ],
 nerve:[
  ["Срединный нерв","wrist-nerve-atlas.html#carpal-tunnel","wrist-nerve-atlas.html#median-measure"],
  ["Канал Гийона","wrist-nerve-atlas.html#guyon-normal","wrist-nerve-atlas.html#guyon-zone2"],
  ["Денервация мышц","wrist-nerve-atlas.html#thenar-fat","wrist-nerve-atlas.html#ulnar-denervation"]
 ],
 bone:[
  ["Линия или отрыв","wrist-bone-atlas.html#occult-scaphoid","wrist-bone-atlas.html#triquetral","wrist-bone-atlas.html#hamate-hook"],
  ["Несращение","wrist-bone-atlas.html#nonunion"],
  ["Усиление фрагмента","wrist-bone-atlas.html#viable","wrist-bone-atlas.html#partial","wrist-bone-atlas.html#avascular"]
 ],
 edema:[
  ["Отёк и линия перелома","wrist-bone-atlas.html#occult-scaphoid","wrist-arthritis-atlas.html#osteitis"],
  ["Субхондральные изменения","wrist-bone-atlas.html#impaction","wrist-cartilage-atlas.html#geodes"],
  ["Низкий сигнал на T1","wrist-bone-atlas.html#kienbock"]
 ],
 cartilage:[
  ["С локтевой стороны","wrist-cartilage-atlas.html#ulnar-impaction"],
  ["Коллапс запястья","wrist-cartilage-atlas.html#slac","wrist-cartilage-atlas.html#snac"],
  ["Субхондральные кисты","wrist-cartilage-atlas.html#geodes"]
 ],
 synovia:[
  ["Выпот или синовит","wrist-arthritis-atlas.html#effusion","wrist-arthritis-atlas.html#synovitis"],
  ["Отёк и эрозии","wrist-arthritis-atlas.html#osteitis","wrist-arthritis-atlas.html#erosion"],
  ["Оценка в динамике","wrist-arthritis-atlas.html#ra"]
 ],
 cyst:[
  ["Тыл или ладонь","wrist-mass-atlas.html#dorsal","wrist-mass-atlas.html#volar"],
  ["Внутри кости","wrist-mass-atlas.html#intraosseous"],
  ["В канале Гийона","wrist-mass-atlas.html#guyon"]
 ],
 post:[
  ["Карпальный канал","wrist-mass-atlas.html#post-release"],
  ["Диск ТФХК","wrist-mass-atlas.html#post-tfcc"],
  ["Межкостные интервалы","wrist-mass-atlas.html#post-sl"]
 ]
};
