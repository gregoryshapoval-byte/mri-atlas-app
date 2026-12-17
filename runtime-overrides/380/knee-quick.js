import {mountQuickAccess} from './quick-access.js';
// Direct entries share the navigator's stable case IDs. The full regional
// catalogue remains available, including older links with a fragment.
export const quick=[
 ['meniscus-posterior-root-three-planes','Задний корень','дефект корня разрыв корня медиального мениска заднего корня'],
 ['meniscus-ramp','Ramp','рамп менискокапсулярный заднемедиальное прикрепление'],
 ['meniscus-zip-lateral','ZIP','зип латеральный мениск'],
 ['meniscus-bucket-handle','Ручка лейки','ручки лейки смещенный фрагмент'],
 ['cruciate-acl-partial','ПКС · частичный','передняя крестообразная связка пкс частичный разрыв частичное повреждение acl'],
 ['cruciate-acl-complete','ПКС · полный','передняя крестообразная связка пкс полный разрыв acl'],
 ['cruciate-pcl-partial','ЗКС · частичный','задняя крестообразная связка зкс pcl'],
 ['collateral-mcl-partial','МКС · частичный','медиальная коллатеральная связка мкс mcl'],
 ['cartilage-deep','Дефект хряща','хрящ глубокий дефект хряща'],
 ['subchondral-sifk','SIFK','сифк субхондральный недостаточностный перелом отек костного мозга'],
 ['subchondral-sif-on','SIF-ON','сиф он сиф-он sif on остеонекроз'],
 ['motion-6','Вывих надколенника','латеральный вывих надколенника'],
 ['motion-0','Разрыв сухожилия','разрыв сухожилия четырехглавой мышцы'],
 ['spaces-0','Киста Бейкера','бейкер киста бейкера подколенная'],
 ['inflammation-0','Выпот или синовит','выпот синовит'],
 ['nerves-0','Ганглий нерва','ганглий интраневральный малоберцовый нерв'],
 ['post-node','Узел «циклоп»','циклоп cyclops узел после пластики пкс'],
 ['focal-0','Энхондрома','энхондрома костные очаги']
];
export const normalizeKnee=s=>s.toLowerCase().replaceAll('ё','е').replace(/[-‑–]/g,' ').trim();
export const caseLink=id=>'knee-navigator.html#case='+id;
export function kneeHits(term){
 const words=normalizeKnee(term).split(/\s+/);
 const extra=words.every(w=>'уц колено колена коленный сустав уроки обучение учебный центр самопроверка тренажер'.includes(w))?[{title:'УЦ колена · Учебный центр',url:schoolUrl,kind:'Самопроверка'}]:[];
 return extra.concat(quick.filter(([,name,aliases])=>words.every(w=>normalizeKnee(name+' '+aliases).includes(w)))
 .map(([id,title])=>({title,url:caseLink(id),kind:'Снимки'})));
}

