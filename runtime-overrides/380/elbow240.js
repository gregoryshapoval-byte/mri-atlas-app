import {elbowTarget,landmarkURL,nerveField5} from './elbow-atlas.js';
import {diagnostic} from './diagnostic-pairs.js';
import {deck} from './visual-links.js';
import {review as foldCase, revealReview} from './clinical-review.js';
import {modules, figures as existingFigures} from './elbow240-data.js';
import {lateralCases, mountElbowGallery, galleryCredit} from './elbow-lateral.js';
import {medialCases} from './elbow-medial.js';
import {anteriorCases, posteriorCases, muscleDiagram, normalDiagrams, tendonReview, tendonNotes, tendonPair} from './elbow-tendons.js';

import {traumaCases, traumaSources} from './elbow-trauma.js';
import {traumaFigures} from './elbow-trauma-diagrams.js';
import {neuropathyCases, synovialCases, nervesSynoviumSources} from './elbow-nerves-synovium.js';
import {nervesSynoviumFigures} from './elbow-nerves-synovium-diagrams.js';

const scanHints = {
  brachialis:'Норма. Проследите плечевую мышцу под бицепсом до локтевой кости.',
  "normal": "Коронально найдите общее сухожилие разгибателей и проследите лежащие глубже латеральные связки.",
  "lateral": "У латерального надмыщелка ищите утолщение и неоднородный сигнал общего сухожилия разгибателей.",
  "lateral-partial": "На двух плоскостях подтвердите жидкостную щель и найдите мостик сохранных волокон.",
  "lcl": "Проследите латеральную локтевую коллатеральную связку до гребня супинатора и проверьте общее сухожилие разгибателей.",
  "medial-normal": "На корональных срезах разделите сухожилие сгибателей и лежащий глубже передний пучок коллатеральной связки.",
  "medial": "Оцените толщину и сигнал общего сухожилия сгибателей-пронаторов у медиального надмыщелка.",
  "medial-partial": "Ищите жидкостный дефект в общем сухожилии сгибателей и оцените оставшиеся волокна.",
  "ucl-partial": "На корональных срезах проверьте оба прикрепления переднего пучка и его глубокую суставную поверхность.",
  "ucl-full": "Проследите передний пучок от медиального надмыщелка до венечного отростка и ищите полный перерыв волокон.",
  "valgus": "Проверьте заднемедиальный хрящ и край локтевого отростка на остеофиты, отёк и стрессовую линию.",
  "triceps-partial": "На сагиттальных и аксиальных срезах проверьте поверхностный и глубокий слои сухожилия по отдельности.",
  "triceps-full": "Найдите культю трицепса, измерьте ретракцию и проверьте место прикрепления на костный отрыв.",
  "olecranon": "Ищите жидкость в подкожной сумке над локтевым отростком и проверьте прилежащие ткани.",
  "biceps-tend": "Проследите оба компонента дистального бицепса и проверьте сигнал на серии с более длинным временем эхо.",
  "biceps-partial": "У бугристости лучевой кости найдите дефект и проследите сохранные волокна каждого компонента.",
  "biceps-full": "Найдите проксимальную культю и измерьте расстояние до её прикрепления на лучевой кости.",
  "biceps-bursa": "Ищите жидкость вокруг дистального бицепса у бугристости лучевой кости и проверьте целостность сухожилия.",
  "occult-fracture": "В зоне отёка на серии с подавлением жира ищите линию низкого сигнала на Т1.",
  "capitellar-ocd": "У очага в головочке плечевой кости ищите жидкостную щель, повреждение хряща и смещение фрагмента.",
  "panner-disease": "На Т1 оцените весь центр окостенения головочки плечевой кости и проверьте, есть ли отдельный фрагмент.",
  "traumatic-cartilage": "Проверьте заднелатеральный край головочки плечевой кости на дефект хряща и подлежащей кости.",
  "loose-body": "Просмотрите суставные завороты и подтвердите отдельное внутрисуставное тело в двух плоскостях.",
  "dislocation": "После вывиха проверьте головку лучевой кости, венечный отросток и коллатеральные связки.",
  "anteromedial-coronoid": "Проследите линию перелома переднемедиальной фасетки и оцените, доходит ли она до медиального бугорка.",
  "posttraumatic-instability": "Ищите перерыв латерального связочного комплекса, костный отрыв и нарушение конгруэнтности сустава.",
  "cubital-tunnel": "Аксиально проследите локтевой нерв через канал и сравните его калибр выше, на уровне и ниже сужения.",
  "posterior-interosseous": "Проследите глубокую ветвь лучевого нерва у супинатора и проверьте мышцы-разгибатели на отёк.",
  "pronator-syndrome": "Аксиально проследите срединный нерв через локтевую ямку и проксимальное предплечье.",
  "anconeus-epitrochlearis": "На аксиальной Т1 ищите мышечное брюшко над локтевым нервом в кубитальном канале.",
  "elbow-denervation": "Сопоставьте мышечный отёк на серии с подавлением жира с объёмом мышц и жировым замещением на Т1.",
  "synovitis-arthritis": "Сравните выпот и утолщённую синовию в суставных заворотах, затем проверьте хрящ и кость.",
  "synovial-chondromatosis": "На фоне выпота ищите множественные округлые узлы и свободные тела в суставных заворотах.",
  "tenosynovial-giant-cell-tumor": "При узловом утолщении синовии ищите участки низкого сигнала и оцените их на серии градиентного эха.",
};

