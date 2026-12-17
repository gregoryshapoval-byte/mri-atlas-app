import {mountQuickAccess} from './quick-access.js';
const routes=[
 ['Киари','chiari','chiari-1','опущение миндалин мозжечка мальформация арнольда chiari'],
 ['Желудочки ↑','csf-disorders','aqueduct1','расширение желудочков вентрикуломегалия окклюзионная гидроцефалия стеноз водопровода'],
 ['НТГ и атрофия','csf-disorders','nph','нормотензивная гидроцефалия desh ex vacuo инпг inph атрофия и гидроцефалия'],
 ['Кавернома','vascular-malformations','series-ccm2','кавернозная мальформация swi гемосидерин ccm'],
 ['DWI ↑ · ИКД ↓','stroke','series-watershed','ограничение диффузии высокий dwi низкий adc ишемия инфаркт инсульт'],
 ['Сосуд и нерв','nvc310','v-indentation','контакт и компрессия нейроваскулярный конфликт нвк тройничный нерв'],
 ['Глиобластома','glioblastoma','gbm-henriksen-fig10','гбм gbm кольцевидное усиление'],
 ['Белое вещество','small-vessel','dwmh2','очаги белого вещества лейкоареоз fazekas фазекас микроангиопатия'],
 ['После лечения','glioma-followup','pseudo','прогрессирование и эффект лечения псевдопрогрессирование rano лучевой некроз'],
 ['Демиелинизация','demyelination','ms-pv','рс рассеянный склероз перивентрикулярные очаги'],
 ['Атрофия гиппокампов','atrophy','mta-asym0','mta медиальная височная атрофия'],
 ['Без деформации','nvc310','v-contact-fiesta','контакт без компрессии'],
 ['Дуральная АВ-фистула','dural-av-fistula','','давф фистула davf']
];
const href=([,page,id])=>page+'.html'+(id?'?case306='+id:'')+({'series-watershed':'&panel306=3','series-ccm2':'&panel306=2',pseudo:'&panel306=2'}[id]||'');
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^а-яa-z0-9]+/g,' ').trim();
export function brainHits(value){
 const q=norm(value);
 if(q.length<2)return [];
 return routes.filter(([name,,,aliases])=>q.split(' ').every(w=>norm(name+' '+aliases).split(' ').some(t=>t.startsWith(w))))
 .map(row=>({title:row[0],url:href(row),kind:'К снимку'}));
}

