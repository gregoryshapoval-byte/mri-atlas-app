import {mountQuickAccess} from './quick-access.js';
export const coneRoute='orbit-navigator.html?compartment=mass&pattern=cone';
const routes=[
 ['Неврит','optic-pathway.html?topic=optic-neuritis&frame=2','неврит зрительного нерва зрительный нерв высокий сигнал t2 усиление'],
 ['Образование',coneRoute,'ретробульбарное образование образования орбиты за глазом узел опухоль масса интракональное экстракональное внутрикональное внекональное мышечный конус локализация'],
 ['Мышцы','orbit-muscles.html?topic=ted','утолщение мышц эндокринная офтальмопатия тиреоидная эоп ted'],
 ['Воспаление','orbit-inflammation.html?topic=cellulitis','целлюлит отек клетчатки инфекция флегмона'],
 ['Верхушка','orbit-apex.html?topic=compression','компрессия нерва верхушки орбиты сдавление'],
 ['Слёзная железа','orbit-lacrimal.html?topic=dacryoadenitis','дакриоаденит увеличение слезной железы'],
 ['Периневрит','optic-pathway.html?topic=perineuritis','оболочки зрительного нерва периневральное усиление'],
 ['Менингиома оболочки','orbit-tumors.html?topic=sheath-meningioma','менингиома зрительного нерва'],
 ['Кавернозная венозная мальформация','orbit-vascular.html?topic=cvm','гемангиома кавернома cvm интракональный узел'],
 ['Шваннома','orbit-tumors.html?topic=schwannoma','невринома'],
 ['Миозит','orbit-muscles.html?topic=myositis','мышца сухожилие'],
 ['Каротидно-кавернозное соустье','orbit-vascular.html?topic=ccf','соустье ккс расширение верхней глазной вены фистула'],
 ['Абсцесс','orbit-inflammation.html?topic=abscess','полость гной'],
 ['Лимфома','orbit-tumors.html?topic=lymphoma','низкий adc ограничение диффузии'],
 ['Ретинобластома','orbit-globe.html?topic=retinoblastoma','лейкокория ребенок'],
 ['Меланома','orbit-globe.html?topic=melanoma','сосудистая оболочка хориоидея'],
 ['MOG-ассоциированный неврит','optic-pathway.html?topic=mog-pattern','mogad мог'],
 ['Оптиконейромиелит','optic-pathway.html?topic=aqp4-pattern','aqp4 nmosd девик'],
 ['Неврит при рассеянном склерозе','optic-pathway.html?topic=ms-pattern','рс ms'],
 ['IgG4-ассоциированное поражение','orbit-inflammation.html?topic=igg4','igg4'],
 ['Мышечный конус в норме','brain.html?set=multiplanar&series=cor&frame=25&orbit=5823','анатомия конуса'],
 ['Отслойка сетчатки','orbit-globe.html?topic=retinal-detachment','глазное яблоко']
];
const fold=s=>s.toLowerCase().replace(/ё/g,'е').replace(/[^а-яa-z0-9]+/g,' ').trim();
export function orbitHits(s){
 const q=fold(s);if(!q)return [];
 return routes.filter(([name,,words])=>q.split(' ').every(w=>fold(name+' '+words).includes(w)))
 .map(([title,url])=>({title:url===coneRoute?'Образование · внутри или вне конуса':title,url,kind:'К разбору'}))
}