const added6={},drawings6={};
const extra6={
 'medial-apophysis':['Медиальный апофиз у метателя','Расширена ли зона роста или оторван фрагмент?','Сопоставьте ширину и контур зоны роста с отёком по обе стороны. При отрыве измерьте смещение и исключите ущемление фрагмента в суставе после вывиха. Проверьте сгибатели, медиальную связку и локтевой нерв.','Неоднородность оссификации без отёка и симптомов недостаточна для диагноза. Уточните скелетную зрелость и механизм.','Зона роста медиального надмыщелка ___, костномозговой отёк ___, отрыв и смещение ___, связка и сгибатели ___.','Расширение зоны роста с прилежащим отёком без смещения. При повторной вальгусной нагрузке картина согласуется с апофизитом медиального надмыщелка.','ucl-partial','Зона роста','M228 86L241 112L233 134'],
 'olecranon-stress':['Апофиз локтевого отростка','Открытая зона роста или стрессовое повреждение?','На сагиттальной T1 и PD FS проверьте расширение апофизарной щели, отёк по краям, линию перелома, смещение и прикрепление трицепса. После закрытия зоны роста ищите стрессовый перелом.','Сама по себе открытая зона роста не доказывает травму. При подозрении на несращение сопоставьте с рентгенограммами или КТ.','Апофиз локтевого отростка ___, щель ___, отёк ___, смещение ___, сухожилие трицепса ___.','Расширение апофизарной щели локтевого отростка с перифокальным костномозговым отёком. При соответствующей нагрузке вероятно стрессовое повреждение.','triceps-partial','Задний отдел','M193 135L235 143'],
 'elbow-plica':['Синовиальная складка','Есть ли конфликт в плечелучевом суставе?','На корональных и сагиттальных срезах ищите складку от заднелатеральной капсулы между головочкой плечевой кости и головкой лучевой. Проверьте прилежащий хрящ и локальную реакцию синовии.','Складка встречается в норме. Толщина сама по себе не устанавливает синдром. При щелчке сопоставьте с локализацией боли и динамическим УЗИ.','Складка ___, толщина ___ мм, распространение в суставную щель ___, хрящ ___.','Выраженная заднелатеральная синовиальная складка с локальной хондропатией. Клиническая значимость требует сопоставления с болезненным щелчком.','loose-body','Складка','M46 111Q39 144 114 143L47 157Z'],
 'elbow-oa':['Артроз и костный конфликт','Что ограничивает сгибание или разгибание?','При дефиците разгибания оцените верхушку локтевого отростка и его ямку, при дефиците сгибания — венечный отросток и венечную ямку. Раздельно опишите хрящ плечелучевого и плечелоктевого суставов, субхондральные изменения и тела.','Краевые остеофиты могут преобладать над потерей хряща. Статическое исследование не доказывает динамический блок.','Отдел ___, хрящ ___, остеофиты и их положение ___, субхондральная кость ___, свободные тела ___.','Остеоартроз локтевого сустава с остеофитами верхушки локтевого отростка и краёв его ямки. Возможен задний костный конфликт при разгибании.','loose-body','Остеофиты','M191 129L181 108L204 125 M230 126L248 108L242 135'],
 'elbow-marrow':['Костный мозг и объёмная находка','Отёк, замещение костного мозга или мягкотканное образование?','На T1 проверьте сохранность жирового сигнала, границы и кортикальный слой. На PD FS ищите линию перелома, мягкотканный компонент и связь с суставом. Для образования измерьте три размера, укажите компартмент, отношение к фасции, нервам и сосудам.','Отёк неспецифичен. При деструкции, мягкотканном компоненте или неполном охвате укажите ограничения и необходимость профильного дообследования. Не определяйте гистологию по сигналу.','Локализация ___, размеры ___ × ___ × ___ мм, T1 ___, PD FS ___, контур ___, кортикальный слой ___, мягкие ткани и сосудисто-нервный пучок ___.','Участок отёка костного мозга головочки плечевой кости без определяемой линии перелома или мягкотканного компонента. Изменения неспецифичны.','occult-fracture','Очаг в кости','M91 85Q122 72 133 102Q134 123 102 121Q77 113 91 85Z']
};
for(const [id,title,key,signs,trap,report,example,target] of [
 ['ucl-full','Полный разрыв медиальной коллатеральной связки','Есть ли непрерывные волокна переднего пучка?','Укажите уровень дефекта. Подтвердите перерыв на смежных срезах, проверьте отрывной фрагмент, сгибатели и локтевой нерв.','Отёк у прикрепления без сквозного дефекта не доказывает полный разрыв.','Передний пучок медиальной коллатеральной связки ___, уровень ___, диастаз ___ мм, костный отрыв ___, сгибатели ___.','Полный проксимальный разрыв переднего пучка медиальной коллатеральной связки без костного отрыва.','ucl-partial'],
 ['valgus','Вальгусная перегрузка','Есть ли сочетание медиального растяжения и заднемедиального конфликта?','Оцените передний пучок медиальной связки, хрящ плечелучевого сустава, заднемедиальный край локтевого отростка и его ямку.','МРТ в покое не определяет степень функциональной нестабильности.','Медиальная связка ___, хрящ ___, заднемедиальные остеофиты ___, отёк ___, свободные тела ___.','Заднемедиальные остеофиты локтевого отростка с прилежащим костномозговым отёком. При соответствующей клинике возможен конфликт при разгибании.','elbow-oa']
])added6[id]={title,button:title,key,signs,trap,report,example,frames:[],visibility:trap,links:[['elbow-clinical.html?pattern240='+target,'Смежный пример →']]};
const questions6={
 'capitellar-ocd':'Фокальный дефект или изменение всего ядра? Проверьте хрящ, жидкостный ободок, кисты, смещение и сохранность латеральной опоры. Один яркий ободок у ребёнка не доказывает нестабильность.',
 'panner-disease':'У ребёнка младшего возраста изменено всё ядро окостенения? Проверьте сохранность хряща. Фокальный отделяющийся фрагмент требует пересмотра в пользу остеохондрита.',
 'traumatic-cartilage':'Есть ли донорский дефект после травмы? Укажите площадь по двум размерам, глубину, состояние субхондральной пластинки и положение фрагмента.',
 'loose-body':'Тело отделено от синовии на соседних срезах? Уточните заворот, число и размер. Ищите донорский дефект. Подвижность по одному положению не оценивается.',
 'synovitis-arthritis':'Есть утолщение синовии или только выпот? При подозрении на инфекцию нужна срочная клиническая оценка и решение о пункции. МРТ не исключает септический артрит.',
 'synovial-chondromatosis':'Множественные сходные узлы или фрагменты на фоне артроза? Проверьте минерализацию по рентгенограммам или КТ, эрозии и распространение за капсулу.',
 'tenosynovial-giant-cell-tumor':'Есть узловая синовиальная пролиферация? Проверьте эффект магнитной восприимчивости на градиентном эхо, эрозии и выход за капсулу. Отсутствие выраженного эффекта не исключает опухоль.'
};

for(const [id,[title,key,signs,trap,report,example,target,label,d]] of Object.entries(extra6)){
 scanHints[id]=key;
 added6[id]={title,button:title,key,signs,trap,report,example,frames:[],visibility:trap,links:[['elbow-clinical.html?pattern240='+target,'Смежный пример →']]};
 const sag=['elbow-oa','olecranon-stress'].includes(id);
 drawings6[id]=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 244" role="img" aria-label="${title}"><rect width="320" height="244" rx="14" fill="#112639"/><g fill="#4a637b" stroke="#90b0ca" stroke-width="2">${sag?'<path d="M96 16H173L180 76Q159 92 178 112Q165 152 114 133Q71 120 96 76Z"/><path d="M102 143Q169 169 188 121L220 103Q250 136 212 174L186 208H127L153 174Z"/>':'<path d="M104 14H204L215 67Q280 89 251 130L225 133Q204 115 189 136H146Q130 120 116 134Q55 143 65 96L99 63Z"/><path d="M64 155Q100 163 134 154L121 176L119 209H82L83 178Z M147 149Q186 159 213 143L232 166L211 209H166Z"/>'}</g><path d="${d}" fill="#ffb05b" stroke="#ffb05b" stroke-width="6" stroke-linecap="round"/><g fill="#d2e8ff" font-size="12"><text x="12" y="24">${sag?'Спереди':'Лат.'}</text><text x="308" y="24" text-anchor="end">${sag?'Сзади':'Мед.'}</text></g><text x="160" y="232" text-anchor="middle" fill="#ffcb82" font-size="15">${label}</text></svg>`;
}
const related6={
 'capitellar-ocd':'panner-disease','panner-disease':'capitellar-ocd','loose-body':'elbow-plica','traumatic-cartilage':'elbow-oa','synovitis-arthritis':'elbow-oa','synovial-chondromatosis':'loose-body','tenosynovial-giant-cell-tumor':'synovitis-arthritis'
};
function report6(host,id,item){
 const group=h('details'),draft=h('textarea'),template=item.report.includes('___')?item.report.replace(/\[[^\]]+\]/g,'___'):'Локализация ___, распространённость ___, состояние хряща ___, фрагменты ___, заключение ___.';
 group.append(h('summary','Описание и заключение'),h('h4','Учебный пример'),h('p',item.example||examples6[id]||item.report),h('h4','Шаблон'),h('p',template));
 draft.placeholder='Введите заключение без персональных данных';draft.setAttribute('aria-label','Редактируемое заключение');draft.rows=6;draft.autocomplete='off';draft.style.cssText='width:100%;box-sizing:border-box;font:inherit;padding:10px';
 const msg=h('p','','foot');
 function action(name,fn){const b=h('button',name);b.type='button';b.onclick=fn;group.append(b)}
 action('Вставить шаблон',()=>{if(!draft.value.trim())draft.value=template;else msg.textContent='Поле уже заполнено. Очистите его перед вставкой.'});
 group.append(draft,h('p','Дополнить по фактическим находкам'));
 for(const label of ['Выпот','Состояние хряща','Свободные тела','Синовиальная оболочка'])action('+ '+label,()=>{draft.value+=(draft.value?'\n':'')+label+' — ';draft.focus()});
 action('Копировать заключение',async()=>{
 if(!draft.value.trim()||draft.value.includes('_')||/[\[\]]/.test(draft.value)||/—\s*$/m.test(draft.value)){msg.textContent='Заполните пропуски и проверьте формулировку.';return}
 try{await navigator.clipboard.writeText(draft.value);msg.textContent='Скопировано'}catch{draft.focus();draft.select();msg.textContent='Текст выделен для ручного копирования.'}
 });
 group.append(msg,h('small','Черновик очищается при смене карточки.'));host.append(group);
}
const examples6={
 'capitellar-ocd':'Фокальное остеохондральное поражение головочки плечевой кости 8 × 6 мм. Хрящ прослеживается непрерывно, смещения фрагмента нет. Убедительных МР-признаков нестабильности не выявлено.',
 'traumatic-cartilage':'Полнослойный дефект хряща головочки плечевой кости 5 × 4 мм с субхондральным отёком. Отделившийся фрагмент не визуализируется.',
 'loose-body':'В заднем завороте определяется отдельное костно-хрящевое тело 6 мм. Очевидный донорский дефект не выявлен.',
 'synovitis-arthritis':'Выпот с диффузным утолщением синовиальной оболочки. Признаки синовита без убедительных эрозий.',
 'synovial-chondromatosis':'Множественные хрящевые узлы в переднем и заднем заворотах. Картина наиболее соответствует синовиальному хондроматозу.',
 'tenosynovial-giant-cell-tumor':'Узловое образование синовии заднего заворота с выраженным эффектом магнитной восприимчивости. Вероятна теносиновиальная гигантоклеточная опухоль.'
};