// Keep the regional menu independent of the full diagnostic libraries.
function landmark(caption,frame,structure,title,file,crop,series){
 return {title,file,crop,caption:'Атлас · '+caption,url:'knee-mri.html?series='+series+'&frame='+frame+'&structure='+structure};
}
function scan(id,title,caption,file,crop){
 return {title,caption,file,crop,url:'knee-navigator.html?quickFrame=0#case='+id};
}
const atlas={
 "74:1708":landmark("Саг. PD-SPIR · 24/32",74,1708,"Медиальный мениск","knee-mri-source/fb31794a1d55db8e50420015be033b0f13b839f93e2282591a490da26a3dfc5f.jpg",[1.9492,2.1662,0.5017,1.0526],"653-contraste_dp"),
 "55:1703":landmark("Саг. PD-SPIR · 5/32",55,1703,"Латеральный мениск","knee-mri-source/85d4d55408460f4b931e78b9b04fff5d4b4ad1a21d17ccee6fdd9597fdbbd23c.jpg",[1.9492,2.1662,0.5852,0.9525],"653-contraste_dp"),
 "65:1299":landmark("Саг. PD-SPIR · 15/32",65,1299,"Медиальный межмыщелковый бугорок","knee-mri-source/a61f4718a75ac37fcebbbc6d9aabd5c61888323f71909eaae1c5a41287edb263.jpg",[1.9492,2.1662,0.4975,0.9984],"653-contraste_dp"),
 "63:1712":landmark("Саг. PD-SPIR · 13/32",63,1712,"Передняя крестообразная связка","knee-mri-source/1228aca5c349c0685266ac7837d41b10ff005289659f0bb9e233c88e44a43a4f.jpg",[1.9492,2.1662,0.4266,0.9358],"653-contraste_dp"),
 "67:1713":landmark("Саг. PD-SPIR · 17/32",67,1713,"Задняя крестообразная связка","knee-mri-source/e2b2d19cc2ad182c38c1d1dd0063288dcd774094a5c2c9a6c5ca66b806ec2f6b.jpg",[1.9492,2.1662,0.5184,0.8857],"653-contraste_dp"),
 "98:1719":landmark("Фро. PD-SPIR · 16/32",98,1719,"Большеберцовая коллатеральная связка","knee-mri-source/aed2148d39c20c61bbeac23cc5407b6c147fcd5b3f8e3209aabda39530250caf.jpg",[1.9492,2.1662,0.9483,0.9566],"654-contraste_dp"),
 "103:1718":landmark("Фро. PD-SPIR · 21/32",103,1718,"Малоберцовая коллатеральная связка","knee-mri-source/16ccc065992d58810819a0366dd667f4b6532e94cbeaf7a124a9d992381198bf.jpg",[1.9492,2.1662,0.0,1.0026],"654-contraste_dp"),
 "98:1277":landmark("Фро. PD-SPIR · 16/32",98,1277,"Медиальный мыщелок бедренной кости","knee-mri-source/aed2148d39c20c61bbeac23cc5407b6c147fcd5b3f8e3209aabda39530250caf.jpg",[1.9492,2.1662,0.773,0.8356],"654-contraste_dp"),
 "96:1293":landmark("Фро. PD-SPIR · 14/32",96,1293,"Медиальный мыщелок большеберцовой кости","knee-mri-source/66457507966d7a3630458db1ba98652ce3582ecb5c6b7b80027edfa30658a18b.jpg",[1.9492,2.1662,0.7354,1.1445],"654-contraste_dp"),
 "26:1286":landmark("Акс. PD-SPIR · 26/50",26,1286,"Надколенник","knee-mri-source/c626323fb1b2af2fd6938ce9826eb2173404ff81d9fbf98fb8f1ea1379b6e241.jpg",[1.9492,2.1662,0.3348,0.0],"652-contraste_dp"),
 "60:9473":landmark("Саг. PD-SPIR · 10/32",60,9473,"Сухожилие четырёхглавой мышцы","knee-mri-source/6ff9f957e265983fbc51e4cb569417f6883aeee11393b36872af8357be5a5f97.jpg",[1.9492,2.1662,0.0,0.4057],"653-contraste_dp"),
 "38:1722":landmark("Акс. PD-SPIR · 38/50",38,1722,"Связка надколенника","knee-mri-source/87df154d47f44adde5e2c9aa5556b9674d07c3e32d0db8cda0f62b2710bf852f.jpg",[1.9492,2.1662,0.2513,0.0],"652-contraste_dp"),
 "74:9470":landmark("Саг. PD-SPIR · 24/32",74,9470,"Сухожилие полуперепончатой мышцы","knee-mri-source/fb31794a1d55db8e50420015be033b0f13b839f93e2282591a490da26a3dfc5f.jpg",[1.9492,2.1662,0.7647,0.9316],"653-contraste_dp"),
 "74:9477":landmark("Саг. PD-SPIR · 24/32",74,9477,"Медиальная головка икроножной мышцы","knee-mri-source/fb31794a1d55db8e50420015be033b0f13b839f93e2282591a490da26a3dfc5f.jpg",[1.9492,2.1662,0.9492,1.1111],"653-contraste_dp"),
 "64:1714":landmark("Саг. PD-SPIR · 14/32",64,1714,"Поднадколенниковая синовиальная складка","knee-mri-source/28c199e895fb63efc90cdfb6825532b2341d63bf30996b4da28193120c8a4996.jpg",[1.9492,2.1662,0.2179,0.9525],"653-contraste_dp")
};
const cases={
 "meniscus-horizontal":scan("meniscus-horizontal","Горизонтальный разрыв","Корональная PD","meniscus266/pitfalls-fig20-a.jpg",[3.0287,1.6102,0.0,0.4178]),
 "meniscus-longitudinal":scan("meniscus-longitudinal","Продольный вертикальный разрыв","Сагиттальная T2 FS","meniscus266/ssr-fig10-a.jpg",[1.5805,1.3136,0.5805,0.1305]),
 "meniscus-radial":scan("meniscus-radial","Радиальный: часть ширины или вся ширина","Аксиальная PD FS","meniscus266/ssr-fig15-a.jpg",[1.3559,1.4086,0.2458,0.1621]),
 "meniscus-horizontal-flap":scan("meniscus-horizontal-flap","Горизонтальный лоскут под мениском","Сагиттальная PD","meniscus266/ssr-fig12-a.jpg",[1.6459,1.2119,0.4052,0.2119]),
 "meniscus-bucket-handle":scan("meniscus-bucket-handle","Разрыв по типу «ручки лейки»","Сагиттальная PD","meniscus266/ssr-fig16-a.jpg",[1.6959,1.2458,0.314,0.2101]),
 "meniscus-ramp":scan("meniscus-ramp","Ramp · менискокапсулярное повреждение","Сагиттальная PD","meniscus266/ssr-fig5-a.jpg",[1.4349,1.2542,0.4349,0.0769]),
 "meniscus-zip-lateral":scan("meniscus-zip-lateral","ZIP · периферический разрыв латерального мениска","Сагиттальная T2 FS","knee-zip/zip-sag-a.webp",[2.6695,2.841,1.2218,1.091]),
 "meniscus-posterior-root-three-planes":scan("meniscus-posterior-root-three-planes","Задний корень · три плоскости","Сагиттальная T2 FS","meniscus335/fig20-a.jpg",[1.2712,1.2869,0.2712,0.2335]),
 "meniscus-root-avulsion":scan("meniscus-root-avulsion","Отрыв заднего корня","Корональная PD FS","meniscus266/ssr-fig3-a.jpg",[1.6306,1.2712,0.1685,0.1102]),
 "meniscus-extrusion":scan("meniscus-extrusion","Экструзия: измерить, затем проверить корень","Корональная PD FS","meniscus266/ssr-fig18-a.jpg",[1.1926,1.0,0.0,0.0]),
 "subchondral-sifk-root":scan("subchondral-sifk-root","SIFK плато + разрыв корня мениска","Корональная PD FS","stress269/knee-fig7-a.png",[1.5593,1.7542,0.5593,0.4824]),
 "cruciate-acl-partial":scan("cruciate-acl-partial","ПКС: частичное повреждение","Корональная PD FS","knee272/chien-fig17.jpeg",[4.234,1.3983,0.2903,0.1292]),
 "cruciate-acl-complete":scan("cruciate-acl-complete","ПКС: полный разрыв","Сагиттальная T2","cruciate323/parkar-5.jpg",[5.531,3.6355,0.5508,1.2814]),
 "cruciate-acl-mucoid":scan("cruciate-acl-mucoid","ПКС: мукоидная дегенерация","Сагиттальная PD FS","knee272/chien-fig19.jpeg",[1.3323,1.3136,0.2994,0.078]),
 "cruciate-acl-avulsion":scan("cruciate-acl-avulsion","ПКС: костный отрыв","МРТ","cruciate323/parkar-5.jpg",[4.7987,3.1542,1.806,1.2033]),
 "cruciate-pcl-partial":scan("cruciate-pcl-partial","ЗКС: частичное повреждение","Сагиттальная T2","cruciate323/winkler-4.jpg",[4.399,3.4642,1.8347,0.4566]),
 "cruciate-pcl-complete":scan("cruciate-pcl-complete","ЗКС: полный разрыв","Сагиттальная PD FS","knee272/chien-fig27.jpeg",[1.425,1.3136,0.2268,0.1831]),
 "collateral-mcl-edema":scan("collateral-mcl-edema","МКС: отёк без разрыва волокон","Корональная PD FS","knee272/chien-fig28.jpeg",[4.5763,1.8354,0.5254,0.3259]),
 "collateral-mcl-partial":scan("collateral-mcl-partial","МКС: частичное повреждение","Корональная PD FS","knee272/chien-fig28.jpeg",[4.678,1.8761,2.1186,0.4005]),
 "collateral-mcl-full":scan("collateral-mcl-full","МКС: полный проксимальный разрыв","Корональная PD FS","knee272/chien-fig28.jpeg",[4.5763,1.8354,3.5763,0.3259]),
 "collateral-stener":scan("collateral-stener","Дистальная МКС: Stener-подобное смещение","МРТ · 1A","collateral324/stener-1.jpg",[2.678,1.38,0.339,0.38]),
 "collateral-lcl-partial":scan("collateral-lcl-partial","Малоберцовая коллатеральная: частичный разрыв","Корональная PD FS","collateral324/lcl-partial.png",[1.6054,1.5678,0.6054,0.2839]),
 "collateral-multi":scan("collateral-multi","ЗЛК: сочетанное повреждение","Корональная PD FS","collateral324/plc2022-6.png",[2.8475,1.578,0.0,0.3363]),
 "collateral-popliteus":scan("collateral-popliteus","Подколенный комплекс: частичное повреждение","Корональная PD FS","collateral324/plc2022-5.png",[2.8814,1.5944,0.0,0.2972]),
 "cartilage-normal":scan("cartilage-normal","Нормальный хрящ надколенника и блока","Аксиальная T2","chondral326/tomo2024-1.jpg",[2.9334,1.339,0.248,0.1159]),
 "cartilage-shallow":scan("cartilage-shallow","МР-Outerbridge II: поверхностный дефект","Аксиальная PD FS","chondral326/tomo2024-4-pdf.jpeg",[6.5804,1.815,1.9689,0.4801]),
 "cartilage-deep":scan("cartilage-deep","МР-Outerbridge III: глубокий частичный дефект","Аксиальная PD FS","chondral326/tomo2024-4-pdf.jpeg",[6.7175,1.8528,3.6896,0.4449]),
 "cartilage-full":scan("cartilage-full","МР-Outerbridge IV: полнослойная утрата","Аксиальная PD FS","chondral326/tomo2024-4-pdf.jpeg",[6.523,1.7992,5.1802,0.4536]),
 "cartilage-delamination":scan("cartilage-delamination","Расслоение хряща: до и после вмешательства","До операции","chondral326/delam2022-2.jpg",[2.9831,2.9864,0.2458,0.4098]),
 "cartilage-ocd":scan("cartilage-ocd","Остеохондральный очаг: признаки нестабильности","Сагиттальная PD FS","chondral326/life2023-12-pdf.jpeg",[2.6958,1.4864,0.4831,0.2135]),
 "subchondral-sif-early":scan("subchondral-sif-early","SIFK: сигнал до самой пластинки","Корональная T1","sif325/malghem-7.png",[5.2612,1.3898,2.4638,0.3061]),
 "subchondral-avn":scan("subchondral-avn","Имитатор: системный аваскулярный некроз","Сагиттальная T2","stress269/knee-fig10-a.png",[1.5254,1.8227,0.3542,0.6483]),
 "motion-6":scan("motion-6","Латеральный вывих · медиальные стабилизаторы","МРТ","knee272/chien-fig33.jpeg",[1.296,1.1864,0.1999,0.0]),
 "focal-0":scan("focal-0","Энхондрома и имитаторы","Сагиттальная PD FS","knee272/cysts-fig22.jpg",[3.8981,2.9634,0.4966,0.4186]),
 "subchondral-sifk":scan("subchondral-sifk","SIFK: тонкая линия перелома","Корональная PD FS","stress269/knee-fig4-a.png",[1.6695,1.9388,0.0676,0.4112]),
 "subchondral-sif-on":scan("subchondral-sif-on","SIF-ON: остеонекроз и коллапс","Исходно","stress269/on-fig17-a.png",[1.8034,1.4492,0.8034,0.3695]),
 "subchondral-pd-zone":scan("subchondral-pd-zone","PD FS: широкая субхондральная зона","Корональная PD FS","sif271/knee-fig5-a.png",[1.6525,1.9191,0.5576,0.4595]),
 "subchondral-early-on":scan("subchondral-early-on","Ранний SIF-ON: длинная зона","Корональная T1","sif271/on-fig18-a.png",[1.5372,1.4407,0.0,0.2203]),
 "subchondral-on-pd2025":scan("subchondral-on-pd2025","PD FS: некротическая зона до деформации","Исходно","sif325/bml2025-3.jpg",[3.2082,3.3416,0.0446,0.451]),
 "subchondral-cartilage":scan("subchondral-cartilage","Имитатор: глубокий дефект хряща","T1","stress269/on-fig27-a.png",[1.996,1.3136,0.1986,0.2225]),
 "cartilage-dislocation":scan("cartilage-dislocation","Хрящ после латерального вывиха надколенника","Аксиальная PD FS","knee272/chien-fig33.jpeg",[1.3516,1.2373,0.2299,0.0]),
 "cartilage-patella-chondropathy":scan("cartilage-patella-chondropathy","Хондропатия надколенника","Сагиттальная PD","chondral326/life2023-9-pdf.jpeg",[2.7882,2.1114,0.359,0.4079]),
 "cartilage-patella-full":scan("cartilage-patella-full","Полнослойный дефект надколенника","Аксиальная PD FS","chondral326/life2023-10-pdf.jpeg",[4.4659,1.5085,0.6093,0.0883]),
 "motion-1":scan("motion-1","Связка надколенника · тендинопатия","МРТ","knee272/chien-fig32.jpeg",[1.6244,1.5,0.0,0.325]),
 "motion-0":scan("motion-0","Разрыв сухожилия четырёхглавой мышцы","МРТ","knee272/chien-fig31.jpeg",[1.2881,1.3728,0.0,0.0354]),
 "motion-2":scan("motion-2","Подколенная мышца","Сагиттальная PD FS","collateral324/plc2022-5.png",[2.9661,1.6412,1.9025,0.5176]),
 "motion-3":scan("motion-3","Двуглавая мышца бедра · сочетанная травма","Корональная PD FS","collateral324/plc2022-6.png",[2.8475,1.578,1.4237,0.3363]),
 "spaces-0":scan("spaces-0","Киста Бейкера","Аксиальная PD FS","knee272/chien-fig39.jpeg",[1.8384,1.6441,0.1251,0.6441]),
 "spaces-4":scan("spaces-4","Заворот или киста","Сагиттальная PD FS","knee272/cysts-fig21.jpg",[2.8436,2.2302,0.3697,0.2029]),
 "nerves-0":scan("nerves-0","Интраневральный ганглий","Аксиальная PD FS","knee272/chien-fig40.jpeg",[1.6356,1.6702,0.0,0.6357]),
 "nerves-1":scan("nerves-1","Ганглий у головки малоберцовой кости","T1","knee272/cysts-fig7.jpg",[4.6401,3.1339,0.5499,0.2725]),
 "spaces-1":scan("spaces-1","Препателлярная сумка","Аксиальная PD FS","knee272/cysts-fig15.jpg",[4.0849,1.604,0.1102,0.0]),
 "spaces-2":scan("spaces-2","Глубокая инфрапателлярная сумка","Сагиттальная PD FS","knee272/cysts-fig16.jpg",[1.7137,1.6949,0.2369,0.6949]),
 "spaces-3":scan("spaces-3","Гусиная лапка","Аксиальная PD FS","knee272/cysts-fig17.jpg",[3.6217,1.5738,0.5169,0.3813]),
 "inflammation-0":scan("inflammation-0","Выпот или синовит","Сагиттальная PD FS","knee272/cysts-fig14.jpg",[3.0285,1.5,0.3121,0.1]),
 "inflammation-1":scan("inflammation-1","Синовит · контраст и динамика","После контраста","knee272/synovitis-fig2.png",[2.3725,1.2205,0.0847,0.0]),
 "inflammation-2":scan("inflammation-2","Периартикулярная жидкость","Аксиальная PD FS","knee272/chien-fig39.jpeg",[1.7626,1.5763,0.0993,0.5763]),
 "spaces-5":scan("spaces-5","Супрапателлярная складка","Сагиттальная PD FS","knee272/cysts-fig14.jpg",[3.0799,1.5254,0.3446,0.0949]),
 "post-intact":scan("post-intact","Пластика передней крестообразной связки (ПКС)","Корональная PD FS","knee272/chien-fig21.jpeg",[2.4237,1.222,0.1302,0.0621]),
 "post-tear":scan("post-tear","Разрыв трансплантата","Сагиттальная PD FS","knee272/chien-fig22.jpeg",[2.9226,1.4407,0.1868,0.2059]),
 "post-node":scan("post-node","Узел «циклоп»","Сагиттальная PD FS","knee272/chien-fig22.jpeg",[2.7851,1.3729,1.4635,0.2002]),
 "post-roof":scan("post-roof","Конфликт с крышей вырезки","Сагиттальная PD FS","knee272/chien-fig23.jpeg",[2.6496,1.3555,0.0949,0.232]),
 "post-cyst":scan("post-cyst","Киста большеберцового канала","Сагиттальная PD FS","knee272/chien-fig23.jpeg",[2.5539,1.3065,1.2743,0.3065]),
 "post-repair":scan("post-repair","Шов мениска · репарация","Сагиттальная T2 FS","meniscus266/ssr-fig19-b.jpg",[1.51,1.4068,0.51,0.2737]),
 "post-retear":scan("post-retear","Повторный разрыв · год после шва","Сагиттальная T2 FS","meniscus266/ssr-fig20-b.jpg",[1.5782,1.4407,0.5782,0.3644]),
 "post-mosaic":scan("post-mosaic","Мозаичная пластика","Сагиттальная PD без FS","knee272/chien-fig36.jpeg",[2.7458,1.4131,0.1864,0.2348]),
 "focal-1":scan("focal-1","Хондробластома · 16 лет","T1","bone282/chondroblastoma-knee-C.jpg",[1.5763,1.9995,0.2724,0.4398]),
 "focal-2":scan("focal-2","Гигантоклеточная опухоль кости · 67 лет","T1","bone282/gct-knee-A.jpg",[1.3305,1.9639,0.112,0.5408]),
 "focal-3":scan("focal-3","Остеоид-остеома","T2 FS","bone282/osteoid-fig8-a.png",[2.1106,1.4322,0.6819,0.2304]),
 "focal-4":scan("focal-4","Внутрикостный абсцесс","T2 FS","bone282/osteoid-fig8-e.png",[1.8841,1.2881,0.1783,0.2881]),
 "focal-5":scan("focal-5","Внутрикостный ганглий","Аксиальная PD FS","knee272/cysts-fig8.jpg",[3.4396,1.6208,0.5847,0.5697]),
 "focal-6":scan("focal-6","Остеохондральный дефект","Сагиттальная PD FS","knee272/chien-fig35.jpeg",[1.0763,1.2514,0.0,0.0881])
};
const groups=[
 {key:"meniscus",title:"Мениски",icon:["#73ded2","M3 8Q12 1 21 8L20 18Q12 12 4 18ZM4 13Q12 8 20 13"],
  normal:[atlas["74:1708"],atlas["55:1703"]],
  items:[cases["meniscus-horizontal"],cases["meniscus-longitudinal"],cases["meniscus-radial"],cases["meniscus-horizontal-flap"],cases["meniscus-bucket-handle"],cases["meniscus-ramp"],cases["meniscus-zip-lateral"]]},
 {key:"root",title:"Корни менисков",note:"В атласе отмечен костный ориентир. Сам корень показан на клинических срезах.",icon:["#8ebefa","M3 5Q12 1 21 5L19 12Q12 7 5 12ZM9 11L12 19L15 11M5 20H19"],
  normal:[atlas["65:1299"]],
  items:[cases["meniscus-posterior-root-three-planes"],cases["meniscus-root-avulsion"],cases["meniscus-extrusion"],cases["subchondral-sifk-root"]]},
 {key:"cross",title:"ПКС и ЗКС",head:"Крестообразные связки",icon:["#efb3db","M5 3L19 21M19 3L5 21M9 3L20 17M15 3L4 17"],
  normal:[atlas["63:1712"],atlas["67:1713"]],
  items:[cases["cruciate-acl-partial"],cases["cruciate-acl-complete"],cases["cruciate-acl-mucoid"],cases["cruciate-acl-avulsion"],cases["cruciate-pcl-partial"],cases["cruciate-pcl-complete"]]},
 {key:"sides",title:"Боковые связки",icon:["#ffc77c","M3 5V19M21 5V19M8 3V8Q12 12 16 8V3M8 21V16Q12 12 16 16V21"],
  normal:[atlas["98:1719"],atlas["103:1718"]],
  items:[cases["collateral-mcl-edema"],cases["collateral-mcl-partial"],cases["collateral-mcl-full"],cases["collateral-stener"],cases["collateral-lcl-partial"],cases["collateral-multi"],cases["collateral-popliteus"]]},
 {key:"cartilage",title:"Хрящ",icon:["#9adbd4","M3 6Q12 17 21 6M3 10Q12 21 21 10M4 17Q12 23 20 17"],
  normal:[atlas["98:1277"]],
  items:[cases["cartilage-normal"],cases["cartilage-shallow"],cases["cartilage-deep"],cases["cartilage-full"],cases["cartilage-delamination"],cases["cartilage-ocd"]]},
 {key:"edema",title:"Отёк кости",icon:["#eba4a0","M12 2Q5 11 5 15A7 7 0 0 0 19 15Q19 11 12 2ZM8 15Q8 18 12 19"],
  normal:[atlas["98:1277"],atlas["96:1293"]],
  items:[cases["subchondral-sif-early"],cases["subchondral-sifk-root"],cases["subchondral-avn"],cases["motion-6"],cases["focal-0"]]},
 {key:"line",title:"Субхондр. линия",head:"Субхондральная линия",icon:["#73ded2","M3 8Q12 4 21 8M3 12Q12 8 21 12M6 17L11 15L13 18L18 17"],
  normal:[atlas["96:1293"]],
  items:[cases["subchondral-sifk"],cases["subchondral-sif-on"],cases["subchondral-pd-zone"],cases["subchondral-early-on"],cases["subchondral-on-pd2025"],cases["subchondral-avn"],cases["subchondral-cartilage"]]},
 {key:"patella",title:"Надколенник",icon:["#8ebefa","M5 7Q5 2 12 3Q19 2 19 7Q18 17 12 21Q6 17 5 7ZM9 8H15"],
  normal:[atlas["26:1286"]],
  items:[cases["motion-6"],cases["cartilage-dislocation"],cases["cartilage-patella-chondropathy"],cases["cartilage-patella-full"],cases["motion-1"]]},
 {key:"tendon",title:"Сухожилия",icon:["#efb3db","M4 3Q11 12 4 21M20 3Q13 12 20 21M9 3Q14 12 9 21M15 3Q10 12 15 21"],
  normal:[atlas["60:9473"],atlas["38:1722"]],
  items:[cases["motion-0"],cases["motion-1"],cases["motion-2"],cases["motion-3"]]},
 {key:"cyst",title:"Кисты",icon:["#ffc77c","M14 12a6 6 0 1 0 0 1ZM15 4a4 4 0 1 1 3 7M15 14a3 3 0 1 1-1 5"],
  normal:[atlas["74:9470"],atlas["74:9477"]],
  items:[cases["spaces-0"],cases["spaces-4"],cases["nerves-0"],cases["nerves-1"],cases["spaces-1"],cases["spaces-2"],cases["spaces-3"]]},
 {key:"synovia",title:"Синовия",head:"Синовиальная оболочка",icon:["#9adbd4","M4 4Q1 12 5 20M20 4Q23 12 19 20M8 5C16 9 6 12 15 19M15 5L12 8"],
  normal:[atlas["64:1714"]],
  items:[cases["inflammation-0"],cases["inflammation-1"],cases["inflammation-2"],cases["spaces-5"]]},
 {key:"post",title:"После операции",icon:["#eba4a0","M3 12H21M6 9L9 15M11 9L14 15M16 9L19 15"],
  normal:[atlas["63:1712"],atlas["74:1708"]],
  items:[cases["post-intact"],cases["post-tear"],cases["post-node"],cases["post-roof"],cases["post-cyst"],cases["post-repair"],cases["post-retear"],cases["post-mosaic"]]},
 {key:"bone",title:"Очаг в кости",icon:["#73ded2","M3 7Q5 1 10 5L19 14Q24 20 17 21L4 10ZM8 6L5 9"],
  normal:[atlas["98:1277"]],
  items:[cases["focal-0"],cases["focal-1"],cases["focal-2"],cases["focal-3"],cases["focal-4"],cases["focal-5"],cases["focal-6"]]}
];