// The last group is available as a replacement. Keep IDs stable across versions.
const findings=[
 ["white", "Белое вещество", "Очаги белого вещества", [
  ["Начало слияния очагов", "Микроангиопатия · Fazekas 2", "small-vessel.html?case306=dwmh2", "neuro288/dwmh2.png"],
  ["Перивентрикулярные изменения", "Fazekas 3", "small-vessel.html?case306=pvh3", "neuro288/pvh3.png"],
  ["Очаги у стенок желудочков", "Рассеянный склероз", "demyelination.html?case306=ms-pv", "demy286/ms-pv.png"],
  ["Мозолистое тело", "Демиелинизация", "demyelination.html?case306=ms-callosal", "demy286/ms-callosal.png"],
  ["Мелкие ликворные полости", "Лакуны", "small-vessel.html?case306=lacune", "neuro288/lacune.png"],
  ["По ходу сосудов", "Периваскулярные пространства", "small-vessel.html?case306=pvs", "neuro288/pvs.png"],
 ]],
 ["dwi", "DWI ↑ · ИКД ↓", "Ограничение диффузии", [
  ["Зона смежного кровоснабжения", "Водораздельный инфаркт · далее карта ИКД", "stroke.html?case306=series-watershed&panel306=3", "neuro289/ischemia-2.png"],
  ["В центре полости", "Пиогенный абсцесс", "brain-infections.html?case306=abscess-dwi", "infect287/abscess-dwi.png"],
  ["В солидной ткани", "Лимфома ЦНС", "brain-infections.html?case306=lymphoma-dwi", "infect287/lymphoma-dwi.png"],
  ["Корковая лента", "Болезнь Крейтцфельдта — Якоба", "brain-clinical299.html?case306=cjd-real", "neuro299/cjd-real-0.jpg"],
  ["В цистерне", "Эпидермоид", "brain-cysts.html?case306=epid-dwi", "neuro289/epid-dwi.png"],
  ["По краю резекции", "Послеоперационная ишемия", "glioma-followup.html?case306=completion-postop-ischemia", "neuro-completion/glioma-postop-3.jpg"],
 ]],
 ["swan", "SWAN ↓", "Выпадение сигнала · SWAN / SWI / T2*", [
  ["Глубокие фокусы", "Микрокровоизлияния", "small-vessel.html?case306=cmb1", "neuro288/cmb1.png"],
  ["Лобарное распределение", "Микрокровоизлияния", "small-vessel.html?case306=cmb2", "neuro288/cmb2.png"],
  ["Единичная точка", "Кавернома IV типа в публикации", "vascular-malformations.html?case306=series-ccm4", "neuro290/ccm4-01.png", [3.698, 2.06, 1.753, 0.434]],
  ["Смешанное ядро с ободком", "Кавернома II типа · T2", "vascular-malformations.html?case306=series-ccm2&panel306=2", "neuro290/ccm2-1.png", [2.24, 2.525, 0.75, 0.33]],
  ["По поверхности мозжечка", "Поверхностный сидероз · стрелки", "vascular-malformations.html?case306=ccm2-posterior&panel306=3", "cavernoma-zabramski/ii-swi.webp", [1.644, 1.672, 0.29, 0.635]],
  ["Крупный очаг в базальных ядрах", "Гематома", "stroke.html?case306=acute-4", "neuro289/acute-4.png"],
  ["В зоне инфаркта", "Геморрагическая трансформация", "stroke.html?case306=ht-gre", "neuro289/ht-gre.png"],
  ["В опухолевом узле", "Геморрагический метастаз", "stroke.html?case306=met-gre", "neuro289/met-gre.png"],
  ["Ветвящиеся вены", "Венозная аномалия развития", "vascular-malformations.html?case306=dva-gre", "neuro290/dva-gre.png"],
  ["Кальцинаты или кровь?", "Кальцинаты подтверждены на КТ в публикации", "glioneuronal.html?case306=exp34-plnty&panel306=2", "neuro-expansion/plnty-1.jpg"],
 ]],
 ["mass", "Объёмный очаг", "Объёмное образование", [
  ["Внемозговой узел", "Менингиома с масс-эффектом", "meningioma.html?case306=PMC3948902-Fig9", "neuro291/PMC3948902-Fig9-0.jpg"],
  ["Солидная опухоль", "Первичная лимфома ЦНС", "cns-lymphoma.html?case306=pcnsl&panel306=2", "neuro300/pcnsl-1.jpg"],
  ["Переход через мозолистое тело", "Глиобластома", "glioblastoma.html?case306=gbm-genu", "recovery305/gbm-genu-0.jpg"],
  ["В мозжечке со сдавлением IV желудочка", "Метастаз", "brain-metastases.html?case306=met-2-01", "neuro290/met-2-01.png"],
  ["Селлярная область", "Макроаденома гипофиза", "sellar.html?case306=exp34-pitnet-macro", "neuro-expansion/pitnet-macro-0.jpg"],
 ]],
 ["ring", "Кольцевидное усиление", "Кольцевидное усиление", [
  ["Капсула абсцесса", "Пиогенный абсцесс", "brain-infections.html?case306=abscess-gd", "infect287/abscess-gd.png"],
  ["Неоднородное кольцо", "Глиобластома", "brain-infections.html?case306=gbm-gd", "infect287/gbm-gd.png"],
  ["Узел с перифокальным отёком", "Метастаз рака лёгкого", "brain-metastases.html?case306=met-1-01", "neuro290/met-1-01.png"],
  ["Незамкнутое кольцо", "Демиелинизация", "brain-infections.html?case306=tdl-gd", "infect287/tdl-gd.png"],
  ["Очаги при иммунодефиците", "Токсоплазмоз", "brain-infections.html?case306=toxo-gd", "infect287/toxo-gd.png"],
 ]],
 ["enhance", "Накопление КВ", "Накопление контраста", [
  ["Солидное усиление", "Лимфома ЦНС", "cns-lymphoma.html?case306=pcnsl&panel306=2", "neuro300/pcnsl-1.jpg"],
  ["Вдоль твёрдой оболочки", "Менингиома en plaque", "meningioma.html?case306=PMC3948902-Fig6", "neuro291/PMC3948902-Fig6-0.jpg"],
  ["По бороздам на FLAIR", "Менингит · после контраста", "brain-infections.html?case306=completion-meningitis&panel306=2", "neuro-completion/meningitis-post.jpg"],
  ["Радиально сходящиеся вены", "Венозная аномалия развития", "vascular-malformations.html?case306=dva-t1", "neuro290/dva-t1.png"],
  ["Клубок сосудов", "Артериовенозная мальформация", "vascular-malformations.html?case306=avm-contrast", "neuro290/avm-contrast.png"],
 ]],
 ["vent", "Желудочки ↑", "Расширение желудочков", [
  ["Сужение водопровода", "Обструктивная гидроцефалия", "csf-disorders.html?case306=aqueduct1", "neuro288/aqueduct1.png"],
  ["Тесные борозды у свода", "Нормотензивная гидроцефалия · DESH", "csf-disorders.html?case306=nph", "neuro288/nph.png"],
  ["Расширены и борозды", "Заместительное расширение", "csf-disorders.html?case306=exvacuo", "neuro288/exvacuo.png"],
  ["Сигнал вокруг желудочков", "Интерстициальный отёк", "csf-disorders.html?case306=edema1", "neuro288/edema1.png"],
  ["Как измерить желудочки", "Индекс Эванса", "csf-disorders.html?case306=evans", "neuro288/evans.png"],
  ["Корональная плоскость", "Каллозальный угол", "csf-disorders.html?case306=angle", "neuro288/angle.png"],
 ]],
 ["atrophy", "Атрофия", "Атрофия и её распределение", [
  ["Асимметрия гиппокампов", "Медиальная височная атрофия · MTA", "atrophy.html?case306=mta-asym0", "neuro288/mta-asym0.png"],
  ["Диффузное расширение борозд", "Глобальная корковая атрофия · GCA", "atrophy.html?case306=gca2", "neuro288/gca2.png"],
  ["Задние отделы", "Задняя атрофия · шкала Koedam", "atrophy.html?case306=pa2", "neuro288/pa2.png"],
  ["Желудочки и борозды расширены", "Заместительное расширение", "csf-disorders.html?case306=exvacuo", "neuro288/exvacuo.png"],
 ]],
 ["tonsil", "Миндалины ↓", "Низкое положение миндалин мозжечка", [
  ["Как измерить опущение", "Линия Мак-Рея", "chiari.html?case306=chiari-measure-b", "chiari-real/measure-left.webp"],
  ["Асимметрия и сиринкс", "Киари I", "chiari.html?case306=chiari-1", "chiari-real/chiari-sag.webp"],
  ["Низкое положение obex", "Киари 1,5", "chiari.html?case306=chiari-15a", "chiari-real/chiari15-a.webp"],
  ["Каудальное смещение мозга", "Внутричерепная гипотензия", "chiari.html?case306=chiari-sih&panel306=2", "chiari-real/sih-sag.webp"],
  ["Опущение при повышении давления", "Внутричерепная гипертензия", "chiari.html?case306=chiari-iih-12", "neuro353/chiari-iih-c.webp"],
 ]],
 ["vessels", "Сосуды", "Изменения сосудов", [
  ["Клубок сосудов", "Артериовенозная мальформация", "vascular-malformations.html?case306=avm-native", "neuro290/avm-native.png"],
  ["Расширенные питающие артерии", "Дуральная АВ-фистула", "vascular-malformations.html?case306=davf-1", "neuro290/davf-1.png"],
  ["Сходящиеся вены", "Венозная аномалия развития", "vascular-malformations.html?case306=dva-t1", "neuro290/dva-t1.png"],
  ["Выпячивание артерии", "Аневризма", "venous-aneurysm-sah.html?case306=aneurysm", "neuro302/aneurysm-0.jpg"],
  ["Воронка в устье ветви", "Инфундибулум", "venous-aneurysm-sah.html?case306=infundibulum", "neuro302/infundibulum-0.jpg"],
  ["Изменённый сигнал в синусе", "Венозный тромбоз", "venous-aneurysm-sah.html?case306=lateral-1", "neuro290/lateral-1.png"],
 ]],
 ["nerve", "Сосуд и нерв", "Нейроваскулярный контакт", [
  ["V нерв · без деформации", "Контакт", "nvc310.html?case306=v-contact-fiesta", "nvc310/v-contact-fig1.png"],
  ["V нерв · вдавление", "Три реконструкции", "nvc310.html?case306=v-indentation", "nvc310/hao-1.png"],
  ["VII нерв · контакт", "Передняя нижняя мозжечковая артерия", "nvc310.html?case306=vii-contact", "nvc310/li4-a.png"],
  ["VII нерв · деформация", "Позвоночная артерия", "nvc310.html?case306=vii-deformity", "nvc310/li4-d.png"],
  ["Вдавление без симптомов", "Сопоставление с клиникой", "nvc310.html?case306=asym-indent", "nvc310/saman-fig4-original.jpg"],
 ]],
 ["therapy", "После лечения", "Изменения после лечения", [
  ["Раннее увеличение усиления", "Псевдопрогрессирование", "glioma-followup.html?case306=pseudo&panel306=2", "neuro300/pseudo-1.jpg"],
  ["Рост при наблюдении", "Прогрессирование глиобластомы", "glioma-followup.html?case306=progression&panel306=2", "neuro300/progression-1.jpg"],
  ["Новые очаги в поле облучения", "Лучевой некроз", "glioma-followup.html?case306=completion-radiation-necrosis&panel306=2", "neuro-completion/glioma-rn-7.jpg"],
  ["Разные участки одного очага", "Рецидив и лучевой некроз", "glioma-followup.html?case306=completion-mixed", "neuro-completion/glioma-mixed-0.jpg"],
  ["По краю полости", "Послеоперационная ишемия", "glioma-followup.html?case306=completion-postop-ischemia", "neuro-completion/glioma-postop-3.jpg"],
  ["После бевацизумаба", "Псевдоответ · серия до и после", "glioma-followup.html?case306=completion-pseudoresponse", "neuro-completion/glioma-pseudoresponse-0.jpg"],
 ]],
 ["edema", "Отёк", "Перифокальный отёк", [
  ["Обширный отёк белого вещества", "Метастаз", "brain-metastases.html?case306=met-1-10", "neuro290/met-1-10.png"],
  ["У внемозгового образования", "Менингиома", "meningioma.html?case306=PMC3948902-Fig16", "neuro291/PMC3948902-Fig16-0.jpg"],
  ["В задней черепной ямке", "Метастаз мозжечка", "brain-metastases.html?case306=met-2-10", "neuro290/met-2-10.png"],
  ["Вдоль стенок желудочков", "Для сравнения · интерстициальный отёк", "csf-disorders.html?case306=edema1", "neuro288/edema1.png"],
 ]],
];
const palette={
 white:['#92c5ff','M11 5C8 1 3 6 4 10c-5 5 1 13 7 10ZM13 5c3-4 8 1 7 5 5 5-1 13-7 10ZM7 9h1m-2 5h1m9-3h1m-1 5h1'],
 dwi:['#71decd','M6 20V4m-4 5 4-5 4 5m8-5v16m-4-5 4 5 4-5'],
 swan:['#d0a5fd','M12 2a10 10 0 1 0 .01 0M8 7a1 1 0 1 0 .01 0m7 4a2 2 0 1 0 .01 0m-6 5h.1'],
 mass:['#fcabbd','M3 12C0 2 15-1 20 7c6 10-4 18-12 14Q3 20 3 12ZM11 9q3-6 7-1 2 6-4 6-5-1-3-5Z'],
 ring:['#ffb692','M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M17 4l3 3'],
 enhance:['#e4b8ff','M12 2C10 6 5 11 5 15a7 7 0 0 0 14 0c0-4-5-9-7-13ZM9 14h6m-3-3v6'],
 vent:['#8adceb','M10 10 5 4Q0 6 5 12l-2 7 5-2 3-5Zm4 0 5-6q5 2 0 8l2 7-5-2-3-5Z'],
 atrophy:['#9bbfff','M11 5Q4 1 4 9q-5 7 2 9 1 4 5 2Zm2 0q7-4 7 4 5 7-2 9-1 4-5 2ZM4 9l4 2m12-2-4 2M6 18l2-3m10 3-2-3'],
 tonsil:['#9ee3cd','M2 12h6m8 0h6M4 4q3-4 8 0 5-4 8 0 1 5-5 5H9Q3 9 4 4Zm8 8v10m-4-4 4 4 4-4'],
 vessels:['#ff999d','M11 22V11L5 6V2m0 4-3 2m9 5 7-7V2m0 4 4 1m-8 15v-7l5-3 3 2'],
 nerve:['#f7d486','M2 14q4-9 10-3t10-3M2 18q5-9 10-3t10-3M8 3l3 5m2 9 3 5'],
 therapy:['#8cded3','M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v6l4 2'],
 edema:['#8adceb','M12 2Q9 7 5 12a8 8 0 1 0 14 0ZM9 14q-1 4 4 4'],
};
const notes={
 swan:'На амплитудном изображении кровь и кальций могут выглядеть одинаково. Сопоставьте с КТ или фазовыми данными с учётом полярности.',
 dwi:'Проверьте снижение ИКД в том же участке. В части примеров представлено только DWI.',
};