const cc6='https://creativecommons.org/licenses/by/4.0/';
function clinical6(name,series,note,label,doi,license=cc6){
 return ['elbow-review/'+name+'.jpg',series,note,{label,url:'https://doi.org/'+doi,license,licenseLabel:'CC BY',adaptation:'Рисунок целиком, перекодирован в JPEG.'}];
}
const spur6=clinical6('valg6','Аксиальные T1 и T2','Слева стрелка указывает на заднемедиальный остеофит локтевого отростка. Справа оцените синовит, периартикулярный отёк и отёк костного мозга.','Powell, Murthy, Johnson · 2021 · рис. 6','10.1007/s12178-021-09702-x');
const stress6=traumaCases['occult-fracture'].frames.find(x=>x[0].includes('occult-olecranon'));
added6['olecranon-stress'].frames=[[stress6[0],stress6[1],'Стрессовый перелом у 17-летнего спортсмена. Линия перелома пересекает отёк костного мозга. Это пример перелома, а не изолированного апофизита.',stress6[3]]];
added6['elbow-marrow'].frames=[[stress6[0],stress6[1],'Реактивный отёк костного мозга вокруг линии стрессового перелома. Для сравнения с мягкотканным образованием откройте следующий пример.',stress6[3]],...neuropathyCases['posterior-interosseous'].frames.slice(0,1).map(x=>[...x.slice(0,3),x[3]||neuropathyCases['posterior-interosseous'].source])];
added6['ucl-full'].frames=[clinical6('ucl14','Корональные PD FS и T1','Жёлтые стрелки — полный проксимальный разрыв переднего пучка медиальной коллатеральной связки. Сравните с латеральными костными контузиями на PD FS.','Acosta Batlle и соавт. · 2019 · рис. 14','10.1186/s13244-019-0725-7')];
added6['medial-apophysis'].frames=[clinical6('med20','Аксиальные и корональные T1 и PD FS','Метатель 12 лет. Стрелки у расширенной зоны роста медиального надмыщелка. На PD FS оцените прилежащий костномозговой отёк.','Acosta Batlle и соавт. · 2019 · рис. 20','10.1186/s13244-019-0725-7')];
added6['elbow-plica'].frames=[clinical6('fold2','Сагиттальная МРТ и схема измерения','A — протяжённость складки от заднего края головки лучевой кости, B — диаметр головки в той же плоскости. Это пример измерения. По одному кадру нельзя установить симптоматический конфликт.','Choi и соавт. · 2017 · рис. 2','10.1371/journal.pone.0174320.g002','https://creativecommons.org/licenses/by/4.0/')];
added6.valgus.frames=[spur6];
added6['elbow-oa'].frames=[['elbow-review/oa.jpg','Сагиттальная МРТ · три последовательных среза','Артроз плечелоктевого сустава. Проследите задний остеофит локтевого отростка и его соотношение с ямкой при разгибании. Сопоставьте с контуром прикрепления трицепса.',{label:'Waldron и соавт. · 2025 · рис. 1',url:'https://doi.org/10.1016/j.eats.2024.103332',license:'https://creativecommons.org/licenses/by-nc-nd/4.0/',licenseLabel:'CC BY-NC-ND 4.0 · без изменений, некоммерческое использование'}]];
const nerveCases6={
 a:clinical6('ain7','Передний межкостный нерв · денервация','Верхние панели — УЗИ. На МРТ D–G сопоставьте квадратный пронатор, лучевую часть глубокого сгибателя пальцев и длинный сгибатель большого пальца. Видно распределение отёка, причина поражения по нему не установлена.','Albano и соавт. · 2025 · рис. 7','10.1186/s13244-025-01901-1'),
 r:clinical6('rad18','Лучевой нерв · аксиальная T2 FS','На уровне плеча в панели B отмечены утолщение и повышенный сигнал лучевого нерва. На уровне локтя оцените денервацию. Спиральная борозда обычно вне стандартного поля локтя.','Bordalo, Gulde, Hagert · 2025 · рис. 18','10.1007/s00264-025-06436-0')
};

const newPatterns = {...traumaCases, ...neuropathyCases, ...synovialCases,brachialis:anteriorCases.brachialis,...added6};
const comparisons = {...lateralCases, ...medialCases, ...anteriorCases, ...posteriorCases, ...newPatterns};
const figures = {...existingFigures,...normalDiagrams, ...traumaFigures, ...nervesSynoviumFigures,brachialis:muscleDiagram,...drawings6};

const m=modules[document.body.dataset.clinical],app=document.querySelector('#app');
// The published search index also uses numeric pattern positions.
const existingPatternIds = new Set(m.patterns.map(pattern => pattern.figure));
const patterns = [...m.patterns, ...Object.entries(newPatterns)
  .filter(([id]) => !existingPatternIds.has(id))
  .map(([figure, entry]) => ({figure, label: entry.title}))];
const h=(tag,content,cls)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(content!==undefined)el.textContent=content;return el};
app.append(h('h1','Локоть · МР-примеры'));
const toolsMenu = h('details', undefined, 'elbow-tools');
const toolsSlot = h('div');
toolsSlot.dataset.reportToolsSlot = '';
toolsMenu.append(h('summary', 'Поиск, избранное и конструктор'), toolsSlot);
app.append(toolsMenu);
const labels=['МР-примеры','Измерения','Протокол','Шаблоны','Анатомия','Источники'];const nav=h('nav',undefined,'tabs elbow-tabs');nav.setAttribute('role','tablist');const panels=[];
for(let i=0;i<labels.length;i++){const b=h('button',labels[i]);b.id='tab'+i;b.dataset.tab=i;b.setAttribute('role','tab');b.setAttribute('aria-controls','panel'+i);b.setAttribute('aria-selected',i===0);b.tabIndex=i===0?0:-1;b.classList.toggle('active',i===0);nav.append(b);const panel=h('section',undefined,'panel');panel.id='panel'+i;panel.hidden=i!==0;panel.setAttribute('role','tabpanel');panel.setAttribute('aria-labelledby',b.id);panels.push(panel)}app.append(nav,...panels);
function selectTab(n,focus=false){[...nav.children].forEach((b,i)=>{b.setAttribute('aria-selected',i===n);b.tabIndex=i===n?0:-1;b.classList.toggle('active',i===n);panels[i].hidden=i!==n});if(focus)nav.children[n].focus()}
[...nav.children].forEach((b,i)=>{b.onclick=()=>selectTab(i);b.onkeydown=e=>{let n;if(e.key==='ArrowRight')n=(i+1)%6;if(e.key==='ArrowLeft')n=(i+5)%6;if(e.key==='Home')n=0;if(e.key==='End')n=5;if(n!==undefined){e.preventDefault();selectTab(n,true)}}});

