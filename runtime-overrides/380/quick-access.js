import {workId} from './clinical-case.js';
import {regionalGuide,addWork} from './regional-guide.js';
const tileBreaks=new Map([['Стадирование',5],['Надколенник',5],['Кольцевидное',6],['Надпочечник',5]]);
// MRIAtlas 1.7. Only configuration supplied by the area module provides navigation targets.
const pinIcon=['#ffd184','M14 3l7 7-3 1-4 5v4L4 10h4l5-4ZM9 15l-6 6'];
const groupIcon=['#8ce0d4','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z'];
const activePanels=new WeakMap();

function loadPreferences(storageKey,groups,photos,sizes,capacity,initial){
 const fallback=[...groups.keys()].slice(0,capacity);
 let data;
 try{data=JSON.parse(localStorage.getItem(storageKey))}catch{}
 const order=new Set();
 if(Array.isArray(data?.order)){
  for(const key of data.order)if(groups.has(key)||photos.has(key))order.add(key);
 }
 // Keep valid pins when a route disappears in a later release.
 for(const key of fallback)order.add(key);
 return {order:[...order].slice(0,capacity),size:sizes.includes(data?.size)?data.size:initial,closed:data?.closed===true};
}
function icon([color,path]=groupIcon){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
 const line=document.createElementNS(svg.namespaceURI,'path');
 line.setAttribute('d',path);svg.style.color=color;line.style.stroke=color;svg.append(line);
 for(const [k,v] of Object.entries({viewBox:'0 0 24 24',width:21,height:21,fill:'none',stroke:color,'stroke-width':1.8,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))svg.setAttribute(k,v);
 return svg;
}
function el(tag,text,cls){
 const n=document.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;return n;
}
function btn(text,action,cls){
 const b=el('button',text,cls);b.type='button';b.onclick=action;return b;
}
function styles(){
 if(document.getElementById('atlasQuickStyles'))return;
 const s=el('style');s.id='atlasQuickStyles';
 s.textContent=`
 .menu19 .qGrid svg,.menu19 .qChoices svg,.menu19 .qTopics svg{background:#101d2b;border-radius:25%;box-sizing:border-box;padding:2px;flex:none}
 .menu19 .qTopics button>svg{width:26px;height:26px}
 .menu19 .qTopics button:has(>svg){gap:5px}
 .atlasQuick{display:block;grid-column:1/-1;min-width:0;width:100%;margin:0 0 3px}
 .atlasQuick .qGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
 .atlasQuick .qGrid[hidden]{display:none}
 .atlasQuick .qHead,.qSheet .qHead{display:flex;align-items:center;justify-content:space-between;gap:6px}
 .atlasQuick .qHead button,.qSheet button,.atlasQuick .qGrid>*{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:0;min-height:44px;padding:5px;gap:4px;color:#e5f1f7;background:#162e3b;border:1px solid #345464;border-radius:11px;font:600 14px/1.2 system-ui;cursor:pointer;touch-action:manipulation}
 .atlasQuick .qHead button{background:none;border:0;color:#90dfd4;padding:3px;font-size:13px}
 .atlasQuick .qHead button:first-child{color:#e0eaf1;font-size:15px}
 .atlasQuick .qGrid>*{position:relative;flex-direction:column;height:auto;min-height:67px;gap:3px;text-decoration:none;text-align:center;font-size:clamp(12px,3.4vw,14px);overflow-wrap:anywhere;text-wrap:balance;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
 .atlasQuick .qGrid>*:active,.qSheet button:active,.qSheet a:active{background:#235461}
 .atlasQuick .qGrid a svg{height:16px}
 dialog.qSheet{box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;width:min(96vw,540px);max-width:96vw;max-height:90vh;max-height:90dvh;border:1px solid #416478;border-radius:17px;background:#0e1c28;color:#edf5f9;overflow:auto;overscroll-behavior:contain;font:14px/1.4 system-ui}
 dialog.qSheet.qGuide{width:min(100vw,640px);max-width:100vw;height:100vh;height:100dvh;max-height:100%;border:0;border-radius:0}
 .qSheet .qTopics{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
 .qSheet .qTopics button{overflow-wrap:anywhere;min-width:0;align-items:flex-start;flex-direction:column;text-align:left;padding:12px;min-height:96px;border-top:3px solid var(--tone)}
 .atlasQuick .qAll{border:0;background:transparent;color:#91e6d5;font:600 14px system-ui;min-height:44px;width:100%}
 .qSheet .qFast{display:flex;flex-direction:column;min-width:0;background:#162e3b;border:1px solid #345464;border-top:3px solid var(--tone);border-radius:11px}
 .qSheet .qFast>a{display:flex;flex:1;align-items:center;gap:6px;min-height:62px;padding:8px;color:#edf6fb;text-decoration:none;font:600 14px/1.2 system-ui;overflow-wrap:anywhere}
 .qSheet .qFast .qPhoto{width:clamp(34px,10vw,52px);height:auto;border-radius:6px}
 .qSheet .qFast button{border:0;border-top:1px solid #345464;min-height:44px;font-size:12px;padding:6px 8px;color:#94e6d6;align-items:center;text-align:center}
 .qSheet .qFast.qLast,.qSheet .qTool.qLast{outline:2px solid #83dccf}
 .qSheet .qChoices{display:grid;gap:7px}
 .qSheet .qChoices button{justify-content:flex-start;padding:10px 12px}
 .qSheet .qTool{gap:6px;overflow-wrap:anywhere}
 .qSheet .qTool small{display:block;color:#c3d4dd;font-weight:400;margin:4px 0}
 .qSheet .qTopics small{font-weight:400;color:#bed3df}
 .qSheet.qGuide .qTool{min-height:58px;font-size:16px;gap:8px}
 .qSheet .qBadge{color:#ffda99;font-size:12px;margin-left:auto}
 .qSheet::backdrop{background:#020a11bf}
 .qSheet .qHead{position:sticky;top:0;background:#102330;border-bottom:1px solid #345464;z-index:1;padding:8px 11px}
 .qSheet .qHead strong{font-size:16px;overflow-wrap:anywhere}
 .qSheet .qHead button{flex:none;width:44px;font-size:22px}
 .qSheet .qBody{padding:10px;display:grid;gap:8px}
 .qSheet .qTool{display:flex;align-items:center;justify-content:space-between;min-height:44px;background:#1a3b46;border:1px solid #447782;border-radius:10px;padding-inline:12px;color:#a6f1e4;font-weight:600;text-decoration:none}
 .qSheet .qTool::after{content:"→"}
 .qSheet .qRow{display:flex;align-items:center;gap:4px;min-width:0;border:1px solid #2c4658;border-radius:12px;background:#142835;padding:4px}
 .qSheet .qRow a{display:flex;flex:1;align-items:center;gap:9px;min-width:0;padding:0;background:none;color:#eef6fa;text-decoration:none;font-weight:600;line-height:1.25;overflow-wrap:anywhere}
 .qSheet .qRow.qNormal{border-color:#326b69;background:#102e34}
 .qSheet .qNormal small{color:#93e5d3}
 .qSheet .qRow.qLast{box-shadow:inset 3px 0 #7ae9d2}
 .qSheet .qRow small,.qSheet .qNote{display:block;color:#adc5d4;font:400 13px/1.35 system-ui}
 .qSheet small{margin-top:4px}
 .qSheet .qPhoto{position:relative;flex:none;width:clamp(65px,21vw,94px);aspect-ratio:1;overflow:hidden;background:black;border-radius:8px}
 .qSheet .qPhoto img{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;padding:0;margin:0;border:0;border-radius:0}
 .qSheet .qRow button{flex:none;width:44px;background:none;border:none}
 .qSheet .qRow button[aria-pressed=false] svg path{stroke:#91afbe!important}
 .qSheet button[aria-pressed=true]{color:#94f1db;background:#20494c;border-color:#58c7b4}
 .qSheet .qRow .qName{flex:1;text-align:left;justify-content:flex-start;color:#e1f3f6;width:auto;overflow-wrap:anywhere}
 .qSheet .qSizes{display:flex;gap:6px}
 .qSheet .qSizes button{flex:1}
 .qSheet button:disabled{opacity:.3;cursor:default}
 .qSheet .qBody>button{justify-content:flex-start;gap:10px;padding:9px;text-align:left}
 .qSheet .qModes20{display:flex;flex-wrap:wrap;gap:5px}.qSheet .qModes20 button.qCompareButton{flex:1 1 124px;min-height:44px;min-width:0;padding:7px;white-space:normal;overflow-wrap:anywhere;display:grid;gap:2px;color:#a1eddd;border:1px solid #417973;background:#153b40;line-height:1.3}
 .qSheet .qCompareButton small{font-weight:400;color:#deeff5;margin:0}
 .qSheet .qCompare18,.qSheet .caseDisplay{display:grid;grid-template-columns:minmax(0,1fr);gap:7px;min-width:0}
 .qSheet .qCompare18 .caseSwitch{display:flex;gap:5px;flex-wrap:wrap}
 dialog.qSheet.qGuide{width:min(100%,640px);max-width:100%;font-family:system-ui,Arial,sans-serif}
 .qSheet .caseSwitch button{flex:1 1 120px;font:600 14px/1.2 system-ui,Arial,sans-serif;min-height:44px;padding:7px 4px;overflow-wrap:anywhere;white-space:normal}
 .qSheet .caseSwitch button[aria-pressed=true]{border-color:#9ceedf;background:#a4e8d9;color:#102332}
 .qSheet .caseImage{background:#030609;border-radius:12px;overflow:hidden;text-align:center;min-width:0}
 .qSheet .caseImage .qPhoto{display:block;width:min(100%,51vh);width:min(100%,51dvh);margin:auto}
 .qSheet .qPhoto img{left:0;top:0}
 @supports not (aspect-ratio:1){.qSheet .qPhoto::before{content:'';display:block;padding-top:100%}}
 .qSheet .caseCue{font:600 16px/1.32 system-ui,Arial,sans-serif;color:#a6f1e2;overflow-wrap:anywhere}
 .qSheet .caseDisplay small{color:#c0d0dc;margin:0;font:14px/1.3 system-ui,Arial,sans-serif}
 .qSheet .caseLinks a{display:flex;align-items:center;min-height:44px;background:#1a3444;border:1px solid #395e72;border-radius:11px;color:#dcf7ff;padding:8px;overflow-wrap:anywhere}
 .qSheet .caseLinks a[hidden]{display:none!important}
 .qSheet .qRow a{min-height:44px}
 .qSheet .caseDisplay .caseLinks a{box-sizing:border-box}
 .qSheet .qTool::after{content:'›'}
 .qSheet .qRow .qPhoto{display:block}
 .qSheet .qBody>.qTool,.qSheet .qBody details a.qTool{box-sizing:border-box;min-height:44px}
 .qSheet .qHead strong,.qSheet .qBody,.qSheet .qTopics>*,.qSheet .qFast>a{min-width:0;overflow-wrap:anywhere}
 .qSheet .qBody>.qPrompt{color:#98e9d8;font:600 15px/1.25 system-ui,Arial,sans-serif;margin:1px 0}
 .qSheet .qBody>.qTools{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:5px}
 .qSheet .qDestination{min-width:0;display:grid;grid-template-columns:minmax(0,1fr);align-content:start}
 .qSheet .qBody>.qTools a{min-height:46px;padding:7px 8px;box-sizing:border-box}
 .qSheet .qTools .qTool span{min-width:0;overflow-wrap:anywhere}
 .qSheet .qBody>.qTools .qTool small{display:block;margin-top:3px}
 @media(max-height:480px) and (min-width:620px){
  .qSheet .caseDisplay{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;align-items:start}
  .qSheet .caseImage{grid-row:1/4}
  .qSheet .caseImage .qPhoto{width:min(100%,62vh)}
 }
 @media(max-width:22em){.qSheet .qTopics,.qSheet .qChoices{grid-template-columns:minmax(0,1fr)}}
 @media(min-width:740px){.atlasQuick .qGrid{grid-template-columns:repeat(6,minmax(0,1fr))}}
 `;
 document.head.append(s);
}

// A group has a stable key, title, optional head/icon/note and arrays of normal and clinical entries.
// Each entry provides title, caption, url, file and an optional [width,height,left,top] in preview units.
// Lead with an observation when the name of the finding alone is ambiguous.
const findingQuestions={
 brain:{white:'Где лежат очаги и сливаются ли они?',dwi:'Какая часть очага ограничивает диффузию?',swan:'Какие форма и распределение фокусов?',mass:'Где эпицентр образования?',ring:'Как выглядит кольцо усиления?',enhance:'Что накапливает контраст?',vent:'Как изменены борозды и ликворные пути?',atrophy:'Где преобладает потеря объёма?',tonsil:'Что ещё смещено?',vessels:'Как выглядит сосуд?',nerve:'Есть ли деформация нерва?',therapy:'Что изменилось на контрольной МРТ?',edema:'Где расположен отёк?'},
 orbits:{nerve:'Изменён сам нерв или его оболочки?',mass:'Узел, киста или инфильтрация?',muscles:'Как изменены мышцы?',fat:'Где проходит граница инфильтрации?',apex:'Что происходит у верхушки орбиты?',tear:'Изменена железа или слёзный мешок?',globe:'Какая оболочка вовлечена?',veins:'Что видно в сосудистой структуре?',dwi:'С чем сравнить ограничение диффузии?',infect:'Как далеко распространяется процесс?',child:'Где расположен очаг?',enhance:'Где накапливается контраст?',chiasm:'На каком уровне изменён зрительный путь?'},
 shoulder:{cuff:'Непрерывны ли волокна сухожилия?',tendon:'Изменена структура или положение сухожилия?',labrum:'У какого края губы видна линия?',instability:'В каком направлении произошло смещение?',ac:'Изменены связки или концы костей?',nerve:'Какие мышцы изменены?',post:'Какая структура была восстановлена?'},
 wrist:{disc:'Где дефект диска?',side:'Что изменено с локтевой стороны?',joint:'Изменено положение головки или мягкие ткани?',cross:'Какой межкостный промежуток изменён?',nerve:'Где изменён нерв или мышцы?',bone:'Есть линия перелома или отдельный фрагмент?',cyst:'Где расположена киста?'},
 foot:{deltoid:'Какой слой связки изменён?',cross:'Сохраняется ли непрерывность волокон?',cartilage:'Что видно в хряще и под ним?',achilles:'На каком уровне прерваны волокна?',nerve:'Виден нерв, причина компрессии или денервация?',heel:'Где расположен очаг?',ankle:'Есть перемычка или контакт костей?'},
 knee:{meniscus:'Как проходит линия и есть ли смещение?',root:'Что видно у прикрепления корня?',cartilage:'Сохранён ли хрящ над костью?',line:'Что видно под суставной поверхностью?',cyst:'С какой структурой связана жидкость?'},
 breast:{mass:'Как выглядят контуры узла?',nme:'Как распределяется усиление?',post:'Что изменилось в зоне операции?',response:'Что осталось в ложе опухоли?'},
 'male-pelvis':{pirads:'В какой зоне расположен очаг?',pirr:'Какое лечение проводилось?',mrf:'Что видно в мезоректуме?',fistula:'Как ход связан со сфинктерами?',rectum:'Где виден наружный край опухоли?'},
 'female-pelvis':{cervix:'Где видны изменения?',myoma:'Как узел связан с полостью и серозой?',lining:'Где проходит граница с миометрием?',cyst:'Как выглядят содержимое и стенка?',solid:'Как выглядит солидный компонент?'}
};

// 2.0. Only these clinical sets have a defined visual question.
// Per-image prompts use the order of the URLs below. No automatic neighbours.
const distinctions20={
 'brain/swan':['Где распределены мелкие фокусы?','Проверьте корково-подкорковую локализацию.','Найдите смешанное ядро и ободок.'],
 'brain/white':['Оцените край полости и сигнал вокруг неё на FLAIR.','Проследите направление пространства вдоль сосуда.'],
 'brain/ring':['Сопоставьте капсулу и центр с DWI и ИКД.','Ищите узловой участок в стенке кольца.','Проверьте, где прерывается кольцо.'],
 'brain/vent':['Проверьте проходимость водопровода.','Сопоставьте борозды у свода и сильвиевы щели.','Сопоставьте ширину борозд и желудочков.'],
 'orbits/tear':['Оцените изменения окружающей клетчатки.','Сопоставьте форму железы и диффузию.','Проверьте контуры и смещение окружающих структур.'],
 'orbits/nerve':['Ищите усиление в самом нерве.','Проверьте усиление оболочек вокруг нерва.','Оцените протяжённость утолщения оболочек.'],
 'orbits/muscles':['Сопоставьте брюшко и сухожилие.','Проверьте прикрепление и соседнюю клетчатку.','Сравните обе орбиты, мышцы и слёзные железы.'],
 'orbits/mass':['Сопоставьте контур и характер заполнения контрастом.','Проследите связь узла с нервом.','Сопоставьте границы образования и диффузию.'],
 'wrist/tendon':['Оцените первый канал у шиловидного отростка.','Найдите перекрёст первого и второго каналов.','Найдите перекрёст второго и третьего каналов.'],
 'wrist/disc':['Локализуйте карман относительно диска.','Проверьте непрерывность центральной части.','Оцените истончение и соседний хрящ.'],
 'wrist/side':['Проследите периферическое прикрепление.','Проверьте глубокие волокна у ямки.','Проследите поверхностные волокна к шиловидному отростку.'],
 'wrist/synovia':['Уточните, что заполняет заворот.','Проверьте усиление утолщённой синовии.'],
 'shoulder/ac':['Оцените дистальный конец ключицы.','Ищите краевые остеофиты и сужение щели.','Проверьте выпот и распространение изменений за капсулу.'],
 'shoulder/nerve':['Проверьте подостную мышцу.','Оцените обе мышцы над и под остью лопатки.'],
 'shoulder/cuff':['Проследите волокна до прикрепления.','С какой поверхности начинается дефект?','Соединяет ли дефект обе поверхности?'],
 'shoulder/labrum':['Оцените направление и гладкость щели.','Проследите передневерхнюю губу и среднюю связку.','Проверьте ход линии относительно якоря бицепса.'],
 'shoulder/tendon':['Сохранён ли ход сухожилия?','Найдите непрерывные волокна рядом с дефектом.','Проверьте положение культи.'],
 'knee/cyst':['Найдите шейку между сухожилием и медиальной головкой икроножной мышцы.','Проследите сообщение с полостью сустава.'],
 'knee/cross':['Проследите сохранные волокна ПКС.','Найдите уровень полного перерыва.','Проверьте ход волокон внутри утолщённой связки.'],
 'knee/line':['Оцените линию и сигнал между ней и суставной поверхностью.','Измерьте субхондральную зону низкого сигнала на Т2.','Оцените географический контур очага.'],
 'foot/achilles':['Найдите непрерывные волокна.','Проследите концы сухожилия и измерьте диастаз.'],
 'foot/cartilage':['Проверьте субхондральную пластинку.','Проследите линию под хрящом.','Оцените границу и положение фрагмента.'],
 'breast/nme':['Оцените сегментарность распределения.','Проследите усиление вдоль протока.','Сравните внутренний рисунок и симметрию усиления.'],
 'breast/post':['Сопоставьте деформацию и усиление с предыдущим исследованием.','Оцените жидкостный центр и стенку.','Проверьте наличие нового узлового усиления.'],
 'breast/mass':['Оцените форму и внутренние перегородки.','Проследите контуры и окружающую ткань.','Проверьте связь с протоком.'],
 'breast/rim':['Сопоставьте центр с диффузией.','Проверьте узловые компоненты стенки.','Сравните центр с жиром на Т1 и при жироподавлении.'],
 'female-pelvis/cyst':['Сравните содержимое с простой жидкостью.','Проверьте Т1 с жироподавлением.','Оцените стенку, диффузию и окружающую клетчатку.'],
 'female-pelvis/junction':['Проследите переходную зону.','Оцените контур и мелкие включения.','Сравните форму на повторных сериях.'],
 'female-pelvis/lining':['Ищите ножку и основание образования.','Оцените протяжённость утолщения.','Проверьте связь с миометрием.'],
 'female-pelvis/dwi':['Оцените контур и структуру узла.','Сопоставьте солидные зоны и участки некроза. Одной диффузии недостаточно.'],
 'male-pelvis/pz':['Сопоставьте фокус на ИКД и высоком b.','Проверьте клиновидную форму.','Сопоставьте распределение изменений на Т2 и ДВИ.'],
 'male-pelvis/tz':['Проследите капсулу узла.','Оцените границы неоднородной ткани.','Проверьте линзовидную форму и диффузию.'],
 'male-pelvis/crt':['Оцените низкий сигнал рубца на Т2.','Сопоставьте рубец с диффузией.','Проверьте соответствие высокого сигнала ДВИ низкому ИКД.']
};
const comparisons18={
 "brain/dwi":["Где ограничение диффузии относительно полости?", "brain-infections.html?case306=abscess-dwi", "brain-infections.html?case306=lymphoma-dwi", "brain-cysts.html?case306=epid-dwi"],
 "brain/swan":["Как распределены фокусы и есть ли ободок?", "small-vessel.html?case306=cmb1", "small-vessel.html?case306=cmb2", "vascular-malformations.html?case306=series-ccm2&panel306=2"],
 "orbits/tear":["Воспаление, лимфома или аденома слёзной железы?", "orbit-lacrimal.html?topic=dacryoadenitis&frame=1", "orbit-lacrimal.html?topic=lymphoma&frame=3", "orbit-lacrimal.html?topic=pleomorphic&frame=5"],
 "orbits/veins":["Что изменено в венах и кавернозном синусе?", "orbit-vascular.html?topic=ccf&frame=1", "orbit-vascular.html?topic=avm&frame=1", "orbit-vascular.html?topic=cs-thrombosis&frame=1"],
 "foot/cross":["Наружные связки сохранены, частично или полностью повреждены?", "ankle-ligaments.html?case274=g6", "ankle-ligaments.html?case274=partial", "ankle-ligaments.html?case274=lateral-complete"],
 "foot/joint":["Межберцовые пучки сохранены или повреждены?", "ankle-ligaments.html?case274=synd-normal", "ankle-ligaments.html?case274=syndesmosis-anterior", "ankle-ligaments.html?case274=g7"],
 "foot/nerve":["Где расположена киста и какие мышцы изменены?", "heel-pain.html?case274=g20", "ankle-impingement.html?case274=lateral#shot-3", "ankle-impingement.html?case274=baxter#shot-3"],
 "wrist/cross":["Сохранены ли волокна и ширина межкостного интервала?", "wrist-interosseous.html#sl-dorsal", "wrist-interosseous.html#sl-complete", "wrist-instability.html#ulnocarpal"],
 "wrist/tendon":["I канал или область перекрёста сухожилий?", "wrist-tendon-atlas.html#de-quervain", "wrist-tendon-atlas.html#intersection-proximal", "wrist-tendon-atlas.html#intersection-distal"],
 "shoulder/ac":["Остеолиз, артроз или воспаление АКС?", "shoulder-stage7.html?case=osteo&frame=0", "shoulder-stage7.html?case=oa&frame=0", "shoulder-stage7.html?case=ac-septic&frame=0"],
 "shoulder/nerve":["На каком уровне искать поражение нерва?", "shoulder-stage8.html?case=distal&frame=0", "shoulder-stage8.html?case=proximal&frame=0", "shoulder-stage8.html?case=axillary&frame=0"],
 "knee/root":["Как выглядят задний корень и положение тела мениска?", "knee-navigator.html?quickFrame=0#case=meniscus-posterior-root-three-planes", "knee-navigator.html?quickFrame=0#case=meniscus-root-avulsion", "knee-navigator.html?quickFrame=0#case=meniscus-extrusion"],
 "knee/cyst":["Киста Бейкера или суставной заворот?", "knee-navigator.html?quickFrame=0#case=spaces-0", "knee-navigator.html?quickFrame=0#case=spaces-4", "knee-navigator.html?quickFrame=0#case=spaces-1"],
 "breast/nme":["Как распределено усиление без узла?", "breast-real.html?quickPhoto=1#segmental-dcis", "breast-real.html?quickPhoto=1#linear-inflammation", "breast-mimics.html?quickPhoto=2#adenosis"],
 "breast/post":["Рубец, серома или подозрение на рецидив?", "breast-postop.html?quickPhoto=1#scar", "breast-postop.html?quickPhoto=1#seroma", "breast-postop.html?quickPhoto=2#recurrence"],
 "female-pelvis/cervix":["Ограничено ли изменение шейкой матки?", "cervical-cancer.html?pelvisOrigin=female&ucase281=cc-3&frame=0#real281", "cervical-cancer.html?pelvisOrigin=female&ucase281=cc-6&frame=0#real281", "cervical-cancer.html?pelvisOrigin=female&ucase281=cc-6&frame=1#real281"],
 "female-pelvis/cyst":["Чем заполнена расширенная труба?", "orads-mri.html?pelvisOrigin=female&ovcase=hydrosalpinx&frame=0#real", "orads-mri.html?pelvisOrigin=female&ovcase=hematosalpinx&frame=0#real", "orads-mri.html?pelvisOrigin=female&ovcase=pyosalpinx&frame=0#real"],
 "male-pelvis/pirr":["Как выглядят категории PI-RR 2, 3 и 4 после РПЭ?", "prostate-recurrence.html?pelvisOrigin=male&case338=rp-low-2&frame=0#real338", "prostate-recurrence.html?pelvisOrigin=male&case338=rp-low-3&frame=0#real338", "prostate-recurrence.html?pelvisOrigin=male&case338=pirr-6&frame=4#real338"],
 "male-pelvis/fistula":["Как расположен ход относительно сфинктеров?", "perianal-cases.html?pelvisOrigin=male&case252=aly-1&frame=0#cases", "perianal-cases.html?pelvisOrigin=male&case252=aly-2&frame=1#cases", "perianal-cases.html?pelvisOrigin=male&case252=aly-4&frame=1#cases"],
 "brain/white":["Лакуна или расширенное периваскулярное пространство?", "small-vessel.html?case306=lacune", "small-vessel.html?case306=pvs"],
 "brain/ring":["Как выглядит стенка и где ограничена диффузия?", "brain-infections.html?case306=abscess-gd", "brain-infections.html?case306=gbm-gd", "brain-infections.html?case306=tdl-gd"],
 "brain/vent":["Где расширены ликворные пространства?", "csf-disorders.html?case306=aqueduct1", "csf-disorders.html?case306=nph", "csf-disorders.html?case306=exvacuo"],
 "orbits/nerve":["Изменён нерв или его оболочки?", "optic-pathway.html?topic=optic-neuritis&frame=2", "optic-pathway.html?topic=perineuritis&frame=1", "orbit-tumors.html?topic=sheath-meningioma&frame=3"],
 "orbits/muscles":["Брюшко, сухожилие или соседние ткани?", "orbit-muscles.html?topic=ted&frame=1", "orbit-muscles.html?topic=myositis&frame=2", "orbit-inflammation.html?topic=igg4&frame=1"],
 "orbits/mass":["Как выглядит узел в орбите?", "orbit-vascular.html?topic=cvm&frame=1", "orbit-tumors.html?topic=schwannoma&frame=2", "orbit-tumors.html?topic=lymphoma&frame=3"],
 "wrist/disc":["Карман, центральный дефект или дегенерация?", "wrist-clinical.html?quickPhoto=recess#recess", "wrist-clinical.html?quickPhoto=borstel-11#central", "wrist-clinical.html?quickPhoto=mixed-disc#palmer-2c"],
 "wrist/side":["Где повреждено локтевое прикрепление?", "wrist-clinical.html?quickPhoto=nevalainen-1a#ulnar-attachment", "wrist-clinical.html?quickPhoto=complete-ulnar#fovea", "wrist-clinical.html?quickPhoto=styloid#styloid"],
 "wrist/synovia":["Жидкость или утолщённая синовия?", "wrist-arthritis-atlas.html#effusion", "wrist-arthritis-atlas.html#synovitis"],
 "shoulder/cuff":["Сохраняются ли непрерывные волокна?", "cuff.html?cuffCase=tendinosis&cuffFrame=0", "cuff.html?cuffCase=articular&cuffFrame=0", "cuff.html?cuffCase=full&cuffFrame=0"],
 "shoulder/labrum":["Вариант строения или повреждение губы?", "shoulder-labrum.html?labrum267=recess-pd&mode=mri&frame=0", "shoulder-labrum.html?labrum267=buford-pd&mode=mri&frame=0", "shoulder-labrum.html?labrum267=slap-curve&mode=mri&frame=0"],
 "shoulder/tendon":["Что видно в сухожилии длинной головки бицепса?", "biceps-tendon.html?case=tendinopathy&frame=0", "biceps-tendon.html?case=partial&frame=0", "biceps-tendon.html?case=complete&frame=0"],
 "foot/deltoid":["Дельтовидная связка сохранена или повреждён один из слоёв?", "ankle-ligaments.html?case274=deltoid-normal", "ankle-ligaments.html?case274=deltoid-deep-partial", "ankle-ligaments.html?case274=deltoid-superficial-partial"],
 "foot/achilles":["Часть волокон сохранена или есть диастаз?", "ankle-tendons.html?case274=achilles-partial", "ankle-tendons.html?case274=g10"],
 "foot/cartilage":["Хрящ, субхондральный перелом или отделение фрагмента?", "talar-olt.html?case274=r2a", "talar-olt.html?case274=r2cd", "talar-olt.html?case274=r2e"],
 "knee/meniscus":["Как ориентирована линия разрыва?", "knee-navigator.html?quickFrame=0#case=meniscus-horizontal", "knee-navigator.html?quickFrame=0#case=meniscus-longitudinal", "knee-navigator.html?quickFrame=0#case=meniscus-radial"],
 "knee/cross":["Разрыв ПКС или мукоидная дегенерация?", "knee-navigator.html?quickFrame=0#case=cruciate-acl-partial", "knee-navigator.html?quickFrame=0#case=cruciate-acl-complete", "knee-navigator.html?quickFrame=0#case=cruciate-acl-mucoid"],
 "knee/line":["SIFK, SIF-ON или системный остеонекроз?", "knee-navigator.html?quickFrame=0#case=subchondral-sifk", "knee-navigator.html?quickFrame=0#case=subchondral-sif-on", "knee-navigator.html?quickFrame=0#case=subchondral-avn"],
 "breast/mass":["Каковы контуры и структура узла?", "breast-real.html?quickPhoto=1#fibroadenoma", "breast-real.html?quickPhoto=1#invasive-mass", "breast-mimics.html?quickPhoto=1#papilloma"],
 "breast/rim":["Что находится в центре и по периферии?", "breast-mimics.html?quickPhoto=2#abscess", "breast-mimics.html?quickPhoto=1#rim-cancer", "breast-postop.html?quickPhoto=2#enhancing-fat-necrosis"],
 "breast/implant":["Складка или нарушение целостности импланта?", "breast-implants.html?quickPhoto=1#implant-folds", "breast-implants.html?quickPhoto=1#implant-intracapsular", "breast-implants.html?quickPhoto=1#implant-extracapsular"],
 "female-pelvis/junction":["Локальное утолщение, аденомиома или сокращение?", "adenomyosis.html?pelvisOrigin=female&caseAdeno=focal&frame=0", "adenomyosis.html?pelvisOrigin=female&caseAdeno=adenomyoma&frame=0", "adenomyosis.html?pelvisOrigin=female&caseAdeno=contraction&frame=0"],
 "female-pelvis/lining":["Что деформирует полость матки?", "endometrial-cancer.html?pelvisOrigin=female&ecdiff=polyp&diffFrame=0#ec8-differential", "endometrial-cancer.html?pelvisOrigin=female&ecdiff=hyperplasia&diffFrame=0#ec8-differential", "endometrial-cancer.html?pelvisOrigin=female&ecdiff=fibroid&diffFrame=0#ec8-differential"],
 "female-pelvis/dwi":["Как выглядят солидные образования миометрия?", "fibroids.html?pelvisOrigin=female&caseMyoma=cellular&frame=1", "fibroids.html?pelvisOrigin=female&caseMyoma=lms&frame=1"],
 "male-pelvis/pz":["Как соотносятся форма очага, диффузия и усиление?", "prostate-cancer.html?pelvisOrigin=male&case338=esur-pz4&frame=0#real338", "prostate-cancer.html?pelvisOrigin=male&case338=esur-pz2&frame=0#real338", "prostate-cancer.html?pelvisOrigin=male&case338=focal-prostatitis&frame=0#real338"],
 "male-pelvis/tz":["Каковы форма узла и границы капсулы?", "prostate-cancer.html?pelvisOrigin=male&case338=TZ-2&frame=0#real338", "prostate-cancer.html?pelvisOrigin=male&case338=TZ-3&frame=0#real338", "prostate-cancer.html?pelvisOrigin=male&case338=TZ-4&frame=0#real338"],
 "male-pelvis/crt":["Что осталось в зоне опухоли после лечения?", "rectal-post-treatment.html?pelvisOrigin=male&postCase=fibrosis&frame=1#cases", "rectal-post-treatment.html?pelvisOrigin=male&postCase=complete&frame=1#cases", "rectal-post-treatment.html?pelvisOrigin=male&postCase=residual-dwi&frame=2#cases"],
};
function findingTopics(group,routes){
 const available=new Set(group.items.map(r=>r.url)),topics=[];
 function add(title,rows,color,hint){
  if(rows.length)topics.push({title,rows,color,hint:hint||rows.length+' '+(rows.length===1?'пример':rows.length<5?'примера':'примеров')});
 }
 add('Норма на МРТ',(group.normal||[]).map(r=>r.url),'#83decb','Анатомические ориентиры');
 const colors=['#8fc5ff','#ffcd88','#dfadef','#ffa899','#8ed8de'];
 for(const [i,[title,...urls]] of routes.entries()){
  const rows=urls.filter(url=>available.delete(url));
  const names=rows.map(u=>group.items.find(r=>r.url===u)?.title).filter(Boolean);
  const hint=names.length>1&&names.join(' · ').length<=62?names.join(' · '):null;
  add(title,rows,colors[i%colors.length],hint);
 }
 add('Другие примеры',[...available],'#b4c8db');
 return topics;
}

export function mountQuickAccess(host,{area,id=area+'Start',groups:input,routes,defaultSize,heading='По находке'}){
 const groups=new Map(),photos=new Map();
 const branches=regionalGuide(area)?.groups||[];
 for(const group of input){
  const {key,title,head=title,normal=[],items=[]}=group;
  if(!key||!title||groups.has(key))continue;
  const rows=[...normal.map(row=>({...row,normal:true})),...items].filter(r=>r?.title&&r.url&&r.file);
  const topics=group.topics||(routes?.[key]&&findingTopics(group,routes[key]));
  const branch=branches.find(b=>{
   const tile=b.tile||b.key||b.title;
   return key===tile||key.endsWith('|'+tile);
  });
  if(!rows.length&&!group.links?.length&&!branch)continue;
  groups.set(key,{...group,head,rows,topics,branch});
  for(const row of rows)if(!photos.has(row.url))photos.set(row.url,row);
 }
 activePanels.get(host)?.destroy();
 if(!area||!groups.size)return;
 const capacity=Math.min(12,groups.size);
 const sizes=[...new Set([defaultSize,6,9,12])].filter(n=>Number.isInteger(n)&&n>0&&n<=capacity).sort((a,b)=>a-b);
 if(!sizes.length)sizes.push(capacity);
 const initial=sizes.includes(defaultSize)?defaultSize:sizes[sizes.length-1];
 const storageKey='atlas.'+area+'.findings.v1';
 const positionKey=storageKey+'.position';
 const defaults=()=>({order:[...groups.keys()].slice(0,capacity),size:initial,closed:false});
 let prefs=loadPreferences(storageKey,groups,photos,sizes,capacity,initial);
 styles();
 const nav=el('nav'),head=el('div','','qHead'),grid=el('div','','qGrid'),status=el('small');
 nav.id=id;nav.className='atlasQuick';nav.setAttribute('aria-label','Быстрый доступ по находке');
 status.setAttribute('role','status');
 const info=key=>groups.get(key)||photos.get(key);
 const fold=btn('',()=>{prefs.closed=!prefs.closed;save()});
 head.append(fold,btn('Настроить',()=>settings()));
 const all=btn('Все находки',allFindings,'qAll');
 nav.append(head,grid,all,status);host.prepend(nav);
 function allFindings(){
  const body=sheet('Все находки');
  const list=el('div','','qChoices');
  for(const g of groups.values()){
   const only=!g.branch&&g.links?.length===1?g.links[0]:null;
   if(only){const a=el('a',g.title,'qTool');a.href=only.url;list.append(a);continue}
   const b=btn(g.head,()=>cards(g.key,0,null,null,true));b.prepend(icon(g.icon));list.append(b);
  }
  body.append(list);
 }
 function save(){
  try{localStorage.setItem(storageKey,JSON.stringify(prefs));status.textContent=''}
  catch{status.textContent='Настройки доступны только до обновления страницы.'}
  draw();
 }
 function setSlot(index,key){
  const old=prefs.order.indexOf(key);
  if(old>=0)prefs.order[old]=prefs.order[index];
  prefs.order[index]=key;save();
 }
 const dlg=el('dialog','','qSheet');
 nav.classList.add('menu19');dlg.classList.add('menu19');
 const titleId=id+'Title';
 dlg.setAttribute('aria-labelledby',titleId);
 dlg.addEventListener('close',()=>{if(!dlg.open){dlg.remove();dlg.replaceChildren()}});
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 let previous;
 dlg.addEventListener('cancel',e=>{if(previous){e.preventDefault();previous()}});
 function sheet(title,back){
  previous=back;
  dlg.classList.remove('qGuide');
  const bar=el('div','','qHead'),name=el('strong',title),body=el('div','','qBody');
  name.id=titleId;
  const close=btn('×',()=>dlg.close());close.setAttribute('aria-label','Закрыть');
  if(back){const b=btn('‹',back,'qBack');b.setAttribute('aria-label','Назад');bar.append(b)}
  bar.append(name,close);dlg.replaceChildren(bar,body);
  if(!dlg.open){document.body.append(dlg);dlg.showModal()}
  dlg.scrollTop=0;return body;
 }
 function chooseSlot(key,groupKey,topic,fromAll){
  const top=dlg.scrollTop;
  const body=sheet('Куда закрепить?',()=>cards(groupKey,top,key,topic,fromAll));
  body.append(el('div','Снимок откроется одним нажатием. Выберите кнопку для замены.','qNote'));
  prefs.order.slice(0,prefs.size).forEach((item,i)=>{
   body.append(btn((i+1)+' · '+info(item).title,()=>{setSlot(i,key);dlg.close()}));
  });
 }
 function replace(index,fromSettings){
  const body=sheet('Заменить · '+info(prefs.order[index]).title,fromSettings?()=>settings(index):null);
  body.append(el('div','Если раздел уже на панели, кнопки поменяются местами. Чтобы закрепить снимок, нажмите на булавку у примера.','qNote'));
  for(const [key,g] of groups){
   const b=btn(g.head,()=>{setSlot(index,key);if(fromSettings)settings(index);else dlg.close()});
   b.prepend(icon(g.icon));b.setAttribute('aria-pressed',String(prefs.order[index]===key));body.append(b);
  }
 }
 function settings(focus){
  const body=sheet('Быстрый доступ'),sizeRow=el('div','','qSizes');
  if(sizes.length>1)body.append(el('div','Количество кнопок','qNote'),sizeRow);
  for(const n of sizes){
   const b=btn(String(n),()=>{prefs.size=n;save();settings()});
   b.setAttribute('aria-pressed',String(n===prefs.size));sizeRow.append(b);
  }
  body.append(el('div','Нажмите название для замены или переместите кнопку стрелками. На главном экране можно удерживать кнопку для замены.','qNote'));
  prefs.order.slice(0,prefs.size).forEach((key,i)=>{
   const row=el('div','','qRow'),name=btn((i+1)+' · '+info(key).title,()=>replace(i,true),'qName');
   row.append(name);
   for(const step of [-1,1]){
    const b=btn(step<0?'↑':'↓',()=>{setSlot(i,prefs.order[i+step]);settings(i+step)});
    b.setAttribute('aria-label',(step<0?'Выше · ':'Ниже · ')+info(key).title);
    b.disabled=i+step<0||i+step>=prefs.size;row.append(b);
   }
   body.append(row);
  });
  body.append(btn('Вернуть стандартные кнопки ('+initial+')',()=>{prefs=defaults();forget();save();dlg.close()}));
  if(focus!=null)body.querySelectorAll('.qName')[focus]?.scrollIntoView({block:'center'});
 }

 // The history entry restores a browser Back even if the WebView rebuilt the page.
 // Session state also covers the area's explicit header link from a clinical case.
 function remember(key,url,section,fromAll,direct=false,compare=false){
  const state={key,url,top:dlg.scrollTop,topic:section?.title,fromAll,direct,compare};
  const panel=dlg.querySelector('.regionalWork');
  if(panel)state.reader=panel.captureWork?.();
  try{history.replaceState({...history.state,[positionKey]:state},'')}catch{}
  try{sessionStorage.setItem(positionKey,JSON.stringify(state))}catch{}
 }
 function forget(){
  try{sessionStorage.removeItem(positionKey)}catch{}
  if(history.state?.[positionKey]){
   const next={...history.state};delete next[positionKey];
   try{history.replaceState(next,'')}catch{}
  }
 }
 function knownTarget(state){
  const group=groups.get(state?.key);
  return !!(group&&state.url&&(
   (group.branch&&state.reader?.id===workId(area,group.branch))||group.branch?.links.some(a=>a.url===state.url)||group.action?.url===state.url||group.scheme?.url===state.url||group.links?.some(a=>a.url===state.url)||group.topics?.some(t=>t.links?.some(a=>a.url===state.url))||group.rows.some(row=>row.url===state.url)));
 }
 function restore(){
  let state=history.state?.[positionKey];
  if(!state)try{
   const candidate=JSON.parse(sessionStorage.getItem(positionKey));
   if(document.referrer&&knownTarget(candidate)&&
      new URL(document.referrer).pathname===new URL(candidate.url,location.href).pathname)state=candidate;
  }catch{}
  forget();
  if((!prefs.closed||state?.fromAll)&&knownTarget(state)){
   if(state.compare&&compareCases(state.key,state.fromAll,state.url,state.top,state.compare==='normal'?'normal':'diff'))return;
   const selection=groups.get(state.key).topics?.find(t=>t.title===state.topic&&
    (t.rows?.includes(state.url)||t.links?.some(a=>a.url===state.url)));
   cards(state.key,state.top,state.url,selection,state.fromAll,state.direct);
   const panel=dlg.querySelector('.regionalWork');
   if(state.reader&&panel)panel.resumeWork(state.reader).then(()=>{
    if(panel.isConnected)dlg.scrollTop=state.top;
   });
  }
 }
 // Keep the actual case URLs, crops and orientation of the regional examples.
 function choicesFor(key,mode='diff'){
  const group=groups.get(key),preset=comparisons18[area+'/'+key];
  if(!preset||!group)return [];
  const id=area+'/'+key,cues=distinctions20[id];
  const rows=preset.slice(1).map(url=>group.rows.find(r=>r.url===url));
  if(!rows.every(Boolean))return [];
  if(mode==='normal'){
   const at={'foot/cross':0,'foot/joint':0,'foot/deltoid':0,'wrist/cross':0,'breast/implant':0}[id];
   const normalRows=group.rows.filter(r=>r.normal);
   const norm=at===0?rows[0]:id==='female-pelvis/cyst'?normalRows.find(r=>r.title==='Маточная труба'):normalRows[0];
   if(!norm||['male-pelvis/pirr','male-pelvis/crt','knee/root','foot/nerve','orbits/mass','knee/cyst','shoulder/nerve','brain/white','shoulder/labrum'].includes(id))return [];
   const pathology=rows.filter((r,i)=>r!==norm&&!r.normal&&!/normal|recess-pd|buford-pd/.test(r.url)&&
    !(id==='wrist/disc'&&i===0)&&!(id==='wrist/cross'&&i===2));
   if(!pathology.length)return [];
   return [{...norm,normal:true,cue:'Ориентир нормы · '+norm.title},...pathology.slice(0,2).map(r=>({...r,cue:cues?.[rows.indexOf(r)]||preset[0]}))];
  }
  if(!cues||cues.length<2)return [];
  return rows.slice(0,cues.length).map((r,i)=>({...r,cue:cues[i]}));
 }
 function compareCases(key,fromAll,last,top=0,mode='diff'){
  const rows=choicesFor(key,mode);
  if(!rows.length)return false;
  const body=sheet(mode==='normal'?'Норма / Патология':'С чем перепутать?',()=>cards(key,0,null,null,fromAll));
  dlg.classList.add('qGuide');
  const box=el('section','','qCompare18'),tabs=el('div','','caseSwitch'),stage=el('div','','caseDisplay');
  const legend=el('strong',comparisons18[area+'/'+key][0]);
  const image=el('div','','caseImage'),cue=el('div','','caseCue'),caption=el('small'),source=el('div','','caseLinks');
  const failed=el('span','Снимок недоступен. Откройте исходный случай.');
  tabs.setAttribute('role','group');tabs.setAttribute('aria-label','Переключить пример');
  cue.setAttribute('aria-live','polite');stage.append(image,cue,caption,source);
  box.append(legend,tabs,stage);body.append(box);
  function show(i){
   const row=rows[i];
   [...tabs.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(i===j)));
   [...source.children].forEach((el,j)=>el.hidden=i!==j);
   const frame=el('span','','qPhoto'),img=el('img');
   img.alt=row.title;img.onerror=()=>{if(frame.isConnected)image.replaceChildren(failed)};
   if(row.flipY)frame.style.transform='scaleY(-1)';
   if(row.crop){
    const [w,h,x,y]=row.crop;
    img.style.cssText='width:'+100*w+'%;height:'+100*h+'%;left:'+(-100*x)+'%;top:'+(-100*y)+'%';
   }
   frame.append(img);image.replaceChildren(frame);img.src=row.file;
   cue.textContent=row.cue;
   caption.textContent=[row.caption!==row.title&&row.caption!==row.cue?row.caption:'',row.badge].filter(Boolean).join(' · ');
   caption.hidden=!caption.textContent;
  }
  rows.forEach((r,i)=>{
   const label=(mode==='normal'?(r.normal?'Норма · ':'Находка · '):'')+r.title;
   const control=btn(label,()=>show(i));
   const link=el('a',(r.normal?'Открыть ориентир':'Открыть случай')+' · '+r.title+' ›');
   link.href=r.url;link.onclick=()=>remember(key,r.url,null,fromAll,false,mode);
   tabs.append(control);source.append(link);
  });
  const selected=rows.findIndex(r=>r.url===last);
  show(selected<0?0:selected);dlg.scrollTop=top;
  return true;
 }
 function cards(key,top=0,last,topic,fromAll=false,direct=false){
  const group=groups.get(key);
  const section=direct?null:topic||group.topics?.find(t=>last&&(t.rows?.includes(last)||t.links?.some(a=>a.url===last)));
  const prompt=findingQuestions[area]?.[key];
  const body=sheet(section?.title||(prompt?group.title+' · '+prompt:group.head),section?()=>cards(key,0,null,null,fromAll):fromAll?allFindings:null);
  if(group.topics)dlg.classList.add('qGuide');
  const links=el('nav','','qTools');
  links.setAttribute('aria-label','Перейти к разделу');
  function jump({title,url,detail}){
   const a=el('a',title,'qTool');a.href=url;
   if(detail){const label=el('span',title);label.append(el('small',detail));a.replaceChildren(label)}
   if(url===last)a.classList.add('qLast');
   a.onclick=()=>remember(key,url,section,fromAll);
   if(!links.parentNode)body.append(links);
   const item=el('div','','qDestination');
   item.append(a);links.append(item);
  }
  if(!section&&group.branch){
   const box=el('details'),label=el('summary','С чем сравнить · '+group.branch.title);
   label.style.cssText='padding:12px 6px;min-height:44px;box-sizing:border-box;color:#92e2d5;cursor:pointer';
   box.append(label);
   const reader=addWork(body,area,group.branch);
   reader.addEventListener('click',event=>{
    const a=event.target.closest('a[href]');
    if(a&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey)remember(key,a.getAttribute('href'),null,fromAll,true);
   });
   body.append(box);
   if(!group.links?.length&&!group.rows.length&&!group.topics)box.open=true;
   for(const {title,url} of group.branch.links){
    const a=el('a',title,'qTool');a.href=url;
    if(url===last){box.open=true;a.classList.add('qLast')}
    a.onclick=()=>remember(key,url,null,fromAll,true);
    box.append(a);
   }
  }
  if(group.links?.length||(!group.rows.length&&!group.topics&&group.branch)){
   dlg.classList.add('qGuide');
   if(!prompt&&group.links?.length>1)body.append(el('div','Что нужно уточнить?','qPrompt'));
   group.links?.forEach(jump);dlg.scrollTop=top;return;
  }
  if(group.topics&&!section){
   const modes=['normal','diff'].filter(mode=>choicesFor(key,mode).length);
   if(modes.length){
    const tools=el('div','','qModes20');
    for(const mode of modes)tools.append(btn(mode==='normal'?'Норма / Патология':'С чем перепутать?',()=>compareCases(key,fromAll,null,0,mode),'qCompareButton'));
    body.append(tools);
   }
   if(group.scheme)jump(group.scheme);
   if(group.action)jump(group.action);
   const tiles=el('div','','qTopics');
   for(const t of group.topics){
    const preview=()=>cards(key,0,null,t,fromAll);
    const photo=t.rows?.length===1&&!t.links?.length&&group.rows.find(r=>r.url===t.rows[0]);
    if(photo){
     const box=el('div','','qFast'),open=el('a'),img=el('img'),frame=el('span','','qPhoto');
     box.style.setProperty('--tone',t.color);
     img.src=photo.file;img.alt='';img.decoding='async';
     open.setAttribute('aria-label',t.title+' · открыть снимок');
     if(photo.flipY)frame.style.transform='scaleY(-1)';
     if(photo.crop){
      const [w,h,x,y]=photo.crop;
      img.style.cssText='width:'+100*w+'%;height:'+100*h+'%;left:'+(-100*x)+'%;top:'+(-100*y)+'%';
     }
     frame.append(img);open.dataset.citationText=photo.title+' '+(photo.caption||'');open.href=photo.url;open.append(frame,el('span',t.title));
     open.onclick=()=>remember(key,photo.url,t,fromAll,true);
     if(last===photo.url)box.classList.add('qLast');
     const more=btn('Детали и закрепление',preview);
     more.setAttribute('aria-label',t.title+' · детали и закрепление');
     box.append(open,more);tiles.append(box);continue;
    }
    const b=btn(t.title,preview);
    {
     const path=/^Норма/.test(t.title)?'M3 12a9 9 0 1 0 18 0a9 9 0 1 0-18 0M8 12l3 3 5-6':
       /Другие примеры/.test(t.title)?'M3 4h14v12H3ZM7 20h14V8M5 13l4-4 3 3 2-2 2 2':group.icon?.[1]||groupIcon[1];
     b.prepend(icon([t.color||group.icon?.[0]||'#93cfff',path]));
    }
    b.style.setProperty('--tone',t.color);b.append(el('small',t.hint));tiles.append(b);
   }
   if(!prompt&&group.topics.length>1)body.append(el('div','Выберите вариант','qPrompt'));
   body.append(tiles);dlg.scrollTop=top;return;
  }
  if(section)for(const a of section.links||[])jump(a);
  if(!section&&group.action){
   const {title,url}=group.action;
   const link=el('a',title,'qTool');
   link.href=url;
   link.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey)remember(key,url,section,fromAll)};
   body.append(link);
  }
  if(section?.hint&&!/^\d+ пример/.test(section.hint))body.append(el('div',section.hint,'qNote'));
  if(group.note)body.append(el('div',group.note,'qNote'));
  for(const {title:label,caption,url,file,crop,normal,flipY,badge} of group.rows){
   if(section&&!section.rows?.includes(url))continue;
   const row=el('div','','qRow'),link=el('a'),photo=el('span','','qPhoto'),img=el('img'),desc=el('span',label);
   if(normal)row.classList.add('qNormal');
   if(last===url)row.classList.add('qLast');
   link.onclick=e=>{if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey)remember(key,url,section,fromAll)};
   link.href=url;img.alt='';img.decoding='async';img.src=file;
   if(crop){
    const [w,h,x,y]=crop;
    img.style.cssText='width:'+100*w+'%;height:'+100*h+'%;left:'+(-100*x)+'%;top:'+(-100*y)+'%';
   }
   if(flipY)photo.style.transform="scaleY(-1)";
   photo.append(img);desc.append(el('small',caption));link.append(photo,desc);if(badge)link.append(el('span',badge,'qBadge'));
   const pinned=prefs.order.slice(0,prefs.size).includes(url);
   const pin=btn('',()=>chooseSlot(url,key,section,fromAll));pin.append(icon(pinIcon));
   pin.setAttribute('aria-label',(pinned?'Переместить':'Закрепить')+' · '+label);
   pin.setAttribute('aria-pressed',String(pinned));
   row.append(link,pin);body.append(row);
  }
  dlg.scrollTop=Number.isFinite(top)?top:0;
  const marked=body.querySelector('.qLast');
  if(marked){
   const r=marked.getBoundingClientRect(),box=dlg.getBoundingClientRect();
   if(r.top<box.top+65||r.bottom>box.bottom)dlg.scrollTop+=r.top-box.top-(box.height-r.height)/2;
  }
 }
 function draw(){
  fold.textContent=(prefs.closed?'▸ ':'▾ ')+heading;
  fold.setAttribute('aria-expanded',String(!prefs.closed));
  all.textContent='Все находки · '+groups.size;
  all.hidden=!prefs.closed&&[...groups.keys()].every(k=>prefs.order.slice(0,prefs.size).includes(k));
  grid.hidden=prefs.closed;grid.classList.toggle('fourTiles',prefs.size===4);grid.replaceChildren();
  prefs.order.slice(0,prefs.size).forEach((key,i)=>{
   const g=info(key),direct=!g.branch&&g.links?.length===1?g.links[0]:null,tile=el(g.url||direct?'a':'button');
   if(direct){tile.href=direct.url;tile.title=direct.title}else if(g.url){tile.href=g.url;tile.title=g.caption}else tile.type='button';
   const label=el('span',g.title);
   // Provide a break point in WebViews without Russian hyphenation dictionaries.
   const split=tileBreaks.get(g.title);
   if(split)label.replaceChildren(g.title.slice(0,split),el('wbr'),g.title.slice(split));
   tile.append(icon(g.url?pinIcon:g.icon),label);
   let timer,x,y,held=false;
   function stop(){clearTimeout(timer)}
   tile.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary)return;
    held=false;x=e.clientX;y=e.clientY;stop();
    timer=setTimeout(()=>{if(tile.isConnected){held=true;replace(i,false)}},540);
   };
   tile.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>9)stop()};
   tile.onpointerup=tile.onpointercancel=tile.onpointerleave=stop;
   tile.oncontextmenu=e=>e.preventDefault();
   tile.onclick=e=>{
    if(held){e.preventDefault();held=false;return}
    if(!g.url&&!direct)cards(key);
   };
   grid.append(tile);
  });
  nav.dispatchEvent(new Event('gridchange',{bubbles:true}));
 }
 draw();
 const panel={nav,destroy(){
  if(dlg.open)dlg.close();
  dlg.remove();nav.remove();activePanels.delete(host);
 }};
 activePanels.set(host,panel);
 restore();
 return panel;
}