// IDs reference the same scan objects as the pinned shortcuts.
const paths={
 meniscus:['meniscus','Уточнить тип повреждения',
 ['Линия в мениске','Горизонтальная, продольная или радиальная','meniscus-horizontal meniscus-longitudinal meniscus-radial'],
 ['Смещённый фрагмент','Лоскут или «ручка лейки»','meniscus-horizontal-flap meniscus-bucket-handle'],
 ['Задний рог у капсулы','Медиально · Ramp, латерально · ZIP','meniscus-ramp meniscus-zip-lateral'],
 ['Корень и экструзия','Проверить прикрепление','meniscus-posterior-root-three-planes meniscus-extrusion']],
 root:['meniscus','Проверить корень и смещение',
 ['Дефект прикрепления','Три плоскости и отрыв','meniscus-posterior-root-three-planes meniscus-root-avulsion'],
 ['Мениск смещён за край плато','Измерение экструзии','meniscus-extrusion'],
 ['Отёк плато','Связь с повреждением корня','subchondral-sifk-root']],
 cross:['cruciate','Оценить непрерывность волокон',
 ['Передняя крестообразная','Частичный и полный разрыв','cruciate-acl-partial cruciate-acl-complete'],
 ['Утолщение ПКС','Мукоидная дегенерация','cruciate-acl-mucoid'],
 ['Костный фрагмент','Отрыв в месте прикрепления','cruciate-acl-avulsion'],
 ['Задняя крестообразная','Сравнить степень повреждения','cruciate-pcl-partial cruciate-pcl-complete']],
 sides:['collateral','Оценить связки и углы сустава',
 ['Медиально','Отёк, частичный или полный разрыв','collateral-mcl-edema collateral-mcl-partial collateral-mcl-full'],
 ['Дистальное смещение','Отношение к гусиной лапке','collateral-stener'],
 ['Латерально','Малоберцовая коллатеральная связка','collateral-lcl-partial'],
 ['Заднелатеральный угол','Подколенный комплекс и сочетанная травма','collateral-popliteus collateral-multi']],
 cartilage:['cartilage','Определить глубину дефекта',
 ['Сохранён слой хряща','Поверхностный или глубокий дефект','cartilage-shallow cartilage-deep'],
 ['Дефект до кости','Сравнить с глубоким частичным','cartilage-deep cartilage-full'],
 ['Жидкость под хрящом','Расслоение и лоскут','cartilage-delamination'],
 ['Изменена и кость','Остеохондральный очаг','cartilage-ocd']],
 edema:['subchondral','Разобрать субхондральные изменения',
 ['Под суставной поверхностью','Недостаточностный перелом и корень','subchondral-sif-early subchondral-sifk-root'],
 ['Географический контур','Аваскулярный некроз','subchondral-avn'],
 ['После вывиха','Паттерн травмы надколенника','motion-6'],
 ['Отдельный очаг','Энхондрома и имитаторы','focal-0']],
 line:['subchondral','Сопоставить линию, зону низкого сигнала и коллапс',
 ['Тонкая линия','Недостаточностный перелом · SIFK','subchondral-sifk'],
 ['Широкая тёмная зона','До деформации поверхности','subchondral-pd-zone subchondral-early-on subchondral-on-pd2025'],
 ['Деформация поверхности','Перелом с остеонекрозом · SIF-ON','subchondral-sif-on'],
 ['Имитаторы','Аваскулярный некроз и дефект хряща','subchondral-avn subchondral-cartilage']],
 patella:['motion','Проверить стабилизаторы надколенника',
 ['После вывиха','Стабилизаторы и хрящ','motion-6 cartilage-dislocation'],
 ['Дефект хряща','Хондропатия и полнослойный дефект','cartilage-patella-chondropathy cartilage-patella-full'],
 ['Нижний полюс','Связка надколенника','motion-1']],
 tendon:['motion','Проверить разгибательный аппарат',
 ['Выше надколенника','Сухожилие четырёхглавой мышцы','motion-0'],
 ['Ниже надколенника','Связка надколенника','motion-1'],
 ['Сзади и латерально','Подколенная и двуглавая мышцы','motion-2 motion-3']],
 cyst:['spaces','Уточнить локализацию жидкости',
 ['В подколенной ямке','Киста Бейкера или заворот','spaces-0 spaces-4'],
 ['У головки малоберцовой кости','Внутри нерва или рядом','nerves-0 nerves-1'],
 ['Спереди','Пре- и инфрапателлярная сумки','spaces-1 spaces-2'],
 ['Медиально','Гусиная лапка','spaces-3']],
 synovia:['inflammation','Оценить выпот и синовиальную оболочку',
 ['Внутри сустава','Выпот и контрастирование синовии','inflammation-0 inflammation-1'],
 ['Вне сустава','Периартикулярная жидкость','inflammation-2'],
 ['Линейная структура','Супрапателлярная складка','spaces-5']],
 post:['post','Уточнить вид операции и изменения',
 ['Трансплантат ПКС','Сохранность и разрыв','post-intact post-tear'],
 ['Ограничено разгибание','Узел «циклоп» и конфликт с крышей','post-node post-roof'],
 ['Жидкость в канале','Киста большеберцового канала','post-cyst'],
 ['После шва мениска','Репарация или повторный разрыв','post-repair post-retear'],
 ['После пластики хряща','Мозаичная пластика','post-mosaic']],
 bone:['focal','Сопоставить костные очаги',
 ['Хрящевой очаг','Энхондрома и имитаторы','focal-0'],
 ['В эпифизе','Хондробластома и гигантоклеточная опухоль','focal-1 focal-2'],
 ['Небольшой очаг','Остеоид-остеома и абсцесс','focal-3 focal-4'],
 ['У суставной поверхности','Ганглий и остеохондральный дефект','focal-5 focal-6']]
};
const schoolUrl='knee-navigator.html?school=1';
function organize(g){
 const [zone,title,...parts]=paths[g.key];
 const colors=['#8ebefa','#ffc77c','#efb3db','#a8a2ff','#89dce9'];
 const normal=g.normal.map(x=>x.url);
 if(g.key==='cartilage')normal.push(cases['cartilage-normal'].url);
 const topics=[{title:'Норма на МРТ',hint:g.key==='root'?'Костный ориентир':g.normal.map(x=>x.title).join(' · '),color:'#7be1d4',rows:normal}];
 const items=new Set(g.items);
 parts.forEach(([title,hint,keys],i)=>{
  const rows=keys.split(' ').map(k=>{items.add(cases[k]);return cases[k].url});
  const links=g.key==='cyst'&&keys.includes('nerves-0')?[{title:'Проверить ход нерва',url:'knee-navigator.html?zone=nerves#search'}]:[];
  topics.push({title,hint,rows,color:colors[i],links});
 });
 return {...g,items:[...items],topics,action:{title,url:'knee-navigator.html?zone='+zone+'#search'}};
}