const article = h('article', undefined, 'card patternView');
const gallery = h('div', undefined, 'elbow-lateral-gallery');
const figure = h('div');
figure.id = 'patternFigure';
const description = h('div');
description.innerHTML = '<h3>Признаки и ловушки</h3><p id="patternSigns"></p><p class="note" id="patternKey"></p><p class="note warn" id="patternTrap"></p>';
const title = h('h2');
title.id = 'patternTitle';
const scanHint = h('p', undefined, 'scan-hint');
const scanHintText = document.createTextNode('');
scanHint.append(h('strong', 'Что искать на 1,5 Т'), scanHintText);
const backToChooser = h('button', 'К выбору примера ↑', 'elbow-back');
backToChooser.type = 'button';
const notes = h('div', undefined, 'elbow-lateral-notes');
const related = h('div', undefined, 'elbow-region-links');
const jumps = h('nav', undefined, 'elbow-case-jumps');
jumps.setAttribute('aria-label', 'Разделы примера');
function jump(label, target) {
  const button = h('button', label);
  button.type = 'button';
  target.tabIndex = -1;
  button.onclick = () => {
    revealReview(target);target.focus({preventScroll: true});
    target.scrollIntoView({block: 'start'});
  };
  jumps.append(button);
  return button;
}
const photosJump = jump('Снимки', gallery);
jump('Схема', figure);
const reportJump = jump('Описание', notes);
reportJump.dataset.elbowReport='';
const signsJump = jump('Признаки', description);
const pairBox=h('div');pairBox.className='tendonTools';
const relatedJump = jump('Сравнить', related);
const openRelated=relatedJump.onclick;
notes.addEventListener('click',event=>{
 if(event.target.closest('a[href^="elbow-mri.html"]')){
  try{sessionStorage.setItem('elbowReturn',JSON.stringify({id:caseSelect.value,y:window.scrollY,details:true}))}catch{}
 }
});
relatedJump.onclick=()=>{
 if(!pairBox.isConnected)return openRelated();
 if(pairBox.hidden&&!pairBox.children.length) tendonPair(pairBox,caseSelect.value,comparisons,galleryCredit);
 pairBox.hidden=!pairBox.hidden;
 relatedJump.setAttribute('aria-expanded',String(!pairBox.hidden));
 if(pairBox.hidden)return;
 pairBox.tabIndex=-1;pairBox.focus({preventScroll:true});pairBox.scrollIntoView({block:'start'});
};
const tendonStyle=h('style');
tendonStyle.textContent=`
 .tendonTools[hidden]{display:none!important}
.tendonTools{margin:8px 0;min-width:0;overflow-wrap:anywhere;scroll-margin-top:54px}
.tendonTools :is(a,button,select,summary){display:inline-block;vertical-align:middle;box-sizing:border-box;max-width:100%;margin:3px 4px 3px 0;padding:10px;min-height:44px;background:#193847;border:1px solid #47707d;color:#b1f1ea;border-radius:10px;font:600 14px/1.35 system-ui;white-space:normal}
.tendonTools button:disabled{opacity:.5}
.tendonTools :is(textarea,select){width:100%;display:block}
.tendonTools textarea{box-sizing:border-box;font:16px/1.35 system-ui;background:#102633;color:#e8f4ff;padding:10px;border-radius:10px}
.tendonAB{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;align-items:start}
.tendonAB figure{margin:0;min-width:0;font-size:13px}
.tendonAB .elbow-lateral-photo{width:100%;padding:0;margin:6px 0}
.tendonAB img{width:100%;height:clamp(135px,32vw,300px);object-fit:contain;background:#000}
.tendonAB strong{display:block;min-height:4em}
.tendonTools small{display:block;color:#b9d1db}
@media(max-width:335px){.tendonAB{grid-template-columns:1fr}}
`;
document.head.append(tendonStyle);
const anatomyLink = h('a', 'Срез нормы ↗');
jumps.append(anatomyLink);
anatomyLink.addEventListener('click',()=>{
 try{sessionStorage.setItem('elbowReturn',JSON.stringify({id:caseSelect.value,y:window.scrollY}))}catch{}
});
article.append(title, jumps, gallery, figure, description, notes, related, backToChooser);
const clinicalSummary = h('details', undefined, 'elbow-summary');
clinicalSummary.append(h('summary', 'Диагностические ориентиры'), h('p', m.notice, 'note'));
const summarySlot = h('div');
summarySlot.dataset.essenceSummary = '';
clinicalSummary.append(summarySlot);
panels[0].append(article, clinicalSummary);

const renderElbowCase = mountElbowGallery(gallery);
const pairedCases = {
  lateral: ['lateral-partial'],
  'lateral-partial': ['lateral', 'lcl'],
  lcl: ['lateral-partial'],
  medial: ['medial-partial'],
  'medial-partial': ['medial', 'ucl-partial'],
  'ucl-partial': ['medial-normal', 'medial-partial'],
};

function updateAnatomyLink(pattern, comparison) {
  const id = pattern.figure;
  const target=elbowTarget(id);
  anatomyLink.hidden=!target;
  if(!target)return;
  const {series,frame,structure,title:landmark}=target;
  const url = new URL(comparison?.anatomy ?? 'elbow-mri.html', location.href);
  url.searchParams.set('series', series);
  url.searchParams.set('frame', String(frame));
  url.searchParams.set('elbowCase', id);
  url.searchParams.set('structure', structure);
  anatomyLink.title=landmark;
  anatomyLink.href = url.href;
  anatomyLink.setAttribute('aria-label', 'Норма · ' + landmark);
}
function diagramButton(id) {
  return `<button type="button" class="figurebtn" data-figure="${id}" aria-label="Увеличить схему">${figures[id]}</button>`;
}

