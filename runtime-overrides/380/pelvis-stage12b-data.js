// Published images. Every crop retains source labels and original unmodified JPEG.
const asset=name=>'pelvis-stage12b/'+name+'.jpg';
const panel=(name,label,method='МРТ')=>({file:asset(name),label,method});
const credit=(authors,doi,figure,license='CC BY 4.0')=>({authors,source:'https://doi.org/'+doi,figure,license});
const chord=credit('Goumenos et al., 2024','10.3390/cancers16050973','2');
const scrot=credit('Caetano et al., 2024','10.1590/0100-3984.2024.0073-en','9','CC BY (Creative Commons Attribution)');
const fract=credit('Güler et al., 2024','10.52312/jdrs.2024.1551','3–4','CC BY-NC (некоммерческое использование)');
export const extras12b={
 seminoma:{...scrot,title:'Семинома правого яичка',finding:'Нодулярное внутритестикулярное образование промежуточного/пониженного T2-сигнала, гиповаскулярное усиление по сравнению с паренхимой. Авторы указывают на рестрикцию, но DWI/ADC на рисунке не представлены. Гистологический тип по одному МР-паттерну не устанавливается.',panels:[panel('seminoma-a','A · T2 FS COR'),panel('seminoma-b','B · T1 FS после контраста')],originals:[asset('seminoma')]},
 chordoma:{...chord,title:'Хордома крестца · S2, мужчина 62 лет',finding:'Дольчатое образование с центром в S2, пресакральным и дорсальным мягкотканным компонентом. Корональная постконтрастная серия показывает распространение в мягкие ткани и большую ягодичную мышцу. I–J: тот же пациент через год после операции, без признаков местного рецидива по авторской оценке.',panels:[panel('chordoma-a','A · T2 FS SAG до операции'),panel('chordoma-b','B · T2 SAG до операции'),panel('chordoma-c','C · T1 FS COR после контраста до операции'),panel('chordoma-i','I · T1 COR через год'),panel('chordoma-j','J · T2 FS SAG через год')],originals:[asset('chordoma')]},
 fracture:{...fract,title:'Постлучевой недостаточностный перелом крестца',finding:'Опубликованный случай после ЛТ по поводу рака простаты. Стрелки авторов отмечают недостаточностный перелом на аксиальном и коронарном МР-срезах. Не определять тип последовательности по неподписанной картинке; сопоставить с исходными T1/STIR и КТ, исключить отдельную мягкотканную массу.',panels:[panel('fracture-ax','Рис. 3 · AX, последовательность не указана'),panel('fracture-cor','Рис. 4 · COR, последовательность не указана')],originals:[asset('fracture-ax'),asset('fracture-cor')]}
};
const scoreCredit=credit('Bergaglio et al., Diagnostics 2023;13(3):387','10.3390/diagnostics13030387','1');
const scoreText=[
 ['PI-RR 1 после РПЭ','Симметричный гипоинтенсивный анастомоз, нет рестрикции и раннего усиления.','Симметричные послеоперационные изменения; очень низкая вероятность видимого местного рецидива.'],
 ['PI-RR 2 после РПЭ','Асимметричное утолщение слева на уровне анастомоза, без рестрикции и раннего усиления.','Низкая подозрительность; оценить форму анастомоза и динамику.'],
 ['PI-RR 3 после РПЭ','Заднее асимметричное утолщение анастомоза на 6 часах; фокальное средне-позднее, не раннее усиление.','Неопределённая вероятность видимого рецидива; оценка серии DCE целиком обязательна.']
];
export const pirrLow=scoreText.map(([title,sign,report],i)=>({...scoreCredit,id:'rp-low-'+(i+1),title,group:'rp',scheme:'scar',sign,report,tip:'Категория приведена авторами. Оценивать на полном исследовании; ряд из другой истории не считать динамикой одного пациента. Отрицательная МРТ не исключает микроскопический рецидив.',panels:[panel('pirr-'+(i+1)+'-t2','T2 · PI-RR '+(i+1)),panel('pirr-'+(i+1)+'-dwi','DWI · PI-RR '+(i+1)+' · ограниченная контрастность исходной иллюстрации'),panel('pirr-'+(i+1)+'-dce','DCE · PI-RR '+(i+1)+' · выбранный кадр, не динамическая серия')],originals:[asset('pirr')],pairs:[]}));
const ctCredit=figure=>credit('Tonolini et al., 2013','10.1007/s13244-013-0280-6',figure,'CC BY (Creative Commons Attribution)');
export const complicationCT={
  abscess:{...ctCredit('13 A–B'),originals:[asset('comp13')],panels:[panel('abscess-a','A · КТ · коллекция с утолщённой усиливающейся стенкой','КТ'),panel('lymphocele-b','B · КТ · двусторонние лимфоцеле того же пациента','КТ')]},
 hematoma:{...ctCredit('3'),originals:[asset('comp3')],panels:[panel('hematoma-a','A · КТ · гематома ложа РПЭ','КТ'),panel('hematoma-b','B · КТ с контрастированием · гематома ложа','КТ')]},
 urinoma:{...ctCredit('10'),originals:[asset('comp10')],panels:[panel('urinoma-a','A · КТ без контраста · коллекция','КТ'),panel('urinoma-b','B · КТ с контрастом · протяжённость коллекции','КТ'),panel('urinoma-c','C · КТ экскреторная фаза · контраст в уриноме','КТ'),panel('urinoma-d','D · КТ экскреторная фаза','КТ'),panel('urinoma-e','E · КТ экскреторная фаза · утечка из мочеточника','КТ')]}
};

export const complicationMR={lymphocele:{...credit('Verhaeghe et al., 2021','10.1016/j.jvscit.2021.09.007','1, 3'),originals:[asset('lymph-mri-pre'),asset('lymph-mri-post')],panels:[panel('lymph-mri-pre-1','Рис. 1A · STIR AX · двусторонние лимфоцеле'),panel('lymph-mri-pre-2','Рис. 1B · STIR AX · денервационный отёк правой наружной запирательной мышцы'),panel('lymph-mri-post-1','Рис. 3A · STIR AX · после лечения, остаточное правое лимфоцеле'),panel('lymph-mri-post-2','Рис. 3B · STIR AX · уменьшение мышечного отёка')],pairs:[[0,2,'STIR · коллекции до / после'],[1,3,'STIR · мышечный отёк до / после']]}};