function findings(){
 const shot=(title,caption,url,file,crop)=>({title,caption,url,file,crop});
 const atlas={
  "4902cor":shot("II · Зрительный нерв","Корональная T1 · 25","brain.html?set=multiplanar&series=cor&frame=25&orbit=4902","brain-images/cor-025.jpg",[3.20667,4.24,0.61333,1.74]),
  "4902ax":shot("II · Зрительный нерв","Аксиальная T1 · 81","brain.html?set=multiplanar&series=ax&frame=81&orbit=4902","brain-images/ax-081.jpg",[3.20667,4.24,0.84667,0.88667]),
  "5823cor":shot("Мышечный конус","Корональная T1 · 25","brain.html?set=multiplanar&series=cor&frame=25&orbit=5823","brain-images/cor-025.jpg",[3.20667,4.24,0.56,1.77333]),
  "5821cor":shot("Интракональная клетчатка","Корональная T1 · 25","brain.html?set=multiplanar&series=cor&frame=25&orbit=5821","brain-images/cor-025.jpg",[3.20667,4.24,0.50667,1.83333]),
  "5822cor":shot("Экстракональная клетчатка","Корональная T1 · 25","brain.html?set=multiplanar&series=cor&frame=25&orbit=5822","brain-images/cor-025.jpg",[3.20667,4.24,0.34667,1.64667]),
  "5014cor":shot("Медиальная прямая мышца глаза","Корональная T1 · 25","brain.html?set=multiplanar&series=cor&frame=25&orbit=5014","brain-images/cor-025.jpg",[3.20667,4.24,0.79667,1.8]),
  "5017cor":shot("Нижняя прямая мышца глаза","Корональная T1 · 25","brain.html?set=multiplanar&series=cor&frame=25&orbit=5017","brain-images/cor-025.jpg",[3.20667,4.24,0.55667,1.97667]),
  "5015ax":shot("Латеральная прямая мышца глаза","Аксиальная T1 · 81","brain.html?set=multiplanar&series=ax&frame=81&orbit=5015","brain-images/ax-081.jpg",[3.20667,4.24,0.36667,0.48444]),
  "5016cor":shot("Верхняя прямая мышца глаза","Корональная T1 · 25","brain.html?set=multiplanar&series=cor&frame=25&orbit=5016","brain-images/cor-025.jpg",[3.20667,4.24,0.55667,1.54667]),
  "5820ax":shot("Орбитальная жировая клетчатка","Аксиальная T1 · 78","brain.html?set=multiplanar&series=ax&frame=78&orbit=5820","brain-images/ax-078.jpg",[3.20667,4.24,0.56667,0.49167]),
  "5821ax":shot("Интракональная клетчатка","Аксиальная T1 · 78","brain.html?set=multiplanar&series=ax&frame=78&orbit=5821","brain-images/ax-078.jpg",[3.20667,4.24,0.575,0.47333]),
  "5822ax":shot("Экстракональная клетчатка","Аксиальная T1 · 81","brain.html?set=multiplanar&series=ax&frame=81&orbit=5822","brain-images/ax-081.jpg",[3.20667,4.24,0.29333,0.4]),
  "4305cor":shot("Верхушки орбит","Корональная T1 · 38","brain.html?set=multiplanar&series=cor&frame=38&orbit=4305","brain-images/cor-038.jpg",[3.20667,4.24,0.78667,1.77333]),
  "4314cor":shot("Зрительный канал","Корональная T1 · 43","brain.html?set=multiplanar&series=cor&frame=43&orbit=4314","brain-images/cor-043.jpg",[3.20667,4.24,0.86,1.76]),
  "4315cor":shot("Верхняя глазничная щель","Корональная T1 · 43","brain.html?set=multiplanar&series=cor&frame=43&orbit=4315","brain-images/cor-043.jpg",[3.20667,4.24,0.77333,1.84]),
  "5830ax":shot("Слёзная железа","Аксиальная T1 · 77","brain.html?set=multiplanar&series=ax&frame=77&orbit=5830","brain-images/ax-077.jpg",[3.20667,4.24,0.2,0.10667]),
  "5830cor":shot("Слёзная железа","Корональная T1 · 17","brain.html?set=multiplanar&series=cor&frame=17&orbit=5830","brain-images/cor-017.jpg",[3.20667,4.24,0.20667,1.55333]),
  "5831ax":shot("Слёзный мешок","Аксиальная T1 · 81","brain.html?set=multiplanar&series=ax&frame=81&orbit=5831","brain-images/ax-081.jpg",[3.20667,4.24,0.77333,0.08667]),
  "5810ax":shot("Глазное яблоко","Аксиальная T1 · 81","brain.html?set=multiplanar&series=ax&frame=81&orbit=5810","brain-images/ax-081.jpg",[3.20667,4.24,0.45333,0.12667]),
  "5811ax":shot("Стекловидное тело","Аксиальная T1 · 81","brain.html?set=multiplanar&series=ax&frame=81&orbit=5811","brain-images/ax-081.jpg",[3.20667,4.24,0.45333,0.16]),
  "5812ax":shot("Хрусталик","Аксиальная T1 · 81","brain.html?set=multiplanar&series=ax&frame=81&orbit=5812","brain-images/ax-081.jpg",[3.20667,4.24,0.45333,0.0]),
  "5814ax":shot("Склера","Аксиальная T1 · 81","brain.html?set=multiplanar&series=ax&frame=81&orbit=5814","brain-images/ax-081.jpg",[3.20667,4.24,0.45333,0.35333]),
  "5842cor":shot("Медиальная стенка орбиты","Корональная T1 · 25","brain.html?set=multiplanar&series=cor&frame=25&orbit=5842","brain-images/cor-025.jpg",[3.20667,4.24,0.82,1.79333]),
  "5810cor":shot("Глазное яблоко","Корональная T1 · 17","brain.html?set=multiplanar&series=cor&frame=17&orbit=5810","brain-images/cor-017.jpg",[3.20667,4.24,0.46667,1.74667]),
  "4917ax":shot("Зрительный перекрёст (хиазма)","Аксиальная T1 · 79","brain.html?set=multiplanar&series=ax&frame=79&orbit=4917","brain-images/ax-079.jpg",[3.20667,4.24,1.16,1.14667]),
  "4902sag":shot("II · Зрительный нерв","Сагиттальная T1 · 29","brain.html?set=multiplanar&series=sag&frame=29&orbit=4902","brain-images/sag-029.jpg",[3.20667,4.24,0.0,1.43333])
 };
 const casesByFrame={
  "o.optic-neuritis:2":shot("Острый неврит зрительного нерва","Повышенный сигнал справа","optic-pathway.html?topic=optic-neuritis&frame=2","optic-cases/neuritis.png",[5.74761,4.34783,0.47709,2.6087]),
  "o.ms-pattern":shot("Рассеянный склероз (РС)","Корональная · кадр 1","optic-pathway.html?topic=ms-pattern&frame=1","optic-cases/ms.jpg",[6.16973,2.17391,2.58487,1.15217]),
  "o.mog-pattern":shot("MOGAD · антитела к гликопротеину миелина олигодендроцитов","Корональная · кадр 1","optic-pathway.html?topic=mog-pattern&frame=1","optic-cases/mog.jpg",[8.90943,6.66667,1.7719,1.2]),
  "o.aqp4-pattern:2":shot("AQP4-NMOSD · заболевания спектра оптиконейромиелита с антителами к аквапорину-4","Аксиальная · кадр 2","optic-pathway.html?topic=aqp4-pattern&frame=2","optic-cases/aqp.jpg",[3.63025,3.84615,2.09563,2.5]),
  "o.perineuritis":shot("Периневрит · воспаление оболочек","Аксиальная · кадр 1","optic-pathway.html?topic=perineuritis&frame=1","optic-cases/peri-ax.jpg",[4.53333,1.72414,3.308,0.2069]),
  "t.sheath-meningioma:3":shot("Менингиома оболочки зрительного нерва","Аксиальная · кадр 3","orbit-tumors.html?topic=sheath-meningioma&frame=3","orbit-tumor-cases/onsm.png",[3.54096,2.32558,0.68622,1.18605]),
  "t.glioma:2":shot("Глиома зрительного нерва","Аксиальная · кадр 2","orbit-tumors.html?topic=glioma&frame=2","orbit-tumor-cases/glioma-15t.jpg",[6.89637,1.0,3.316,0.0]),
  "v.cvm":shot("Кавернозная венозная мальформация (кавернозная гемангиома)","Аксиальная · кадр 1","orbit-vascular.html?topic=cvm&frame=1","orbit-vascular-cases/cvm.jpg",[2.71429,4.02241,0.0,0.03333]),
  "t.schwannoma:2":shot("Шваннома орбиты","Аксиальная · кадр 2","orbit-tumors.html?topic=schwannoma&frame=2","orbit-tumor-cases/schwannoma.jpg",[4.25906,2.32558,2.31098,0.02326]),
  "t.lymphoma:3":shot("Лимфома орбиты · MALT-лимфома","Аксиальная · кадр 3","orbit-tumors.html?topic=lymphoma&frame=3","orbit-tumor-cases/malt.png",[4.34018,2.32558,0.19443,1.18605]),
  "t.neurofibroma":shot("Нейрофиброма орбиты","Аксиальная · кадр 1","orbit-tumors.html?topic=neurofibroma&frame=1","orbit-tumor-cases/neurofibroma.png",[4.95757,2.32558,0.29321,0.02326]),
  "t.metastasis":shot("Метастатическое поражение орбиты","Аксиальная · кадр 1","orbit-tumors.html?topic=metastasis&frame=1","orbit-tumor-cases/metastasis.png",[3.27265,2.32558,0.02362,0.02326]),
  "t.dermoid":shot("Дермоидная киста · опухолеподобное образование","Корональная · кадр 1","orbit-tumors.html?topic=dermoid&frame=1","orbit-tumor-cases/dermoid.png",[4.48601,1.16279,1.00281,0.02326]),
  "t.epidermoid":shot("Эпидермоидная киста · опухолеподобное образование","Аксиальная · кадр 1","orbit-tumors.html?topic=epidermoid&frame=1","orbit-tumor-cases/epidermoid.png",[3.9381,1.16279,0.81926,0.02326]),
  "t.rms":shot("Рабдомиосаркома орбиты","Аксиальная · кадр 1","orbit-tumors.html?topic=rms&frame=1","orbit-tumor-cases/rms.png",[3.45069,2.32558,0.65598,0.02326]),
  "m.ted":shot("Эндокринная (тиреоидная) офтальмопатия","Корональная · кадр 1","orbit-muscles.html?topic=ted&frame=1","orbit-muscle-cases/ted-15t.png",[4.16523,1.2987,0.55172,0.1039]),
  "m.ted:2":shot("Эндокринная (тиреоидная) офтальмопатия","Сагиттальная · кадр 2","orbit-muscles.html?topic=ted&frame=2","orbit-muscle-cases/ted-15t.png",[4.78691,1.49254,2.63543,0.40299]),
  "m.myositis:2":shot("Орбитальный миозит · дифференциация с офтальмопатией","Корональная · кадр 2","orbit-muscles.html?topic=myositis&frame=2","orbit-muscle-cases/myositis-15t.png",[6.96494,1.42857,3.36554,0.35714]),
  "m.activity":shot("Активность и хронические изменения","Корональная · кадр 1","orbit-muscles.html?topic=activity&frame=1","orbit-muscle-cases/ted-stir-followup.jpg",[4.23807,2.22222,0.62309,0.86667]),
  "m.activity:2":shot("Активность и хронические изменения","Корональная · кадр 2","orbit-muscles.html?topic=activity&frame=2","orbit-muscle-cases/ted-stir-followup.jpg",[4.23807,2.22222,2.67856,0.86667]),
  "i.igg4":shot("IgG4-ассоциированное заболевание орбит","Корональная · кадр 1","orbit-inflammation.html?topic=igg4&frame=1","orbit-inflammation-cases/igg-cor.png",[5.72267,2.04082,0.53008,1.04082]),
  "i.preseptal":shot("Пресептальный целлюлит и абсцесс века","Аксиальная · кадр 1","orbit-inflammation.html?topic=preseptal&frame=1","orbit-inflammation-cases/pre-stir.jpg",[2.04082,2.04082,0.43878,0.12245]),
  "i.cellulitis":shot("Постсептальный орбитальный целлюлит","Корональная · кадр 1","orbit-inflammation.html?topic=cellulitis&frame=1","orbit-inflammation-cases/cell-stir.jpg",[2.08333,2.08333,0.58333,0.79167]),
  "i.cellulitis:2":shot("Постсептальный орбитальный целлюлит","Аксиальная · кадр 2","orbit-inflammation.html?topic=cellulitis&frame=2","orbit-inflammation-cases/cell-ce.jpg",[1.78571,1.78571,0.42857,0.17857]),
  "i.idiopathic":shot("Идиопатическое воспаление орбиты (псевдотумор)","Корональная · кадр 1","orbit-inflammation.html?topic=idiopathic&frame=1","orbit-inflammation-cases/ioi-cor.jpg",[4.03914,2.12766,0.36842,0.04255]),
  "i.sclerosing":shot("Склерозирующее идиопатическое воспаление","Аксиальная · кадр 1","orbit-inflammation.html?topic=sclerosing&frame=1","orbit-inflammation-cases/fib-t2.png",[4.23251,1.0,0.20895,0.0]),
  "a.compression":shot("Компрессионная оптическая нейропатия при тиреоидной офтальмопатии","Корональная · кадр 1","orbit-apex.html?topic=compression&frame=1","orbit-muscle-cases/apex-cor.jpg",[3.39007,2.12766,1.19504,0.70213]),
  "a.compression:3":shot("Компрессионная оптическая нейропатия при тиреоидной офтальмопатии","Аксиальная · кадр 3","orbit-apex.html?topic=compression&frame=3","orbit-muscle-cases/apex-ax.png",[1.99149,1.25,0.49575,0.1]),
  "a.fungal-apex":shot("Инвазивный риносинусит и распространение к верхушке","Корональная · кадр 1","orbit-apex.html?topic=fungal-apex&frame=1","orbit-inflammation-cases/fungal-sinonasal.jpg",[3.1746,2.3702,0.0254,1.33691]),
  "a.infection":shot("Орбитальная инфекция и внутричерепные осложнения","Корональная · кадр 1","orbit-apex.html?topic=infection&frame=1","orbit-inflammation-cases/peri-ce.jpg",[2.17391,2.17391,0.66304,0.8913]),
  "a.meningioma":shot("Менингиома с интракраниальным/орбитальным компонентом","Аксиальная · кадр 1","orbit-apex.html?topic=meningioma&frame=1","orbit-tumor-cases/secondary-meningioma.jpg",[7.82941,1.0,0.47868,0.0]),
  "a.thrombosis":shot("Тромбоз кавернозного синуса","Аксиальная · кадр 1","orbit-apex.html?topic=thrombosis&frame=1","orbit-vascular-cases/cst.jpg",[5.01445,3.88274,1.07755,0.23529]),
  "l.dacryoadenitis":shot("Дакриоаденит · воспаление слёзной железы","Корональная · кадр 1","orbit-lacrimal.html?topic=dacryoadenitis&frame=1","orbit-inflammation-cases/dac-t2.jpg",[1.78571,1.78571,0.375,0.53571]),
  "l.igg4":shot("IgG4-ассоциированное заболевание слёзных желёз","Корональная · кадр 1","orbit-lacrimal.html?topic=igg4&frame=1","orbit-inflammation-cases/igg-cor.png",[5.72267,2.04082,0.53008,1.04082]),
  "l.lymphoma:3":shot("Лимфома слёзной железы","Аксиальная · кадр 3","orbit-lacrimal.html?topic=lymphoma&frame=3","orbit-tumor-cases/malt.png",[4.34018,2.32558,0.19443,1.18605]),
  "l.pleomorphic:5":shot("Плеоморфная аденома слёзной железы","Аксиальная · кадр 5","orbit-lacrimal.html?topic=pleomorphic&frame=5","orbit-tumor-cases/pleomorphic.jpg",[3.36316,5.08466,0.67711,3.38977]),
  "l.adenoid-cystic":shot("Аденоидно-кистозная карцинома","Аксиальная · кадр 1","orbit-lacrimal.html?topic=adenoid-cystic&frame=1","orbit-tumor-cases/adenoid-cystic.jpg",[3.22581,3.25244,0.01613,0.2318]),
  "l.carcinoma":shot("Карцинома слёзной железы · инвазивный паттерн","Аксиальная · кадр 1","orbit-lacrimal.html?topic=carcinoma&frame=1","orbit-tumor-cases/lacrimal-ca.png",[3.85859,2.32558,0.11737,0.02326]),
  "l.dacryocystocele":shot("Дакриоцистоцеле · расширение слёзного мешка","Корональная · кадр 1","orbit-lacrimal.html?topic=dacryocystocele&frame=1","orbit-lacrimal-cases/dacryocystocele.png",[4.12636,1.38889,0.49033,0.11111]),
  "g.melanoma:1":shot("Меланома сосудистой оболочки","T1","orbit-globe.html?topic=melanoma&frame=1","orbit-globe-cases/melanoma.png",[6.93013,1.0101,1.16323,0.00505]),
  "g.melanoma:2":shot("Меланома сосудистой оболочки","T2","orbit-globe.html?topic=melanoma&frame=2","orbit-globe-cases/melanoma.png",[6.93013,1.0101,3.57491,0.00505]),
  "g.melanoma:3":shot("Меланома сосудистой оболочки","После контрастирования","orbit-globe.html?topic=melanoma&frame=3","orbit-globe-cases/melanoma.png",[7.14669,1.04167,6.06424,0.03125]),
  "g.choroid-metastasis":shot("Метастаз в сосудистую оболочку","Аксиальная · кадр 1","orbit-globe.html?topic=choroid-metastasis&frame=1","orbit-globe-cases/choroid-met.png",[5.59479,1.28205,1.62602,0.02564]),
  "g.retinal-detachment":shot("Отслойка сетчатки","Аксиальная · кадр 1","orbit-globe.html?topic=retinal-detachment&frame=1","orbit-globe-cases/rb-detachment.png",[3.65154,2.8169,2.35733,0.0]),
  "g.scleritis":shot("Задний склерит","Сагиттальная · кадр 1","orbit-globe.html?topic=scleritis&frame=1","orbit-inflammation-cases/scleritis.png",[2.88059,1.11111,1.79007,0.06667]),
  "g.coloboma":shot("Колобома, микрофтальм и колобоматозная киста","Аксиальная · кадр 1","orbit-globe.html?topic=coloboma&frame=1","orbit-globe-cases/coloboma.png",[3.14657,1.0,0.36531,0.0]),
  "v.ccf":shot("Каротидно-кавернозное соустье","Аксиальная · кадр 1","orbit-vascular.html?topic=ccf&frame=1","orbit-vascular-cases/ccf.jpg",[5.71212,2.38095,0.81379,0.30952]),
  "v.ccf:2":shot("Каротидно-кавернозное соустье","Аксиальная · кадр 2","orbit-vascular.html?topic=ccf&frame=2","orbit-vascular-cases/ccf.jpg",[3.33333,1.38942,1.2,0.18081]),
  "v.avm":shot("Артериовенозная мальформация орбиты","Аксиальная · кадр 1","orbit-vascular.html?topic=avm&frame=1","orbit-vascular-cases/low-flow.png",[3.79643,4.41071,2.37188,3.225]),
  "v.cs-thrombosis":shot("Тромбоз кавернозного синуса","Аксиальная · кадр 1","orbit-vascular.html?topic=cs-thrombosis&frame=1","orbit-vascular-cases/cst.jpg",[5.01445,3.88274,1.07755,0.23529]),
  "v.thrombosed-vm":shot("Тромбоз и кровоизлияние в мальформацию","Аксиальная · кадр 1","orbit-vascular.html?topic=thrombosed-vm&frame=1","orbit-vascular-cases/low-flow.png",[3.1543,3.66469,0.1457,1.47478]),
  "v.lymphatic":shot("Лимфатическая мальформация · макрокистозная / микрокистозная","Аксиальная · кадр 1","orbit-vascular.html?topic=lymphatic&frame=1","orbit-vascular-cases/low-flow.png",[2.96596,3.44587,0.0,0.07187]),
  "v.vlm":shot("Венозно-лимфатическая мальформация","Аксиальная · кадр 1","orbit-vascular.html?topic=vlm&frame=1","orbit-vascular-cases/low-flow.png",[3.79643,4.41071,0.67029,3.225]),
  "v.hemangioma":shot("Инфантильная гемангиома орбиты · сосудистая опухоль","Аксиальная · кадр 1","orbit-vascular.html?topic=hemangioma&frame=1","orbit-vascular-cases/infantile.png",[2.93367,2.08333,0.02806,0.0]),
  "t.dlbcl:4":shot("Диффузная крупноклеточная B-клеточная лимфома","Участок низкого ИКД","orbit-tumors.html?topic=dlbcl&frame=4","orbit-tumor-cases/dlbcl.jpg",[3.22581,4.87034,1.62903,1.854]),
  "l.pleomorphic:3":shot("Плеоморфная аденома слёзной железы","Высокий сигнал на карте ИКД","orbit-lacrimal.html?topic=pleomorphic&frame=3","orbit-tumor-cases/pleomorphic.jpg",[3.36316,5.08466,0.67711,1.69489]),
  "i.myositis:2":shot("Орбитальный миозит","Карта ИКД","orbit-inflammation.html?topic=myositis&frame=2","orbit-inflammation-cases/myo-ce.png",[2.04082,2.87945,1.04082,0.21986]),
  "i.igg4:3":shot("IgG4-ассоциированное заболевание орбит","DWI","orbit-inflammation.html?topic=igg4&frame=3","orbit-inflammation-cases/igg-cor.png",[5.72267,2.04082,2.61885,1.04082]),
  "i.sclerosing:3":shot("Склерозирующее идиопатическое воспаление","DWI","orbit-inflammation.html?topic=sclerosing&frame=3","orbit-inflammation-cases/fib-t2.png",[4.23251,1.0,1.63742,0.0]),
  "i.preseptal:2":shot("Пресептальный целлюлит и абсцесс века","Аксиальная · кадр 2","orbit-inflammation.html?topic=preseptal&frame=2","orbit-inflammation-cases/pre-ce.jpg",[2.04082,2.04082,0.43878,0.12245]),
  "i.abscess":shot("Интраорбитальный абсцесс","Корональная · кадр 1","orbit-inflammation.html?topic=abscess&frame=1","orbit-inflammation-cases/abs-stir.jpg",[1.72414,1.72414,0.37931,0.5]),
  "i.abscess:2":shot("Интраорбитальный абсцесс","Корональная · кадр 2","orbit-inflammation.html?topic=abscess&frame=2","orbit-inflammation-cases/abs-ce.jpg",[1.75439,1.75439,0.41228,0.47368]),
  "i.complications":shot("Осложнения: периневрит, верхушка, кавернозный синус","Корональная · кадр 1","orbit-inflammation.html?topic=complications&frame=1","orbit-inflammation-cases/peri-ce.jpg",[2.17391,2.17391,0.66304,0.8913]),
  "i.fungal":shot("Подозрение на инвазивный грибковый риносинусит","Корональная · кадр 1","orbit-inflammation.html?topic=fungal&frame=1","orbit-inflammation-cases/fungal-sinonasal.jpg",[3.1746,2.3702,0.0254,1.33691]),
  "i.fungal:2":shot("Подозрение на инвазивный грибковый риносинусит","Аксиальная · кадр 2","orbit-inflammation.html?topic=fungal&frame=2","orbit-inflammation-cases/fungal-sinonasal.jpg",[3.22581,2.40843,1.1129,1.24611]),
  "g.retinoblastoma":shot("Ретинобластома · первичная внутриглазная опухоль","Сагиттальная · кадр 1","orbit-globe.html?topic=retinoblastoma&frame=1","orbit-globe-cases/rb-calcification.png",[1.96078,1.03268,0.96078,0.01634]),
  "g.rb-invasion:5":shot("Ретинобластома · хориоидея, склера и ретроламинарная инвазия","Аксиальная · кадр 5","orbit-globe.html?topic=rb-invasion&frame=5","orbit-globe-cases/rb-sclera.png",[2.0,2.12,1.0,0.1254]),
  "g.trilateral":shot("Трилатеральная ретинобластома · внутричерепные эмбриональные опухоли","Сагиттальная · кадр 1","orbit-globe.html?topic=trilateral&frame=1","orbit-globe-cases/rb-trilateral.png",[2.77778,2.42798,0.27778,0.1677]),
  "g.coats":shot("Болезнь Коатса · экссудативная ретинопатия","Аксиальная · кадр 1","orbit-globe.html?topic=coats&frame=1","orbit-globe-cases/coats-cyst.png",[4.34783,5.52607,0.21739,0.14931]),
  "g.pfv":shot("Персистирующая фетальная сосудистая сеть (ПФСС, PFV)","Аксиальная · кадр 1","orbit-globe.html?topic=pfv&frame=1","orbit-globe-cases/pfv-enhancement.png",[4.29185,5.8488,0.16738,0.15799]),
  "g.pediatric-extraocular":shot("Детские внеокулярные опухоли · рабдомиосаркома","Аксиальная · кадр 1","orbit-globe.html?topic=pediatric-extraocular&frame=1","orbit-tumor-cases/rms.png",[3.45069,2.32558,0.65598,0.02326]),
  "t.glioma:3":shot("Глиома зрительного нерва","Аксиальная · кадр 3","orbit-tumors.html?topic=glioma&frame=3","orbit-tumor-cases/glioma-15t.jpg",[6.89637,1.0,5.61477,0.0]),
  "v.cvm:4":shot("Кавернозная венозная мальформация (кавернозная гемангиома)","37 с","orbit-vascular.html?topic=cvm&frame=4","orbit-vascular-cases/cvm.jpg",[2.03571,3.01681,1.03466,1.0084]),
  "v.cvm:5":shot("Кавернозная венозная мальформация (кавернозная гемангиома)","70 с","orbit-vascular.html?topic=cvm&frame=5","orbit-vascular-cases/cvm.jpg",[2.04,3.02316,0.00105,2.02316]),
  "v.cvm:6":shot("Кавернозная венозная мальформация (кавернозная гемангиома)","103 с","orbit-vascular.html?topic=cvm&frame=6","orbit-vascular-cases/cvm.jpg",[2.04,3.02316,1.03789,2.02316]),
  "o.chiasm":shot("Хиазма и прехиазмальные сегменты","Аксиальная · кадр 1","optic-pathway.html?topic=chiasm&frame=1","brain-images/ax-079.jpg",[2.3634,3.125,0.6817,0.40625]),
  "o.tracts":shot("Зрительные тракты, лучистость и кора","Аксиальная · кадр 1","optic-pathway.html?topic=tracts&frame=1","brain-images/ax-067.jpg",[1.89072,2.5,0.49263,0.9]),
  "t.glioma:6":shot("Глиома зрительного нерва","Корональная · кадр 6","orbit-tumors.html?topic=glioma&frame=6","orbit-tumor-cases/nf1-glioma.png",[3.89457,2.32558,0.80468,1.18605])
 };
 return [
  {key:"nerve",title:"Зрительный нерв",head:"Зрительный нерв и его оболочки",icon:["#77decd","M2 12Q12 0 22 12Q12 24 2 12ZM9 12a3 3 0 1 0 6 0a3 3 0 1 0-6 0"],
   action:{"title":"Протокол исследования орбит","url":"orbit-protocol.html"},
   normal:[atlas["4902cor"],atlas["4902ax"]],
   items:[casesByFrame["o.optic-neuritis:2"],casesByFrame["o.ms-pattern"],casesByFrame["o.mog-pattern"],casesByFrame["o.aqp4-pattern:2"],casesByFrame["o.perineuritis"],casesByFrame["t.sheath-meningioma:3"],casesByFrame["t.glioma:2"]]},
  {key:"mass",title:"Образо­вание",head:"Образование орбиты · отношение к конусу",icon:["#8ebffd","M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M11 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0"],
   action:{"title":"Внутри или вне конуса · навигатор","url":"orbit-navigator.html?compartment=mass&pattern=cone"},
   normal:[atlas["5823cor"],atlas["5821cor"],atlas["5822cor"]],
   items:[casesByFrame["v.cvm"],casesByFrame["t.schwannoma:2"],casesByFrame["t.lymphoma:3"],casesByFrame["t.neurofibroma"],casesByFrame["t.metastasis"],casesByFrame["t.dermoid"],casesByFrame["t.epidermoid"],casesByFrame["t.rms"]]},
  {key:"muscles",title:"Мышцы",head:"Утолщение глазодвигательных мышц",icon:["#f5c276","M2 5Q12 12 22 5M2 18Q12 11 22 18M2 12H22"],
   normal:[atlas["5014cor"],atlas["5017cor"],atlas["5015ax"],atlas["5016cor"]],
   items:[casesByFrame["m.ted"],casesByFrame["m.ted:2"],casesByFrame["m.myositis:2"],casesByFrame["m.activity"],casesByFrame["m.activity:2"],casesByFrame["i.igg4"]]},
  {key:"fat",title:"Клетчатка",head:"Отёк и инфильтрация клетчатки",icon:["#e6a1cb","M3 4H21V20H3ZM7 9h1m4 0h1m4 0h1M9 15h1m4 0h1"],
   normal:[atlas["5820ax"],atlas["5821ax"],atlas["5822ax"]],
   items:[casesByFrame["i.preseptal"],casesByFrame["i.cellulitis"],casesByFrame["i.cellulitis:2"],casesByFrame["i.idiopathic"],casesByFrame["i.sclerosing"],casesByFrame["i.igg4"]]},
  {key:"apex",title:"Верхушка",head:"Верхушка орбиты и зрительный канал",icon:["#b2a1ff","M3 4L20 12L3 20ZM12 12H22"],
   normal:[atlas["4305cor"],atlas["4314cor"],atlas["4315cor"]],
   items:[casesByFrame["a.compression"],casesByFrame["a.compression:3"],casesByFrame["a.fungal-apex"],casesByFrame["a.infection"],casesByFrame["a.meningioma"],casesByFrame["a.thrombosis"]]},
  {key:"tear",title:"Слёзная железа",head:"Слёзная железа и слёзный мешок",icon:["#89dce9","M12 2Q1 14 7 19Q12 24 17 19Q23 14 12 2ZM8 14Q8 17 11 18"],
   normal:[atlas["5830ax"],atlas["5830cor"],atlas["5831ax"]],
   items:[casesByFrame["l.dacryoadenitis"],casesByFrame["l.igg4"],casesByFrame["l.lymphoma:3"],casesByFrame["l.pleomorphic:5"],casesByFrame["l.adenoid-cystic"],casesByFrame["l.carcinoma"],casesByFrame["l.dacryocystocele"]]},
  {key:"globe",title:"Глазное яблоко",head:"Внутриглазные изменения",icon:["#77decd","M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M7 5Q15 12 7 19"],
   normal:[atlas["5810ax"],atlas["5811ax"],atlas["5812ax"],atlas["5814ax"]],
   items:[casesByFrame["g.melanoma:1"],casesByFrame["g.melanoma:2"],casesByFrame["g.melanoma:3"],casesByFrame["g.choroid-metastasis"],casesByFrame["g.retinal-detachment"],casesByFrame["g.scleritis"],casesByFrame["g.coloboma"]]},
  {key:"veins",title:"Сосуды",head:"Сосудистые изменения и тромбоз",icon:["#8ebffd","M10 22V12L3 5M10 12L20 2M10 17L20 11M15 7V2"],
   items:[casesByFrame["v.ccf"],casesByFrame["v.ccf:2"],casesByFrame["v.avm"],casesByFrame["v.cs-thrombosis"],casesByFrame["v.thrombosed-vm"],casesByFrame["v.lymphatic"],casesByFrame["v.vlm"],casesByFrame["v.hemangioma"]]},
  {key:"dwi",title:"DWI / ИКД",head:"Диффузия · сравнение наблюдений",icon:["#f5c276","M6 3V20L2 16M6 20L10 16M18 21V4L14 8M18 4L22 8"],
   items:[casesByFrame["t.dlbcl:4"],casesByFrame["l.pleomorphic:3"],casesByFrame["i.myositis:2"],casesByFrame["i.igg4:3"],casesByFrame["i.sclerosing:3"]]},
  {key:"infect",title:"Инфекция",head:"Целлюлит, абсцесс и осложнения",icon:["#e6a1cb","M12 2L22 21H2ZM12 9V14M12 17V18"],
   normal:[atlas["5842cor"],atlas["5820ax"]],
   items:[casesByFrame["i.preseptal:2"],casesByFrame["i.cellulitis"],casesByFrame["i.abscess"],casesByFrame["i.abscess:2"],casesByFrame["i.complications"],casesByFrame["i.fungal"],casesByFrame["i.fungal:2"]]},
  {key:"child",title:"У детей",head:"Детские орбитальные и внутриглазные образования",icon:["#b2a1ff","M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 10h1m6 0h1M8 15Q12 19 16 15"],
   normal:[atlas["5810cor"],atlas["4902ax"]],
   items:[casesByFrame["g.retinoblastoma"],casesByFrame["g.rb-invasion:5"],casesByFrame["g.trilateral"],casesByFrame["g.coats"],casesByFrame["g.pfv"],casesByFrame["g.pediatric-extraocular"],casesByFrame["t.glioma:3"]]},
  {key:"enhance",title:"Усиление",head:"Накопление контраста · динамика и распределение",icon:["#89dce9","M2 21H22M2 21V3M4 17L10 8L16 6L22 4"],
   items:[casesByFrame["v.cvm:4"],casesByFrame["v.cvm:5"],casesByFrame["v.cvm:6"],casesByFrame["t.sheath-meningioma:3"],casesByFrame["g.melanoma:3"],casesByFrame["l.pleomorphic:5"]]},
  {key:"chiasm",title:"Хиазма",head:"Зрительный путь и хиазма",icon:["#77decd","M3 4C14 4 10 20 21 20M3 20C14 20 10 4 21 4"],
   normal:[atlas["4917ax"],atlas["4902sag"]],
   items:[casesByFrame["o.chiasm"],casesByFrame["o.tracts"],casesByFrame["o.aqp4-pattern:2"],casesByFrame["t.glioma:6"]]}
 ];
}