const mechanisms4 = {
 medial:['Медиальный комплекс и вальгусная перегрузка',
 'Корональная PD FS. От медиального надмыщелка ведите передний пучок к бугорку венечного отростка. Разделите его передние и задние волокна, если они различимы. Глубокую жидкостную щель у прикрепления подтвердите на соседних срезах. Поверхностнее отдельно оцените общее сухожилие сгибателей и пронаторов.',
 'На аксиальных срезах задний пучок идёт к медиальному краю локтевого отростка и формирует дно кубитального канала. Проверьте локтевой нерв. Поперечный пучок соединяет венечный и локтевой отростки, отдельно виден непостоянно.',
 'При вальгусе с разгибанием ищите медиальное растяжение, латеральную компрессию хряща и заднемедиальный конфликт. Проверьте остеофиты, отёк и стрессовый перелом локтевого отростка, свободные тела.',
 'Утолщение у метателя возможно при адаптации. Статическая МРТ не измеряет раскрытие щели под нагрузкой. Проверьте охват обоих прикреплений и заднего отдела.',
 'Пример при сохранённых поверхностных волокнах — частичный разрыв глубоких волокон переднего пучка медиальной коллатеральной связки у локтевого прикрепления.',
 ['ucl-partial','medial-partial','loose-body']],
 lateral:['Латеральный комплекс и ротационная нестабильность',
 'От латерального надмыщелка глубже общего сухожилия разгибателей проследите лучевую коллатеральную связку до кольцевидной. Латеральная локтевая коллатеральная связка огибает головку лучевой кости сзади и идёт к гребню супинатора. Сверьте корональные и аксиальные срезы.',
 'Кольцевидная связка охватывает головку лучевой кости между краями лучевой вырезки локтевой кости. Проверьте оба прикрепления и интерпозицию. Добавочная латеральная связка от кольцевидной к гребню супинатора вариабельна.',
 'При осевой нагрузке с супинацией и вальгусом ищите заднее смещение головки лучевой кости, импакцию заднего отдела головочки плечевой кости, повреждение капсулы, разгибателей и медиальных стабилизаторов.',
 'Если гребень супинатора вне поля, дистальный отдел не оценён. Общий проксимальный участок связок бывает неразделим. Конгруэнтность в покое не исключает динамическую нестабильность.',
 'Пример — проксимальный разрыв латерального связочного комплекса с повреждением общего сухожилия разгибателей. Для оценки заднелатеральной ротационной нестабильности требуется клиническое сопоставление.',
 ['lcl','lateral-partial','posttraumatic-instability']],
 triad:['После вывиха и «ужасная триада»',
 'Уточните факт вывиха до вправления. Для триады нужны вывих локтя и переломы головки лучевой кости и венечного отростка. Отёк без доказанного перелома не завершает триаду.',
 'Проверьте конгруэнтность обоих сочленений, головку и шейку лучевой кости, верхушку и основание венечного отростка, блоковидную вырезку и локтевой отросток. Измерьте смещение фрагментов и суставную ступеньку в мм.',
 'Ищите импакцию головочки плечевой кости, дефекты хряща, свободные фрагменты, разрывы капсулы, обоих связочных комплексов и общих сухожилий.',
 'После вправления направление вывиха по МРТ может быть неясно. Для геометрии переломов полезна КТ. При выходе линии за поле укажите неполный охват предплечья.',
 'Пример при подтверждённом вывихе — переломы головки лучевой кости и верхушки венечного отростка после вправления вывиха локтя («ужасная триада»).',
 ['dislocation','traumatic-cartilage','lcl']],
 varus:['Варусная заднемедиальная ротационная травма',
 'При осевой нагрузке с варусом ищите перелом переднемедиальной фасетки венечного отростка и ответную импакцию медиальной части блока плечевой кости.',
 'Проверьте распространение на бугорок прикрепления переднего пучка медиальной связки, латеральный комплекс, разгибатели и остаточную неконгруэнтность.',
 'Головка лучевой кости может быть интактна. Для оценки фасетки и основания отростка при неполном охвате или сложной фрагментации нужна КТ. Динамическую нестабильность по одному положению не устанавливают.',
 'Пример — перелом переднемедиальной фасетки венечного отростка в сочетании с проксимальным разрывом латерального связочного комплекса. Паттерн варусной заднемедиальной ротационной травмы.',
 ['anteromedial-coronoid','lcl']],
 axial:['Осевая травма и повреждение Эссекса–Лопрести',
 'При переломе головки лучевой кости после падения на кисть уточните боль в предплечье и запястье. Оцените головку, шейку, проксимальный лучелоктевой сустав и доступную часть межкостной мембраны.',
 'Полный комплекс включает перелом головки, разрыв межкостной мембраны предплечья и повреждение дистального лучелоктевого сустава. Проверьте возможность проксимальной миграции лучевой кости и повреждения треугольного фиброзно-хрящевого комплекса.',
 'Центральный пучок мембраны и запястье обычно вне поля. Нормальный проксимальный фрагмент мембраны не исключает продольную нестабильность. При подозрении нужна своевременная оценка травматологом всего предплечья и запястья, включая сравнительные рентгенограммы лучезапястных суставов.',
 'Пример — перелом головки лучевой кости. Центральная часть межкостной мембраны и дистальный лучелоктевой сустав вне зоны исследования. Исключить сочетанное повреждение Эссекса–Лопрести невозможно.',
 ['occult-fracture','dislocation']]
};
function mechanismPanel(id){
 const first=({'ucl-full':'medial',valgus:'medial','ucl-partial':'medial','medial-normal':'medial','medial-partial':'medial',medial:'medial',normal:'lateral',lcl:'lateral','lateral-partial':'lateral',lateral:'lateral','posttraumatic-instability':'lateral',dislocation:'triad','anteromedial-coronoid':'varus','occult-fracture':'axial','traumatic-cartilage':'triad'})[id];
 if(!first)return;
 const box=h('details'),head=h('summary','Механизм травмы · '+mechanisms4[first][0]);
 head.style.cssText='padding:12px;cursor:pointer;color:#79ded0';
 box.append(head);
 for(const key of [first,...Object.keys(mechanisms4).filter(k=>k!==first)]){
  const [name,...rows]=mechanisms4[key],targets=rows.pop(),part=h('details'),label=h('summary',name);
  label.style.cssText='cursor:pointer;padding:12px;font-weight:bold';
  part.open=key===first;part.append(label);
  for(const row of rows)part.append(h('p',row));
  for(const target of targets)if(target!==id){
   const link=h('a',comparisons[target].button||comparisons[target].title);
   link.href='elbow-clinical.html?pattern240='+target;
   link.style.cssText='display:block;padding:10px';part.append(link);
  }
  box.append(part);
 }
 box.append(h('p','Обзоры · МРТ локтя (2020, PMC7509698) · сложная нестабильность (2016, PMC5367531) · Эссекс–Лопрести (2006, PMC2686054).','foot'));
 gallery.prepend(box);
}
// Stage 5. Geometry is schematic. MRI coordinates come only from the active source frame.
const routes5={
 u:['Локтевой','#ffcf69',7343,29,'cubital-tunnel',
 'Позади медиального надмыщелка → под удерживателем кубитального канала → между головками локтевого сгибателя кисти.',
 'В борозде найдите нерв между надмыщелком и локтевым отростком. Дистальнее следите за ним под апоневрозом сгибателя. Проверьте добавочную мышцу и остеофиты. Подвывих в сгибании лучше оценивать динамическим УЗИ.',
 'Кисть вне поля. Сохранные мышцы предплечья не исключают поражение в канале.'],
 m:['Срединный','#57e1d0',7334,40,'pronator-syndrome',
 'Медиальнее плечевой артерии → под апоневрозом бицепса → между головками круглого пронатора → под дугой поверхностного сгибателя пальцев.',
 'Начните у сосудистого пучка в локтевой ямке. Ищите переход от утолщения к уплощению. Ветви к круглому пронатору часто отходят выше входа в мышцу.',
 'Дуга сгибателя может лежать за нижней границей серии. В примере показан мышечный отёк, точка компрессии не доказана.'],
 a:['Передний межкостный','#bca4ff',7337,52,'pronator-syndrome',
 'Ветвь срединного → глубокий слой между длинным сгибателем большого пальца и глубоким сгибателем пальцев → передняя поверхность межкостной мембраны → квадратный пронатор.',
 'От ствола проследите направление к мембране. Проверьте добавочную головку длинного сгибателя большого пальца. При изолированном двигательном паттерне возможна фасцикулярная невропатия срединного нерва выше локтя.',
 'Квадратный пронатор обычно вне поля. Пример срединного нерва ниже не доказывает компрессию этой ветви.'],
 r:['Лучевой','#73c3ff',7354,20,'posterior-interosseous',
 'Между плечевой и плечелучевой мышцами → перед латеральным надмыщелком → поверхностная чувствительная и глубокая двигательная ветви.',
 'От головки лучевой кости идите проксимально к развилке. Поверхностную ветвь ищите под плечелучевой мышцей. Глубокая уходит к супинатору.',
 'Спиральная борозда плеча вне поля. При поражении ствола проверьте мышцы выше развилки.'],
 s:['Поверхностная ветвь лучевого','#b4e882',9372,40,'posterior-interosseous',
 'От развилки лучевого нерва → под плечелучевой мышцей → вдоль лучевой артерии к дистальному предплечью.',
 'Сравните с глубокой ветвью у супинатора. Для изолированного поражения поверхностной ветви мышечная денервация не характерна.',
 'Переход на тыл кисти вне поля локтя. Пример глубокой ветви ниже служит для сравнения.'],
 p:['Задний межкостный','#ff9e85',7360,62,'posterior-interosseous',
 'Глубокая ветвь лучевого → под аркадой Фрозе → между слоями супинатора вокруг шейки лучевой кости → задний межкостный нерв в разгибательном ложе.',
 'Проверьте лучевой канал от плечелучевого сустава до выхода из супинатора. Ищите сосудистую петлю, край короткого лучевого разгибателя кисти, объёмное образование и изменение калибра под проксимальным краем поверхностного слоя супинатора.',
 'Дистальные разгибатели могут не войти в поле. Боль в лучевом канале сама по себе не доказывает двигательную невропатию.']
};
const muscle5=[
 ['Локтевой сгибатель кисти','u','Проверьте кубитальный канал и уровень выше моторной ветви. Сравните с глубоким сгибателем IV–V пальцев.'],
 ['Глубокий сгибатель IV–V пальцев','u','Проверьте локтевой нерв до мышечных ветвей. Иннервация IV пальца вариабельна.'],
 ['Круглый пронатор','m','Проверьте срединный нерв выше ветви к пронатору, в том числе под апоневрозом бицепса. Исключите растяжение мышцы.'],
 ['Лучевой сгибатель кисти / поверхностный сгибатель пальцев','m','Проверьте ствол срединного нерва в локтевой ямке и между головками пронатора. Изолированная передняя межкостная невропатия их не объясняет.'],
 ...['Длинный сгибатель большого пальца','Глубокий сгибатель II–III пальцев','Квадратный пронатор'].map(n=>[n,'a','Сравните три мышцы переднего межкостного нерва и сохранность круглого пронатора. Для III пальца возможна смешанная иннервация. Проверьте также проксимальный отдел срединного нерва.']),
 ['Плечелучевая / длинный лучевой разгибатель кисти','r','При одновременном поражении разгибателей пальцев ищите уровень выше деления лучевого нерва. Оцените трицепс при доступности.'],
 ['Супинатор','p','Проверьте глубокую ветвь до входа и в супинаторе. Изолированная дистальная компрессия после выхода менее вероятна.'],
 ...['Разгибатель пальцев','Локтевой разгибатель кисти','Длинный разгибатель большого пальца'].map(n=>[n,'p','Сопоставьте с супинатором и плечелучевой мышцей. При их сохранности проверьте выход из супинатора и дистальные ветви.'])
];
let source5;
async function load5(){
 const [data,labels,{annotationSlice},{addJointAnatomy}]=await Promise.all([
 ...['data','labels'].map(async suffix=>(await fetch('elbow-mri-'+suffix+'.json')).json()),
 import('./anatomy-regions-layer.js'),import('./joint-anatomy.js')]);
 await addJointAnatomy('elbow-mri',labels);labels.seriesIndex=data.series;
 const series=data.series.find(s=>s.id==='642-contraste_dpfs');
 return series.frames.map(f=>({f,pts:annotationSlice(labels,series,f)?.points||[]})).sort((a,b)=>a.f.sourceFrame-b.f.sourceFrame);
}
function nerve5(id){
 const start={'cubital-tunnel':'u','anconeus-epitrochlearis':'u','posterior-interosseous':'p','pronator-syndrome':'m','elbow-denervation':'p'}[id];
 if(!start)return;
 const box=h('section'),nerve=h('select'),muscle=h('select'),tip=h('p'),path=h('p'),layout=h('div'),map=h('div'),view=h('div'),caption=h('div'),row=h('div'),more=h('details'),why=h('p'),limit=h('p'),full=h('a'),peer=h('a'),photo=h('canvas'),status=h('div');
 box.style.cssText='min-width:0;max-width:100%;box-sizing:border-box;overflow-wrap:anywhere;padding:10px;background:#102233;color:#e3edf6;border-radius:14px;margin-bottom:14px;font-size:14px;line-height:1.45';
 for(const [sel,name] of [[nerve,'Ход нерва'],[muscle,'По изменённой мышце']]){
  sel.setAttribute('aria-label',name);sel.style.cssText='box-sizing:border-box;min-width:0;max-width:100%;width:100%;min-height:42px;background:#20384a;color:white;border:1px solid #547085;border-radius:9px;margin:3px 0;font:inherit';
 }
 for(const [k,v] of Object.entries(routes5))nerve.add(new Option(v[0],k));
 muscle.add(new Option('По изменённой мышце…',''));
 muscle5.forEach(([n],i)=>muscle.add(new Option(n,i)));
 layout.style.cssText='display:grid;grid-template-columns:30% 1fr;gap:6px;align-items:center';
 view.style.minWidth='0';photo.style.cssText='width:100%;height:auto;display:block;background:#03090f;border-radius:8px';photo.setAttribute('aria-label','Норма · аксиальная PD FS');
 view.append(photo,status);layout.append(map,view);caption.setAttribute('role','status');
 row.style.cssText='display:flex;gap:4px;flex-wrap:wrap;margin:7px 0';
 function control(name,fn){const b=h('button',name);b.type='button';b.style.cssText='min-height:40px;padding:5px 9px;border-radius:8px;background:#26455c;color:white;border:1px solid #48657b;font-size:13px';b.onclick=fn;row.append(b);return b}
 let key=start,series=[],index=0,token=0,show=true,zoom=false,marked=[],resume;
 try{
  const state=JSON.parse(sessionStorage.getItem('elbowReturn'));
  if(state?.id===id&&Object.hasOwn(routes5,state.nerve)){
   resume=state;key=state.nerve;zoom=!!state.zoom;show=state.show!==false;
   muscle.value=state.muscle||'';
  }
 }catch{}
 const clinical=h('div');
 const prev=control('‹ Срез',()=>paint(index-1)),next=control('Срез ›',()=>paint(index+1)),mark=control('Метка',()=>{show=!show;paint(index)}),scale=control('×2',()=>{zoom=!zoom;paint(index)}),back=control('‹ Метка',()=>paint(marked.filter(i=>i<index).pop())),forward=control('Метка ›',()=>paint(marked.find(i=>i>index)));
 const ax=h('div','Норма · аксиальная PD FS · от плеча к предплечью');ax.style.cssText='font-size:12px;color:#b9cddd;margin:6px 0';
 more.append(h('summary','Где искать компрессию и что вне поля'),why,limit,h('p','PD FS и T2 FS — отёк мышц, T1 — объём и жировое замещение. Изолированный высокий сигнал нерва неспецифичен. Сопоставьте калибр, фасцикулы, мышечный паттерн и данные ЭНМГ.'));
 for(const a of [full,peer])a.style.cssText='display:block;color:#9be0ff;padding:8px 0';
 box.append(h('strong','Проследить нерв'),nerve,muscle,tip,path,ax,layout,caption,row,full,more,clinical,peer,h('strong','Пример ниже · '+comparisons[id].button+' ↓'));
 gallery.prepend(box);
 function point(pts){
  const ids={u:[7343],m:[7334],a:[7337,7334],r:[7354,9371],s:[9372,7354],p:[7360,9371,7354]}[key];
  for(const k of ids){const found=pts.find(pt=>pt.structure===k);if(found)return found}
 }
 function diagram(level){
  const lines={u:'M103 10 Q101 55 113 88 Q118 104 101 127 L94 226',m:'M74 10 Q69 61 74 99 L63 143 L61 226',a:'M63 152 Q49 155 51 174 L54 226',r:'M12 10 Q14 53 24 88',s:'M24 88 L13 141 L11 226',p:'M24 88 Q8 109 23 137 Q43 154 33 177 L30 226'};
  map.innerHTML='<svg viewBox="0 0 128 240" style="width:100%;display:block" role="img" aria-label="Правый локоть спереди. Слева лучевая кость, справа локтевая. Пунктиром показан ход сзади."><g stroke="#466077" stroke-width="19" fill="none" stroke-linecap="round"><path d="M58 14V81 M29 83H99 M84 97L82 225 M35 119L30 225 M24 112H44"/></g><g fill="#cfe2ef" font-size="12"><text x="23" y="71">Лат.</text><text x="76" y="71">Мед.</text><text x="19" y="239">Луч.</text><text x="73" y="239">Локт.</text></g><g stroke="#c7dded" stroke-width="1" opacity=".55"><path d="M1 105H127 M1 135H127 M1 159H127"/></g>'+
  Object.entries(lines).map(([k,d])=>'<path d="'+d+'" stroke="'+routes5[k][1]+'" fill="none" stroke-width="'+(k===key?5:3)+'" opacity="'+(key===k||key==='a'&&k==='m'||(key==='p'||key==='s')&&k==='r'||key==='r'&&(k==='p'||k==='s')?1:.27)+'" '+(k==='u'||k==='p'?'stroke-dasharray="6 3"':'')+'/>').join('')+
  '<rect x="1" width="126" y="'+(level-6)+'" height="12" rx="4" fill="'+routes5[key][1]+'" fill-opacity=".21" stroke="'+routes5[key][1]+'"/></svg>';
 }
 function paint(i){
  if(!series[i])return;
  index=i;const t=++token,{f,pts}=series[i],p=point(pts),n=f.sourceFrame,c=routes5[key][1];
  const parent=p&&p.structure!==routes5[key][2];
  const title=!p?'Нет метки нерва на этом срезе':(parent?'Ориентир · ':'')+({7354:'Лучевой нерв до деления',9371:'Глубокая ветвь лучевого нерва',9372:'Поверхностная ветвь лучевого нерва',7334:'Срединный нерв',7337:'Передний межкостный нерв',7360:'Задний межкостный нерв',7343:'Локтевой нерв'}[p.structure]);
  if(p){full.href=landmarkURL(p.structure,id)+'&nerveFrame='+n;full.textContent='В атлас нормы · срез '+n+' ↗'}
  const level=n<26?'выше надмыщелков':n<=32?'область надмыщелков':n<=40?'сустав и головка лучевой кости':'проксимальное предплечье';
  caption.textContent='№ '+n+' · ≈ '+level+' · '+title+(p&&show?' · пунктиром область поиска, не контур нерва':'');
  caption.style.color=parent||!p?'#ffd69b':c;
  diagram(Math.max(10,Math.min(222,10+(n-1)*216/64)));
  prev.disabled=i===0;next.disabled=i===series.length-1;back.disabled=!marked.some(j=>j<i);forward.disabled=!marked.some(j=>j>i);
  mark.disabled=!p;mark.textContent=show?'Без метки':'С меткой';scale.textContent=zoom?'×1':'×2';
  for(const b of row.children)b.style.opacity=b.disabled ? .4 : 1;
  photo.width=f.width;photo.height=f.height;status.textContent='Загрузка…';
  const im=new Image();
  im.onerror=()=>{if(t===token)status.textContent='Кадр недоступен. Откройте полный атлас.'};
  im.onload=()=>{
   if(token!==t)return;
   status.textContent='';
   const ctx=photo.getContext('2d'),w=f.width,h=f.height,z=zoom?2:1;
   ctx.scale(z,z);ctx.translate(-Math.min(w-w/z,Math.max(0,(p?.x??w/2)-w/(2*z))),-Math.min(h-h/z,Math.max(0,(p?.y??h/2)-h/(2*z))));
   const [x,y,x1,y1]=f.crop||[0,0,im.naturalWidth,im.naturalHeight];
   ctx.drawImage(im,x,y,x1-x,y1-y,0,0,w,h);
   if(p&&show){
    ctx.strokeStyle=parent?'#ffd69b':c;ctx.fillStyle=ctx.strokeStyle+'26';ctx.lineWidth=3/z;ctx.setLineDash([6/z,4/z]);
    ctx.beginPath();
    const field=nerveField5(f,p);
    if(field){field.forEach(([x,y],j)=>ctx[j?'lineTo':'moveTo'](x,y));ctx.closePath()}
    else ctx.ellipse(p.x,p.y,21,17,0,0,2*Math.PI);
    ctx.fill();ctx.stroke();
   }
  };
  im.src=f.src;
 }
 function choose5(k,comment=''){
  clinical.replaceChildren();
  const linked=nerveCases6[k];
  if(linked){
   const [src,seriesName,desc,credit]=linked,fig=h('figure'),btn=h('button',undefined,'elbow-lateral-photo'),img=h('img'),cap=h('figcaption'),source=h('div',undefined,'foot');
   img.src=src;img.alt=seriesName;img.style.width='100%';btn.type='button';btn.append(img);
   source.innerHTML=galleryCredit(credit);cap.append(h('span',desc,'elbow-frame-caption'),source);
   fig.style.margin='8px 0';fig.append(h('strong',seriesName),btn,cap);clinical.append(fig);
  }
  key=k;nerve.value=k;const [name,color,structure,anchor,example,course,check,out]=routes5[k];
  path.textContent=course;path.style.cssText='margin:5px 0;border-left:4px solid '+color+';padding-left:8px';
  tip.hidden=!comment;tip.textContent=comment;why.textContent=check;limit.textContent=out;
  full.href=landmarkURL(structure,id);full.textContent='Открыть опорный срез в атласе нормы ↗';
  full.onclick=()=>{try{sessionStorage.setItem('elbowReturn',JSON.stringify({id,y:window.scrollY,nerve:key,frame:series[index]?.f.sourceFrame,show,zoom,muscle:muscle.value}))}catch{}};
  peer.hidden=id===example;peer.style.display=peer.hidden?'none':'block';peer.textContent='Связанный пример · '+comparisons[example].button;peer.href='elbow-clinical.html?pattern240='+example;
  diagram(10+(anchor-1)*216/64);
  marked=series.flatMap(({pts},j)=>point(pts)?[j]:[]);
  let i=series.findIndex(({f})=>f.sourceFrame===anchor);

  paint(i<0?marked[0]??0:i);
 }
 nerve.onchange=()=>{muscle.value='';choose5(nerve.value)};
 muscle.onchange=()=>{const m=muscle5[muscle.value];if(m)choose5(m[1],m[2]);else choose5(key)};
 map.style.cursor='pointer';
 map.onclick=e=>{
  const r=map.querySelector('svg').getBoundingClientRect();
  const n=Math.round(1+((e.clientY-r.top)*240/r.height-10)*64/216);
  if(series.length)paint(series.reduce((best,x,j)=>Math.abs(x.f.sourceFrame-n)<Math.abs(series[best].f.sourceFrame-n)?j:best,0));
 };
 map.title='Схема спереди. Полоса показывает примерный уровень, пунктир — ход сзади.';
 layout.after(h('small','Коснитесь уровня на схеме спереди. Полоса ≈ уровень среза, пунктир — задний ход. Ориентация МРТ исходная.'));
 const levels=h('div');levels.style.cssText='display:flex;flex-wrap:wrap;gap:4px;margin:6px 0';
 for(const [n,label] of [[23,'До деления'],[29,'Надмыщелки'],[38,'Головка лучевой'],[45,'Супинатор'],[52,'Передний межкостный'],[62,'Задний межкостный']]){
  const b=h('button',label);b.type='button';b.style.cssText='font-size:12px;padding:8px;color:#d4edff;background:#18384d;border:1px solid #406074;border-radius:8px';
  b.onclick=()=>{if(n===52||n===62||n===23){muscle.value='';choose5(n===52?'a':n===62?'p':'r')}paint(series.findIndex(x=>x.f.sourceFrame===n))};levels.append(b);
 }
 row.after(levels);levels.hidden=true;levels.style.display='none';
 row.hidden=true;row.style.display='none';status.textContent='Загрузка нормы…';choose5(key);
 (source5??=load5()).then(data=>{
  if(!data.length)throw Error();
  series=data;levels.hidden=false;levels.style.display='flex';row.hidden=false;row.style.display='flex';choose5(key,muscle5[muscle.value]?.[2]||tip.textContent);
  if(resume&&resume.nerve===key){
   paint(series.findIndex(x=>x.f.sourceFrame===resume.frame));
   if(Number.isFinite(resume.y))requestAnimationFrame(()=>window.scrollTo(0,resume.y));
  }
 }).catch(()=>{source5=null;status.textContent='Серия недоступна. Используйте ссылку на атлас нормы.';photo.hidden=true});
}