// The anatomical point is verified on this exact T1 frame. Preview boxes are in source pixels.
const landmarks={
 white:[['Лучистый венец','ax',44,6881,302,299,238],['Мозолистое тело','sag',10,6642,204,174,268]],
 vent:[['Передний рог бокового желудочка','ax',57,6671,267,220,266]],
 atrophy:[['Гиппокамп','ax',80,6760,327,360,198]],
 tonsil:[['Миндалина мозжечка','cor',106,6295,231,457,224]],
 vessels:[['Средняя мозговая артерия','ax',80,4395,320,236,202]],
 nerve:[['≈ V · корешок справа','ax',96,3490527,189,317,164],['≈ VII · внутренний слуховой проход справа','ax',102,3490748,162,336,154]]
};
function normal([title,series,frame,point,x,y,side]){
 const plane={ax:'акс.',cor:'кор.',sag:'саг.'}[series];
 return {title,caption:'Норма · T1 · '+plane+' '+frame,
  url:'brain.html?'+new URLSearchParams({set:'multiplanar',series,frame,point}),
  file:'brain-images/'+series+'-'+String(frame).padStart(3,'0')+'.jpg',
  crop:[481/side,636/side,x/side-.5,y/side-.5]};
}
export function brainHome(host){
 return mountQuickAccess(host,{routes:findingRoutes,
  area:'brain',id:'brainStart',
  groups:findings.map(([key,title,head,rows])=>({
   key,title,head,icon:palette[key],note:notes[key],
   normal:(landmarks[key]||[]).map(normal),
   items:rows.map(([title,caption,url,file,crop])=>({title,caption,url,file,crop}))
  }))
 });
}

