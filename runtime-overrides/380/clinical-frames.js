import './webview421.js';
import {frameZoom} from './frame-zoom421.js';
// Source dimensions, individual [x,y,width,height] in source pixels and optional captions.
const layouts={
 "ac314/bomfim-oa-original.jpg":[723,917,[[0,0,362,284],[362,0,361,284],[0,284,362,303],[362,284,361,303],[152,587,397,330]]],
 "ac315/white-fig1-original.jpg":[750,382,[[0,0,374,382],[374,0,376,382]],[]],
 "ac317/white-fig2.jpg":[750,801,[[0,0,375,388],[375,0,375,388],[0,388,375,413],[375,388,375,413]],[]],
 "ac317/white-fig3.jpg":[700,293,[[0,0,232,293],[232,0,235,293],[467,0,233,293]],[]],
 "atlas422/p0.jpg":[497,1144,[[0,0,497,569],[0,569,497,575]],["Первая постконтрастная T1 FS","MIP субтракции"]],
 "atlas422/p1.jpg":[497,1144,[[0,0,497,572],[0,572,497,572]],["Первая постконтрастная T1 FS","MIP субтракции"]],
 "atlas422/p2.jpg":[497,1144,[[0,0,497,571],[0,571,497,573]],["Первая постконтрастная T1 FS","MIP субтракции"]],
 "atlas422/p3.jpg":[497,1144,[[0,0,497,578],[0,578,497,566]],["Первая постконтрастная T1 FS","MIP субтракции"]],
 "elbow-nerves-synovium/accessory-compression.jpg":[1463,1227,[[0,0,878,614],[0,614,878,613],[878,0,585,1227]]],
 "elbow-nerves-synovium/pronator.jpg":[1949,888,[[0,0,484,888],[484,0,564,888],[1048,0,901,888]],[]],
 "elbow-nerves-synovium/tgct.jpg":[756,503,[[0,0,242,252],[242,0,257,252],[499,0,257,252],[125,252,253,251],[378,252,257,251]]],
 "elbow-review/med20.jpg":[685,371,[[0,0,247,186],[0,186,247,185],[247,0,219,371],[466,0,219,371]]],
 "elbow-review/oa.jpg":[700,614,[[0,0,350,307],[350,0,350,307],[161,307,385,307]]],
 "elbow-review/ucl14.jpg":[685,450,[[0,0,340,450],[340,0,345,450]],[]],
 "elbow-review/valg6.jpg":[685,260,[[0,0,342,260],[342,0,343,260]],[]],
 "elbow-tendons/olecranon-bursa.jpg":[1695,551,[[0,0,904,551],[904,0,791,551]],[]],
 "elbow-trauma/anteromedial-coronoid.jpg":[1471,1102,[[0,0,736,1102],[736,0,735,1102]],[]],
 "elbow-trauma/capitellar-ocd.jpg":[1501,874,[[0,0,750,874],[750,0,751,874]],[]],
 "elbow-trauma/panner.jpg":[606,353,[[0,0,230,353],[230,0,376,353]],[]],
 "epilepsy311/EPI4-8-113-g001.jpg":[709,383,[[0,0,354,383],[354,0,355,383]],[]],
 "epilepsy311/JCIS-12-3-g006.jpg":[674,259,[[0,0,225,259],[225,0,224,259],[449,0,225,259]],[]],
 "epilepsy311/JCIS-12-3-g022.jpg":[674,348,[[0,0,337,348],[337,0,337,348]],[]],
 "epilepsy311/amjcaserep-25-e942715-g003.jpg":[780,552,[[0,0,260,276],[260,0,260,276],[520,0,260,276],[0,276,260,276],[260,276,260,276],[520,276,260,276]],[]],
 "epilepsy311/fnana-09-00160-g0002.jpg":[708,612,[[0,0,254,138],[254,0,226,138],[480,0,228,138],[0,138,254,118],[254,138,226,118],[480,138,228,118],[0,256,254,119],[480,256,228,119],[0,375,254,119],[254,375,226,119],[480,375,228,119],[0,494,254,118],[254,494,226,118],[480,494,228,118]],[]],
 "neurofibromatosis/plexiform-neurofibroma.jpg":[714,499,[[0,0,357,250],[357,0,357,250],[0,250,357,249],[357,250,357,249]],[]],
 "neurofibromatosis/spinal-schwannoma.jpg":[726,481,[[0,0,410,481],[410,0,316,481]],[]],
 "neurofibromatosis/typical-fasi.jpg":[1500,1245,[[0,0,500,622],[500,0,500,622],[1000,0,500,622],[0,622,500,623],[500,622,500,623],[1000,622,500,623]],[]],
 "nvc310/saman-fig8-original.jpg":[3248,1187,[[0,0,1624,1187],[1624,0,1624,1187]],[]],
 "shoulder381/latarjet-3-6.jpg":[709,174,[[0,0,176,174],[176,0,178,174],[354,0,180,174],[534,0,175,174]],[]],
 "shoulder381/retear-muscles.jpg":[960,312,[[0,0,326,312],[326,0,365,312],[691,0,269,312]],[]],
 "wrist-comparisons/borstel-fig13.jpg":[1668,555,[[0,0,554,555],[554,0,564,555],[1118,0,550,555]],["A · PD","B · PD FS","C · 3D PD FS"]],
 "wrist-comparisons/borstel-fig14.jpg":[1844,612,[[0,0,614,612],[614,0,618,612],[1232,0,612,612]],["A","B","C"]],
 "wrist-comparisons/carpal-cartilage.jpg":[1541,851,[[0,0,890,851],[890,0,651,851]],[]],
 "wrist-comparisons/carpal-erosions.webp":[880,386,[[0,0,310,386],[310,0,298,386],[608,0,272,386]],[]],
 "wrist-comparisons/de-quervain-septum.jpg":[800,600,[[0,0,400,282],[400,0,400,282],[0,282,400,318]],[]],
 "wrist-comparisons/degenerative-impaction.webp":[822,271,[[0,0,274,271],[274,0,275,271],[549,0,273,271]],[]],
 "wrist-comparisons/dorsal-ganglion.webp":[1200,448,[[0,0,312,448],[312,0,576,224],[312,224,576,224],[888,0,312,448]]],
 "wrist-comparisons/ecu-pose.jpg":[946,1364,[[0,0,946,682],[0,682,946,682]],[]],
 "wrist-comparisons/ecu-split.webp":[609,305,[[0,0,306,305],[306,0,303,305]],[]],
 "wrist-comparisons/effusion-synovitis.webp":[1002,1114,[[0,0,1002,618],[0,618,1002,496]],[]],
 "wrist-comparisons/hamate.webp":[1400,380,[[0,0,472,380],[472,0,494,380],[966,0,434,380]],[]],
 "wrist-comparisons/lt-disruption.jpeg":[1996,1144,[[0,0,1018,1144],[1018,0,978,1144]],[]],
 "wrist-comparisons/lunate-ganglia.webp":[1250,802,[[0,0,312,401],[312,0,313,401],[625,0,313,401],[938,0,312,401],[0,401,312,401],[312,401,313,401]],[]],
 "wrist-comparisons/median-compression.jpg":[2683,2095,[[0,0,1342,1104],[1342,0,1341,1104],[0,1104,1342,991],[1342,1104,1341,991]],[]],
 "wrist-comparisons/radiocarpal-synovitis.webp":[950,680,[[0,0,480,680],[480,0,470,680]],[]],
 "wrist-comparisons/reghunath-fig6.jpg":[933,621,[[0,0,311,310],[311,0,311,310],[622,0,311,310],[0,310,311,311],[311,310,311,311],[622,310,311,311]],[]],
 "wrist-comparisons/scaphoid-viability.webp":[1200,446,[[0,0,384,446],[384,0,408,446],[792,0,408,446]],[]],
 "wrist-comparisons/thenar-denervation.webp":[1034,363,[[0,0,517,363],[517,0,517,363]],[]],
 "wrist-comparisons/ulnar-denervation.webp":[517,673,[[0,0,517,336],[0,336,517,337]],[]],
 "wrist-comparisons/volar-ganglion.jpeg":[651,323,[[0,0,324,323],[324,0,327,323]],[]],
 "wrist-comparisons/volar-tilt-radiographs.jpeg":[852,385,[[0,0,358,385],[358,0,494,385]],[]],
 "wrist-comparisons/wrist-slac.webp":[1200,539,[[0,0,300,270],[300,0,300,270],[600,0,300,270],[900,0,300,270],[0,270,300,269],[300,270,300,269],[600,270,300,269],[900,270,300,269]],[]],
 "wrist-comparisons/wrist-snac.webp":[1200,393,[[0,0,392,393],[392,0,406,393],[798,0,402,393]],[]],
 "abd79/27.png":[685,280,[[0,0,342,280],[342,0,343,280]],["КТ · COR · тромб в верхней брыжеечной артерии","КТ · AX · проследите просвет артерии по стрелке"]],
 "abd79/49.png":[685,612,[[0,0,331,276],[331,0,354,276],[0,276,331,336],[331,276,354,172],[331,448,354,164]],["УЗИ · утрата слоистости стенки, наконечники стрелок","ЦДК · усиленный кровоток в стенке и прилежащей клетчатке","COR T2 · утолщение терминального отдела подвздошной кишки","AX T2 FS · длинная стрелка — отёк стенки, короткая — изменения клетчатки","AX DWI b600 · высокий сигнал стенки, стрелками отмечены лимфоузлы"]],
 "abd79/57.png":[685,235,[[0,0,337,235],[337,0,348,235]],["КТ · оранжевая стрелка указывает на тромб в верхней брыжеечной вене","КТ · стенка восходящей кишки утолщена, виден асцит"]],
 "abd79/66.png":[685,234,[[0,0,237,112],[237,0,236,112],[473,0,212,112],[0,112,237,122],[237,112,154,122],[391,112,145,122],[536,112,149,122]],["AX T2 · петли тонкой кишки и сигмовидная кишка стянуты к центру","AX T2 FS · отёк стенок и окружающей клетчатки","КТ с КУ · за сутки до МР-энтерографии","AX T1 + КУ · слоистое усиление подвздошной и сигмовидной кишки","КТ · пунктиром отмечено сужение подвздошной кишки","УЗИ · через неделю, отдельный участок воспаления с утратой слоистости","ЦДК · усиление кровотока в том же участке"]],
 "abd79/73.png":[685,177,[[0,0,222,177],[222,0,229,177],[451,0,234,177]],["УЗИ · расширенные петли с жидкостью","КТ с КУ · зона перехода, первый срез","КТ с КУ · зона перехода, соседний срез"]],
 "abd79/75.png":[685,553,[[0,0,333,308],[333,0,352,308],[0,308,333,245],[333,308,352,245]],["COR T2 · наконечники отмечают стриктуры, звёздочки — энтеролиты","КТ · через два месяца, свободный газ","КТ · энтеролит в расширенной петле","КТ · пунктирная стрелка — стриктура в малом тазу"]],
 "abd79/77.png":[685,392,[[0,0,177,392],[177,0,168,392],[345,0,170,392],[515,0,170,392]],["ПЭТ · обзор","КТ · корональная реконструкция","DWI · оцените брыжейку и серозу тонкой кишки","COR T2 · сопоставьте изменения с DWI"]],
 "ankle-console/ligaments-7.jpg":[750,425,[[0,0,228,425],[228,0,236,425],[464,0,286,425]]],
 "ankle-console/ligaments-9.jpg":[750,1460,[[0,0,386,486],[386,0,364,486],[0,486,386,482],[386,486,364,482],[0,968,386,492],[386,968,364,492]]],
 "breast-birads/follow-up-1.webp":[750,198,[[0,0,375,198],[375,0,375,198]]],
 "breast-birads/follow-up-control.png":[750,194,[[0,0,365,194],[365,0,385,194]]],
 "chondral326/tomo2024-4-pdf.jpeg":[1646,454,[[0,0,409,454],[409,0,409,454],[818,0,409,454],[1227,0,419,454]]],
 "elbow-tendons/biceps-full.jpg":[798,1120,[[120,0,560,559],[120,570,560,550]],["SAG T2 · дистальное сухожилие бицепса и гематома","AX T2 · стрелкой отмечен апоневроз бицепса"]],
 "endo-stage5/nerve5.jpg":[1600,423,[[0,0,514,423],[542,0,516,423],[1084,0,516,423]],["AX T2 · круг — правый седалищный нерв, стрелка — левый для сравнения","AX T1 FS · пунктирная стрелка — геморрагические микрокисты","AX T2 · чёрная стрелка — жировая атрофия правой внутренней запирательной мышцы"]],
 "endo-stage5/nerve6.jpg":[1350,1107,[[0,0,662,538],[690,0,660,538],[0,568,662,539],[690,568,660,539]],["AX T2 · крупный инфильтрат","COR T2 · седалищная вырезка","AX T2 FS · отёк ягодичных мышц","AX T1 FS · сопутствующие яичниковые очаги"]],
 "endometriosis-cases/figure-09.png":[2485,1084,[[0,0,1040,1084],[1040,0,1445,1084]]],
 "evidence21/ain.jpg":[1080,479,[[0,0,540,479],[540,0,540,479]],["AX PD FS · стрелка — отёк квадратного пронатора","AX PD · оцените уменьшение объёма квадратного пронатора"]],
 "evidence21/alt-leg.jpg":[707,684,[[0,0,350,684],[350,0,357,684]],["COR T1 · нежировой компонент в образовании бедра","COR T1 FS + КУ · усиление тканевого компонента"]],
 "evidence21/glute.jpg":[1080,592,[[0,0,540,592],[540,0,540,592]],["AX T1 FS · подавление сигнала жира","AX T2 · границы внутримышечной липомы"]],
 "evidence21/ham.jpg":[678,1150,[[0,0,332,311],[345,0,333,311],[0,322,332,302],[345,322,333,302],[0,636,332,514],[345,636,333,514]],["AX PD FS · субтотальный отрыв сухожилия полуперепончатой мышцы","AX PD FS · сохранённый медиальный пучок","AX PD FS · ретрагированная утолщённая культя","AX PD FS · удлинение средней части сухожилия","Уровни четырёх аксиальных срезов и волнистый ход сухожилия","Стрелка — культя, звёздочка — сохранённая часть прикрепления"]],
 "evidence21/hyper.jpg":[1080,473,[[0,0,540,473],[540,0,540,473]],["AX T2 FS · сохранённые перегородки, звёздочка — киста","AX T1 FS + КУ · симметрия, глубокая линия усиления сохранена"]],
 "evidence21/morel.jpg":[1080,685,[[0,0,498,685],[529,0,551,685]],["COR T1 · скопление между подкожной клетчаткой и широкой фасцией","AX T2 · звёздочка — жировая долька в скоплении"]],
 "evidence21/npc.jpg":[1080,473,[[0,0,540,473],[540,0,540,473]],["AX T2 FS · асимметрия и утрата перегородок","AX T1 FS + КУ · стрелки — слева прерывается глубокая линия усиления"]],
 "evidence21/obt.jpg":[1080,1027,[[0,0,543,527],[543,0,537,502],[0,527,543,500],[543,502,537,525]],["AX T1 · оцените распространение образования к запирательному каналу","AX PD FS · красный круг — внутрикостный компонент","AX PD FS · жёлтый круг — денервационный отёк мышц","КТ · синий круг — хондроидная минерализация"]],
 "evidence21/pin.jpg":[1062,536,[[0,0,550,536],[556,0,506,536]],["AX PD FS · белая стрелка — задний межкостный нерв, жёлтые — разгибатели","AX PD FS · дистальнее компрессии, изменения разгибателей"]],
 "evidence21/tongue.jpg":[927,1150,[[0,0,459,571],[468,0,459,571],[0,579,459,571],[468,579,459,571]],["T2 · схема измерения глубины инвазии","ИКД · белая звёздочка — опухоль, чёрная — отёк","e-THRIVE · чёрная стрелка — граница опухоли","T1 + КУ · высокий сигнал опухоли и перифокального отёка"]],
 "evidence21/v2.jpg":[1080,1028,[[0,0,540,514],[540,0,540,514],[0,514,540,514],[540,514,540,514]],["AX T1 FS + КУ · звёздочка — опухоль слева в кармане Розенмюллера","AX T1 FS + КУ · левый видиев канал и крылонёбная ямка","AX T1 FS + КУ · расширение и усиление в области левого круглого отверстия","COR T1 · чёрный наконечник — круглое отверстие, белый — видиев канал"]],
 "female-clinical/anterior.webp":[1200,550,[[0,0,600,550],[600,0,600,550]]],
 "female-clinical/bartholin.jpg":[1721,1154,[[0,0,593,590],[593,0,576,590],[1169,0,552,590],[0,590,593,564],[593,590,576,564]]],
 "female-clinical/bicornuate.webp":[1200,851,[[356,367,684,445],[0,0,1200,345]]],
 "female-clinical/contraction.png":[609,304,[[0,0,308,304],[308,0,301,304]]],
 "female-clinical/degeneration.jpg":[606,343,[[0,0,315,343],[315,0,291,343]]],
 "female-clinical/diverticulum.jpg":[1753,556,[[0,0,626,556],[626,0,619,556],[1245,0,508,556]]],
 "female-clinical/edema.webp":[1200,408,[[0,0,392,408],[392,0,400,408],[792,0,408,408]]],
 "female-clinical/fibrosis.webp":[960,1280,[[0,0,477,326],[477,0,483,326],[0,326,477,320],[477,326,483,320],[0,646,477,320],[477,646,483,320],[0,966,477,314],[477,966,483,314]]],
 "female-clinical/gartner.jpg":[1453,1578,[[0,0,798,798],[798,0,655,798],[0,798,798,780],[798,798,655,780]]],
 "female-clinical/inclusion.jpg":[1558,1553,[[0,0,744,828],[744,0,814,828],[0,828,744,725],[744,828,814,725]]],
 "female-clinical/mrkh.webp":[1200,1385,[[20,490,461,421],[481,490,465,421],[20,911,461,422],[481,911,465,422],[0,0,1200,380]]],
 "female-clinical/nabothian.jpg":[715,403,[[0,0,325,403],[325,0,195,205],[520,0,195,205],[325,205,195,198],[520,205,195,198]]],
 "female-clinical/obstruction.webp":[1200,1237,[[0,914,378,323],[378,914,377,323],[755,914,382,323],[0,0,1200,820]]],
 "female-clinical/posterior.webp":[1200,607,[[0,0,600,607],[600,0,600,607]]],
 "female-clinical/recurrence.webp":[1350,1012,[[0,0,643,1012],[643,0,707,500],[643,500,707,512]]],
 "female-clinical/residual.webp":[1280,1158,[[0,0,601,578],[601,0,679,578],[0,578,601,580],[601,578,679,580]]],
 "female-clinical/septate.webp":[1200,1178,[[0,430,300,277],[300,430,300,277],[600,430,297,277],[897,430,303,277],[0,805,399,373],[0,0,1200,406]]],
 "female-clinical/skene.jpg":[1518,1591,[[0,0,801,784],[801,0,717,784],[0,784,801,807],[801,784,717,807]]],
 "hepple276/rungprai-2.jpg":[600,378,[[0,0,200,189],[200,0,200,189],[400,0,200,189],[0,189,200,189],[200,189,200,189],[400,189,200,189]]],
 "hip275/kumar-1.jpg":[786,988,[[0,602,369,386],[369,602,417,386]],["SAG oblique PD без FS","COR PD без FS"]],
 "hip275/kumar-10.jpg":[786,747,[[0,0,395,385],[395,0,391,365],[0,385,395,362],[395,365,391,382]],["AX T1","AX PD FS","AX PD FS","AX КТ"]],
 "hip275/mak-21.jpg":[693,262,[[0,0,340,262],[363,0,330,262]],["AX oblique T1 FS · МР-артрография","AX oblique T1 FS · МР-артрография"]],
 "hip275/mak-27.jpg":[701,285,[[0,0,340,285],[361,0,340,285]],["COR T1","COR STIR"]],
 "hip275/mak-28.jpg":[714,230,[[0,0,305,230],[305,0,409,230]],["COR PD FS","AX PD FS"]],
 "hip275/mak-29.jpg":[779,188,[[0,0,283,188],[287,0,282,188],[572,0,207,188]],["COR T1","COR STIR","SAG GRE"]],
 "hip275/mak-6.jpg":[685,292,[[0,0,331,292],[355,0,330,292]],["COR T1","COR STIR"]],
 "hip275/mak-7.jpg":[682,260,[[0,0,330,260],[352,0,330,260]],["COR T1","COR STIR"]],
 "hip275/mak-8.jpg":[681,334,[[0,0,330,334],[351,0,330,334]],["COR T1","COR STIR"]],
 "hip6/add.jpg":[771,287,[[0,0,440,287],[444,0,327,287]]],
 "hip6/lfc.jpg":[788,297,[[0,0,387,297],[402,0,386,297]]],
 "hip6/min.jpg":[750,367,[[0,0,375,367],[375,0,375,367]]],
 "hip6/obt.jpg":[653,327,[[0,0,321,327],[360,0,293,327]]],
 "hip6/post.jpg":[700,355,[[0,0,253,177],[0,177,253,178],[253,0,265,177],[253,177,265,178],[518,0,182,177],[518,177,182,178]],["COR STIR · изогнутая стрелка — остеолиз впадины","AX STIR · наконечники стрелок — гематома","AX T2 · перелом с распространением на крыло подвздошной кости","AX T2 · сопоставьте линию перелома и гематому","КТ COR · дефект кортикального слоя и остеолиз","КТ AX · прямая стрелка — перелом, изогнутая — остеолиз"]],
 "liver-mri/hemangioma-t2.jpg":[600,473,[[0,0,292,280],[296,0,304,280],[0,283,292,190],[296,283,304,190]]],
 "myoma-stage7/esur3.jpg":[746,537,[[0,0,254,186],[254,0,250,186],[504,0,242,186],[0,186,254,145],[254,186,250,145],[504,186,242,145],[0,331,254,206],[254,331,250,206],[504,331,242,206]]],
 "myoma-stage7/esur4.jpg":[746,217,[[0,0,244,217],[244,0,231,217],[475,0,271,217]]],
 "myoma-stage7/umd-fig5.png":[1655,1322,[[159,2,410,365],[608,2,414,365],[1058,2,413,365],[180,452,412,366],[631,452,411,366],[1081,452,367,366],[1,900,414,367],[448,900,363,366],[845,900,365,366],[1243,900,411,366]],["FIGO 0","FIGO 1","FIGO 2","FIGO 3","FIGO 4","FIGO 5","FIGO 6","FIGO 7","FIGO 8","FIGO 2–5"]],
 "neurofibromatosis/optic-glioma.jpg":[1500,567,[[0,0,500,567],[500,0,500,567],[1000,0,500,567]]],
 "neurofibromatosis/sphenoid-dysplasia.jpg":[1500,900,[[0,0,410,450],[410,0,403,450],[0,450,410,450],[410,450,403,450],[813,0,687,900]]],
 "neurofibromatosis/vestibular-bilateral.jpg":[643,251,[[0,0,215,251],[215,0,215,251],[430,0,213,251]]],
 "nvc310/v-contact-fig1.png":[1010,363,[[0,0,475,363],[475,0,535,363]]],
 "optic-cases/mog.jpg":[2892,2164,[[0,0,1446,1074],[1446,0,1446,1074],[0,1142,1446,1022],[1446,1142,1446,1022]]],
 "optic-cases/neuritis.png":[813,615,[[0,0,270,275],[270,0,272,275],[542,0,271,275],[0,275,270,340],[270,275,272,340],[542,275,271,340]]],
 "orbit-tumor-cases/malt.png":[642,344,[[0,0,331,174],[331,0,311,174],[0,174,331,170],[331,174,311,170]]],
 "orbit-tumor-cases/schwannoma.jpg":[630,344,[[0,0,315,168],[315,0,315,168],[151,168,315,176]]],
 "orbit-vascular-cases/cvm.jpg":[969,1436,[[0,0,476,476],[492,0,477,476],[0,480,476,476],[492,480,477,476],[0,961,476,475],[492,961,477,475]]],
 "ovary-stage4/elged2.jpg":[1500,1007,[[0,0,497,505],[497,0,504,505],[1001,0,499,505],[0,505,497,502],[497,505,504,502],[1001,505,499,502]]],
 "pancreas-mri/pdac-head.jpg":[1593,1070,[[0,0,792,528],[803,0,790,528],[0,541,792,529],[803,541,790,529]]],
 "pelvis-clinical/adt-response.jpg":[756,814,[[0,0,250,395],[250,0,251,395],[501,0,255,395],[0,395,250,419],[250,395,251,419],[501,395,255,419]]],
 "pelvis-clinical/bph-a.jpg":[759,1206,[[0,0,602,403],[602,0,157,403],[0,403,602,398],[602,403,157,398],[0,801,602,405],[602,801,157,405]]],
 "pelvis-clinical/epe-esur.jpg":[666,990,[[0,0,333,325],[333,0,333,325],[0,325,333,327],[333,325,333,327],[0,652,333,338],[333,652,333,338]]],
 "pelvis-clinical/epe-grades.jpg":[699,626,[[0,0,355,315],[355,0,344,315],[0,315,355,311],[355,315,344,311]]],
 "pelvis-clinical/prostatitis-focal-a.jpg":[764,408,[[0,0,386,408],[386,0,378,408]]],
 "pelvis-clinical/prostatitis-focal-b.jpg":[760,786,[[0,0,381,394],[381,0,379,394],[0,394,381,392],[381,394,379,392]]],
 "pelvis-clinical/prostatitis.jpg":[715,745,[[0,0,369,375],[369,0,346,375],[0,375,369,370],[369,375,346,370]]],
 "pelvis-clinical/pz-cancer.jpg":[742,379,[[0,0,275,190],[275,0,280,190],[0,190,275,189],[275,190,280,189],[555,0,187,190]],["T2","ADC","DWI b1500","DWI b2000","Гистология"]],
 "pelvis-clinical/rp-dce.jpg":[672,407,[[0,0,224,205],[224,0,224,205],[448,0,224,205],[0,205,224,202],[224,205,224,202],[448,205,224,202]]],
 "pelvis-clinical/rp-recurrence.jpg":[787,517,[[0,0,396,261],[396,0,391,261],[0,261,396,256],[396,261,391,256]]],
 "pelvis-clinical/rp-scar.jpg":[738,484,[[0,0,389,247],[389,0,349,247],[0,247,389,237],[389,247,349,237]]],
 "pelvis-clinical/rt-after.jpg":[800,193,[[0,0,200,193],[200,0,200,193],[400,0,200,193],[600,0,200,193]]],
 "pelvis-clinical/rt-before.jpg":[800,195,[[0,0,200,195],[200,0,200,195],[400,0,200,195],[600,0,200,195]]],
 "pelvis-clinical/rt-recurrence.jpg":[673,406,[[0,0,224,205],[224,0,224,205],[448,0,225,205],[0,205,224,201],[224,205,224,201],[448,205,225,201]]],
 "pelvis-clinical/svi-hemorrhage.jpg":[728,274,[[0,0,353,274],[353,0,375,274]]],
 "pelvis-clinical/svi.jpg":[675,360,[[0,0,341,360],[341,0,334,360]]],
 "pelvis-clinical/tz-a.jpg":[760,788,[[0,0,383,396],[383,0,377,396],[0,396,383,392],[383,396,377,392]]],
 "pelvis-clinical/urethral-abscess.jpg":[609,917,[[0,0,349,298],[349,0,260,298],[0,298,349,312],[349,298,260,312],[0,610,349,307],[349,610,260,307]]],
 "pelvis-clinical/urethral-anastomosis.jpg":[729,211,[[0,0,185,211],[185,0,141,211],[326,0,159,211],[485,0,244,211]]],
 "pelvis-clinical/urethral-stricture.jpg":[708,600,[[0,0,260,345],[260,0,272,345],[532,0,176,345],[0,345,708,255]]],
 "pelvis-clinical/urethral-trauma.jpg":[744,743,[[0,0,368,370],[368,0,376,370],[0,370,368,373],[368,370,376,373]]],
 "perianal-cases/aly-1.jpg":[1770,1297,[[0,0,592,660],[592,0,580,660],[1172,0,598,660],[584,660,610,637]]],
 "perianal-cases/aly-2.jpg":[1770,647,[[0,0,590,647],[590,0,590,647],[1180,0,590,647]]],
 "rectal-cases/anatomy-01.jpg":[1593,527,[[0,0,796,527],[796,0,797,527]]],
 "rectal-cases/staging-13.png":[1418,641,[[0,0,709,641],[709,0,709,641]]],
 "renal-adrenal-mri/renal-cyst.jpg":[778,317,[[0,0,260,317],[260,0,260,317],[520,0,258,317]]],
 "renal-adrenal-mri/renal-subtraction.jpg":[771,678,[[0,0,366,331],[376,0,395,331],[0,340,366,338],[376,340,395,338]]],
 "retroperitoneum-imaging/dedifferentiated.jpg":[754,383,[[0,0,377,383],[377,0,377,383]]],
 "retroperitoneum-imaging/fibrosis-mr.jpg":[750,369,[[0,0,366,369],[381,0,369,369]]],
 "shoulder-inflammation/biceps.jpg":[691,178,[[0,0,265,178],[265,0,210,178],[475,0,216,178]]],
 "shoulder-inflammation/effusion-original.webp":[1497,1521,[[0,0,505,504],[505,0,495,504],[1000,0,497,504],[0,504,505,506],[505,504,495,506],[1000,504,497,506],[0,1010,505,511],[505,1010,495,511],[1000,1010,497,511]]],
 "shoulder-inflammation/gr1.jpg":[790,250,[[0,0,263,250],[263,0,267,250],[530,0,260,250]]],
 "shoulder-inflammation/gr4.jpg":[790,228,[[0,0,260,228],[260,0,260,228],[520,0,270,228]]],
 "shoulder-inflammation/gr6.jpg":[790,250,[[0,0,263,250],[263,0,267,250],[530,0,260,250]]],
 "shoulder-inflammation/staging-original.jpg":[539,538,[[0,0,270,265],[270,0,269,265],[0,265,270,273],[270,265,269,273]]],
 "shoulder-stage9/sugaya-i-v.png":[969,473,[[0,0,478,473],[478,0,491,473]]],
 "shoulder380/infraspinatus.jpg":[763,346,[[0,0,366,346],[396,0,367,346]]],
 "shoulder380/magic-angle.jpg":[771,427,[[0,0,372,427],[372,0,399,427]]],
 "shoulder380/track-ct.jpg":[800,408,[[0,0,410,408],[410,0,390,408]]],
 "shoulder380/track-mr.jpg":[800,406,[[0,0,412,406],[412,0,388,406]]],
 "shoulder381/ac-distance.jpg":[728,384,[[0,0,728,195],[0,195,728,189]]],
 "shoulder381/ac-osteolysis-arthritis.jpg":[676,458,[[0,0,225,230],[225,0,226,230],[451,0,225,230],[0,230,225,228],[225,230,226,228],[451,230,225,228]]],
 "shoulder381/ac-osteolysis-rx-mr.jpg":[749,344,[[0,0,402,344],[402,0,347,344]]],
 "shoulder381/intact-signal.jpg":[795,325,[[0,0,398,325],[398,0,397,325]]],
 "shoulder381/intact-timing.jpg":[795,707,[[0,0,398,352],[398,0,397,352],[0,352,398,355],[398,352,397,355]]],
 "shoulder381/retear-two-planes.jpg":[650,294,[[0,0,330,294],[330,0,320,294]]],
 "spine246/infection-1.png":[3196,1127,[[0,0,1040,1127],[1040,0,1080,1127],[2120,0,1076,1127]]],
 "spine246/infection-5.png":[2232,2048,[[0,0,1122,2048],[1167,0,1065,2048]]],
 "spine6/11.jpg":[609,259,[[0,0,196,259],[206,0,196,259],[412,0,197,259]]],
 "spine6/12.jpg":[519,336,[[0,0,255,336],[264,0,255,336]]],
 "spine6/13.jpg":[706,260,[[0,0,229,260],[239,0,229,260],[476,0,230,260]]],
 "spine6/14.jpg":[608,259,[[0,0,196,259],[206,0,196,259],[412,0,196,259]]],
 "spine6/17.jpg":[546,227,[[0,0,182,131],[182,0,182,131],[364,0,182,131],[0,131,91,96],[91,131,91,96],[182,131,91,96],[273,131,91,96],[364,131,91,96],[455,131,91,96]]],
 "spine6/26.jpg":[610,229,[[0,0,228,229],[265,0,167,229],[442,0,168,229]]],
 "spine6/31.jpg":[608,255,[[0,0,192,255],[207,0,194,255],[414,0,194,255]]],
 "spine6/8.jpg":[707,484,[[0,0,231,246],[231,0,243,246],[474,0,233,246],[0,246,231,238],[231,246,243,238],[474,246,233,238]]],
 "spine6/count.jpg":[394,404,[[0,0,108,404],[116,0,101,404],[224,0,170,404]]],
 "spine6/op1.jpg":[609,554,[[0,0,300,280],[300,0,309,280],[0,284,300,270],[300,284,309,270]]],
 "spine6/op10.jpg":[547,163,[[0,0,109,163],[109,0,111,163],[220,0,144,163],[364,0,183,163]]],
 "spine6/op11.jpg":[520,578,[[0,0,196,304],[196,0,324,304],[0,308,196,270],[196,308,324,270]]],
 "spine6/op12.jpg":[520,353,[[0,0,201,353],[201,0,319,162],[201,162,319,191]]],
 "spine6/op13.jpg":[520,490,[[0,0,262,490],[262,0,258,237],[262,237,258,253]]],
 "spine6/op14.jpg":[520,642,[[0,0,185,309],[185,0,335,309],[0,314,185,328],[185,314,335,328]]],
 "spine6/op2.jpg":[520,298,[[0,0,345,298],[345,0,175,298]]],
 "spine6/op3.jpg":[520,469,[[0,0,259,233],[262,0,258,233],[0,236,259,233],[262,236,258,233]]],
 "spine6/op4.jpg":[547,132,[[0,0,93,132],[93,0,168,132],[261,0,79,132],[340,0,104,132],[444,0,103,132]]],
 "spine6/op5.jpg":[709,647,[[0,0,384,315],[386,0,323,315],[0,323,384,324],[386,323,323,324]]],
 "spine6/op6.jpg":[547,171,[[0,0,99,171],[99,0,102,171],[201,0,120,171],[321,0,111,171],[432,0,115,171]]],
 "spine6/op7.jpg":[520,279,[[0,0,260,279],[260,0,260,279]]],
 "spine6/op8.jpg":[394,587,[[0,0,394,326],[0,335,394,252]]],
 "spine6/op9.jpg":[709,283,[[0,0,210,283],[210,0,195,283],[405,0,304,283]]],
 "spine6/w13.jpg":[765,579,[[0,0,354,579],[410,0,355,579]]],
 "spine6/w18.jpg":[641,459,[[0,0,284,459],[349,0,292,459]]],
 "spine6/w20.jpg":[686,323,[[0,0,331,323],[354,0,332,323]]],
 "spine6/w31.jpg":[782,658,[[0,0,378,658],[392,0,390,310],[392,310,390,348]]],
 "spine6/whole.jpg":[787,815,[[0,0,393,450],[393,0,394,450],[0,488,393,327],[393,488,394,327]]],
 "spine6/zones.jpg":[653,514,[[0,0,265,514],[344,0,309,247],[344,247,309,267]]],
 "tethered-cord/arachnoid-cyst.jpg":[750,245,[[0,0,250,245],[250,0,253,245],[503,0,247,245]]],
 "tethered-cord/dermal-sinus.jpg":[750,381,[[0,0,349,381],[349,0,401,381]]],
 "tethered-cord/dural-ectasia.jpg":[781,296,[[0,0,170,147],[0,147,170,149],[170,0,213,296],[383,0,198,296],[581,0,200,296]]],
 "tethered-cord/filar-lipoma.jpg":[750,128,[[0,0,342,128],[342,0,201,128],[543,0,207,128]]],
 "tethered-cord/lipomyelomeningocele.jpg":[580,154,[[0,0,161,154],[161,0,210,154],[371,0,209,154]]],
 "tethered-cord/split-cord.jpg":[750,208,[[0,0,236,208],[236,0,290,208],[526,0,224,208]]],
 "wrist-comparisons/borstel-fig11.jpg":[1662,547,[[0,0,548,547],[553,0,553,547],[1111,0,551,547]]],
 "wrist-comparisons/distal-avulsion.png":[1000,840,[[0,0,497,425],[504,0,496,425],[0,432,497,408],[504,432,496,408]]],
 "wrist-comparisons/guyon-compression.webp":[1200,677,[[0,0,698,335],[0,335,698,342],[703,0,497,677]]],
 "wrist-comparisons/kienbock.jpg":[1544,1420,[[0,0,779,706],[790,0,754,706],[0,716,779,704],[790,716,754,704]]],
 "wrist-comparisons/sl-tilt.jpg":[1626,1407,[[0,0,760,739],[0,739,760,668],[760,0,866,1407]]],
};
// Viewer
export function panels(file){
 const entry=layouts[file];
 if(!entry)return [];
 const [width,height,boxes,notes]=entry;
 // Local fractions of each panel, centred on the printed circle or arrow.
 const points=file.endsWith('endo-stage5/nerve5.jpg')?[[.21,.55],[.17,.67],[.29,.59]]:null;
 return boxes.map(([x,y,w,h],i)=>({width,height,x,y,w,h,note:notes?.[i]||'',focus:points?.[i]}));
}
export function placePanel(img,p){
 img.style.cssText='display:block!important;position:absolute!important;max-width:none!important;max-height:none!important;margin:0!important;padding:0!important;border:none!important;border-radius:0!important;object-fit:fill!important;'+
  'width:'+100*p.width/p.w+'%!important;height:'+100*p.height/p.h+'%!important;left:'+(-100*p.x/p.w)+'%!important;top:'+(-100*p.y/p.h)+'%!important';
}
export function panelPicker(list,index,change){
 const bar=document.createElement('div');
 bar.className='panel421';bar.setAttribute('role','group');bar.setAttribute('aria-label','Выбор кадра');
 bar.style.cssText='display:flex;align-items:center;gap:6px;max-width:100%;margin:4px 0;flex-wrap:wrap';
 const label=document.createElement('span');
 label.style.cssText='font-size:14px;color:#c1d9e4;line-height:1.35;overflow-wrap:anywhere;min-width:0';label.setAttribute('aria-live','polite');
 const buttons=list.map((p,j)=>{
  const b=document.createElement('button');b.type='button';b.textContent=j+1;
  b.style.cssText='min-height:44px;min-width:44px;flex:none;padding:4px;font-size:16px;border:1px solid #49717e;border-radius:10px';
  b.setAttribute('aria-label','Кадр '+(j+1)+' из '+list.length+(p.note?' · '+p.note:''));
  b.onclick=()=>choose(j);bar.append(b);return b;
 });
 bar.append(label);
 function select(n){
  buttons.forEach((b,j)=>{
   b.setAttribute('aria-pressed',j===n);
   b.style.background=j===n?'#99e7d6':'#162933';b.style.color=j===n?'#09232b':'#def0f8';
  });
  label.textContent=list[n].note||'Кадр '+(n+1)+' из '+list.length;
 }
 function choose(j){select(j);change(j)}
 select(index);
 bar.choosePanel=choose;
 return bar;
}
function slot(){
 const s=document.createElement('span');
 s.style.cssText='position:relative;min-width:0;display:block;width:100%;overflow:hidden;margin:auto;background:#03070a;cursor:zoom-in';
 return s;
}
export function enlarge(img,list,index,commit,memory,native){
 const dlg=native||document.createElement('dialog'),pan=document.createElement('div'),frame=slot();
 const restore=native&&[...native.childNodes],oldStyle=dlg.style.cssText;
 if(native){native.replaceChildren(native.querySelector('h2'));native.querySelector('h2').textContent=img.alt;}
 dlg.style.cssText='background:#0b1821;padding:6px;width:98vw;max-width:98vw;max-height:96vh;max-height:96dvh;box-sizing:border-box;border:0;color:white';
 const pic=new Image();pic.src=img.src;pic.alt=img.alt;frame.append(pic);pan.append(frame);
 const controls=document.createElement('div'),close=document.createElement('button');
 close.type='button';close.textContent='Закрыть';close.onclick=()=>dlg.close();
 const camera=frameZoom(controls,pan,close,memory);
 function show(j){const p=list[j];frame.style.aspectRatio=p.w+'/'+p.h;placePanel(pic,p);camera.show(j,frame,pic,{point:p.focus,ratio:p.w/p.h,keepScale:true})}
 dlg.append(controls,pan,panelPicker(list,index,j=>{show(j);commit(j)}));document.body.append(dlg);
 dlg.onclose=()=>{camera.dispose();if(native){native.replaceChildren(...restore);native.style.cssText=oldStyle;native.onclose=null}else dlg.remove()};dlg.showModal();camera.start();show(index);
}
// Only plain clinical illustrations in the selected viewers. Atlas slices,
// existing cropped galleries and images with anatomical overlays stay untouched.
export function installPanels(root){
 if(!root||root.dataset.frames421)return;
 const style=document.createElement('style');
 style.textContent=`[data-plate426]{width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;padding:0!important}
 .panel421{grid-column:1/-1}
 @media(max-width:600px){
 .frames269:has(.photo269),.frames269:has(.photo269)>.pair{grid-template-columns:1fr!important}
 .zoom305 img:not([style*="absolute"]){max-height:62svh!important}
 }`;
 document.head.append(style);
 root.dataset.frames421='1';
 const seen=new WeakMap(),selected=new Map();
 function mount(img){
  if(!root.contains(img)||!img.getAttribute('src')||img.closest('dialog,.panelCrop,.a274-frame,.film419,.g283crop,.nav-thumb,.panel421,[data-box]'))return;
  if(img.closest('.neuro-view-crop,.shoulder-focused,.liver-crop,.crop,.bWindow,[data-panel-frame]')&&!seen.has(img))return;
  const file=img.src.split('/').slice(-2).join('/'),previous=seen.get(img);
  if(previous?.file===file)return;
  previous?.undo();
  const list=panels(file);if(!list.length)return;
  if(img.closest('.thumb,.nav-thumb,svg,.atlas-thumb,.knee-reference-image,.tfcc-gallery'))return;
  const old=img.style.cssText,frame=slot(),outer=img.closest('button,a');
  const route=outer?.matches('a')&&!/\.(?:jpe?g|png|webp)$/i.test(outer.getAttribute('href')||'');
  const zoom=img.nextElementSibling?.matches('button[onclick^="zoom"]')?img.nextElementSibling:img.closest('[data-fig]')?.querySelector('.enlarge');
  frame.dataset.panelFrame='';
  if(outer)outer.dataset.plate426='';
  const saved=history.state?.panel421;
  const remembered=saved?.file===file&&Number.isInteger(saved.index)&&list[saved.index]?saved.index:0;
  let index=selected.get(file)??remembered;
  const memory=new Map();
  const open=e=>{e.preventDefault();e.stopImmediatePropagation();enlarge(img,list,index,j=>{
   if(root.contains(img)&&seen.get(img)?.file===file)bar.choosePanel(j);
  },memory)};
  function show(j){
   index=j;selected.set(file,j);
   const p=list[j];frame.style.aspectRatio=p.w+'/'+p.h;
   frame.style.maxWidth=(60*p.w/p.h)+'dvh';placePanel(img,p);
  }
  const bar=panelPicker(list,index,j=>{
   show(j);
   // Keep the last selected panel only within this navigation entry.
   try{history.replaceState({...history.state,panel421:{file,index:j}},'')}catch{}
  });
  if(outer)outer.openPlate426=()=>enlarge(img,list,index,j=>bar.choosePanel(j),memory);
  img.before(frame);frame.append(img);
  (outer||img.closest('[data-fig] .frame')||frame).after(bar);
  if(route){
   const b=document.createElement('button');b.type='button';b.textContent='Увеличить';b.onclick=open;bar.append(b);
  }
  if(!route)(outer||frame).addEventListener('click',open,true);
  if(zoom)zoom.addEventListener('click',open,true);
  else if(!outer){
   frame.tabIndex=0;frame.setAttribute('role','button');frame.setAttribute('aria-label','Увеличить кадр');
   frame.onkeydown=e=>{if(e.key==='Enter'||e.key===' ')open(e)};
  }
  seen.set(img,{file,undo(){
   (outer||frame).removeEventListener('click',open,true);zoom?.removeEventListener('click',open,true);if(outer){delete outer.openPlate426;delete outer.dataset.plate426}bar.remove();frame.replaceWith(img);img.style.cssText=old;seen.delete(img);
  }});
  show(index);
 }
 new MutationObserver(records=>{
  for(const r of records){
   if(r.type==='attributes'&&r.target.tagName==='IMG')mount(r.target);
   for(const n of r.addedNodes)if(n.nodeType===1){
    if(n.tagName==='IMG')mount(n);else n.querySelectorAll('img').forEach(mount);
   }
  }
 }).observe(root,{childList:true,subtree:true,attributes:true,attributeFilter:['src']});
 root.querySelectorAll('img').forEach(mount);
}

if(typeof document!=='undefined')void import('./examples-entry421.js');