function choose(pattern) {
  const comparison = comparisons[pattern.figure];
  const review=tendonReview[pattern.figure];
  const other=comparisons[review?.[2]||pairedCases[pattern.figure]?.[0]||({normal:'lateral','medial-normal':'medial'})[pattern.figure]];
  const ref=other?.frames?.[0];
  diagnostic(article,{currentNormal:['normal','medial-normal'].includes(pattern.figure),normal:other===comparisons.normal||other===comparisons['medial-normal'],noPair:!!review,caseId:pattern.figure,sign:review?.[1]||comparison?.sign||pattern.label,peerSign:tendonReview[review?.[2]]?.[1]||other?.sign,title:other?.title,frame:ref&&{src:ref[0],label:ref[1]},axis:scanHints[pattern.figure],limit:comparison?.visibility});
  const links = comparison?.links ?? (pairedCases[pattern.figure] ?? []).map(id =>
    ['elbow-clinical.html?pattern240=' + id, comparisons[id].title + ' →']);
  article.classList.toggle('has-lateral', Boolean(comparison));
  scanHintText.textContent = ' · ' + scanHints[pattern.figure];
  relatedJump.removeAttribute("aria-expanded");pairBox.remove();pairBox.replaceChildren();pairBox.hidden=true;
  const key6=pattern.figure,extra=added6[key6],question=questions6[key6];
  renderElbowCase(comparison, scanHint);
  if(extra){
    gallery.prepend(h('strong',extra.key),h('p',extra.signs));
  }else if(question)gallery.prepend(h('p',question,'scan-hint'));
  if(comparison){mechanismPanel(pattern.figure);nerve5(pattern.figure)}
  if(review&&pattern.figure!=='brachialis'){
    scanHintText.textContent=' · '+review[0]+' '+review[1];
    gallery.prepend(pairBox);
    relatedJump.setAttribute('aria-expanded','false');
  }
  if (!comparison) gallery.after(scanHint);
  const heading = comparison ? '<h3>Двухмерная схема</h3>' : '';
  const diagramIds = [...(comparison?.diagramIds ?? [pattern.figure])];
  if(review&&pattern.figure!=='brachialis'){
    const id=pattern.figure;
    diagramIds.unshift(id.startsWith('biceps')?'biceps-normal':id.startsWith('medial')?'medial-normal':id.startsWith('lateral')?'normal':'triceps-normal');
  }
  figure.innerHTML = heading + diagramIds.map(diagramButton).join('');
  if(diagramIds.length>1){
    const panels=[...figure.querySelectorAll('.figurebtn')];
    const group=h('div');figure.append(group);group.append(...panels);
    const names={...(review?{[pattern.figure]:'Патология',normal:'Норма','medial-normal':'Норма','biceps-normal':'Норма','triceps-normal':'Норма'}:{}),'lateral-partial':'Частичный разрыв',lcl:'Связки','ucl-attachments':'Прикрепления','ucl-partial':'Частичный разрыв'};
    deck(group,panels,diagramIds.map((id,i)=>names[id]||'Вариант '+(i+1)),Math.max(0,diagramIds.indexOf(pattern.figure)));
  }
  notes.hidden = !comparison;
  notes.replaceChildren();
  related.hidden = links.length === 0;
  related.replaceChildren();
  photosJump.hidden = !comparison;
  reportJump.hidden = !comparison;
  signsJump.hidden = Boolean(comparison);
  relatedJump.hidden = pattern.figure==='brachialis'||(related.hidden&&!review);
  relatedJump.textContent=review?'Норма / Патология':'Связанные примеры';
  if (comparison) {
    if(review)tendonNotes(notes,pattern.figure,comparison,landmarkURL);
    else if(extra||question){
      report6(notes,key6,comparison);
      notes.append(h('h3','GE Signa Voyager · 1,5 Тл'),h('p',comparison.visibility),h('p','Сопоставьте тонкие срезы PD FS в двух плоскостях с T1. Частичный объём ограничивает оценку мелких хрящевых дефектов и тел.'));
      const peer=related6[key6];
      if(peer){const link=h('a',comparisons[peer].title+' →');link.href='elbow-clinical.html?pattern240='+peer;notes.append(link)}
      for(const [url,name] of [['bone-marrow.html?from=elbow','Костный мозг'],['bone-lesions.html?from=elbow','Очаговые изменения кости'],['elbow-arthritis.html','Артриты локтя']]){
       const link=h('a',name+' →');link.style.display='block';link.href=url;notes.append(link);
      }
    }
    else notes.append(h('h3', 'Вариант заключения'), h('p', comparison.report),
      h('h3', 'На рутинной 1,5 Т'), h('p', comparison.visibility));
    for (const [url, label] of links) {
      const link = h('a', label);
      link.href = url;
      related.append(link);
    }
  }
  for (const [id, key] of [['patternSigns','signs'], ['patternKey','key'], ['patternTrap','trap']]) {
    document.getElementById(id).textContent = newPatterns[pattern.figure]?.[key] ?? pattern[key];
  }
  title.textContent = comparison?.title ?? pattern.label;
  caseSelect.value = pattern.figure;
  updateAnatomyLink(pattern, comparison);
  foldCase(article,figure,[description,notes,related],pattern.figure);
}