// Match stable destinations, independent of gallery order.
const findingRoutes={
 white:[
  ["Сливающиеся очаги","small-vessel.html?case306=dwmh2","small-vessel.html?case306=pvh3"],
  ["У желудочков и в мозолистом теле","demyelination.html?case306=ms-pv","demyelination.html?case306=ms-callosal"],
  ["Полости с сигналом ликвора","small-vessel.html?case306=lacune","small-vessel.html?case306=pvs"]
 ],
 dwi:[
  ["Кора и смежные зоны","stroke.html?case306=series-watershed&panel306=3","brain-clinical299.html?case306=cjd-real"],
  ["Полость или солидная ткань","brain-infections.html?case306=abscess-dwi","brain-infections.html?case306=lymphoma-dwi"],
  ["В цистерне","brain-cysts.html?case306=epid-dwi"],
  ["Край резекции","glioma-followup.html?case306=completion-postop-ischemia"]
 ],
 swan:[
  ["Точечные фокусы","small-vessel.html?case306=cmb1","small-vessel.html?case306=cmb2","vascular-malformations.html?case306=series-ccm4"],
  ["Крупный очаг или ободок","vascular-malformations.html?case306=series-ccm2&panel306=2","stroke.html?case306=acute-4","glioneuronal.html?case306=exp34-plnty&panel306=2"],
  ["Поверхность мозга и вены","vascular-malformations.html?case306=ccm2-posterior&panel306=3","vascular-malformations.html?case306=dva-gre"],
  ["В инфаркте или опухоли","stroke.html?case306=ht-gre","stroke.html?case306=met-gre"]
 ],
 mass:[
  ["Вне вещества мозга","meningioma.html?case306=PMC3948902-Fig9"],
  ["В полушариях","cns-lymphoma.html?case306=pcnsl&panel306=2","glioblastoma.html?case306=gbm-genu"],
  ["В мозжечке","brain-metastases.html?case306=met-2-01"],
  ["В области седла","sellar.html?case306=exp34-pitnet-macro"]
 ],
 ring:[
  ["Замкнутое кольцо","brain-infections.html?case306=abscess-gd","brain-infections.html?case306=gbm-gd"],
  ["Незамкнутое кольцо","brain-infections.html?case306=tdl-gd"],
  ["Узел с отёком","brain-metastases.html?case306=met-1-01"],
  ["Иммунодефицит","brain-infections.html?case306=toxo-gd"]
 ],
 enhance:[
  ["Солидный узел","cns-lymphoma.html?case306=pcnsl&panel306=2"],
  ["Оболочки и борозды","meningioma.html?case306=PMC3948902-Fig6","brain-infections.html?case306=completion-meningitis&panel306=2"],
  ["Сосудистый рисунок","vascular-malformations.html?case306=dva-t1","vascular-malformations.html?case306=avm-contrast"]
 ],
 vent:[
  ["Как измерить","csf-disorders.html?case306=evans","csf-disorders.html?case306=angle"],
  ["Сравнить с бороздами","csf-disorders.html?case306=nph","csf-disorders.html?case306=exvacuo"],
  ["Уровень блока","csf-disorders.html?case306=aqueduct1"],
  ["Вокруг желудочков","csf-disorders.html?case306=edema1"]
 ],
 atrophy:[
  ["Асимметрия гиппокампов","atrophy.html?case306=mta-asym0"],
  ["Борозды и желудочки","atrophy.html?case306=gca2","csf-disorders.html?case306=exvacuo"],
  ["Задние отделы","atrophy.html?case306=pa2"]
 ],
 tonsil:[
  ["Как измерить","chiari.html?case306=chiari-measure-b"],
  ["Сирингомиелия и положение задвижки","chiari.html?case306=chiari-1","chiari.html?case306=chiari-15a"],
  ["Другие причины смещения","chiari.html?case306=chiari-sih&panel306=2","chiari.html?case306=chiari-iih-12"]
 ],
 vessels:[
  ["Клубок и питающие сосуды","vascular-malformations.html?case306=avm-native","vascular-malformations.html?case306=davf-1"],
  ["Венозные структуры","vascular-malformations.html?case306=dva-t1","venous-aneurysm-sah.html?case306=lateral-1"],
  ["Выпячивание или воронка","venous-aneurysm-sah.html?case306=aneurysm","venous-aneurysm-sah.html?case306=infundibulum"]
 ],
 nerve:[
  ["Тройничный нерв","nvc310.html?case306=v-contact-fiesta","nvc310.html?case306=v-indentation"],
  ["Лицевой нерв","nvc310.html?case306=vii-contact","nvc310.html?case306=vii-deformity"],
  ["Без симптомов","nvc310.html?case306=asym-indent"]
 ],
 therapy:[
  ["Усиление в динамике","glioma-followup.html?case306=pseudo&panel306=2","glioma-followup.html?case306=progression&panel306=2"],
  ["Изменения после облучения","glioma-followup.html?case306=completion-radiation-necrosis&panel306=2","glioma-followup.html?case306=completion-mixed"],
  ["У края полости","glioma-followup.html?case306=completion-postop-ischemia"],
  ["После бевацизумаба","glioma-followup.html?case306=completion-pseudoresponse"]
 ],
 edema:[
  ["Белое вещество и опухоль","brain-metastases.html?case306=met-1-10","meningioma.html?case306=PMC3948902-Fig16"],
  ["Задняя черепная ямка","brain-metastases.html?case306=met-2-10"],
  ["У стенок желудочков","csf-disorders.html?case306=edema1"]
 ]
};
