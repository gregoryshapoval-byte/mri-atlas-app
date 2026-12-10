import {installNavigatorMode,guidancePanel} from './navigator-common.js';
export const branches=[
['nerve','Зрительный нерв / оболочки',[
 ['intraneural','Внутриневральный T2-сигнал или усиление','Неврит, демиелинизация, ишемические и инфильтративные имитаторы; оценить длину, хиазму и головной мозг.', [['Неврит','optic-pathway.html?topic=optic-neuritis'],['Заболевание, ассоциированное с антителами к MOG (MOGAD)','optic-pathway.html?topic=mog-pattern'],['Спектр оптиконейромиелита с антителами к аквапорину-4 (AQP4-NMOSD)','optic-pathway.html?topic=aqp4-pattern']]],
 ['sheath','Периневральное усиление / масса','Периневрит, менингиома оболочки, воспаление. Оценить оболочку отдельно от самого нерва.',[['Периневрит','optic-pathway.html?topic=perineuritis'],['Менингиома','orbit-tumors.html?topic=sheath-meningioma']]],
 ['enlargement','Утолщение самого нерва','Глиома, инфильтрация, неврит; возраст, усиление, распространение по зрительному пути.',[['Глиома','orbit-tumors.html?topic=glioma']]]]],
['muscles','Глазодвигательные мышцы',[
 ['belly','Мышечные брюшки, несколько мышц','Тиреоидная офтальмопатия, IgG4, лимфома. Проверить верхушку и сухожилия.',[['Тиреоидная офтальмопатия','orbit-muscles.html?topic=ted'],['IgG4','orbit-inflammation.html?topic=igg4'],['Компрессия','orbit-apex.html?topic=compression']]],
 ['tendon','Сухожилия / выраженный отёк жира','Миозит, идиопатическое воспаление, инфекция; клиническая боль, пазухи.',[['Миозит','orbit-muscles.html?topic=myositis'],['Целлюлит','orbit-inflammation.html?topic=cellulitis']]]]],
['mass','Интракональное или экстракональное образование',[
 ['solid','Солидное, ограничивает диффузию','Лимфома, гиперклеточная опухоль, воспалительная ткань; ADC не определяет гистологию.',[['Лимфома','orbit-tumors.html?topic=lymphoma'],['Диффузная крупноклеточная B-клеточная лимфома','orbit-tumors.html?topic=dlbcl']]],
 ['circumscribed','Чёткая масса с высоким T2','Кавернозная венозная мальформация, шваннома; характер контрастирования.',[['Венозная мальформация','orbit-vascular.html?topic=cvm'],['Шваннома','orbit-tumors.html?topic=schwannoma']]],
 ['cystic','Кистозная / жировая масса','Дермоид, эпидермоид, лимфатическая мальформация; жироподавление, DWI, уровни жидкости.',[['Дермоид','orbit-tumors.html?topic=dermoid'],['Эпидермоид','orbit-tumors.html?topic=epidermoid'],['Лимфатическая мальформация','orbit-vascular.html?topic=lymphatic']]],
 ['infiltrative','Инфильтрация / выход за пределы орбиты','Инфекция, лимфома, метастазы, вторичная опухоль; проверить верхушку и кость.',[['Метастазы','orbit-tumors.html?topic=metastasis'],['Инфекция','orbit-inflammation.html?topic=cellulitis'],['Верхушка','orbit-apex.html?topic=meningioma']]]]],
['lacrimal','Слёзный аппарат',[
 ['gland','Увеличенная железа','Дакриоаденит, IgG4, лимфома, эпителиальная опухоль.',[['Дакриоаденит','orbit-lacrimal.html?topic=dacryoadenitis'],['Аденома','orbit-lacrimal.html?topic=pleomorphic'],['Карцинома','orbit-lacrimal.html?topic=adenoid-cystic']]],
 ['sac','Медиальный угол / слёзный мешок','Дакриоцистоцеле, дакриоцистит, опухоль мешка; оценить проток.',[['Дакриоцистоцеле','orbit-lacrimal.html?topic=dacryocystocele'],['Дакриоцистит','orbit-lacrimal.html?topic=dacryocystitis']]]]],
['globe','Глазное яблоко',[
 ['child','Лейкокория у ребёнка','Ретинобластома, болезнь Коатса, персистирующая фетальная сосудистая сеть; офтальмология.',[['Ретинобластома','orbit-globe.html?topic=retinoblastoma'],['Коатс','orbit-globe.html?topic=coats'],['Персистирующая фетальная сосудистая сеть','orbit-globe.html?topic=pfv']]],
 ['adult','Внутриглазная масса взрослого','Меланома, метастазы хориоидеи, имитаторы отслойки.',[['Меланома','orbit-globe.html?topic=melanoma'],['Метастазы','orbit-globe.html?topic=choroid-metastasis'],['Отслойка','orbit-globe.html?topic=retinal-detachment']]],
 ['wall','Утолщение оболочек / воспаление','Склерит, инфекция, опухоль; учитывать клинику и офтальмоскопию.',[['Склерит','orbit-globe.html?topic=scleritis'],['Эндофтальмит','orbit-globe.html?topic=endophthalmitis']]]]],
['apex','Верхушка / кавернозный синус / офтальмоплегия',[
 ['optic','Снижение зрения вместе с ограничением движений','Верхушка; компрессия, опухоль, воспаление, инфекция.',[['Локализация','orbit-apex.html?topic=localization'],['Компрессия','orbit-apex.html?topic=compression'],['Инфекция','orbit-apex.html?topic=fungal-apex']]],
 ['pain','Болезненная офтальмоплегия и усиление синуса','Синдром Толозы — Ханта — диагноз исключения; инфекция, опухоль, IgG4 и сосудистые причины.',[['Толоза — Хант','orbit-apex.html?topic=tolosa'],['Менингиома','orbit-apex.html?topic=meningioma'],['Периневральное распространение','orbit-apex.html?topic=perineural']]],
 ['venous','Расширенная глазная вена / сосудистый сигнал','Каротидно-кавернозное соустье, тромбоз синуса или глазной вены; ангиография/венография.',[['Соустье','orbit-apex.html?topic=fistula'],['Тромбоз','orbit-apex.html?topic=thrombosis'],['Тромбоз глазной вены','orbit-vascular.html?topic=sov-thrombosis']]]]],
['infection','Воспаление / инфекция',[
 ['collection','Коллекция и периферическое усиление','Субпериостальный/орбитальный абсцесс; проверить пазухи и внутричерепные осложнения.',[['Абсцесс','orbit-inflammation.html?topic=abscess'],['Субпериостальный абсцесс','orbit-inflammation.html?topic=subperiosteal']]],
 ['diffuse','Диффузное воспаление без полости','Целлюлит, идиопатическое воспаление, системное заболевание.',[['Целлюлит','orbit-inflammation.html?topic=cellulitis'],['Идиопатическое воспаление','orbit-inflammation.html?topic=idiopathic']]],
 ['necrosis','Некроз слизистой и экстраназальная инфильтрация','Подозрение на инвазивный риносинусит при соответствующем контексте; срочная оценка.',[['Инвазивный риносинусит','orbit-apex.html?topic=fungal-apex']]]]]
];
if(typeof document!=='undefined'){
 const c=document.getElementById('compartment'),p=document.getElementById('pattern'),out=document.getElementById('result'),q=new URLSearchParams(location.search);
 const panel=c.closest('section'),catalog=document.createElement('section');catalog.className='panel navigator-catalog';panel.after(catalog);
 const title=document.createElement('h2');title.textContent='Все профильные материалы';catalog.append(title);
 for(const [id,name,rows] of branches){const details=document.createElement('details'),summary=document.createElement('summary');summary.textContent=name;details.append(summary);const seen=new Set();for(const row of rows)for(const [label,url] of row[3]){if(seen.has(url))continue;seen.add(url);const a=document.createElement('a'),line=document.createElement('p');a.href=url;a.textContent=label+' →';line.append(a);details.append(line)}catalog.append(details)}
 const mode=installNavigatorMode(panel,{key:'orbit-navigator',onChange:value=>catalog.hidden=!value});catalog.hidden=!mode.catalog;
 c.add(new Option('— Не выбрано —',''));
 for(const [id,title] of branches)c.add(new Option(title,id));
 c.value=branches.some(x=>x[0]===q.get('compartment'))?q.get('compartment'):'';
 function render(){const branch=branches.find(x=>x[0]===c.value)?.[2],row=branch?.find(x=>x[0]===p.value);out.replaceChildren();if(!row){out.textContent=c.value?'Выберите ведущий паттерн.':'Выберите локализацию.';const params=new URLSearchParams();if(c.value)params.set('compartment',c.value);history.replaceState(null,'',location.pathname+(params.size?'?'+params:''));return;}const h=document.createElement('h2');h.textContent='Дифференциальный ряд';const t=document.createElement('p');t.textContent=row[2];out.append(h,t,guidancePanel({check:row[1],scope:'Ветвь по выбранному паттерну; совпадения и документированные отличия отдельных примеров не индексированы. Детальные ограничения — в профильных карточках.',urgent:/срочн[а-яё]* оценк/i.test(row[2])?row[2]:'',open:false}));for(const [label,url] of row[3]){const a=document.createElement('a'),line=document.createElement('p');a.href=url;a.textContent=label+' →';line.append(a);out.append(line);}history.replaceState(null,'','?'+new URLSearchParams({compartment:c.value,pattern:row[0]}));}
 function patterns(preferred){const list=branches.find(x=>x[0]===c.value)?.[2]||[];p.disabled=!list.length;p.replaceChildren(new Option('— Не оценено —',''),...list.map(x=>new Option(x[1],x[0])));if(list.some(x=>x[0]===preferred))p.value=preferred;render();}
 c.addEventListener('change',()=>patterns());p.addEventListener('change',render);patterns(q.get('pattern'));
}