export function orbitHome(host){
 mountQuickAccess(host,{routes:findingRoutes,area:'orbits',id:'orbitStart',groups:findings()});
}

// Match stable destinations, independent of gallery order.
const findingRoutes={
 nerve:[
  ["Изменён сигнал нерва","optic-pathway.html?topic=optic-neuritis&frame=2","optic-pathway.html?topic=ms-pattern&frame=1","optic-pathway.html?topic=mog-pattern&frame=1","optic-pathway.html?topic=aqp4-pattern&frame=2"],
  ["Утолщены оболочки","optic-pathway.html?topic=perineuritis&frame=1","orbit-tumors.html?topic=sheath-meningioma&frame=3"],
  ["Объёмное расширение нерва","orbit-tumors.html?topic=glioma&frame=2"]
 ],
 mass:[
  ["Ограниченный узел","orbit-vascular.html?topic=cvm&frame=1","orbit-tumors.html?topic=schwannoma&frame=2","orbit-tumors.html?topic=neurofibroma&frame=1"],
  ["Кистозный очаг","orbit-tumors.html?topic=dermoid&frame=1","orbit-tumors.html?topic=epidermoid&frame=1"],
  ["Опухолевая инфильтрация","orbit-tumors.html?topic=lymphoma&frame=3","orbit-tumors.html?topic=metastasis&frame=1","orbit-tumors.html?topic=rms&frame=1"]
 ],
 muscles:[
  ["Увеличение мышц и активность процесса","orbit-muscles.html?topic=ted&frame=1","orbit-muscles.html?topic=ted&frame=2","orbit-muscles.html?topic=activity&frame=1","orbit-muscles.html?topic=activity&frame=2"],
  ["Воспалительные изменения","orbit-muscles.html?topic=myositis&frame=2","orbit-inflammation.html?topic=igg4&frame=1"]
 ],
 fat:[
  ["До или за перегородкой","orbit-inflammation.html?topic=preseptal&frame=1","orbit-inflammation.html?topic=cellulitis&frame=1","orbit-inflammation.html?topic=cellulitis&frame=2"],
  ["Инфильтрация клетчатки","orbit-inflammation.html?topic=idiopathic&frame=1","orbit-inflammation.html?topic=sclerosing&frame=1","orbit-inflammation.html?topic=igg4&frame=1"]
 ],
 apex:[
  ["Сдавление нерва","orbit-apex.html?topic=compression&frame=1","orbit-apex.html?topic=compression&frame=3"],
  ["Распространение инфекции","orbit-apex.html?topic=fungal-apex&frame=1","orbit-apex.html?topic=infection&frame=1"],
  ["Кавернозный синус и опухоль","orbit-apex.html?topic=meningioma&frame=1","orbit-apex.html?topic=thrombosis&frame=1"]
 ],
 tear:[
  ["Увеличение железы","orbit-lacrimal.html?topic=dacryoadenitis&frame=1","orbit-lacrimal.html?topic=igg4&frame=1"],
  ["Узел в железе","orbit-lacrimal.html?topic=lymphoma&frame=3","orbit-lacrimal.html?topic=pleomorphic&frame=5","orbit-lacrimal.html?topic=adenoid-cystic&frame=1","orbit-lacrimal.html?topic=carcinoma&frame=1"],
  ["Слёзный мешок","orbit-lacrimal.html?topic=dacryocystocele&frame=1"]
 ],
 globe:[
  ["Узел сосудистой оболочки","orbit-globe.html?topic=melanoma&frame=1","orbit-globe.html?topic=melanoma&frame=2","orbit-globe.html?topic=melanoma&frame=3","orbit-globe.html?topic=choroid-metastasis&frame=1"],
  ["Сетчатка и склера","orbit-globe.html?topic=retinal-detachment&frame=1","orbit-globe.html?topic=scleritis&frame=1"],
  ["Аномалии развития","orbit-globe.html?topic=coloboma&frame=1"]
 ],
 veins:[
  ["Артериовенозный сброс","orbit-vascular.html?topic=ccf&frame=1","orbit-vascular.html?topic=ccf&frame=2","orbit-vascular.html?topic=avm&frame=1"],
  ["Тромбоз или кровоизлияние","orbit-vascular.html?topic=cs-thrombosis&frame=1","orbit-vascular.html?topic=thrombosed-vm&frame=1"],
  ["Кистозные полости","orbit-vascular.html?topic=lymphatic&frame=1","orbit-vascular.html?topic=vlm&frame=1"],
  ["Сосудистый узел у ребёнка","orbit-vascular.html?topic=hemangioma&frame=1"]
 ],
 dwi:[
  ["Сравнить опухоли","orbit-tumors.html?topic=dlbcl&frame=4","orbit-lacrimal.html?topic=pleomorphic&frame=3"],
  ["Сравнить воспалительные изменения","orbit-inflammation.html?topic=myositis&frame=2","orbit-inflammation.html?topic=igg4&frame=3","orbit-inflammation.html?topic=sclerosing&frame=3"]
 ],
 infect:[
  ["Глубина воспаления","orbit-inflammation.html?topic=preseptal&frame=2","orbit-inflammation.html?topic=cellulitis&frame=1"],
  ["Полость с жидкостью","orbit-inflammation.html?topic=abscess&frame=1","orbit-inflammation.html?topic=abscess&frame=2"],
  ["Осложнения","orbit-inflammation.html?topic=complications&frame=1"],
  ["Инвазия из пазух","orbit-inflammation.html?topic=fungal&frame=1","orbit-inflammation.html?topic=fungal&frame=2"]
 ],
 child:[
  ["Внутриглазная опухоль","orbit-globe.html?topic=retinoblastoma&frame=1","orbit-globe.html?topic=rb-invasion&frame=5","orbit-globe.html?topic=trilateral&frame=1"],
  ["Имитаторы опухоли","orbit-globe.html?topic=coats&frame=1","orbit-globe.html?topic=pfv&frame=1"],
  ["Вне глазного яблока","orbit-globe.html?topic=pediatric-extraocular&frame=1","orbit-tumors.html?topic=glioma&frame=3"]
 ],
 enhance:[
  ["Фазы накопления","orbit-vascular.html?topic=cvm&frame=4","orbit-vascular.html?topic=cvm&frame=5","orbit-vascular.html?topic=cvm&frame=6"],
  ["Вокруг нерва","orbit-tumors.html?topic=sheath-meningioma&frame=3"],
  ["В глазном яблоке","orbit-globe.html?topic=melanoma&frame=3"],
  ["В слёзной железе","orbit-lacrimal.html?topic=pleomorphic&frame=5"]
 ],
 chiasm:[
  ["Проследить зрительный путь","optic-pathway.html?topic=chiasm&frame=1","optic-pathway.html?topic=tracts&frame=1"],
  ["Изменён сигнал или калибр","optic-pathway.html?topic=aqp4-pattern&frame=2","orbit-tumors.html?topic=glioma&frame=6"]
 ]
};