const groups = [
  ['elbow-lateral', 'Латеральный отдел', Object.keys(lateralCases)],
  ['elbow-medial', 'Медиальный отдел', Object.keys(medialCases)],
  ['elbow-posterior', 'Задний отдел', Object.keys(posteriorCases)],
  ['elbow-anterior', 'Передний отдел', Object.keys(anteriorCases)],
  ['elbow-trauma', 'Травмы, кости и хрящ', [...Object.keys(traumaCases),'medial-apophysis','olecranon-stress','elbow-oa','elbow-marrow']],
  ['elbow-neuropathy', 'Нервы и денервация', Object.keys(neuropathyCases)],
  ['elbow-synovium', 'Синовия и артриты', [...Object.keys(synovialCases),'elbow-plica']],
  ['elbow-other', 'Другие области и повреждения', ['ucl-full','valgus']],
];
const chooser = h('div', undefined, 'elbow-chooser');
const groupLabel = h('label', 'Раздел');
groupLabel.htmlFor = 'elbow-group';
const groupSelect = h('select');
groupSelect.id = groupLabel.htmlFor;
const caseLabel = h('label', 'Пример');
caseLabel.htmlFor = 'elbow-case';
const caseSelect = h('select');
caseSelect.id = caseLabel.htmlFor;
const groupField = h('div');
groupField.append(groupLabel, groupSelect);
const caseField = h('div');
caseField.append(caseLabel, caseSelect);
chooser.append(groupField, caseField);
panels[0].insertBefore(chooser, article);