export function kneeHome(host){
 const box=document.createElement('section');
 box.className='kQuick';
 const style=document.createElement('style');
 style.textContent=`
 #kneeStart .qGrid>*{padding-inline:2px}
 .kQuick{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;grid-column:1/-1}
 .kQuick a,.kQuick+details > summary{box-sizing:border-box;display:flex;align-items:center;min-height:44px;background:#172b3a;color:#dceffa;padding:7px 10px;font:600 14px/1.2 system-ui;border:1px solid #335364;border-radius:11px;text-decoration:none;overflow-wrap:anywhere;cursor:pointer}
 .kQuick+details{grid-column:1/-1}
 #kneeStart .kTop{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-bottom:8px}
 #kneeStart .kTop a{background:#172d40;color:#e3f3ff;border:1px solid #446075;border-radius:12px;padding:11px 9px;text-decoration:none;font:650 15px/1.25 system-ui;overflow-wrap:anywhere}
 #kneeStart .kTop a:first-child{background:#14343c;color:#a7f2e3;border-color:#47726f}
 #kneeStart .kTop small{display:block;color:#bfd6e2;font:400 12px/1.35 system-ui;margin-top:4px}
 .kQuick a:active{border-color:#82dfcf}

 .kQuick+details > summary{margin:6px 0;color:#9be5d9}
 .kQuick+details > summary:before{content:'＋';margin-right:5px}
 .kQuick+details[open] > summary:before{content:'−'}
 @media(min-width:700px){.kQuick{grid-template-columns:repeat(4,minmax(0,1fr))}}
 `;
 box.append(style);
 function link(name,url){const a=document.createElement('a');a.textContent=name;a.href=url;box.append(a)}

 link('Норма · МРТ','knee-mri.html');link('3D · ориентиры','knee-3d.html?set=vascular');
 link('Протокол 1,5 Т','knee-navigator.html#scan');link('Черновик','knee-navigator.html#report');
 const all=document.createElement('details'),head=document.createElement('summary');
 head.textContent='Все разделы и исходные материалы';
 all.append(head,...host.children);host.append(box,all);
 const panel=mountQuickAccess(host,{area:'knee',groups:groups.map(organize)});
 const shortcuts=document.createElement('div');shortcuts.className='kTop';
 for(const [name,hint,url] of [['УЦ колена','Учебный центр · МР-срезы',schoolUrl],['Навигатор','Подобрать по признакам','knee-navigator.html']]){
  const a=document.createElement('a'),caption=document.createElement('small');
  a.href=url;a.textContent=name;caption.textContent=hint;a.append(caption);shortcuts.append(a);
 }
 panel.nav.prepend(shortcuts);
 const key='knee-full-menu';
 try{all.open=sessionStorage.getItem(key)==='1'}catch{}
 all.ontoggle=()=>{try{sessionStorage.setItem(key,all.open?'1':'0')}catch{}};
}

