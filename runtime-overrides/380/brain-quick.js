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
 pin:['#ffd184','M14 3l7 7-3 1-4 5v4L4 10h4l5-4ZM9 15l-6 6']
};
const storageKey='atlas.brain.findings.v1';
const defaults=()=>({order:findings.slice(0,12).map(f=>f[0]),size:12,closed:false});
const groups=new Map(findings.map(([key,title,head,items])=>[key,{title,head,items}]));
const photos=new Map();
for(const [,,,items] of findings)for(const [label,caption,url] of items)photos.set(url,{title:label,head:caption,url});
function read(){
 try{
  const s=JSON.parse(localStorage.getItem(storageKey));
  if([6,9,12].includes(s?.size)&&typeof s.closed==='boolean'&&s.order?.length===12&&new Set(s.order).size===12&&s.order.every(k=>groups.has(k)||photos.has(k)))return s;
 }catch{}
 return defaults();
}
function icon(key){
 const [color,path]=palette[key]||palette.pin;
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
 if(document.getElementById('brainQuickStyles'))return;
 const s=el('style');s.id='brainQuickStyles';
 s.textContent=`
 #brainStart{display:block;grid-column:1/-1;min-width:0;width:100%;margin:0 0 3px}
 #brainStart .qGrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
 #brainStart .qGrid[hidden]{display:none}
 #brainStart .qHead,.qSheet .qHead{display:flex;align-items:center;justify-content:space-between;gap:6px}
 #brainStart .qHead button,.qSheet button,#brainStart .qGrid>*{display:flex;align-items:center;justify-content:center;box-sizing:border-box;min-width:0;min-height:44px;padding:5px;gap:4px;color:#e5f1f7;background:#162e3b;border:1px solid #345464;border-radius:11px;font:600 14px/1.2 system-ui;cursor:pointer;touch-action:manipulation}
 #brainStart .qHead button{background:none;border:0;color:#90dfd4;padding:3px;font-size:13px}
 #brainStart .qHead button:first-child{color:#e0eaf1;font-size:15px}
 #brainStart .qGrid>*{position:relative;flex-direction:column;height:auto;min-height:67px;gap:3px;text-decoration:none;text-align:center;font-size:clamp(12px,3.4vw,14px);overflow-wrap:anywhere;text-wrap:balance;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}
 #brainStart .qGrid>*:active,.qSheet button:active,.qSheet a:active{background:#235461}
 #brainStart .qGrid a svg{height:16px}
 dialog.qSheet{box-sizing:border-box;position:fixed;inset:0;margin:auto;padding:0;width:min(96vw,540px);max-width:96vw;max-height:90vh;max-height:90dvh;border:1px solid #416478;border-radius:17px;background:#0e1c28;color:#edf5f9;overflow:auto;overscroll-behavior:contain;font:14px/1.4 system-ui}
 .qSheet::backdrop{background:#020a11bf}
 .qSheet .qHead{position:sticky;top:0;background:#102330;border-bottom:1px solid #345464;z-index:1;padding:8px 11px}
 .qSheet .qHead strong{font-size:16px;overflow-wrap:anywhere}
 .qSheet .qHead button{flex:none;width:44px;font-size:22px}
 .qSheet .qBody{padding:10px;display:grid;gap:8px}
 .qSheet .qRow{display:flex;align-items:center;gap:4px;min-width:0;border:1px solid #2c4658;border-radius:12px;background:#142835;padding:4px}
 .qSheet .qRow a{display:flex;flex:1;align-items:center;gap:9px;min-width:0;padding:0;background:none;color:#eef6fa;text-decoration:none;font-weight:600;line-height:1.25;overflow-wrap:anywhere}
 .qSheet .qRow small,.qSheet .qNote{display:block;color:#adc5d4;font:400 13px/1.35 system-ui}
 .qSheet small{margin-top:4px}
 .qSheet .qPhoto{position:relative;flex:none;width:clamp(65px,21vw,94px);aspect-ratio:1;overflow:hidden;background:black;border-radius:8px}
 .qSheet .qPhoto img{position:absolute;inset:0;width:100%;height:100%;max-width:none;max-height:none;object-fit:contain;padding:0;margin:0;border:0;border-radius:0}
 .qSheet .qRow button{flex:none;width:42px;background:none;border:none}
 .qSheet .qRow button[aria-pressed=false] svg path{stroke:#91afbe!important}
 .qSheet button[aria-pressed=true]{color:#94f1db;background:#20494c;border-color:#58c7b4}
 .qSheet .qRow .qName{flex:1;text-align:left;justify-content:flex-start;color:#e1f3f6;width:auto;overflow-wrap:anywhere}
 .qSheet .qSizes{display:flex;gap:6px}
 .qSheet .qSizes button{flex:1}
 .qSheet button:disabled{opacity:.3;cursor:default}
 .qSheet .qBody>button{justify-content:flex-start;gap:10px;padding:9px;text-align:left}
 @media(min-width:740px){#brainStart .qGrid{grid-template-columns:repeat(6,minmax(0,1fr))}}
 `;
 document.head.append(s);
}
export function brainHome(host){
 styles();
 let prefs=read();
 const nav=el('nav'),head=el('div','','qHead'),grid=el('div','','qGrid'),status=el('small');
 nav.id='brainStart';nav.setAttribute('aria-label','Быстрый доступ по находке');
 status.setAttribute('role','status');
 const info=key=>groups.get(key)||photos.get(key);
 const fold=btn('',()=>{prefs.closed=!prefs.closed;save()});
 head.append(fold,btn('Настроить',()=>settings()));
 nav.append(head,grid,status);host.prepend(nav);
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
 dlg.setAttribute('aria-labelledby','qTitle');
 dlg.addEventListener('close',()=>{if(!dlg.open){dlg.remove();dlg.replaceChildren()}});
 dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 function sheet(title,back){
  const bar=el('div','','qHead'),name=el('strong',title),body=el('div','','qBody');
  name.id='qTitle';
  const close=btn('×',()=>dlg.close());close.setAttribute('aria-label','Закрыть');
  if(back){const b=btn('‹',back);b.setAttribute('aria-label','Назад');bar.append(b)}
  bar.append(name,close);dlg.replaceChildren(bar,body);
  if(!dlg.open){document.body.append(dlg);dlg.showModal()}
  dlg.scrollTop=0;return body;
 }
 function chooseSlot(key,groupKey){
  const body=sheet('Куда закрепить?',()=>cards(groupKey));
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
   b.prepend(icon(key));b.setAttribute('aria-pressed',String(prefs.order[index]===key));body.append(b);
  }
 }
 function settings(focus){
  const body=sheet('Быстрый доступ'),sizes=el('div','','qSizes');
  body.append(el('div','Количество кнопок','qNote'),sizes);
  for(const n of [6,9,12]){
   const b=btn(String(n),()=>{prefs.size=n;save();settings()});
   b.setAttribute('aria-pressed',String(n===prefs.size));sizes.append(b);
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
  body.append(btn('Вернуть стандартные 12 кнопок',()=>{prefs=defaults();save();dlg.close()}));
  if(focus!=null)body.querySelectorAll('.qName')[focus]?.scrollIntoView({block:'center'});
 }
 function cards(key){
  const group=groups.get(key),body=sheet(group.head);
  if(key==='swan')body.append(el('div','На амплитудном изображении кровь и кальций могут выглядеть одинаково. Сопоставьте с КТ или фазовыми данными с учётом полярности.','qNote'));
  if(key==='dwi')body.append(el('div','Проверьте снижение ИКД в том же участке. В части примеров представлено только DWI.','qNote'));
  for(const [label,caption,url,file,crop] of group.items){
   const row=el('div','','qRow'),link=el('a'),photo=el('span','','qPhoto'),img=el('img'),desc=el('span',label);
   link.href=url;img.alt='';img.decoding='async';img.src=file;
   if(crop){
    const [w,h,x,y]=crop;
    img.style.cssText='width:'+100*w+'%;height:'+100*h+'%;left:'+(-100*x)+'%;top:'+(-100*y)+'%';
   }
   photo.append(img);desc.append(el('small',caption));link.append(photo,desc);
   const pinned=prefs.order.slice(0,prefs.size).includes(url);
   const pin=btn('',()=>chooseSlot(url,key));pin.append(icon('pin'));
   pin.setAttribute('aria-label',(pinned?'Переместить':'Закрепить')+' · '+label);
   pin.setAttribute('aria-pressed',String(pinned));
   row.append(link,pin);body.append(row);
  }
 }
 function draw(){
  fold.textContent=(prefs.closed?'▸ ':'▾ ')+'По находке';
  fold.setAttribute('aria-expanded',String(!prefs.closed));
  grid.hidden=prefs.closed;grid.replaceChildren();
  prefs.order.slice(0,prefs.size).forEach((key,i)=>{
   const g=info(key),tile=el(g.url?'a':'button');
   if(g.url){tile.href=g.url;tile.title=g.head}else tile.type='button';
   tile.append(icon(key),el('span',g.title));
   let timer,x,y,held=false;
   function stop(){clearTimeout(timer)}
   tile.onpointerdown=e=>{
    if(e.button!==0||!e.isPrimary)return;
    held=false;x=e.clientX;y=e.clientY;stop();
    timer=setTimeout(()=>{held=true;replace(i,false)},540);
   };
   tile.onpointermove=e=>{if(Math.hypot(e.clientX-x,e.clientY-y)>9)stop()};
   tile.onpointerup=tile.onpointercancel=tile.onpointerleave=stop;
   tile.oncontextmenu=e=>e.preventDefault();
   tile.onclick=e=>{
    if(held){e.preventDefault();held=false;return}
    if(!g.url)cards(key);
   };
   grid.append(tile);
  });
 }
 draw();
}