const groupCases = new Map();
const patternGroups = new Map();
const cases = new Map(patterns.map(pattern => [pattern.figure, pattern]));
for (const [id, label, keys] of groups) {
  if (!keys.length) continue;
  groupSelect.add(new Option(label, id));
  groupCases.set(id, keys);
  for (const key of keys) patternGroups.set(key, id);
}

function showGroup(id, pattern = cases.get(groupCases.get(id)[0])) {
  groupSelect.value = id;
  caseSelect.replaceChildren(...groupCases.get(id).map(key =>
    new Option(comparisons[key]?.button ?? cases.get(key).label, key)));
  choose(pattern);
}

function rememberCase() {
  const url = new URL(location.href);
  url.searchParams.delete('pattern252');
  url.searchParams.set('pattern240', caseSelect.value);
  url.hash = '';
  history.replaceState(history.state, '', url.href);
}
groupSelect.onchange = () => {
  showGroup(groupSelect.value);
  rememberCase();
};
caseSelect.onchange = () => {
  choose(cases.get(caseSelect.value));
  rememberCase();
};
backToChooser.onclick = () => {
  groupSelect.focus({preventScroll: true});
  chooser.scrollIntoView({block: 'start'});
};

const params = new URLSearchParams(location.search);
const legacyIndex = params.get('pattern252');
const requested = patterns.find(pattern => pattern.figure === params.get('pattern240'))
  ?? (/^(0|[1-9][0-9]*)$/.test(legacyIndex) ? patterns[Number(legacyIndex)] : undefined);
const groupLink = location.hash.slice(1);
const initialGroup = patternGroups.get(requested?.figure) ??
  (groupCases.has(groupLink) ? groupLink : groups[0][0]);
showGroup(initialGroup, requested);
if(params.has('returnElbow')){
 try{
  const snapshot=JSON.parse(sessionStorage.getItem('elbowReturn'));
  sessionStorage.removeItem('elbowReturn');
  if(snapshot?.id===caseSelect.value&&Number.isFinite(snapshot.y)){
   if(snapshot.details)revealReview(notes);
   window.addEventListener('load',()=>requestAnimationFrame(()=>window.scrollTo(0,snapshot.y)),{once:true});
  }
 }catch{}
 const clean=new URL(location.href);clean.searchParams.delete('returnElbow');history.replaceState(history.state,'',clean);
}

const terms = h('details', undefined, 'elbow-terms');
terms.append(h('summary','Сокращения и обозначения'), h('p',
  'UCL — локтевая коллатеральная связка. LUCL — латеральная локтевая коллатеральная связка. RCL — лучевая коллатеральная связка. PLRI — заднелатеральная ротационная нестабильность. ECRB — короткий лучевой разгибатель кисти. PD — протонная плотность. SPIR — спектральное подавление жира с инверсионным импульсом. FSE — быстрое спиновое эхо. TE — время эхо. STIR — подавление жира коротким временем инверсии. FABS — сгибание локтя, отведение плеча и супинация предплечья.'));
clinicalSummary.before(terms);
clinicalSummary.insertBefore(h('p', m.lead), summarySlot);
panels[1].innerHTML=m.classifications;panels[2].innerHTML=m.protocol;
panels[3].append(h('p','Заготовки требуют заполнения, проверки и удаления неприменимых фраз. Пропуски не должны попадать в итоговый протокол.','note'));
m.templates.forEach(([title,text])=>{const c=h('article',undefined,'card');c.append(h('h2',title),h('div',text,'example'));const b=h('button','Копировать','copy');b.onclick=async()=>{let ok=false;try{await navigator.clipboard.writeText(text);ok=true}catch{}if(!ok){const a=h('textarea',undefined,'fallback');a.value=text;c.append(a);a.focus();a.select();try{ok=document.execCommand('copy')}catch{}if(ok)a.remove();else a.setAttribute('aria-label','Текст для ручного копирования')}document.querySelector('#copyStatus').textContent=ok?'Скопировано. Заполните и проверьте текст.':'Выделите текст и скопируйте вручную.'};c.append(b);panels[3].append(c)});
const status=h('p','','status');status.id='copyStatus';status.setAttribute('role','status');panels[3].append(status);const checks=h('article',undefined,'card');checks.append(h('h2','Перед завершением'));m.checklist.forEach(t=>{const l=h('label',undefined,'check'),input=h('input');input.type='checkbox';l.append(input,document.createTextNode(t));checks.append(l)});panels[3].append(checks);
panels[4].append(h('h2','Анатомия и связанные разделы'),h('p','Реальный МР-атлас и дополнительные справочники доступны по ссылкам.'));m.models.forEach(([title,url])=>{const a=h('a',title+' →','modelLink');a.href=url;panels[4].append(a)});
panels[5].append(h('h2','Источники и границы'),h('p','Сухожилия, мышцы и сумки обновлены 19.12.2026. Независимая врачебная валидация не выполнена. Основной профиль — нативные структуры; послеоперационные изменения требуют соответствующего отдельного алгоритма. Исторические классификации и технические рекомендации датированы ниже.'));m.sources.forEach(s=>{const a=h('a',s.name+' ↗','sourceLink');a.href=s.url;a.target='_blank';a.rel='noopener';panels[5].append(a)});for (const [label, url] of [...traumaSources, ...nervesSynoviumSources, ['Синовиальная складка · обзор 2020','https://pmc.ncbi.nlm.nih.gov/articles/PMC7528666/'],['Локоть метателя · обзор 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8137781/'],['Артроз локтя · обзор 2021','https://pmc.ncbi.nlm.nih.gov/articles/PMC8165431/'], ['МРТ компрессионных невропатий кисти и локтя · обзор 2025','https://pubmed.ncbi.nlm.nih.gov/40610163/'],['Передний межкостный синдром · фасцикулярные сужения выше локтя','https://pubmed.ncbi.nlm.nih.gov/31773766/']]) {
  const link = h('a', label + ' ↗', 'sourceLink');
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  panels[5].append(link);
}
panels[5].append(h('p','Методические ограничения и различия между МРТ, рентгенографией, КТ и артроскопией указаны в соответствующих разделах. Число или схема не выбирают лечение автоматически.','foot'));
const zoom=document.querySelector('#zoom');let opener;document.addEventListener('click',e=>{const b=e.target.closest('[data-figure]');if(b){opener=b;document.querySelector('#zoomFigure').innerHTML=figures[b.dataset.figure];zoom.showModal()}});document.querySelector('#closeZoom').onclick=()=>zoom.close();zoom.addEventListener('close',()=>opener?.focus());