export function installKneeSchool(library){
 const data=new Map(library.map(c=>[c.id,c]));
 const lessons=groups.map(g=>({title:g.title,items:g.items.map(r=>r.url.split('#case=')[1])}));
 const ids=Object.keys(cases),key='atlas.knee.school.v1';
 let progress={};
 try{const p=JSON.parse(localStorage.getItem(key));if(p&&typeof p==='object'&&!Array.isArray(p))progress=p}catch{}
 const node=(tag,text='')=>{const n=document.createElement(tag);n.textContent=text;return n};
 const button=(label,fn)=>{const b=node('button',label);b.type='button';b.onclick=fn;return b};
 const school=node('section'),style=node('style'),content=node('div'),warning=node('small');
 school.id='kneeSchool';
 style.textContent=`
 #kneeSchool{padding:10px;background:#10222f;border:1px solid #345866;border-radius:14px;color:#e5f5ff;margin:8px 0 18px}
 #kneeSchool .ksGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
 #kneeSchool button,#kneeSchool a{display:block;width:100%;box-sizing:border-box;padding:10px;min-height:44px;font:600 15px/1.3 system-ui;text-align:left;border-radius:11px;background:#183847;border:1px solid #466477;color:#ecf6fa;white-space:normal;overflow-wrap:anywhere;margin:4px 0;text-decoration:none}
 #kneeSchool a,#kneeSchool button[data-mark=right]{background:#134540;color:#aff2db;border-color:#65d5b6}
 #kneeSchool button[data-mark=wrong]{background:#513039;color:#ffcfc4;border-color:#d99481}
 #kneeSchool button:disabled{opacity:1}
 #kneeSchool small{display:block;color:#b9d1de;margin:4px 0}
 #kneeSchool .ksPhoto{width:100%;max-width:510px;margin:auto;aspect-ratio:1;position:relative;overflow:hidden;background:black;border:0;padding:0}
 #kneeSchool .ksPhoto img{position:absolute;object-fit:contain;max-width:none;max-height:none;inset:0;padding:0;margin:0}
 #kneeSchool p{line-height:1.45}
 `;
 document.querySelector('main h1').after(school);
 school.append(style,content,warning);
 function menu(){
  const score=ids.filter(id=>progress[id]===1).length,retry=ids.filter(id=>progress[id]===-1);
  const grid=node('div');grid.className='ksGrid';
  content.replaceChildren(node('h2','УЦ колена · самопроверка'),node('p','Верно с последней попытки · '+score+' из '+ids.length));
  if(retry.length)content.append(button('Повторить ошибки · '+retry.length,()=>lesson({title:'Повторение',items:retry},0)));
  for(const entry of lessons){
   const {title,items}=entry;
   const b=button(title,()=>lesson(entry,Math.max(0,items.findIndex(id=>progress[id]!==1))));
   b.append(node('small',items.filter(id=>progress[id]===1).length+' / '+items.length));grid.append(b);
  }
  content.append(grid,node('small','Один и тот же случай в двух темах учитывается один раз. Ниже доступен диагностический навигатор.'));
  if(!location.hash)school.scrollIntoView({block:'start'});
 }
 function lesson(entry,i){
  const {title,items}=entry,id=items[i],photo=cases[id],c=data.get(id);
  const frame=node('button'),img=node('img'),choices=node('div'),answer=node('div');
  frame.type='button';frame.className='ksPhoto';frame.setAttribute('aria-label','Переключить прицельный и полный кадр');
  img.alt='Учебный МР-срез';img.src=photo.file;
  let full=false;
  function scale(){
   const [w,h,x,y]=full?[1,1,0,0]:photo.crop;
   img.style.cssText='width:'+100*w+'%;height:'+100*h+'%;left:'+(-100*x)+'%;top:'+(-100*y)+'%';
  }
  frame.onclick=()=>{full=!full;scale()};scale();frame.append(img);
  content.replaceChildren(button('‹ Все темы',menu),node('h3',title+' · '+(i+1)+' / '+items.length),frame,
   node('small','Оцените выделенный участок. Нажатие показывает исходную иллюстрацию, где могут быть другие примеры. Выберите подходящий разбор. Окончательный диагноз по одному кадру не устанавливают.'),choices,answer);
  const pool=lessons.includes(entry)?items:lessons.find(g=>g.items.includes(id)).items;
  const distance=x=>Math.abs(pool.indexOf(x)-pool.indexOf(id));
  const options=[id,...pool.filter(x=>cases[x].file!==photo.file).sort((a,b)=>distance(a)-distance(b)).slice(0,2)];
  for(let j=options.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[options[k],options[j]]=[options[j],options[k]]}
  function reveal(pick){
   const ok=pick===id;
   for(const b of choices.children){
    b.disabled=true;
    if(b.dataset.id===id)b.dataset.mark='right';
    else if(b.dataset.id===pick)b.dataset.mark='wrong';
   }
   if(pick){
    progress[id]=ok?1:-1;
    try{localStorage.setItem(key,JSON.stringify(progress))}catch{warning.textContent='Прогресс доступен только на этой странице.'}
   }
   const a=node('a','Открыть полный разбор →');a.href='#case='+id;
   answer.append(node('h3',(ok?'Верно · ':'Разбор · ')+photo.title),node('small',photo.caption));
   if(c)answer.append(node('strong','Признак'),node('p',c.sign),node('strong','Ловушка'),node('p',c.trap));
   answer.append(a,i+1<items.length?button('Следующий срез →',()=>lesson(entry,i+1)):button('К темам и результатам',menu));
   answer.scrollIntoView({block:'nearest'});
  }
  for(const option of options){
   const b=button(cases[option].title,()=>reveal(option));b.dataset.id=option;choices.append(b);
  }
  choices.append(button('Показать разбор без оценки',()=>reveal(null)));
  school.scrollIntoView({block:'start'});
 }
 menu();
}
