export const sequenceLabels = {
  "t1pre": "T1 до контраста",
  "t1post": "T1 после контраста",
  "t1postfs": "T1 после контраста с подавлением жира",
  "t1unknown": "T1 · КУ не уточнено",
  "t1ir": "T1 IR",
  "t2": "T2",
  "heavyt2": "Тяжёлая T2 / 3D SPACE",
  "flair": "FLAIR · КУ не уточнено",
  "flairpre": "FLAIR до контраста",
  "flairpost": "FLAIR после контраста",
  "dwi": "ДВИ (DWI)",
  "adc": "ИКД (ADC)",
  "swi": "SWI",
  "t2star": "T2* / GRE T2*",
  "swan": "SWAN",
  "stir": "STIR",
  "ciss": "CISS",
  "fiesta": "FIESTA",
  "mrta": "MRTA",
  "tof": "TOF-МРА · тип реконструкции не указан",
  "tofmip": "TOF-МРА · MIP",
  "tofcor": "TOF-МРА · корональная реконструкция",
  "mra": "МРА · методика не уточнена",
  "cemrv": "Контрастная МР-венография · реконструкция не уточнена",
  "cemrvsrc": "Контрастная МР-венография · исходный срез",
  "cemrvmip": "Контрастная МР-венография · MIP",
  "pd3d": "3D PD",
  "pdmra": "PD-МРА",
  "vwt2": "T2 стенки сосуда",
  "t1wallpost": "T1 стенки сосуда после КУ с подавлением крови",
  "tofhr": "TOF-МРА высокого разрешения · тип реконструкции не указан",
  "tofhrvol": "TOF-МРА высокого разрешения · объёмная реконструкция",
  "tofhrsag": "TOF-МРА высокого разрешения · сагиттальная реконструкция",
  "mravol": "МРА · объёмная реконструкция",
  "mrasag": "МРА · сагиттальная реконструкция",
  "pdt2": "PD/T2 · точная весомость не уточнена",
  "pdmravol": "PD-МРА · объёмная реконструкция",
  "pdmrasag": "PD-МРА · сагиттальная реконструкция"
};
export const compareCases = {
  "epilepsy/PMC8813621-F3": {
    "title": "Фокальная кортикальная дисплазия · пациент 14 лет",
    "page": "epilepsy",
    "id": "PMC8813621-F3",
    "condition": "fcd",
    "phase": "Срок от начала симптомов в подписи источника не указан",
    "note": "Левая лобная кора утолщена; граница серого и белого вещества размыта.",
    "authors": "PMC8813621",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8813621/",
    "license": "© 2022 Published by Scientific Scholar on behalf of Journal of Clinical Imaging ScienceThis is an open-access article distributed under the terms of the Creative Commons Attribution-Non Commercial-Share Alike 4.0 License, which allows others to remix, transform, and build upon the work non-commercially, as long as the author is credited and the new creations are licensed under the identical terms.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC8813621-F3-0.jpg",
        "label": "A · корональная FLAIR",
        "note": "Левая лобная кора утолщена; граница серого и белого вещества размыта.",
        "seq": "flair",
        "plane": "cor"
      },
      {
        "index": 1,
        "file": "neuro291/PMC8813621-F3-1.jpg",
        "label": "B · аксиальная FLAIR",
        "note": "Левая лобная кора утолщена; граница серого и белого вещества размыта.",
        "seq": "flair",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro291/PMC8813621-F3-2.jpg",
        "label": "C · корональная T1 IR",
        "note": "Левая лобная кора утолщена; граница серого и белого вещества размыта.",
        "seq": "t1ir",
        "plane": "cor"
      },
      {
        "index": 3,
        "file": "neuro291/PMC8813621-F3-3.jpg",
        "label": "D · аксиальная T1",
        "note": "Левая лобная кора утолщена; граница серого и белого вещества размыта.",
        "seq": "t1unknown",
        "plane": "ax"
      }
    ]
  },
  "epilepsy/PMC8813621-F2": {
    "title": "Узловая гетеротопия · пациентка 12 лет",
    "page": "epilepsy",
    "id": "PMC8813621-F2",
    "condition": "heterotopia",
    "phase": "Срок от начала симптомов в подписи источника не указан",
    "note": "Узлы серого вещества справа перивентрикулярно и субкортикально.",
    "authors": "PMC8813621",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8813621/",
    "license": "© 2022 Published by Scientific Scholar on behalf of Journal of Clinical Imaging ScienceThis is an open-access article distributed under the terms of the Creative Commons Attribution-Non Commercial-Share Alike 4.0 License, which allows others to remix, transform, and build upon the work non-commercially, as long as the author is credited and the new creations are licensed under the identical terms.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC8813621-F2-0.jpg",
        "label": "A · корональная T2",
        "note": "Узлы серого вещества справа перивентрикулярно и субкортикально.",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 1,
        "file": "neuro291/PMC8813621-F2-1.jpg",
        "label": "B · корональная T1 IR",
        "note": "Узлы серого вещества справа перивентрикулярно и субкортикально.",
        "seq": "t1ir",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro291/PMC8813621-F2-2.jpg",
        "label": "C · корональная T1 IR",
        "note": "Узлы серого вещества справа перивентрикулярно и субкортикально.",
        "seq": "t1ir",
        "plane": "cor"
      }
    ]
  },
  "glioneuronal/ganglio": {
    "title": "Ганглиоглиома и прилежащая кортикальная дисплазия",
    "page": "glioneuronal",
    "id": "ganglio",
    "condition": "ganglio",
    "phase": "",
    "note": "",
    "authors": "Oshima Sonoko, Fushimi Yasutaka, Okuchi Sachi et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13525972/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro301/ganglio-0.jpg",
        "label": "A · корональная T2",
        "note": "Кистозная опухоль правой височной коры в эпилептическом контексте.",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 1,
        "file": "neuro301/ganglio-1.jpg",
        "label": "B · корональная T1 после контраста",
        "note": "Заметного усиления нет: оно не обязательно для ганглиоглиомы.",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro301/ganglio-2.jpg",
        "label": "C · аксиальная T2",
        "note": "Прилежащие изменения коры и белого вещества соответствуют дисплазии по публикации. Подтип дисплазии по кадру не назначается.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "glioneuronal/dnet": {
    "title": "DNET — дизэмбриопластическая нейроэпителиальная опухоль",
    "page": "glioneuronal",
    "id": "dnet",
    "condition": "dnet",
    "phase": "",
    "note": "",
    "authors": "Oshima Sonoko, Fushimi Yasutaka, Okuchi Sachi et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13525972/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro301/dnet-1.jpg",
        "label": "B · аксиальная T2",
        "note": "Отчётливый высокий сигнал, кортикальная/юкстакортикальная локализация.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro301/dnet-0.jpg",
        "label": "A · аксиальная T1",
        "note": "Кистоподобное образование правой медиальной височной области.",
        "seq": "t1unknown",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro301/dnet-2.jpg",
        "label": "C · DWI — диффузионно-взвешенное изображение",
        "note": "Нет выраженного повышения DWI-сигнала. Без ADC на этой фигуре не рассчитывать рестрикцию.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro301/dnet-3.jpg",
        "label": "D · аксиальная T1 после контраста",
        "note": "В данном случае есть узловое усиление: отсутствие усиления не является обязательным критерием DNET.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "glioneuronal/exp34-mvnt": {
    "title": "MVNT · узелки у глубокой поверхности коры",
    "page": "glioneuronal",
    "id": "exp34-mvnt",
    "condition": "mvnt",
    "phase": "",
    "note": "Мелкие сгруппированные T2-яркие неусиливающиеся узелки височной области.",
    "authors": "Pelissier Lindsey, Sarma Asha, Rispoli Joanne et al. · 2026",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13212779/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/mvnt-0.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/mvnt-1.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "glioneuronal/exp34-angiocentric-typical": {
    "title": "Ангиоцентрическая глиома · левый лобный очаг",
    "page": "glioneuronal",
    "id": "exp34-angiocentric-typical",
    "condition": "angiocentric",
    "phase": "",
    "note": "У пациента 43 лет описан левый лобный очаг, радиальное продолжение и нативный T1-ободок.",
    "authors": "Kurokawa Ryo, Baba Akira, Emile Pinarbasi et al. · 2022",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9306893/",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/angiocentric-typical-0.jpg",
        "label": "T2 · коронально",
        "note": "",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 1,
        "file": "neuro-expansion/angiocentric-typical-1.jpg",
        "label": "FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/angiocentric-typical-2.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 3,
        "file": "neuro-expansion/angiocentric-typical-3.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "demyelination/ms-jc": {
    "title": "Юкстакортикальный очаг",
    "page": "demyelination",
    "id": "ms-jc",
    "condition": "ms",
    "phase": "",
    "note": "Очаг прилежит к коре.",
    "authors": "Carnero Contentti et al., 2024",
    "source": "https://doi.org/10.3389/fimmu.2024.1515481",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "demy286/ms-jc.png",
        "label": "AX FLAIR",
        "note": "Очаг прилежит к коре.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "epilepsy/PMC8813621-F4": {
    "title": "Склероз левого гиппокампа · пациент 23 лет",
    "page": "epilepsy",
    "id": "PMC8813621-F4",
    "condition": "hs",
    "phase": "Срок от начала симптомов в подписи источника не указан",
    "note": "Гиперинтенсивность и уменьшение объёма левого гиппокампа.",
    "authors": "PMC8813621",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8813621/",
    "license": "© 2022 Published by Scientific Scholar on behalf of Journal of Clinical Imaging ScienceThis is an open-access article distributed under the terms of the Creative Commons Attribution-Non Commercial-Share Alike 4.0 License, which allows others to remix, transform, and build upon the work non-commercially, as long as the author is credited and the new creations are licensed under the identical terms.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC8813621-F4-0.jpg",
        "label": "A · корональная FLAIR",
        "note": "Гиперинтенсивность и уменьшение объёма левого гиппокампа.",
        "seq": "flair",
        "plane": "cor"
      }
    ]
  },
  "brain-infections/hsv-temporal": {
    "title": "HSV: медиальная височная область",
    "page": "brain-infections",
    "id": "hsv-temporal",
    "condition": "hsv",
    "phase": "Острая фаза",
    "note": "Изменения переднемедиальной височной области слева, включая гиппокамп и ункус.",
    "authors": "Dorcet et al., 2020",
    "source": "https://doi.org/10.3389/fneur.2020.00038",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "infect287/hsv-temporal.png",
        "label": "AX FLAIR",
        "note": "Изменения переднемедиальной височной области слева, включая гиппокамп и ункус.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "glioneuronal/pediatric-ganglioglioma": {
    "title": "Ганглиоглиома: кистозно-солидный височный очаг",
    "page": "glioneuronal",
    "id": "pediatric-ganglioglioma",
    "condition": "ganglio",
    "phase": "",
    "note": "В исходном случае у подростка с приступами — крупный височный кистозный очаг с усиливающейся солидной тканью.",
    "authors": "Jaju, Yeom & Ryan, 2022",
    "source": "https://doi.org/10.3390/diagnostics12040961",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro306-panels/pediatric-010-0.jpg",
        "label": "A · AX T2",
        "note": "В исходном случае у подростка с приступами — крупный височный кистозный очаг с усиливающейся солидной тканью.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro306-panels/pediatric-010-1.jpg",
        "label": "B · COR T2",
        "note": "В исходном случае у подростка с приступами — крупный височный кистозный очаг с усиливающейся солидной тканью.",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro306-panels/pediatric-010-2.jpg",
        "label": "C · SAG T1 после Gd",
        "note": "В исходном случае у подростка с приступами — крупный височный кистозный очаг с усиливающейся солидной тканью.",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 3,
        "file": "neuro306-panels/pediatric-010-3.jpg",
        "label": "D · DWI",
        "note": "В исходном случае у подростка с приступами — крупный височный кистозный очаг с усиливающейся солидной тканью.",
        "seq": "dwi",
        "plane": "unknown"
      }
    ]
  },
  "glioneuronal/exp34-mvnt-complete": {
    "title": "МР-паттерн MVNT · левый височный очаг",
    "page": "glioneuronal",
    "id": "exp34-mvnt-complete",
    "condition": "mvnt",
    "phase": "",
    "note": "Один пациент: узелки сохраняют высокий FLAIR-сигнал; сопоставлены DWI/ADC и усиление.",
    "authors": "Balodis Arturs, Strautmane Sintija, Mežvinska Paula et al. · 2024",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12199931/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/mvnt-complete-t2-0.jpg",
        "label": "T2 · аксиально, уровень A",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/mvnt-complete-t2-1.jpg",
        "label": "T2 · аксиально, уровень B",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/mvnt-complete-diff-0.jpg",
        "label": "ADC · аксиально",
        "note": "",
        "seq": "adc",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "neuro-expansion/mvnt-complete-diff-1.jpg",
        "label": "DWI · аксиально",
        "note": "",
        "seq": "dwi",
        "plane": "ax"
      },
      {
        "index": 4,
        "file": "neuro-expansion/mvnt-complete-flair-0.jpg",
        "label": "FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      },
      {
        "index": 5,
        "file": "neuro-expansion/mvnt-complete-flair-1.jpg",
        "label": "FLAIR · сагиттально",
        "note": "",
        "seq": "flair",
        "plane": "sag"
      },
      {
        "index": 6,
        "file": "neuro-expansion/mvnt-complete-flair-2.jpg",
        "label": "FLAIR · коронально",
        "note": "",
        "seq": "flair",
        "plane": "cor"
      },
      {
        "index": 7,
        "file": "neuro-expansion/mvnt-complete-flair-3.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "glioblastoma/gbm": {
    "title": "Глиобластома · подтверждённый случай из сравнительного исследования",
    "page": "glioblastoma",
    "id": "gbm",
    "condition": "typical",
    "phase": "",
    "note": "",
    "authors": "Würtemberger et al., 2024",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11214103/",
    "license": "CC BY 4.0; кадрирование и русские пояснения добавлены MRIAtlas",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro300/gbm-0.jpg",
        "label": "T1 после контраста",
        "note": "Леволобная опухоль с неоднородным усилением; оценивать солидную ткань и некроз раздельно.",
        "seq": "t1post",
        "plane": "unknown"
      }
    ]
  },
  "cns-lymphoma/pcnsl": {
    "title": "Первичная лимфома ЦНС · типичная солидная опухоль",
    "page": "cns-lymphoma",
    "id": "pcnsl",
    "condition": "solid",
    "phase": "",
    "note": "",
    "authors": "Sawlani et al., 2020",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7367972/",
    "license": "CC BY 4.0; кадрирование и русские пояснения добавлены MRIAtlas",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro300/pcnsl-1.jpg",
        "label": "B · T1 после контраста",
        "note": "Относительно однородное усиление солидного компонента.",
        "seq": "t1post",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro300/pcnsl-0.jpg",
        "label": "A · T2",
        "note": "Левозатылочная солидная опухоль и окружающий отёк.",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro300/pcnsl-2.jpg",
        "label": "C · ADC · измеряемый коэффициент диффузии",
        "note": "Выраженное снижение ADC поддерживает высокую клеточность, но не специфично для лимфомы.",
        "seq": "adc",
        "plane": "unknown"
      }
    ]
  },
  "ependymal/ep-supra": {
    "title": "Супратенториальная эпендимома · кистозный вариант",
    "page": "ependymal",
    "id": "ep-supra",
    "condition": "supratentorial",
    "phase": "",
    "note": "",
    "authors": "Oshima Sonoko, Fushimi Yasutaka, Okuchi Sachi et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13525972/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro301/ep-supra-1.jpg",
        "label": "B · аксиальная T2",
        "note": "Киста, отёк и смещение срединных структур.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro301/ep-supra-0.jpg",
        "label": "A · сагиттальная T1",
        "note": "Кистозное образование левой затылочной доли; определить паренхиматозный и желудочковый компоненты.",
        "seq": "t1unknown",
        "plane": "sag"
      },
      {
        "index": 2,
        "file": "neuro301/ep-supra-2.jpg",
        "label": "C · аксиальная T1 после контраста",
        "note": "Усиление периферической ткани. Кистозный вид не определяет молекулярную группу.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "cns-lymphoma/pcnsl-atypical": {
    "title": "Лимфома с центральным некрозом · важный имитатор глиобластомы",
    "page": "cns-lymphoma",
    "id": "pcnsl-atypical",
    "condition": "atypical",
    "phase": "",
    "note": "",
    "authors": "Würtemberger et al., 2024",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11214103/",
    "license": "CC BY 4.0; кадрирование и русские пояснения добавлены MRIAtlas",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro300/pcnsl-atypical-0.jpg",
        "label": "E · T1 после контраста",
        "note": "Кольцевидное усиление и центральный некроз возможны при лимфоме: они не исключают диагноз.",
        "seq": "t1post",
        "plane": "unknown"
      }
    ]
  },
  "brain-metastases/met-1-01": {
    "title": "Кольцевидно усиливающийся правотеменной метастаз рака лёгкого.",
    "page": "brain-metastases",
    "id": "met-1-01",
    "condition": "single",
    "phase": "До лечения · серия опубликованного случая",
    "note": "Кольцевидно усиливающийся правотеменной метастаз рака лёгкого.",
    "authors": "Fink et al.",
    "source": "https://doi.org/10.4103/2152-7806.111298",
    "license": "CC BY-NC-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/met-1-01.png",
        "label": "AX T1 +C",
        "note": "Кольцевидно усиливающийся правотеменной метастаз рака лёгкого.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-infections/abscess-gd": {
    "title": "Пиогенный абсцесс: капсула",
    "page": "brain-infections",
    "id": "abscess-gd",
    "condition": "abscess",
    "phase": "До лечения",
    "note": "Кольцевое усиление капсулы.",
    "authors": "Zhang et al., 2023",
    "source": "https://doi.org/10.3389/fnins.2023.1248493",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "infect287/abscess-gd.png",
        "label": "AX T1 после Gd",
        "note": "Кольцевое усиление капсулы.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-infections/toxo-gd": {
    "title": "Токсоплазмоз: кольцевое усиление",
    "page": "brain-infections",
    "id": "toxo-gd",
    "condition": "toxo",
    "phase": "Подтверждённый случай при ВИЧ",
    "note": "Множественные кольцевидно усиливающиеся очаги.",
    "authors": "Talybov et al., 2026",
    "source": "https://doi.org/10.3389/fmed.2026.1779221",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "infect287/toxo-gd.png",
        "label": "AX T1 после Gd",
        "note": "Множественные кольцевидно усиливающиеся очаги.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-metastases/met-3-21": {
    "title": "Кровь в одном очаге; остальные в этом примере не имеют такого susceptibility-сигнала.",
    "page": "brain-metastases",
    "id": "met-3-21",
    "condition": "blood",
    "phase": "До лечения · серия опубликованного случая",
    "note": "Кровь в одном очаге; остальные в этом примере не имеют такого susceptibility-сигнала.",
    "authors": "Fink et al.",
    "source": "https://doi.org/10.4103/2152-7806.111298",
    "license": "CC BY-NC-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/met-3-21.png",
        "label": "AX T2*",
        "note": "Кровь в одном очаге; остальные в этом примере не имеют такого susceptibility-сигнала.",
        "seq": "t2star",
        "plane": "ax"
      }
    ]
  },
  "demyelination/ms-pv": {
    "title": "Перивентрикулярные очаги",
    "page": "demyelination",
    "id": "ms-pv",
    "condition": "ms",
    "phase": "",
    "note": "Очаги у стенок боковых желудочков.",
    "authors": "Carnero Contentti et al., 2024",
    "source": "https://doi.org/10.3389/fimmu.2024.1515481",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "demy286/ms-pv.png",
        "label": "AX FLAIR",
        "note": "Очаги у стенок боковых желудочков.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "small-vessel/pvh2": {
    "title": "PVH 2",
    "page": "small-vessel",
    "id": "pvh2",
    "condition": "fazekas",
    "phase": "PVH 2 · по авторам",
    "note": "Гладкий перивентрикулярный ореол.",
    "authors": "Shu et al., 2023",
    "source": "https://doi.org/10.3389/fneur.2023.1168836",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/pvh2.png",
        "label": "AX T2",
        "note": "Гладкий перивентрикулярный ореол.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "small-vessel/dwmh2": {
    "title": "DWMH 2",
    "page": "small-vessel",
    "id": "dwmh2",
    "condition": "fazekas",
    "phase": "DWMH 2 · по авторам",
    "note": "Начинающееся слияние очагов.",
    "authors": "Shu et al., 2023",
    "source": "https://doi.org/10.3389/fneur.2023.1168836",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/dwmh2.png",
        "label": "AX T2",
        "note": "Начинающееся слияние очагов.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "brain-clinical299/cadasil": {
    "title": "CADASIL · височные полюса и наружные капсулы",
    "page": "brain-clinical299",
    "id": "cadasil",
    "condition": "genetic",
    "phase": "",
    "note": "",
    "authors": "Eswaradass, Ramasamy, Kalidoss, Gnanashanmugham, 2015",
    "source": "https://ruralneuropractice.com/anterior-temporal-lobe-involvement-useful-magnetic-resonance-imaging-sign-to-diagnose-cerebral-autosomal-dominant-arteriopathy-with-subcortical-infarcts-and-leukoencephalopathy/",
    "license": "CC BY-NC-SA 3.0; кадрирование; производные распространяются по той же лицензии",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro299/cadasil-0.jpg",
        "label": "a · FLAIR · передние височные отделы",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro299/cadasil-1.jpg",
        "label": "b · FLAIR · наружные капсулы",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "toxic-hypoxic/dphl": {
    "title": "Отсроченная постгипоксическая лейкоэнцефалопатия · до и после ухудшения",
    "page": "toxic-hypoxic",
    "id": "dphl",
    "condition": "dphl",
    "phase": "",
    "note": "",
    "authors": "Zamora Carlos A, Nauen David, Hynecek Robert et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4559021/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 4,
        "file": "neuro299/hie-4.jpg",
        "label": "E · FLAIR · при неврологическом ухудшении",
        "note": "После неврологического ухудшения появляются симметричные сливные изменения белого вещества.",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 5,
        "file": "neuro299/hie-5.jpg",
        "label": "F · T2 · при ухудшении",
        "note": "Изменения белого вещества становятся распространёнными; кору оценивать отдельно.",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 6,
        "file": "neuro299/hie-6.jpg",
        "label": "G · DWI · при ухудшении",
        "note": "Выраженный высокий DWI-сигнал шире зоны снижения ADC: часть сигнала связана с T2-просвечиванием.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 7,
        "file": "neuro299/hie-7.jpg",
        "label": "H · ADC · при ухудшении",
        "note": "Снижение ADC подтверждает рестрикцию лишь в части DWI-изменений; не приравнивать всю яркую DWI к цитотоксическому отёку.",
        "seq": "adc",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro299/hie-0.jpg",
        "label": "A · FLAIR · исходно",
        "note": "Исходно: немного неспецифических очагов белого вещества, без диффузного сливного поражения.",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro299/hie-1.jpg",
        "label": "B · T2 · исходно",
        "note": "Исходная T2: сравнить с последующей серией на том же уровне.",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro299/hie-2.jpg",
        "label": "C · DWI · исходно",
        "note": "Исходно нет убедительного ограничения диффузии.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro299/hie-3.jpg",
        "label": "D · ADC · исходно",
        "note": "Исходная ADC: нет сливного снижения сигнала в белом веществе.",
        "seq": "adc",
        "plane": "unknown"
      },
      {
        "index": 8,
        "file": "neuro302/dphl-8.jpg",
        "label": "Увеличение исходной FLAIR · тот же пациент",
        "note": "Сохранённые U-волокна показаны тёмной дугой у коры. Это увеличение одного из предыдущих кадров, а не новый случай.",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "brain-infections/pml-flair": {
    "title": "ПМЛ: асимметричное поражение белого вещества",
    "page": "brain-infections",
    "id": "pml-flair",
    "condition": "pml",
    "phase": "ПМЛ без IRIS",
    "note": "Распространённое субкортикальное и глубокое поражение.",
    "authors": "Talybov et al., 2026",
    "source": "https://doi.org/10.3389/fmed.2026.1779221",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "infect287/pml-flair.png",
        "label": "AX FLAIR",
        "note": "Распространённое субкортикальное и глубокое поражение.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "demyelination/completion-tdl": {
    "title": "Тумефактивная демиелинизация · диффузия и незамкнутое кольцо",
    "page": "demyelination",
    "id": "completion-tdl",
    "condition": "tdl",
    "phase": "",
    "note": "Один опубликованный пример: сопоставьте DWI, ADC и незамкнутое усиление.",
    "authors": "Talybov et al., 2026",
    "source": "https://doi.org/10.3389/fmed.2026.1779221",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 2,
        "file": "infect287/tdl-gd.png",
        "label": "AX T1 после Gd",
        "note": "Незамкнутое кольцевое усиление в подтверждённом случае.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "infect287/tdl-dwi.png",
        "label": "AX DWI",
        "note": "В тумефактивном очаге ограничение может преобладать по периферии.",
        "seq": "dwi",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "infect287/tdl-adc.png",
        "label": "AX ADC",
        "note": "Центр очага с более свободной диффузией.",
        "seq": "adc",
        "plane": "ax"
      }
    ]
  },
  "demyelination/ms-callosal": {
    "title": "РС: каллозосептальная область",
    "page": "demyelination",
    "id": "ms-callosal",
    "condition": "ms",
    "phase": "",
    "note": "Гипоинтенсивные изменения в отмеченной каллозосептальной зоне.",
    "authors": "Zhu et al., 2024",
    "source": "https://doi.org/10.3389/fneur.2024.1429698",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "demy286/ms-callosal.png",
        "label": "SAG T1",
        "note": "Гипоинтенсивные изменения в отмеченной каллозосептальной зоне.",
        "seq": "t1unknown",
        "plane": "sag"
      }
    ]
  },
  "brain-trauma/PMC7192808-F5": {
    "title": "Травматическое аксональное повреждение · пациент 48 лет",
    "page": "brain-trauma",
    "id": "PMC7192808-F5",
    "condition": "tai",
    "phase": "Срок от начала симптомов в подписи источника не указан",
    "note": "Поражение мозолистого тела; в валике DWI↑ и ADC↓.",
    "authors": "PMC7192808",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7192808/",
    "license": "Copyright © 2020 Korean Neurotraumatology SocietyThis is an Open Access article distributed under the terms of the Creative Commons Attribution Non-Commercial License (https://creativecommons.org/licenses/by-nc/4.0/) which permits unrestricted non-commercial use, distribution, and reproduction in any medium, provided the original work is properly cited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 2,
        "file": "neuro291/PMC7192808-F5-2.jpg",
        "label": "C · DWI",
        "note": "Поражение мозолистого тела; в валике DWI↑ и ADC↓.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro291/PMC7192808-F5-0.jpg",
        "label": "A · FLAIR",
        "note": "Поражение мозолистого тела; в валике DWI↑ и ADC↓.",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro291/PMC7192808-F5-1.jpg",
        "label": "B · T2",
        "note": "Поражение мозолистого тела; в валике DWI↑ и ADC↓.",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro291/PMC7192808-F5-3.jpg",
        "label": "D · ADC",
        "note": "Поражение мозолистого тела; в валике DWI↑ и ADC↓.",
        "seq": "adc",
        "plane": "unknown"
      }
    ]
  },
  "brain-cysts/pvs": {
    "title": "Расширенное периваскулярное пространство · AX FLAIR",
    "page": "brain-cysts",
    "id": "pvs",
    "condition": "pvs",
    "phase": "Опубликованный клинический пример",
    "note": "Кистоподобная полость в левой височной доле; рядом небольшой FLAIR-сигнал.",
    "authors": "Pereira et al., 2021",
    "source": "https://doi.org/10.1590/0100-3984.2019.0144",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro289/pvs.png",
        "label": "AX FLAIR",
        "note": "Кистоподобная полость в левой височной доле; рядом небольшой FLAIR-сигнал.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "toxic-hypoxic/PMC4433303-f02": {
    "title": "Хроническая печёночная энцефалопатия · пациентка 69 лет",
    "page": "toxic-hypoxic",
    "id": "PMC4433303-f02",
    "condition": "liver",
    "phase": "Хроническое поражение при заболевании печени",
    "note": "Спонтанный высокий T1-сигнал в глубоких ядрах.",
    "authors": "PMC4433303",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4433303/",
    "license": "© Colégio Brasileiro de Radiologia e\nDiagnóstico por Imagemhttps://creativecommons.org/licenses/by-nc/3.0/This is an Open Access article distributed under the terms of the Creative\nCommons Attribution Non-Commercial License which permits unrestricted\nnon-commercial use, distribution, and reproduction in any medium, provided the\noriginal work is properly cited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 3,
        "file": "neuro291/PMC4433303-f02-3.jpg",
        "label": "D · T1 аксиально",
        "note": "Спонтанный высокий T1-сигнал в глубоких ядрах.",
        "seq": "t1unknown",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro291/PMC4433303-f02-0.jpg",
        "label": "A · T1 сагиттально",
        "note": "Спонтанный высокий T1-сигнал в глубоких ядрах.",
        "seq": "t1unknown",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro291/PMC4433303-f02-1.jpg",
        "label": "B · T1 коронально",
        "note": "Спонтанный высокий T1-сигнал в глубоких ядрах.",
        "seq": "t1unknown",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro291/PMC4433303-f02-2.jpg",
        "label": "C · T1 аксиально",
        "note": "Спонтанный высокий T1-сигнал в глубоких ядрах.",
        "seq": "t1unknown",
        "plane": "ax"
      }
    ]
  },
  "toxic-hypoxic/PMC4433303-f04": {
    "title": "Интоксикация метанолом · пациентка 25 лет",
    "page": "toxic-hypoxic",
    "id": "PMC4433303-f04",
    "condition": "methanol",
    "phase": "Срок от начала симптомов в подписи источника не указан",
    "note": "Симметричное поражение скорлупы с ограничением диффузии.",
    "authors": "PMC4433303",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4433303/",
    "license": "© Colégio Brasileiro de Radiologia e\nDiagnóstico por Imagemhttps://creativecommons.org/licenses/by-nc/3.0/This is an Open Access article distributed under the terms of the Creative\nCommons Attribution Non-Commercial License which permits unrestricted\nnon-commercial use, distribution, and reproduction in any medium, provided the\noriginal work is properly cited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 1,
        "file": "neuro291/PMC4433303-f04-1.jpg",
        "label": "B · DWI",
        "note": "Симметричное поражение скорлупы с ограничением диффузии.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro291/PMC4433303-f04-2.jpg",
        "label": "C · ADC",
        "note": "Симметричное поражение скорлупы с ограничением диффузии.",
        "seq": "adc",
        "plane": "unknown"
      }
    ]
  },
  "small-vessel/cmb1": {
    "title": "Глубокие микрокровоизлияния",
    "page": "small-vessel",
    "id": "cmb1",
    "condition": "microbleeds",
    "phase": "",
    "note": "Глубокие очаги в таламусе и скорлупе по подписи авторов.",
    "authors": "Pizzini et al., 2022",
    "source": "https://doi.org/10.1007/s11547-022-01534-0",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/cmb1.png",
        "label": "AX GRE T2*",
        "note": "Глубокие очаги в таламусе и скорлупе по подписи авторов.",
        "seq": "t2star",
        "plane": "ax"
      }
    ]
  },
  "toxic-hypoxic/PMC4433303-f01": {
    "title": "Энцефалопатия Вернике · пациентка 47 лет",
    "page": "toxic-hypoxic",
    "id": "PMC4433303-f01",
    "condition": "wernicke",
    "phase": "Срок от начала симптомов в подписи источника не указан",
    "note": "Паравентрикулярные и периакведуктальные изменения; усиление мамиллярных тел.",
    "authors": "PMC4433303",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4433303/",
    "license": "© Colégio Brasileiro de Radiologia e\nDiagnóstico por Imagemhttps://creativecommons.org/licenses/by-nc/3.0/This is an Open Access article distributed under the terms of the Creative\nCommons Attribution Non-Commercial License which permits unrestricted\nnon-commercial use, distribution, and reproduction in any medium, provided the\noriginal work is properly cited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 3,
        "file": "neuro291/PMC4433303-f01-3.jpg",
        "label": "D · T1 после контраста",
        "note": "Паравентрикулярные и периакведуктальные изменения; усиление мамиллярных тел.",
        "seq": "t1post",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro291/PMC4433303-f01-0.jpg",
        "label": "A · корональная FLAIR",
        "note": "Паравентрикулярные и периакведуктальные изменения; усиление мамиллярных тел.",
        "seq": "flair",
        "plane": "cor"
      },
      {
        "index": 1,
        "file": "neuro291/PMC4433303-f01-1.jpg",
        "label": "B · аксиальная T2",
        "note": "Паравентрикулярные и периакведуктальные изменения; усиление мамиллярных тел.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro291/PMC4433303-f01-2.jpg",
        "label": "C · аксиальная T2",
        "note": "Паравентрикулярные и периакведуктальные изменения; усиление мамиллярных тел.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "pilocytic/pa-midbrain": {
    "title": "Пилоцитарная астроцитома · средний мозг",
    "page": "pilocytic",
    "id": "pa-midbrain",
    "condition": "brainstem",
    "phase": "",
    "note": "",
    "authors": "Chourmouzi Danai, Papadopoulou Elissabet, Konstantinidis Manolis et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4035491/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 4,
        "file": "neuro304/pa-midbrain-4.jpg",
        "label": "E · аксиальная T1 после контраста",
        "note": "Неоднородное усиление. Фокальный экзофитный узел не равнозначен диффузной срединной глиоме.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro304/pa-midbrain-0.jpg",
        "label": "A · сагиттальная T2",
        "note": "Экзофитная опухоль правой ножки мозга; диагноз гистологически подтверждён в источнике.",
        "seq": "t2",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro304/pa-midbrain-1.jpg",
        "label": "B · аксиальная T2",
        "note": "Чёткие контуры, перифокального отёка по публикации нет.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro304/pa-midbrain-2.jpg",
        "label": "C · аксиальная T1",
        "note": "Сигнал солидной ткани сопоставим с серым веществом.",
        "seq": "t1unknown",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "neuro304/pa-midbrain-3.jpg",
        "label": "D · DWI — диффузионно-взвешенное изображение",
        "note": "Нет яркого сигнала на DWI; без карты ADC — измеряемого коэффициента диффузии — не делать самостоятельный вывод о рестрикции.",
        "seq": "dwi",
        "plane": "unknown"
      }
    ]
  },
  "brain-clinical299/psp": {
    "title": "PSP · атрофия среднего мозга",
    "page": "brain-clinical299",
    "id": "psp",
    "condition": "parkinson",
    "phase": "",
    "note": "",
    "authors": "Quattrone Andrea, Morelli Maurizio, Bianco Maria G. et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9313181/",
    "license": "https://creativecommons.org/licenses/by/4.0/ Licensee MDPI, Basel, Switzerland. This article is an open access article distributed under the terms and conditions of the Creative Commons Attribution (CC BY) license ( https://creativecommons.org/licenses/by/4.0/ ).",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro299/psp-0.jpg",
        "label": "Сагиттальная T1 · симптом колибри",
        "note": "",
        "seq": "t1unknown",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro299/psp-1.jpg",
        "label": "Аксиальная T1 · вогнутость покрышки",
        "note": "",
        "seq": "t1unknown",
        "plane": "ax"
      }
    ]
  },
  "toxic-hypoxic/PMC4433303-f03": {
    "title": "Осмотическая демиелинизация · пациент 49 лет",
    "page": "toxic-hypoxic",
    "id": "PMC4433303-f03",
    "condition": "ods",
    "phase": "Срок от начала симптомов в подписи источника не указан",
    "note": "Центральный высокий T2-сигнал моста с сохранением периферии.",
    "authors": "PMC4433303",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4433303/",
    "license": "© Colégio Brasileiro de Radiologia e\nDiagnóstico por Imagemhttps://creativecommons.org/licenses/by-nc/3.0/This is an Open Access article distributed under the terms of the Creative\nCommons Attribution Non-Commercial License which permits unrestricted\nnon-commercial use, distribution, and reproduction in any medium, provided the\noriginal work is properly cited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC4433303-f03-0.jpg",
        "label": "A · аксиальная T2",
        "note": "Центральный высокий T2-сигнал моста с сохранением периферии.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro291/PMC4433303-f03-1.jpg",
        "label": "B · сагиттальная T2",
        "note": "Центральный высокий T2-сигнал моста с сохранением периферии.",
        "seq": "t2",
        "plane": "sag"
      }
    ]
  },
  "vascular-malformations/tel-00": {
    "title": "Телеангиэктазия моста · AX T2",
    "page": "vascular-malformations",
    "id": "tel-00",
    "condition": "telangiectasia",
    "phase": "Клинический пример · по публикации",
    "note": "Парамедианный понтинный очаг с усилением и susceptibility-сигналом; диагноз по авторам.",
    "authors": "Nicolosi et al.",
    "source": "https://doi.org/10.1186/s13244-026-02209-4",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/tel-00.png",
        "label": "AX T2",
        "note": "Парамедианный понтинный очаг с усилением и susceptibility-сигналом; диагноз по авторам.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "brain-metastases/met-2-21": {
    "title": "Усиление дополнительного понтинного очага; предположен метастаз по клиническому контексту.",
    "page": "brain-metastases",
    "id": "met-2-21",
    "condition": "single",
    "phase": "До лечения · серия опубликованного случая",
    "note": "Усиление дополнительного понтинного очага; предположен метастаз по клиническому контексту.",
    "authors": "Fink et al.",
    "source": "https://doi.org/10.4103/2152-7806.111298",
    "license": "CC BY-NC-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/met-2-21.png",
        "label": "AX T1 +C",
        "note": "Усиление дополнительного понтинного очага; предположен метастаз по клиническому контексту.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "demyelination/postrema": {
    "title": "Область area postrema",
    "page": "demyelination",
    "id": "postrema",
    "condition": "nmosd",
    "phase": "",
    "note": "Дорсальная продолговатая область.",
    "authors": "Carnero Contentti et al., 2024",
    "source": "https://doi.org/10.3389/fimmu.2024.1515481",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "demy286/postrema.png",
        "label": "SAG T2",
        "note": "Дорсальная продолговатая область.",
        "seq": "t2",
        "plane": "sag"
      }
    ]
  },
  "pilocytic/pa-cerebellum": {
    "title": "Пилоцитарная астроцитома · киста с узлом",
    "page": "pilocytic",
    "id": "pa-cerebellum",
    "condition": "cyst",
    "phase": "",
    "note": "",
    "authors": "Oshima Sonoko, Fushimi Yasutaka, Okuchi Sachi et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13525972/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 3,
        "file": "neuro301/pa-cerebellum-3.jpg",
        "label": "D · аксиальная T1 после контраста",
        "note": "Яркое усиление узла само по себе не означает высокую степень злокачественности.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro301/pa-cerebellum-2.jpg",
        "label": "C · ADC — измеряемый коэффициент диффузии",
        "note": "Повышенная диффузия в узле не исключает опухоль.",
        "seq": "adc",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro301/pa-cerebellum-0.jpg",
        "label": "A · аксиальная T1",
        "note": "Кистозный компонент и дорсальный солидный узел.",
        "seq": "t1unknown",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro301/pa-cerebellum-1.jpg",
        "label": "B · аксиальная T2",
        "note": "Высокий T2-сигнал; оценить компрессию IV желудочка.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "hemangioblastoma/hb": {
    "title": "Гемангиобластома · кистозно-солидный вариант",
    "page": "hemangioblastoma",
    "id": "hb",
    "condition": "Гемангиобластома · кистозно-солидный вариант",
    "phase": "",
    "note": "",
    "authors": "Oshima Sonoko, Fushimi Yasutaka, Okuchi Sachi et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13525972/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 3,
        "file": "neuro301/hb-3.jpg",
        "label": "D · аксиальная T1 после контраста",
        "note": "Интенсивное усиление солидной ткани; форма узла бывает нерегулярной.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro301/hb-2.jpg",
        "label": "C · ADC — измеряемый коэффициент диффузии",
        "note": "В источнике нет ограничения диффузии; сравнивать с солидным узлом пилоцитарной астроцитомы.",
        "seq": "adc",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro301/hb-0.jpg",
        "label": "A · аксиальная T1",
        "note": "Многокамерная кистозная опухоль с относительно крупным узлом.",
        "seq": "t1unknown",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro301/hb-1.jpg",
        "label": "B · аксиальная T2",
        "note": "Сосудистые структуры с выпадением сигнала поддерживают гиперваскулярность.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "neurocytoma/cn": {
    "title": "Центральная нейроцитома · септальная связь и микрокисты",
    "page": "neurocytoma",
    "id": "cn",
    "condition": "Центральная нейроцитома · септальная связь и микрокисты",
    "phase": "",
    "note": "",
    "authors": "",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11194141/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 5,
        "file": "neuro302/cn-5.jpg",
        "label": "B · ADC — измеряемый коэффициент диффузии",
        "note": "Снижение сигнала солидной ткани подтверждает рестрикцию в примере. Это не специфический критерий нейроцитомы.",
        "seq": "adc",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro302/cn-1.jpg",
        "label": "B · аксиальная T1 после контраста",
        "note": "Неоднородное усиление солидной ткани. Яркость усиления не определяет степень или Ki-67.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro302/cn-0.jpg",
        "label": "A · аксиальная T1 до контраста",
        "note": "Внутрижелудочковое дольчатое образование. Определить связь с прозрачной перегородкой и отверстиями Монро.",
        "seq": "t1pre",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro302/cn-2.jpg",
        "label": "A · аксиальная T2",
        "note": "Неоднородная солидная ткань и кистозные включения; оценить расширение желудочков.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "neuro302/cn-3.jpg",
        "label": "B · FLAIR — инверсия-восстановление с подавлением ликвора",
        "note": "Солидная ткань сохраняет высокий сигнал после подавления ликвора.",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 4,
        "file": "neuro302/cn-4.jpg",
        "label": "A · DWI — диффузионно-взвешенное изображение",
        "note": "Высокий сигнал в солидном компоненте сопоставить с ADC того же участка.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 6,
        "file": "neuro302/cn-6.jpg",
        "label": "C · SWI — магнитная восприимчивость",
        "note": "Выпадения сигнала могут быть связаны с кровью или кальцием; кальцинаты подтверждать КТ. Не присваивать МР-генотип.",
        "seq": "swi",
        "plane": "unknown"
      }
    ]
  },
  "meningioma/exp34-iv-meningioma": {
    "title": "Менингиома бокового желудочка · без дурального основания",
    "page": "meningioma",
    "id": "exp34-iv-meningioma",
    "condition": "intraventricular",
    "phase": "",
    "note": "Опубликованный морфологически подтверждённый случай.",
    "authors": "Muacevic Alexander, Adler John R, AlMousa Shaden S · 2024",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10838011/",
    "license": "Условия открытого доступа исходной публикации",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/iv-meningioma-0.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/iv-meningioma-1.jpg",
        "label": "T1 до контраста · аксиально",
        "note": "",
        "seq": "t1pre",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/iv-meningioma-2.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-metastases/exp34-iv-met": {
    "title": "Внутрижелудочковый метастаз плоскоклеточного рака лёгкого",
    "page": "brain-metastases",
    "id": "exp34-iv-met",
    "condition": "ventricle",
    "phase": "",
    "note": "Опухоль имитировала менингиому; происхождение установлено по ткани.",
    "authors": "Singh Saraj K., Agarwal Himanshu, Singh Prakash et al. · 2018",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6080147/",
    "license": "CC BY-NC-SA 4.0",
    "licenseURL": "http://creativecommons.org/licenses/by-nc-sa/4.0",
    "panels": [
      {
        "index": 2,
        "file": "neuro-expansion/iv-met-2.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro-expansion/iv-met-0.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/iv-met-1.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 3,
        "file": "neuro-expansion/iv-met-3.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 4,
        "file": "neuro-expansion/iv-met-4.jpg",
        "label": "FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "csf-disorders/aqueduct1": {
    "title": "Стеноз водопровода: проксимальная дилатация",
    "page": "csf-disorders",
    "id": "aqueduct1",
    "condition": "obstruction",
    "phase": "Обструктивная гидроцефалия",
    "note": "Расширенные желудочки и карманы III желудочка выше обструкции.",
    "authors": "Kartal & Algin, 2014",
    "source": "https://doi.org/10.1007/s13244-014-0333-5",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/aqueduct1.png",
        "label": "SAG heavily T2 3D-SPACE",
        "note": "Расширенные желудочки и карманы III желудочка выше обструкции.",
        "seq": "heavyt2",
        "plane": "sag"
      }
    ]
  },
  "csf-disorders/edema1": {
    "title": "Декомпенсация: интерстициальный отёк",
    "page": "csf-disorders",
    "id": "edema1",
    "condition": "communicating",
    "phase": "Три разных пациента",
    "note": "Перивентрикулярный FLAIR-сигнал, расценённый авторами как интерстициальный отёк.",
    "authors": "Kartal & Algin, 2014",
    "source": "https://doi.org/10.1007/s13244-014-0333-5",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/edema1.png",
        "label": "AX FLAIR",
        "note": "Перивентрикулярный FLAIR-сигнал, расценённый авторами как интерстициальный отёк.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "csf-disorders/nph": {
    "title": "iNPH: опубликованный DESH-паттерн",
    "page": "csf-disorders",
    "id": "nph",
    "condition": "nph",
    "phase": "iNPH · исходный диагноз авторов",
    "note": "Вентрикуломегалия, тесные верхние борозды и расширенные сильвиевы пространства в примере iNPH.",
    "authors": "Kim et al., 2021",
    "source": "https://doi.org/10.30773/pi.2020.0352",
    "license": "CC BY-NC 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/nph.png",
        "label": "COR T1",
        "note": "Вентрикуломегалия, тесные верхние борозды и расширенные сильвиевы пространства в примере iNPH.",
        "seq": "t1unknown",
        "plane": "cor"
      }
    ]
  },
  "csf-disorders/exvacuo": {
    "title": "Расширение желудочков ex vacuo",
    "page": "csf-disorders",
    "id": "exvacuo",
    "condition": "exvacuo",
    "phase": "Ex vacuo · исходный диагноз авторов",
    "note": "Более широкие корковые пространства и каллозальный угол в примере ex vacuo.",
    "authors": "Kim et al., 2021",
    "source": "https://doi.org/10.30773/pi.2020.0352",
    "license": "CC BY-NC 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/exvacuo.png",
        "label": "COR T1",
        "note": "Более широкие корковые пространства и каллозальный угол в примере ex vacuo.",
        "seq": "t1unknown",
        "plane": "cor"
      }
    ]
  },
  "brain-infections/completion-ventriculitis": {
    "title": "Гнойный вентрикулит · третьи сутки и контроль на 93-и сутки",
    "page": "brain-infections",
    "id": "completion-ventriculitis",
    "condition": "ventriculitis",
    "phase": "",
    "note": "Исходно яркое содержимое боковых желудочков. На контроле уменьшение гнойного содержимого при сохраняющихся изменениях ликворных пространств.",
    "authors": "Matsubayashi Taiki, Arai Yukika, Obayashi Masato et al. · 2025",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11845238/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-completion/ventriculitis-acute-0.jpg",
        "label": "DWI · третьи сутки, уровень A",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro-completion/ventriculitis-acute-1.jpg",
        "label": "DWI · третьи сутки, уровень B",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro-completion/ventriculitis-followup-0.jpg",
        "label": "DWI · 93-и сутки, уровень A",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro-completion/ventriculitis-followup-1.jpg",
        "label": "DWI · 93-и сутки, уровень B",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 4,
        "file": "neuro-completion/ventriculitis-followup-2.jpg",
        "label": "FLAIR · 93-и сутки",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "brain-trauma/traumatic-ivh312": {
    "title": "Небольшое кровоизлияние в затылочных рогах",
    "page": "brain-trauma",
    "id": "traumatic-ivh312",
    "condition": "ivh",
    "phase": "",
    "note": "Стрелки указывают небольшие участки повышенного сигнала в затылочных рогах боковых желудочков.",
    "authors": "Popescu и соавт. · рис. 8",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11193985/#f0008",
    "license": "CC BY-NC 3.0 · панели выделены из оригинала",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "trauma312/JMDH-17-2921-g0008-1.png",
        "label": "A · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "trauma312/JMDH-17-2921-g0008-2.png",
        "label": "B · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "ependymal/ep-pfb": {
    "title": "Эпендимома задней черепной ямки · PFB по публикации",
    "page": "ependymal",
    "id": "ep-pfb",
    "condition": "fourth",
    "phase": "",
    "note": "",
    "authors": "Oshima Sonoko, Fushimi Yasutaka, Okuchi Sachi et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13525972/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro301/ep-pfb-2.jpg",
        "label": "C · аксиальная T1 после контраста",
        "note": "Неоднородно усиливающаяся ткань. PFB — результат верификации в источнике.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "neuro301/ep-pfb-3.jpg",
        "label": "D · сагиттальная T1 после контраста",
        "note": "Продолжение через большое затылочное отверстие до C3; компрессия ствола и обструктивная гидроцефалия.",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro301/ep-pfb-0.jpg",
        "label": "A · аксиальная T1",
        "note": "Центр у правого отверстия Люшка; важен путь роста, а не только размер.",
        "seq": "t1unknown",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro301/ep-pfb-1.jpg",
        "label": "B · аксиальная T2",
        "note": "Солидные и кистозные участки; оценить продолговатый мозг.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "ependymal/pediatric-ependymoma": {
    "title": "Эпендимома: IV желудочек и выход через Люшка",
    "page": "ependymal",
    "id": "pediatric-ependymoma",
    "condition": "fourth",
    "phase": "",
    "note": "Неоднородная опухоль IV желудочка с выходом через Люшка; в исходном случае ADC повышен относительно окружающей ткани.",
    "authors": "Jaju, Yeom & Ryan, 2022",
    "source": "https://doi.org/10.3390/diagnostics12040961",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro306-panels/pediatric-009-1.jpg",
        "label": "B · AX T2",
        "note": "Неоднородная опухоль IV желудочка с выходом через Люшка; в исходном случае ADC повышен относительно окружающей ткани.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 5,
        "file": "neuro306-panels/pediatric-009-5.jpg",
        "label": "F · ADC",
        "note": "Неоднородная опухоль IV желудочка с выходом через Люшка; в исходном случае ADC повышен относительно окружающей ткани.",
        "seq": "adc",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro306-panels/pediatric-009-0.jpg",
        "label": "A · SAG T2",
        "note": "Неоднородная опухоль IV желудочка с выходом через Люшка; в исходном случае ADC повышен относительно окружающей ткани.",
        "seq": "t2",
        "plane": "sag"
      },
      {
        "index": 2,
        "file": "neuro306-panels/pediatric-009-2.jpg",
        "label": "C · T1 после Gd",
        "note": "Неоднородная опухоль IV желудочка с выходом через Люшка; в исходном случае ADC повышен относительно окружающей ткани.",
        "seq": "t1post",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro306-panels/pediatric-009-3.jpg",
        "label": "D · SWI",
        "note": "Неоднородная опухоль IV желудочка с выходом через Люшка; в исходном случае ADC повышен относительно окружающей ткани.",
        "seq": "swi",
        "plane": "unknown"
      },
      {
        "index": 4,
        "file": "neuro306-panels/pediatric-009-4.jpg",
        "label": "E · DWI",
        "note": "Неоднородная опухоль IV желудочка с выходом через Люшка; в исходном случае ADC повышен относительно окружающей ткани.",
        "seq": "dwi",
        "plane": "unknown"
      }
    ]
  },
  "glioneuronal/exp34-rgnt": {
    "title": "RGNT · образование IV желудочка",
    "page": "glioneuronal",
    "id": "exp34-rgnt",
    "condition": "rgnt",
    "phase": "",
    "note": "Подтверждённая по ткани опухоль с неоднородным сигналом и гидроцефалией.",
    "authors": "Abdulqader Sarah A Bin, Al-Shibani Salwa, Alshawakeer Wafa et al. · 2021",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8926128/",
    "license": "CC BY-NC · версия не указана в статье",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/rgnt-0.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/rgnt-1.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/rgnt-2.jpg",
        "label": "DWI · аксиально",
        "note": "",
        "seq": "dwi",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "neuro-expansion/rgnt-3.jpg",
        "label": "SWI · аксиально",
        "note": "",
        "seq": "swi",
        "plane": "ax"
      },
      {
        "index": 4,
        "file": "neuro-expansion/rgnt-4.jpg",
        "label": "FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      },
      {
        "index": 5,
        "file": "neuro-expansion/rgnt-5.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 6,
        "file": "neuro-expansion/rgnt-6.jpg",
        "label": "T2 · сагиттально",
        "note": "",
        "seq": "t2",
        "plane": "sag"
      }
    ]
  },
  "brain-cysts/exp34-pineal-cyst": {
    "title": "Киста эпифиза с компрессией водопровода",
    "page": "brain-cysts",
    "id": "exp34-pineal-cyst",
    "condition": "pineal",
    "phase": "",
    "note": "В данном случае есть гидроцефалия и тонкое периферическое усиление.",
    "authors": "Fang Adam S., Meyers Steven P. · 2013",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3675249/",
    "license": "CC BY-NC 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/2.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/pineal-cyst-0.jpg",
        "label": "FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/pineal-cyst-1.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 2,
        "file": "neuro-expansion/pineal-cyst-2.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      }
    ]
  },
  "brain-oncology247/pediatric-bifocal": {
    "title": "Герминогенная опухоль: пинеальный и супраселлярный очаги",
    "page": "brain-oncology247",
    "id": "pediatric-bifocal",
    "condition": "germ-cell",
    "phase": "",
    "note": "В исходном случае герминогенной опухоли — пинеальный узел с гидроцефалией и второй очаг в области ножки. КТ показывает кальцинат.",
    "authors": "Jaju, Yeom & Ryan, 2022",
    "source": "https://doi.org/10.3390/diagnostics12040961",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro306-panels/pediatric-012-2.jpg",
        "label": "C · SAG T1 после Gd",
        "note": "В исходном случае герминогенной опухоли — пинеальный узел с гидроцефалией и второй очаг в области ножки. КТ показывает кальцинат.",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro306-panels/pediatric-012-0.jpg",
        "label": "A · AX T2",
        "note": "В исходном случае герминогенной опухоли — пинеальный узел с гидроцефалией и второй очаг в области ножки. КТ показывает кальцинат.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro306-panels/pediatric-012-1.jpg",
        "label": "B · COR T2",
        "note": "В исходном случае герминогенной опухоли — пинеальный узел с гидроцефалией и второй очаг в области ножки. КТ показывает кальцинат.",
        "seq": "t2",
        "plane": "cor"
      }
    ]
  },
  "brain-oncology247/exp34-teratoma": {
    "title": "Пинеальная тератома · неоднородный МР-сигнал",
    "page": "brain-oncology247",
    "id": "exp34-teratoma",
    "condition": "teratoma",
    "phase": "",
    "note": "Диагноз тератомы указан в публикации; в ней также есть отдельная КТ-панель кальцинатов.",
    "authors": "Fang Adam S., Meyers Steven P. · 2013",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3675249/",
    "license": "CC BY-NC 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/2.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/teratoma-0.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/teratoma-1.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "brain-oncology247/exp34-pptid": {
    "title": "PPTID · пинеальная опухоль промежуточной дифференцировки",
    "page": "brain-oncology247",
    "id": "exp34-pptid",
    "condition": "pptid",
    "phase": "",
    "note": "Опубликованный пример для сравнения с пинеоцитомой.",
    "authors": "Fang Adam S., Meyers Steven P. · 2013",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3675249/",
    "license": "CC BY-NC 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/2.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro-expansion/pptid-2.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro-expansion/pptid-0.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/pptid-1.jpg",
        "label": "T2 · сагиттально",
        "note": "",
        "seq": "t2",
        "plane": "sag"
      }
    ]
  },
  "brain-oncology247/exp34-import-pineal-parenchymal": {
    "title": "Пинеоцитома · женщина 65 лет",
    "page": "brain-oncology247",
    "id": "exp34-import-pineal-parenchymal",
    "condition": "pineal-parenchymal",
    "phase": "",
    "note": "Диагноз пинеоцитомы указан авторами.",
    "authors": "Fang & Meyers, 2013",
    "source": "https://doi.org/10.1007/s13244-013-0248-6",
    "license": "CC BY-NC 2.0 · консервативно по XML-лицензии PMC",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/2.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-expansion/import-pineal-parenchymal-1.jpg",
        "label": "b · T1 после контраста, аксиально",
        "note": "Усиление ткани.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro-expansion/import-pineal-parenchymal-0.jpg",
        "label": "a · T2 аксиально",
        "note": "Низкий–промежуточный сигнал образования.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/import-pineal-parenchymal-2.jpg",
        "label": "c · T1 после контраста, сагиттально",
        "note": "Пинеальная масса.",
        "seq": "t1post",
        "plane": "sag"
      }
    ]
  },
  "sellar/exp34-pitnet-micro": {
    "title": "Соматотропная микроаденома · прицельные корональные серии",
    "page": "sellar",
    "id": "exp34-pitnet-micro",
    "condition": "pitnet",
    "phase": "",
    "note": "Небольшой очаг слева усиливается слабее окружающей железы.",
    "authors": "Ugga Lorenzo, Franca Raduan Ahmed, Scaravilli Alessandra et al. · 2023",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10033642/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-expansion/pitnet-micro-1.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 0,
        "file": "neuro-expansion/pitnet-micro-0.jpg",
        "label": "T2 · коронально",
        "note": "",
        "seq": "t2",
        "plane": "cor"
      }
    ]
  },
  "craniopharyngioma/acp": {
    "title": "Адамантиноматозная краниофарингиома",
    "page": "craniopharyngioma",
    "id": "acp",
    "condition": "acp",
    "phase": "",
    "note": "",
    "authors": "Tsukamoto Taro, Miki Yukio",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10366287/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro301/acp-0.jpg",
        "label": "A · сагиттальная T2",
        "note": "Многокамерная супраселлярная опухоль; железа видна в седле.",
        "seq": "t2",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro301/acp-1.jpg",
        "label": "B · сагиттальная T1",
        "note": "Часть кист имеет высокий T1-сигнал; оценивать до введения контраста.",
        "seq": "t1unknown",
        "plane": "sag"
      },
      {
        "index": 2,
        "file": "neuro301/acp-2.jpg",
        "label": "C · сагиттальная T1 после контраста",
        "note": "Неоднородное усиление; ножка внутри опухоли отдельно не определяется.",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 3,
        "file": "neuro301/acp-3.jpg",
        "label": "D · корональная тяжёлая T2",
        "note": "Компрессия хиазмы: указать отношение опухоли к зрительным путям.",
        "seq": "heavyt2",
        "plane": "cor"
      }
    ]
  },
  "craniopharyngioma/pcp": {
    "title": "Папиллярная краниофарингиома · взрослый пациент",
    "page": "craniopharyngioma",
    "id": "pcp",
    "condition": "pcp",
    "phase": "",
    "note": "",
    "authors": "Tsukamoto Taro, Miki Yukio",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10366287/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro301/pcp-2.jpg",
        "label": "C · сагиттальная T1 после контраста",
        "note": "Выраженное относительно однородное усиление; тип подтверждён после операции.",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro301/pcp-0.jpg",
        "label": "A · сагиттальная T1",
        "note": "Супраселлярное образование с распространением в III желудочек.",
        "seq": "t1unknown",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro301/pcp-1.jpg",
        "label": "B · сагиттальная T2",
        "note": "Преимущественно солидная ткань с небольшими кистозными участками.",
        "seq": "t2",
        "plane": "sag"
      }
    ]
  },
  "sellar/exp34-hypophysitis-pattern": {
    "title": "Гипофизит · нативная T1, T2 и усиление",
    "page": "sellar",
    "id": "exp34-hypophysitis-pattern",
    "condition": "hypophysitis",
    "phase": "",
    "note": "Показаны увеличенная железа, отсутствие задней T1-яркой точки и усиление.",
    "authors": "Kurokawa Ryo, Kurokawa Mariko, Baba Akira et al. · 2023",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10468747/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro-expansion/hypophysitis-pattern-2.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro-expansion/hypophysitis-pattern-0.jpg",
        "label": "T2 · сагиттально",
        "note": "",
        "seq": "t2",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/hypophysitis-pattern-1.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      }
    ]
  },
  "sellar/exp34-stalk-sarcoid": {
    "title": "Саркоидоз · инфильтративное поражение железы и воронки",
    "page": "sellar",
    "id": "exp34-stalk-sarcoid",
    "condition": "stalk-infiltration",
    "phase": "",
    "note": "В источнике — саркоидоз с системными находками. Грудная КТ исключена из МР-подборки.",
    "authors": "Kurokawa Ryo, Kurokawa Mariko, Baba Akira et al. · 2023",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10468747/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro-expansion/stalk-sarcoid-2.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 0,
        "file": "neuro-expansion/stalk-sarcoid-0.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/stalk-sarcoid-1.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      }
    ]
  },
  "sellar/exp34-hypophysitis-tissue": {
    "title": "Лимфоцитарный гипофизит · железа и воронка",
    "page": "sellar",
    "id": "exp34-hypophysitis-tissue",
    "condition": "hypophysitis",
    "phase": "",
    "note": "Симметричное увеличение железы с продолжением вдоль воронки; гистология приведена в источнике.",
    "authors": "Ugga Lorenzo, Franca Raduan Ahmed, Scaravilli Alessandra et al. · 2023",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10033642/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-expansion/hypophysitis-tissue-1.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 0,
        "file": "neuro-expansion/hypophysitis-tissue-0.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      }
    ]
  },
  "brain-cysts/exp34-import-rathke": {
    "title": "Киста Ратке · неусиливающийся узел",
    "page": "brain-cysts",
    "id": "exp34-import-rathke",
    "condition": "rathke",
    "phase": "",
    "note": "Супраселлярная киста; воронка смещена влево.",
    "authors": "Ugga, Franca, Scaravilli et al., 2023",
    "source": "https://doi.org/10.1007/s00234-023-03120-1",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/import-rathke-0.jpg",
        "label": "A · T2 сагиттально",
        "note": "Внутрикистозный узел.",
        "seq": "t2",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/import-rathke-1.jpg",
        "label": "B · T2 коронально",
        "note": "Низкий сигнал узла по отношению к жидкости.",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro-expansion/import-rathke-2.jpg",
        "label": "C · T1 после контраста, коронально",
        "note": "Узел не усиливается; железа и воронка видны отдельно.",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "sellar/completion-apoplexy-acute": {
    "title": "Апоплексия макроаденомы · острый / ранний подострый пример",
    "page": "sellar",
    "id": "completion-apoplexy-acute",
    "condition": "apoplexy",
    "phase": "",
    "note": "В источнике: острая головная боль, мидриаз и зрительные нарушения. Сопоставьте нативную T1, T2 и усиление; оцените хиазму и кавернозные синусы.",
    "authors": "Boellis Alessandro, di Napoli Alberto, Romano Andrea et al. · 2014",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4263799/",
    "license": "CC BY · версия в статье не указана",
    "licenseURL": "",
    "panels": [
      {
        "index": 4,
        "file": "neuro-completion/apoplexy-acute-4.jpg",
        "label": "T2 · коронально",
        "note": "",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 1,
        "file": "neuro-completion/apoplexy-acute-1.jpg",
        "label": "T1 до контраста · коронально",
        "note": "",
        "seq": "t1pre",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro-completion/apoplexy-acute-2.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 5,
        "file": "neuro-completion/apoplexy-acute-5.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "sellar/completion-apoplexy-subacute": {
    "title": "Апоплексия · подострое кровоизлияние и компрессия зрительных путей",
    "page": "sellar",
    "id": "completion-apoplexy-subacute",
    "condition": "apoplexy",
    "phase": "",
    "note": "Высокий нативный T1-сигнал крови сопоставьте с постконтрастной серией: яркость сама по себе не означает усиление.",
    "authors": "Boellis Alessandro, di Napoli Alberto, Romano Andrea et al. · 2014",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4263799/",
    "license": "CC BY · версия в статье не указана",
    "licenseURL": "",
    "panels": [
      {
        "index": 1,
        "file": "neuro-completion/apoplexy-subacute-1.jpg",
        "label": "T1 до контраста · коронально",
        "note": "",
        "seq": "t1pre",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro-completion/apoplexy-subacute-2.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 0,
        "file": "neuro-completion/apoplexy-subacute-0.jpg",
        "label": "T2 · коронально",
        "note": "",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 3,
        "file": "neuro-completion/apoplexy-subacute-3.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 4,
        "file": "neuro-completion/apoplexy-subacute-4.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 5,
        "file": "neuro-completion/apoplexy-subacute-5.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "meningioma/PMC3948902-Fig10": {
    "title": "Менингиома мостомозжечкового угла",
    "page": "meningioma",
    "id": "PMC3948902-Fig10",
    "condition": "Менингиома мостомозжечкового угла",
    "phase": "Гистология: WHO grade 1",
    "note": "Широкое дуральное основание без внутриканального распространения в этом примере.",
    "authors": "PMC3948902",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3948902/",
    "license": "© The Author(s) 2014Open Access This article is distributed under the terms of the Creative Commons Attribution License which permits any use, distribution, and reproduction in any medium, provided the original author(s) and the source are credited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC3948902-Fig10-0.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "Широкое дуральное основание без внутриканального распространения в этом примере.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-infections/completion-meningitis": {
    "title": "Асептический менингоэнцефалит · нативная и постконтрастная FLAIR",
    "page": "brain-infections",
    "id": "completion-meningitis",
    "condition": "meningitis",
    "phase": "",
    "note": "Сравните нативную и постконтрастную FLAIR: бороздное усиление заметнее на FLAIR, чем на T1 после контраста.",
    "authors": "Wolf Marc E, Eisele Philipp, Schweizer Yvonne et al. · 2016",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4748806/",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-completion/meningitis-post.jpg",
        "label": "FLAIR после контраста · аксиально",
        "note": "",
        "seq": "flairpost",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro-completion/meningitis-native.jpg",
        "label": "FLAIR до контраста · аксиально",
        "note": "",
        "seq": "flairpre",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-completion/meningitis-t1.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-metastases/met-7-11": {
    "title": "Лептоменингеальное усиление; злокачественные клетки в ликворе подтвердили диагноз.",
    "page": "brain-metastases",
    "id": "met-7-11",
    "condition": "lepto",
    "phase": "До лечения · серия опубликованного случая",
    "note": "Лептоменингеальное усиление; злокачественные клетки в ликворе подтвердили диагноз.",
    "authors": "Fink et al.",
    "source": "https://doi.org/10.4103/2152-7806.111298",
    "license": "CC BY-NC-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/met-7-11.png",
        "label": "COR T1 +C",
        "note": "Лептоменингеальное усиление; злокачественные клетки в ликворе подтвердили диагноз.",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "meningioma/PMC3948902-Fig6": {
    "title": "Менингиома en plaque",
    "page": "meningioma",
    "id": "PMC3948902-Fig6",
    "condition": "Менингиома en plaque",
    "phase": "Гистология: менингиома; grade не указан",
    "note": "Утолщение твёрдой оболочки крыла клиновидной кости, гиперостоз и экстракраниальный компонент.",
    "authors": "PMC3948902",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3948902/",
    "license": "© The Author(s) 2014Open Access This article is distributed under the terms of the Creative Commons Attribution License which permits any use, distribution, and reproduction in any medium, provided the original author(s) and the source are credited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC3948902-Fig6-0.jpg",
        "label": "T1 после контраста · коронально",
        "note": "Утолщение твёрдой оболочки крыла клиновидной кости, гиперостоз и экстракраниальный компонент.",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "meningioma/PMC3948902-Fig20": {
    "title": "Имитатор: дуральный метастаз",
    "page": "meningioma",
    "id": "PMC3948902-Fig20",
    "condition": "Имитатор: дуральный метастаз",
    "phase": "Гистология: аденокарцинома молочной железы",
    "note": "Дуральное образование с отёком имитирует менингиому.",
    "authors": "PMC3948902",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3948902/",
    "license": "© The Author(s) 2014Open Access This article is distributed under the terms of the Creative Commons Attribution License which permits any use, distribution, and reproduction in any medium, provided the original author(s) and the source are credited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC3948902-Fig20-0.jpg",
        "label": "T1 после контраста · коронально",
        "note": "Дуральное образование с отёком имитирует менингиому.",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "cns-lymphoma/exp34-import-dural-lymphoma": {
    "title": "Многоочаговая дуральная лимфома",
    "page": "cns-lymphoma",
    "id": "exp34-import-dural-lymphoma",
    "condition": "dural",
    "phase": "",
    "note": "В данном случае утолщение ТМО сочетается с узлами и низким ADC. Подтип лимфомы по МРТ не определяется.",
    "authors": "Lyndon, Lansley, Evanson & Krishnan,2019",
    "source": "https://doi.org/10.1186/s13244-019-0697-7",
    "license": "CC BY4.0 · показаны отдельные панели исходной фигуры; оригинал без перекодирования",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-expansion/import-dural-lymphoma-1.jpg",
        "label": "b · T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro-expansion/import-dural-lymphoma-0.jpg",
        "label": "a · T1 до контраста · аксиально",
        "note": "",
        "seq": "t1pre",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/import-dural-lymphoma-2.jpg",
        "label": "c · T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "neuro-expansion/import-dural-lymphoma-3.jpg",
        "label": "d · ADC · аксиально",
        "note": "",
        "seq": "adc",
        "plane": "ax"
      }
    ]
  },
  "brain-trauma/subdural-mr312": {
    "title": "Теменная субдуральная гематома на МРТ",
    "page": "brain-trauma",
    "id": "subdural-mr312",
    "condition": "sdh",
    "phase": "Педиатрический пример",
    "note": "Слева видна серповидная субдуральная коллекция. Снаружи от черепа отдельно видна гематома мягких тканей.",
    "authors": "Popescu и соавт. · рис. 6",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11193985/#f0006",
    "license": "CC BY-NC 3.0 · панели выделены из оригинала",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "trauma312/JMDH-17-2921-g0006-1.png",
        "label": "A · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "trauma312/JMDH-17-2921-g0006-2.png",
        "label": "B · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "trauma312/JMDH-17-2921-g0006-3.png",
        "label": "C · T2",
        "note": "",
        "seq": "t2",
        "plane": "unknown"
      }
    ]
  },
  "brain-trauma/epidural-mr312": {
    "title": "Эпидуральная гематома на МРТ",
    "page": "brain-trauma",
    "id": "epidural-mr312",
    "condition": "edh",
    "phase": "",
    "note": "Справа височно-теменная двояковыпуклая коллекция. На T2 между ней и мозгом видна тонкая гипоинтенсивная твёрдая оболочка.",
    "authors": "Popescu и соавт. · рис. 5",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11193985/#f0005",
    "license": "CC BY-NC 3.0 · панели выделены из оригинала",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "trauma312/JMDH-17-2921-g0005-1.png",
        "label": "A · T2, коллекция",
        "note": "",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "trauma312/JMDH-17-2921-g0005-2.png",
        "label": "B · T2, твёрдая оболочка",
        "note": "",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "trauma312/JMDH-17-2921-g0005-3.png",
        "label": "C · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "brain-infections/completion-empyema": {
    "title": "Субдуральная эмпиема при синусите · исходно и при рецидиве",
    "page": "brain-infections",
    "id": "completion-empyema",
    "condition": "empyema",
    "phase": "",
    "note": "Исходно тонкое парафальцинное скопление слева и фронтальный синусит; позднее — крупное рецидивное внеаксиальное скопление.",
    "authors": "Muacevic Alexander, Adler John R, Eça Rosário et al. · 2024",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10904082/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-completion/empyema-initial-0.jpg",
        "label": "T1 до контраста · аксиально",
        "note": "",
        "seq": "t1pre",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-completion/empyema-initial-1.jpg",
        "label": "FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-completion/empyema-recurrent.jpg",
        "label": "T1 с подавлением жира после контраста · рецидив через три недели после краниэктомии",
        "note": "",
        "seq": "t1postfs",
        "plane": "unknown"
      }
    ]
  },
  "nvc310/v-indentation": {
    "title": "V нерв · вдавление на трёх реконструкциях",
    "page": "nvc310",
    "id": "v-indentation",
    "condition": "v-compression",
    "phase": "",
    "note": "Три изображения одного пациента. Авторы присвоили по 2 балла в каждой плоскости: сумма 6, итоговая степень II по их методике.",
    "authors": "Hao YB, Zhang WJ, Chen MJ et al., 2020",
    "source": "https://link.springer.com/article/10.1007/s10072-020-04419-0",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "nvc310/hao-1.png",
        "label": "a · MRTA · авторская оценка 2 балла в этой плоскости",
        "note": "",
        "seq": "mrta",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "nvc310/hao-2.png",
        "label": "b · MRTA · авторская оценка 2 балла в этой плоскости",
        "note": "",
        "seq": "mrta",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "nvc310/hao-3.png",
        "label": "c · MRTA · авторская оценка 2 балла в этой плоскости",
        "note": "",
        "seq": "mrta",
        "plane": "unknown"
      }
    ]
  },
  "nvc310/vii-contact": {
    "title": "VII нерв · контакт с AICA",
    "page": "nvc310",
    "id": "vii-contact",
    "condition": "vii-contact",
    "phase": "",
    "note": "Панели a–c исходной фигуры: контакт без представленной авторами деформации.",
    "authors": "Li B, Luo C, Jin Y et al., 2024",
    "source": "https://doi.org/10.1002/brb3.3438",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "nvc310/li4-a.png",
        "label": "a · 3D FIESTA-C · AX: AICA касается VII нерва",
        "note": "",
        "seq": "fiesta",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "nvc310/li4-b.png",
        "label": "b · 3D FIESTA-C · косая COR: контакт AICA и VII",
        "note": "",
        "seq": "fiesta",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "nvc310/li4-c.png",
        "label": "c · 3D FIESTA-C · косая SAG: контакт с передней поверхностью VII",
        "note": "",
        "seq": "fiesta",
        "plane": "sag"
      }
    ]
  },
  "nvc310/vii-deformity": {
    "title": "VII нерв · деформация позвоночной артерией",
    "page": "nvc310",
    "id": "vii-deformity",
    "condition": "vii-deformity",
    "phase": "",
    "note": "Панели d–f: авторы указывают деформацию VII нерва позвоночной артерией.",
    "authors": "Li B, Luo C, Jin Y et al., 2024",
    "source": "https://doi.org/10.1002/brb3.3438",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "nvc310/li4-d.png",
        "label": "d · 3D FIESTA-C · AX: VA деформирует VII нерв",
        "note": "",
        "seq": "fiesta",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "nvc310/li4-e.png",
        "label": "e · 3D FIESTA-C · косая COR: смещение VII нерва",
        "note": "",
        "seq": "fiesta",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "nvc310/li4-f.png",
        "label": "f · 3D FIESTA-C · косая SAG: деформация снизу",
        "note": "",
        "seq": "fiesta",
        "plane": "sag"
      }
    ]
  },
  "pilocytic/pa-optic": {
    "title": "Пилоцитарная астроцитома зрительного нерва · NF1",
    "page": "pilocytic",
    "id": "pa-optic",
    "condition": "optic",
    "phase": "",
    "note": "",
    "authors": "Chourmouzi Danai, Papadopoulou Elissabet, Konstantinidis Manolis et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4035491/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro304/pa-optic-2.jpg",
        "label": "C · аксиальная T1 после контраста",
        "note": "Усиление заднего экстраконального компонента.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro304/pa-optic-0.jpg",
        "label": "A · аксиальная T2",
        "note": "Утолщение и извитость правого зрительного нерва; NF1 — нейрофиброматоз 1-го типа по клиническим данным источника.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro304/pa-optic-1.jpg",
        "label": "B · корональная STIR — инверсия-восстановление с коротким TI",
        "note": "Сравнить увеличенный правый нерв с левым.",
        "seq": "stir",
        "plane": "cor"
      },
      {
        "index": 3,
        "file": "neuro304/pa-optic-3.jpg",
        "label": "D · сагиттальная T1 после контраста",
        "note": "Оценить распространение к зрительному каналу и хиазме. Это детский пример; не переносить его частоты на взрослых.",
        "seq": "t1post",
        "plane": "sag"
      }
    ]
  },
  "demyelination/chiasm": {
    "title": "Задний оптический паттерн",
    "page": "demyelination",
    "id": "chiasm",
    "condition": "nmosd",
    "phase": "",
    "note": "Поражение задних отделов зрительного пути и хиазмы.",
    "authors": "Carnero Contentti et al., 2024",
    "source": "https://doi.org/10.3389/fimmu.2024.1515481",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "demy286/chiasm.png",
        "label": "AX FLAIR",
        "note": "Поражение задних отделов зрительного пути и хиазмы.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "demyelination/ms-cortical": {
    "title": "Кортикальный височный очаг",
    "page": "demyelination",
    "id": "ms-cortical",
    "condition": "ms",
    "phase": "",
    "note": "Кортикальное поражение в опубликованном примере РС.",
    "authors": "Carnero Contentti et al., 2024",
    "source": "https://doi.org/10.3389/fimmu.2024.1515481",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "demy286/ms-cortical.png",
        "label": "COR T2",
        "note": "Кортикальное поражение в опубликованном примере РС.",
        "seq": "t2",
        "plane": "cor"
      }
    ]
  },
  "brain-clinical299/cjd-real": {
    "title": "БКЯ · нарастание корковых изменений за два дня",
    "page": "brain-clinical299",
    "id": "cjd-real",
    "condition": "cjd",
    "phase": "",
    "note": "",
    "authors": "Muacevic Alexander, Adler John R, Pan Tengwei et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11259518/",
    "license": "https://creativecommons.org/licenses/by/4.0/ This is an open access article distributed under the terms of the Creative Commons Attribution License CC-BY 4.0., which permits unrestricted use, distribution, and reproduction in any medium, provided the original author and source are credited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 5,
        "file": "neuro299/cjd-real-5.jpg",
        "label": "F · DWI · через два дня",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro299/cjd-real-3.jpg",
        "label": "D · DWI · через два дня",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 4,
        "file": "neuro299/cjd-real-4.jpg",
        "label": "E · DWI · через два дня",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro299/cjd-real-0.jpg",
        "label": "A · DWI · исходно",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro299/cjd-real-1.jpg",
        "label": "B · DWI · исходно",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro299/cjd-real-2.jpg",
        "label": "C · DWI · исходно",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      }
    ]
  },
  "stroke/exp34-subacute-infarct": {
    "title": "Подострый инфаркт · усиление коры и постконтрастная FLAIR",
    "page": "stroke",
    "id": "exp34-subacute-infarct",
    "condition": "ischemia",
    "phase": "",
    "note": "По публикации симптомы примерно десять суток; показан реперфузионный оболочечный маркер HARM.",
    "authors": "Lee Ji Young, Lee Kyung Mi, Kim Hyug-Gi et al. · 2021",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8625489/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 3,
        "file": "neuro-expansion/subacute-infarct-3.jpg",
        "label": "FLAIR после контраста · аксиально",
        "note": "",
        "seq": "flairpost",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro-expansion/subacute-infarct-0.jpg",
        "label": "DWI · аксиально",
        "note": "",
        "seq": "dwi",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/subacute-infarct-1.jpg",
        "label": "FLAIR до контраста · аксиально",
        "note": "",
        "seq": "flairpre",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/subacute-infarct-2.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-trauma/contusion-swi312": {
    "title": "Геморрагический ушиб правой височной доли",
    "page": "brain-trauma",
    "id": "contusion-swi312",
    "condition": "contusion",
    "phase": "МРТ через 18 часов после поступления",
    "note": "Передневисочный кортикальный очаг виден на SWI и FLAIR.",
    "authors": "Popescu и соавт. · рис. 2",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11193985/#f0002",
    "license": "CC BY-NC 3.0 · панели выделены из оригинала",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/3.0/",
    "panels": [
      {
        "index": 1,
        "file": "trauma312/JMDH-17-2921-g0002-2.png",
        "label": "B · SWI",
        "note": "",
        "seq": "swi",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "trauma312/JMDH-17-2921-g0002-1.png",
        "label": "A · SWI",
        "note": "",
        "seq": "swi",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "trauma312/JMDH-17-2921-g0002-3.png",
        "label": "C · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "brain-oncology247/exp34-import-pxa": {
    "title": "PXA · солидно-кистозное образование",
    "page": "brain-oncology247",
    "id": "exp34-import-pxa",
    "condition": "pxa",
    "phase": "",
    "note": "Корональная T1 после контраста: усиливающаяся ткань и кистозные компоненты. Иллюстрация морфологии, не доказательство степени или молекулярного типа.",
    "authors": "Shaikh et al.,2019 · Figure2",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6880293/",
    "license": "CC BY-NC-ND4.0 · исходная одиночная фигура воспроизведена целиком без изменений",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-nd/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/import-pxa-0.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "vascular-malformations/exp34-cortical-cavernoma": {
    "title": "Кавернозная мальформация правого крючка",
    "page": "vascular-malformations",
    "id": "exp34-cortical-cavernoma",
    "condition": "cavernoma",
    "phase": "",
    "note": "Гетерогенный сигнал, тёмный ободок и blooming в мезиально-височной локализации.",
    "authors": "Lozano Richard J., Dixe de Oliveira Santo Irene, Kenny-Howel Carys et al. · 2026",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12811103/",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "panels": [
      {
        "index": 3,
        "file": "neuro-expansion/cortical-cavernoma-3.jpg",
        "label": "SWI · аксиально",
        "note": "",
        "seq": "swi",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro-expansion/cortical-cavernoma-0.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/cortical-cavernoma-1.jpg",
        "label": "T1 · аксиально",
        "note": "",
        "seq": "t1unknown",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/cortical-cavernoma-2.jpg",
        "label": "FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "brain-infections/hsv-late": {
    "title": "После HSV: поздняя деструкция",
    "page": "brain-infections",
    "id": "hsv-late",
    "condition": "hsv",
    "phase": "Поздний контроль",
    "note": "Поздние кистозные изменения и утрата объёма в ранее поражённой височной области.",
    "authors": "Dorcet et al., 2020",
    "source": "https://doi.org/10.3389/fneur.2020.00038",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "infect287/hsv-late.png",
        "label": "AX FLAIR",
        "note": "Поздние кистозные изменения и утрата объёма в ранее поражённой височной области.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "atrophy/mta-asym1": {
    "title": "MTA 2 справа / 3 слева",
    "page": "atrophy",
    "id": "mta-asym1",
    "condition": "mta",
    "phase": "MTA R/L 2/3",
    "note": "Хориоидальная щель, височный рог и высота гиппокампа; баллы по подписи источника.",
    "authors": "Pizzini et al., 2022",
    "source": "https://doi.org/10.1007/s11547-022-01534-0",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/mta-asym1.png",
        "label": "COR T1",
        "note": "Хориоидальная щель, височный рог и высота гиппокампа; баллы по подписи источника.",
        "seq": "t1unknown",
        "plane": "cor"
      }
    ]
  },
  "brain-cysts/exp34-pvs": {
    "title": "Расширенное периваскулярное пространство · передняя височная область",
    "page": "brain-cysts",
    "id": "exp34-pvs",
    "condition": "pvs",
    "phase": "",
    "note": "По публикации — стабильность три года; показаны ликворные полости и окружающие изменения.",
    "authors": "Agarwal Amit, Vibhute Prasanna · 2024",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10927052/",
    "license": "Условия открытого доступа исходной публикации",
    "licenseURL": "",
    "panels": [
      {
        "index": 5,
        "file": "neuro-expansion/pvs-5.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro-expansion/pvs-0.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/pvs-1.jpg",
        "label": "T2 · коронально",
        "note": "",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro-expansion/pvs-2.jpg",
        "label": "T2 · сагиттально",
        "note": "",
        "seq": "t2",
        "plane": "sag"
      },
      {
        "index": 3,
        "file": "neuro-expansion/pvs-3.jpg",
        "label": "FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      },
      {
        "index": 4,
        "file": "neuro-expansion/pvs-4.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "diffuse-gliomas/PMC10411771-f1": {
    "title": "Астроцитома IDH-mutant · динамика grade 2 → grade 4",
    "page": "diffuse-gliomas",
    "id": "PMC10411771-f1",
    "condition": "Астроцитома IDH-mutant · динамика grade 2 → grade 4",
    "phase": "2010: grade 2; 2021: grade 4 подтверждён повторной операцией",
    "note": "Исходный T2/FLAIR mismatch; спустя 11 лет усиление и повышенный rCBV.",
    "authors": "PMC10411771",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10411771/",
    "license": "This is an Open Access article distributed under the terms of the\nCreative Commons Attribution License, which permits unrestricted use,\ndistribution, and reproduction in any medium, provided the original work is\nproperly cited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 1,
        "file": "neuro291/PMC10411771-f1-1.jpg",
        "label": "B · FLAIR · 2010",
        "note": "Исходный T2/FLAIR mismatch; спустя 11 лет усиление и повышенный rCBV.",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro291/PMC10411771-f1-0.jpg",
        "label": "A · T2 · 2010",
        "note": "Исходный T2/FLAIR mismatch; спустя 11 лет усиление и повышенный rCBV.",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro291/PMC10411771-f1-2.jpg",
        "label": "C · T1 после контраста · 2021",
        "note": "Исходный T2/FLAIR mismatch; спустя 11 лет усиление и повышенный rCBV.",
        "seq": "t1post",
        "plane": "unknown"
      }
    ]
  },
  "diffuse-gliomas/PMC10411771-f2": {
    "title": "Олигодендроглиома · IDH-mutant / 1p19q-codeleted",
    "page": "diffuse-gliomas",
    "id": "PMC10411771-f2",
    "condition": "Олигодендроглиома · IDH-mutant / 1p19q-codeleted",
    "phase": "Интегрированный диагноз источника: grade 2",
    "note": "Небольшое усиление и высокий rCBV при подтверждённой олигодендроглиоме grade 2.",
    "authors": "PMC10411771",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10411771/",
    "license": "This is an Open Access article distributed under the terms of the\nCreative Commons Attribution License, which permits unrestricted use,\ndistribution, and reproduction in any medium, provided the original work is\nproperly cited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC10411771-f2-0.jpg",
        "label": "B · T1 после контраста",
        "note": "Небольшое усиление и высокий rCBV при подтверждённой олигодендроглиоме grade 2.",
        "seq": "t1post",
        "plane": "unknown"
      }
    ]
  },
  "glioma-followup/completion-postop-ischemia": {
    "title": "После операции · краевая ишемия с усилением",
    "page": "glioma-followup",
    "id": "completion-postop-ischemia",
    "condition": "baseline",
    "phase": "",
    "note": "После фронтальной резекции: сопоставьте усиливающуюся ткань с периоперационным DWI/ADC.",
    "authors": "Isaac Mina F. G. · 2026",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13589733/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-completion/glioma-postop-3.jpg",
        "label": "DWI · край резекционной полости",
        "note": "",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro-completion/glioma-postop-4.jpg",
        "label": "ADC · подтверждение низкого сигнала",
        "note": "",
        "seq": "adc",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro-completion/glioma-postop-5.jpg",
        "label": "T1 после контраста · усиление края",
        "note": "",
        "seq": "t1post",
        "plane": "unknown"
      }
    ]
  },
  "glioma-followup/completion-radiation-necrosis": {
    "title": "Лучевой некроз после лечения глиомы · 26 месяцев",
    "page": "glioma-followup",
    "id": "completion-radiation-necrosis",
    "condition": "necrosis",
    "phase": "",
    "note": "Новые усиливающиеся очаги в поле облучения с отёком и низкой перфузией; авторы расценивают изменения как лучевой некроз.",
    "authors": "Sanghvi Darshana · 2015",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4419419/",
    "license": "CC BY-NC-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-completion/glioma-rn-6.jpg",
        "label": "T2 · позднее наблюдение",
        "note": "",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro-completion/glioma-rn-7.jpg",
        "label": "T1 после контраста · новые очаги",
        "note": "",
        "seq": "t1post",
        "plane": "unknown"
      }
    ]
  },
  "stroke/ischemia-2": {
    "title": "Водораздельный инфаркт · AX DWI",
    "page": "stroke",
    "id": "ischemia-2",
    "condition": "ischemia",
    "phase": "1-й день · по публикации",
    "note": "Острый левый лобно-теменной водораздельный инфаркт; DWI/ADC подтверждают ограничение диффузии.",
    "authors": "Lu et al., 2026",
    "source": "https://doi.org/10.1097/MD.0000000000048436",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro289/ischemia-2.png",
        "label": "AX DWI",
        "note": "Острый левый лобно-теменной водораздельный инфаркт; DWI/ADC подтверждают ограничение диффузии.",
        "seq": "dwi",
        "plane": "ax"
      }
    ]
  },
  "brain-infections/abscess-adc": {
    "title": "Пиогенный абсцесс: ADC",
    "page": "brain-infections",
    "id": "abscess-adc",
    "condition": "abscess",
    "phase": "До лечения",
    "note": "Низкий ADC в содержимом полости соответствует DWI-гиперинтенсивности.",
    "authors": "Zhang et al., 2023",
    "source": "https://doi.org/10.3389/fnins.2023.1248493",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "infect287/abscess-adc.png",
        "label": "AX ADC",
        "note": "Низкий ADC в содержимом полости соответствует DWI-гиперинтенсивности.",
        "seq": "adc",
        "plane": "ax"
      }
    ]
  },
  "demyelination/completion-balo": {
    "title": "Бало-подобный очаг при РС · исходно и через три месяца",
    "page": "demyelination",
    "id": "completion-balo",
    "condition": "balo",
    "phase": "",
    "note": "Концентрическая слоистость лучше видна при сопоставлении PD/T2, FLAIR и постконтрастной T1. В источнике — пациент с рецидивирующим РС.",
    "authors": "Kania Karolina, Ambrosius Wojciech, Kozubski Wojciech et al. · 2022",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9168072/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-completion/balo-1.jpg",
        "label": "FLAIR · исходно",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro-completion/balo-0.jpg",
        "label": "PD/T2 · исходно",
        "note": "",
        "seq": "pdt2",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro-completion/balo-2.jpg",
        "label": "T1 после контраста · исходно",
        "note": "",
        "seq": "t1post",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro-completion/balo-3.jpg",
        "label": "FLAIR · через три месяца",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 4,
        "file": "neuro-completion/balo-4.jpg",
        "label": "T1 после контраста · через три месяца",
        "note": "",
        "seq": "t1post",
        "plane": "unknown"
      }
    ]
  },
  "demyelination/completion-adem": {
    "title": "ОДЭМ · ребёнок шести лет",
    "page": "demyelination",
    "id": "completion-adem",
    "condition": "adem",
    "phase": "",
    "note": "Клинический диагноз по публикации. Показаны субкортикальные изменения в разных плоскостях.",
    "authors": "Muacevic Alexander, Adler John R, Vempati Roopeessh et al. · 2023",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10436026/",
    "license": "CC BY 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by/3.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-completion/adem-t2-0.jpg",
        "label": "T2 · коронально",
        "note": "",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro-completion/adem-t2-1.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "brain-cysts/porencephaly": {
    "title": "Порэнцефалическая полость · AX T2",
    "page": "brain-cysts",
    "id": "porencephaly",
    "condition": "porencephaly",
    "phase": "Опубликованный клинический пример",
    "note": "Ликвороподобная затылочная полость слева сообщается с желудочком.",
    "authors": "Pereira et al., 2021",
    "source": "https://doi.org/10.1590/0100-3984.2019.0144",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro289/porencephaly.png",
        "label": "AX T2",
        "note": "Ликвороподобная затылочная полость слева сообщается с желудочком.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "stroke/acute-4": {
    "title": "Острая гематома · AX SWI",
    "page": "stroke",
    "id": "acute-4",
    "condition": "blood-acute",
    "phase": "2-е сутки от симптомов",
    "note": "Гематома базальных ганглиев справа. Выраженная потеря SWI-сигнала.",
    "authors": "Weerink et al., 2023",
    "source": "https://doi.org/10.1259/bjr.20220304",
    "license": "CC BY-NC 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro289/acute-4.png",
        "label": "AX SWI",
        "note": "Гематома базальных ганглиев справа. Выраженная потеря SWI-сигнала.",
        "seq": "swi",
        "plane": "ax"
      }
    ]
  },
  "brain-infections/toxo-t2": {
    "title": "Токсоплазмоз: множественные очаги",
    "page": "brain-infections",
    "id": "toxo-t2",
    "condition": "toxo",
    "phase": "Подтверждённый случай при ВИЧ",
    "note": "Множественные очаги с отёком, включая базальные ядра.",
    "authors": "Talybov et al., 2026",
    "source": "https://doi.org/10.3389/fmed.2026.1779221",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "infect287/toxo-t2.png",
        "label": "AX T2",
        "note": "Множественные очаги с отёком, включая базальные ядра.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "brain-clinical299/msa-real": {
    "title": "MSA-P · изменения скорлупы",
    "page": "brain-clinical299",
    "id": "msa-real",
    "condition": "parkinson",
    "phase": "",
    "note": "",
    "authors": "Muacevic Alexander, Adler John R, Dash Santosh Kumar et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11425152/",
    "license": "https://creativecommons.org/licenses/by/4.0/ This is an open access article distributed under the terms of the Creative Commons Attribution License CC-BY 4.0., which permits unrestricted use, distribution, and reproduction in any medium, provided the original author and source are credited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro299/msa-real-0.jpg",
        "label": "Слева · T2 · скорлупа",
        "note": "",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro299/msa-real-1.jpg",
        "label": "Справа · FLAIR · скорлупа",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "venous-aneurysm-sah/pattern-7-1": {
    "title": "Геморрагическая трансформация венозного инфаркта в хвостатом ядре и таламусе слева.",
    "page": "venous-aneurysm-sah",
    "id": "pattern-7-1",
    "condition": "deep",
    "phase": "Клинический пример · по публикации",
    "note": "Геморрагическая трансформация венозного инфаркта в хвостатом ядре и таламусе слева.",
    "authors": "Oliveira et al.",
    "source": "https://doi.org/10.1590/0100-3984.2021.0019",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/pattern-7-1.png",
        "label": "AX SWI",
        "note": "Геморрагическая трансформация венозного инфаркта в хвостатом ядре и таламусе слева.",
        "seq": "swi",
        "plane": "ax"
      }
    ]
  },
  "brain-midline329/exp34-hypothalamic-glioma": {
    "title": "Глиальная опухоль гипоталамической области",
    "page": "brain-midline329",
    "id": "exp34-hypothalamic-glioma",
    "condition": "optic-glioma",
    "phase": "",
    "note": "Показаны гипоталамический центр и небольшой усиливающийся участок.",
    "authors": "Ugga Lorenzo, Franca Raduan Ahmed, Scaravilli Alessandra et al. · 2023",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10033642/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/hypothalamic-glioma-0.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/hypothalamic-glioma-1.jpg",
        "label": "T2 · коронально",
        "note": "",
        "seq": "t2",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "neuro-expansion/hypothalamic-glioma-2.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "demyelination/hypothalamus": {
    "title": "Гипоталамический паттерн",
    "page": "demyelination",
    "id": "hypothalamus",
    "condition": "nmosd",
    "phase": "",
    "note": "Гипоталамическое и периепендимальное распределение.",
    "authors": "Carnero Contentti et al., 2024",
    "source": "https://doi.org/10.3389/fimmu.2024.1515481",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "demy286/hypothalamus.png",
        "label": "AX FLAIR",
        "note": "Гипоталамическое и периепендимальное распределение.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "brain-trauma/tai-stem312": {
    "title": "Аксональное повреждение · ствол мозга",
    "page": "brain-trauma",
    "id": "tai-stem312",
    "condition": "tai",
    "phase": "Педиатрический пример",
    "note": "Геморрагические очаги в среднем мозге и мосту. На FLAIR вокруг одного из очагов виден отёк.",
    "authors": "Popescu и соавт. · рис. 4",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11193985/#f0004",
    "license": "CC BY-NC 3.0 · панели выделены из оригинала",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/3.0/",
    "panels": [
      {
        "index": 3,
        "file": "trauma312/JMDH-17-2921-g0004-4.png",
        "label": "D · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "trauma312/JMDH-17-2921-g0004-3.png",
        "label": "C · SWI",
        "note": "",
        "seq": "swi",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "trauma312/JMDH-17-2921-g0004-1.png",
        "label": "A · SWI",
        "note": "",
        "seq": "swi",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "trauma312/JMDH-17-2921-g0004-2.png",
        "label": "B · SWI",
        "note": "",
        "seq": "swi",
        "plane": "unknown"
      },
      {
        "index": 4,
        "file": "trauma312/JMDH-17-2921-g0004-5.png",
        "label": "E · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 5,
        "file": "trauma312/JMDH-17-2921-g0004-6.png",
        "label": "F · FLAIR",
        "note": "",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "brain-trauma/PMC7192808-F9": {
    "title": "Вторичное повреждение ножки мозга · феномен Кернохана",
    "page": "brain-trauma",
    "id": "PMC7192808-F9",
    "condition": "herniation",
    "phase": "После экстренного удаления эпидуральной гематомы",
    "note": "Очаг в правой ножке мозга после дислокации.",
    "authors": "PMC7192808",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7192808/",
    "license": "Copyright © 2020 Korean Neurotraumatology SocietyThis is an Open Access article distributed under the terms of the Creative Commons Attribution Non-Commercial License (https://creativecommons.org/licenses/by-nc/4.0/) which permits unrestricted non-commercial use, distribution, and reproduction in any medium, provided the original work is properly cited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC7192808-F9-0.jpg",
        "label": "C · T2",
        "note": "Очаг в правой ножке мозга после дислокации.",
        "seq": "t2",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro291/PMC7192808-F9-1.jpg",
        "label": "D · FLAIR",
        "note": "Очаг в правой ножке мозга после дислокации.",
        "seq": "flair",
        "plane": "unknown"
      }
    ]
  },
  "diffuse-gliomas/pediatric-dmg": {
    "title": "Диффузная срединная глиома: мало усиления",
    "page": "diffuse-gliomas",
    "id": "pediatric-dmg",
    "condition": "Диффузные глиомы",
    "phase": "",
    "note": "В опубликованном случае H3 K27-altered глиомы — экспансивное инфильтративное поражение моста с минимальным усилением и без выраженной рестрикции.",
    "authors": "Jaju, Yeom & Ryan, 2022",
    "source": "https://doi.org/10.3390/diagnostics12040961",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro306-panels/pediatric-006a-0.jpg",
        "label": "A · AX T2",
        "note": "В опубликованном случае H3 K27-altered глиомы — экспансивное инфильтративное поражение моста с минимальным усилением и без выраженной рестрикции.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro306-panels/pediatric-006a-1.jpg",
        "label": "B · AX T1 после Gd",
        "note": "В опубликованном случае H3 K27-altered глиомы — экспансивное инфильтративное поражение моста с минимальным усилением и без выраженной рестрикции.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro306-panels/pediatric-006b-0.jpg",
        "label": "C · DWI",
        "note": "В опубликованном случае H3 K27-altered глиомы — экспансивное инфильтративное поражение моста с минимальным усилением и без выраженной рестрикции.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro306-panels/pediatric-006b-1.jpg",
        "label": "D · ADC",
        "note": "В опубликованном случае H3 K27-altered глиомы — экспансивное инфильтративное поражение моста с минимальным усилением и без выраженной рестрикции.",
        "seq": "adc",
        "plane": "unknown"
      }
    ]
  },
  "vascular-malformations/tel-dva-0": {
    "title": "Телеангиэктазия и понтинная ВАР",
    "page": "vascular-malformations",
    "id": "tel-dva-0",
    "condition": "combined",
    "phase": "Клинический пример · по публикации",
    "note": "Фокальное усиление телеангиэктазии рядом с линейно усиливающимся коллектором ВАР.",
    "authors": "Nicolosi et al.",
    "source": "https://doi.org/10.1186/s13244-026-02209-4",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/tel-dva-0.png",
        "label": "AX T1 +C",
        "note": "Фокальное усиление телеангиэктазии рядом с линейно усиливающимся коллектором ВАР.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-oncology247/pediatric-medullo": {
    "title": "Медуллобластома: диффузия, усиление и дополнительные методы",
    "page": "brain-oncology247",
    "id": "pediatric-medullo",
    "condition": "medulloblastoma",
    "phase": "",
    "note": "В исходном случае 7-летнего ребёнка — срединная опухоль ЗЧЯ с рестрикцией солидной ткани; отдельно показаны перфузия и MRS.",
    "authors": "Jaju, Yeom & Ryan, 2022",
    "source": "https://doi.org/10.3390/diagnostics12040961",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro306-panels/pediatric-001a-0.jpg",
        "label": "A · AX T2",
        "note": "В исходном случае 7-летнего ребёнка — срединная опухоль ЗЧЯ с рестрикцией солидной ткани; отдельно показаны перфузия и MRS.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro306-panels/pediatric-001a-1.jpg",
        "label": "B · SAG T1 после Gd",
        "note": "В исходном случае 7-летнего ребёнка — срединная опухоль ЗЧЯ с рестрикцией солидной ткани; отдельно показаны перфузия и MRS.",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 2,
        "file": "neuro306-panels/pediatric-001a-2.jpg",
        "label": "C · DWI",
        "note": "В исходном случае 7-летнего ребёнка — срединная опухоль ЗЧЯ с рестрикцией солидной ткани; отдельно показаны перфузия и MRS.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro306-panels/pediatric-001a-3.jpg",
        "label": "D · ADC",
        "note": "В исходном случае 7-летнего ребёнка — срединная опухоль ЗЧЯ с рестрикцией солидной ткани; отдельно показаны перфузия и MRS.",
        "seq": "adc",
        "plane": "unknown"
      }
    ]
  },
  "vascular-malformations/dva-cerebellum-0": {
    "title": "Мозжечковая ВАР · COR 3D T1 +C",
    "page": "vascular-malformations",
    "id": "dva-cerebellum-0",
    "condition": "combined",
    "phase": "Клинический пример · по публикации",
    "note": "Коллектор правой мозжечковой ВАР с дренажем в поперечный синус.",
    "authors": "Nicolosi et al.",
    "source": "https://doi.org/10.1186/s13244-026-02209-4",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/dva-cerebellum-0.png",
        "label": "COR 3D T1 +C",
        "note": "Коллектор правой мозжечковой ВАР с дренажем в поперечный синус.",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "brain-metastases-followup/cbv-10": {
    "title": "Перфузия: постлечебные изменения · AX T1 +C",
    "page": "brain-metastases-followup",
    "id": "cbv-10",
    "condition": "comparison",
    "phase": "Исходное исследование · по подписи источника",
    "note": "Увеличившийся мозжечковый очаг без значимого повышения CBV: постлечебные изменения по источнику.",
    "authors": "Amseian et al.",
    "source": "https://doi.org/10.1186/s13244-025-02125-z",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/cbv-10.png",
        "label": "AX T1 +C",
        "note": "Увеличившийся мозжечковый очаг без значимого повышения CBV: постлечебные изменения по источнику.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-ventricular328/exp34-chordoid": {
    "title": "Хордоидная глиома III желудочка · опубликованный случай",
    "page": "brain-ventricular328",
    "id": "exp34-chordoid",
    "condition": "chordoid",
    "phase": "",
    "note": "Передний отдел III желудочка; в источнике также описано внутрижелудочковое распространение.",
    "authors": "Ki So Yeon, Kim Seul Kee, Heo Tae Wook et al. · 2016",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4720801/",
    "license": "CC BY-NC 3.0",
    "licenseURL": "http://creativecommons.org/licenses/by-nc/3.0/",
    "panels": [
      {
        "index": 3,
        "file": "neuro-expansion/chordoid-3.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro-expansion/chordoid-0.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/chordoid-1.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/chordoid-2.jpg",
        "label": "SWI · аксиально",
        "note": "",
        "seq": "swi",
        "plane": "ax"
      },
      {
        "index": 4,
        "file": "neuro-expansion/chordoid-4.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 5,
        "file": "neuro-expansion/chordoid-5.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "brain-ventricular328/exp34-import-sega": {
    "title": "SEGA у ребёнка8 лет с туберозным склерозом",
    "page": "brain-ventricular328",
    "id": "exp34-import-sega",
    "condition": "sega",
    "phase": "",
    "note": "Goncalves et al., рис.4A–C. Один пациент; узел у Монро, дополнительные изменения при туберозном склерозе и усиление.",
    "authors": "Goncalves et al. · 2023/2024",
    "source": "https://doi.org/10.1007/s00234-023-03253-3",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro-expansion/import-sega-2.jpg",
        "label": "C · Корональная T1 после контраста",
        "note": "Выраженное усиление; плоскость исправлена по изображению.",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 0,
        "file": "neuro-expansion/import-sega-0.jpg",
        "label": "A · Аксиальная T2",
        "note": "Узел около отверстия Монро; дополнительные изменения.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "neuro-expansion/import-sega-1.jpg",
        "label": "B · Аксиальная FLAIR",
        "note": "Сопоставьте субэпендимальный узел и корковые изменения.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "brain-oncology247/exp34-import-plexus": {
    "title": "Папиллома сосудистого сплетения · мальчик10 лет",
    "page": "brain-oncology247",
    "id": "exp34-import-plexus",
    "condition": "choroid-plexus",
    "phase": "",
    "note": "de Castro et al., рис.5. Один гистологически верифицированный случай. Микродольчатая опухоль левого бокового желудочка с усилением и гидроцефалией.",
    "authors": "de Castro, Reis, Guerra · 2015",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4337139/",
    "license": "CC BY-NC 3.0 · учебное некоммерческое использование",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/3.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro-expansion/import-plexus-2.jpg",
        "label": "C · Корональная T1 после контраста",
        "note": "Связь с боковым желудочком.",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 0,
        "file": "neuro-expansion/import-plexus-0.jpg",
        "label": "A · Корональная T1",
        "note": "Микродольчатое строение; нативная серия.",
        "seq": "t1unknown",
        "plane": "cor"
      },
      {
        "index": 1,
        "file": "neuro-expansion/import-plexus-1.jpg",
        "label": "B · Аксиальная T1 после контраста",
        "note": "Усиление солидной ткани.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "neuro-expansion/import-plexus-3.jpg",
        "label": "D · Сагиттальная T1 после контраста",
        "note": "Протяжённость образования.",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 4,
        "file": "neuro-expansion/import-plexus-4.jpg",
        "label": "E · Аксиальная T2",
        "note": "Неоднородная ткань и желудочковая система.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "brain-cysts/colloid-t1": {
    "title": "Коллоидная киста · SAG T1",
    "page": "brain-cysts",
    "id": "colloid-t1",
    "condition": "colloid",
    "phase": "Опубликованный клинический пример",
    "note": "T1-гиперинтенсивная киста передневерхнего отдела III желудочка.",
    "authors": "Pereira et al., 2021",
    "source": "https://doi.org/10.1590/0100-3984.2019.0144",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro289/colloid-t1.png",
        "label": "SAG T1",
        "note": "T1-гиперинтенсивная киста передневерхнего отдела III желудочка.",
        "seq": "t1unknown",
        "plane": "sag"
      }
    ]
  },
  "csf-disorders/edema2": {
    "title": "Перивентрикулярные «шапочки»: имитатор",
    "page": "csf-disorders",
    "id": "edema2",
    "condition": "communicating",
    "phase": "Три разных пациента",
    "note": "Перивентрикулярные caps в отдельном примере взрослого пациента.",
    "authors": "Kartal & Algin, 2014",
    "source": "https://doi.org/10.1007/s13244-014-0333-5",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro288/edema2.png",
        "label": "AX FLAIR",
        "note": "Перивентрикулярные caps в отдельном примере взрослого пациента.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "brain-oncology247/exp34-pineoblastoma": {
    "title": "Пинеобластома · ребёнок 18 месяцев",
    "page": "brain-oncology247",
    "id": "exp34-pineoblastoma",
    "condition": "pineoblastoma",
    "phase": "",
    "note": "Опухоль эпифиза с обструктивной гидроцефалией. Диагноз дан авторами.",
    "authors": "Fang Adam S., Meyers Steven P. · 2013",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3675249/",
    "license": "CC BY-NC 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/2.0/",
    "panels": [
      {
        "index": 2,
        "file": "neuro-expansion/pineoblastoma-2.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro-expansion/pineoblastoma-0.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/pineoblastoma-1.jpg",
        "label": "T2 · аксиально",
        "note": "",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "neuro-expansion/pineoblastoma-3.jpg",
        "label": "DWI · аксиально",
        "note": "",
        "seq": "dwi",
        "plane": "ax"
      }
    ]
  },
  "brain-cysts/exp34-lipoma": {
    "title": "Пинеальная липома · подтверждение жирового сигнала",
    "page": "brain-cysts",
    "id": "exp34-lipoma",
    "condition": "fat",
    "phase": "",
    "note": "Высокий T1-сигнал подавляется на жироподавленной серии.",
    "authors": "Fang Adam S., Meyers Steven P. · 2013",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3675249/",
    "license": "CC BY-NC 2.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/2.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/lipoma-0.jpg",
        "label": "T1 до контраста · сагиттально",
        "note": "",
        "seq": "t1pre",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/lipoma-1.jpg",
        "label": "T1 с подавлением жира · аксиально",
        "note": "",
        "seq": "t1unknown",
        "plane": "ax"
      }
    ]
  },
  "epilepsy/exp34-hamartoma": {
    "title": "Гипоталамическая гамартома · связь с серым бугром",
    "page": "epilepsy",
    "id": "exp34-hamartoma",
    "condition": "hamartoma",
    "phase": "",
    "note": "Неусиливающееся образование серого бугра по источнику.",
    "authors": "Ugga Lorenzo, Franca Raduan Ahmed, Scaravilli Alessandra et al. · 2023",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10033642/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-expansion/hamartoma-0.jpg",
        "label": "T2 · сагиттально",
        "note": "",
        "seq": "t2",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "neuro-expansion/hamartoma-1.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      }
    ]
  },
  "sellar/exp34-stalk-met": {
    "title": "Метастаз рака щитовидной железы · селлярный инфильтративный дифряд",
    "page": "sellar",
    "id": "exp34-stalk-met",
    "condition": "stalk-infiltration",
    "phase": "",
    "note": "Железа распознаётся и смещена кпереди; происхождение метастаза установлено авторами по ткани.",
    "authors": "Ugga Lorenzo, Franca Raduan Ahmed, Scaravilli Alessandra et al. · 2023",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10033642/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-expansion/stalk-met-1.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 0,
        "file": "neuro-expansion/stalk-met-0.jpg",
        "label": "T2 · сагиттально",
        "note": "",
        "seq": "t2",
        "plane": "sag"
      },
      {
        "index": 2,
        "file": "neuro-expansion/stalk-met-2.jpg",
        "label": "T1 после контраста · коронально",
        "note": "",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "brain-oncology247/pediatric-atrt": {
    "title": "AT/RT: неоднородная опухоль ЗЧЯ у маленького ребёнка",
    "page": "brain-oncology247",
    "id": "pediatric-atrt",
    "condition": "medulloblastoma",
    "phase": "",
    "note": "В исходном случае AT/RT — неоднородная опухоль ММУ с внутриканальным распространением и контралатеральным очагом в ВСП.",
    "authors": "Jaju, Yeom & Ryan, 2022",
    "source": "https://doi.org/10.3390/diagnostics12040961",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro306-panels/pediatric-004a-1.jpg",
        "label": "B · AX T1 после Gd",
        "note": "В исходном случае AT/RT — неоднородная опухоль ММУ с внутриканальным распространением и контралатеральным очагом в ВСП.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro306-panels/pediatric-004a-0.jpg",
        "label": "A · AX T2",
        "note": "В исходном случае AT/RT — неоднородная опухоль ММУ с внутриканальным распространением и контралатеральным очагом в ВСП.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro306-panels/pediatric-004b-0.jpg",
        "label": "C · DWI",
        "note": "В исходном случае AT/RT — неоднородная опухоль ММУ с внутриканальным распространением и контралатеральным очагом в ВСП.",
        "seq": "dwi",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro306-panels/pediatric-004b-1.jpg",
        "label": "D · SWI",
        "note": "В исходном случае AT/RT — неоднородная опухоль ММУ с внутриканальным распространением и контралатеральным очагом в ВСП.",
        "seq": "swi",
        "plane": "unknown"
      }
    ]
  },
  "brain-oncology247/exp34-import-sft": {
    "title": "Солитарная фиброзная опухоль · опубликованный случай",
    "page": "brain-oncology247",
    "id": "exp34-import-sft",
    "condition": "sft",
    "phase": "",
    "note": "Фиброзные участки низкого FLAIR-сигнала могут усиливаться. Дуральный хвост не отличает SFT от менингиомы.",
    "authors": "Lyndon, Lansley, Evanson & Krishnan,2019",
    "source": "https://doi.org/10.1186/s13244-019-0697-7",
    "license": "CC BY4.0 · показаны отдельные панели исходной фигуры; оригинал без перекодирования",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro-expansion/import-sft-1.jpg",
        "label": "b · T1 после контраста · аксиально",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 0,
        "file": "neuro-expansion/import-sft-0.jpg",
        "label": "a · T1 до контраста · аксиально",
        "note": "",
        "seq": "t1pre",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "neuro-expansion/import-sft-2.jpg",
        "label": "c · FLAIR · аксиально",
        "note": "",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "brain-infections/completion-empyema-enhancement": {
    "title": "Субдуральная эмпиема · распространение вдоль серпа и конвекситально",
    "page": "brain-infections",
    "id": "completion-empyema-enhancement",
    "condition": "empyema",
    "phase": "",
    "note": "В публикации — субдуральная эмпиема слева при орбитальном инфекционном процессе; усиливаются прилежащие оболочки.",
    "authors": "Abou-El-Hassan Hadi, Katiby Yosof, Giraldo Elias A et al. · 2024",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11128193/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro-completion/empyema-postcontrast-4.jpg",
        "label": "T1 после контраста · панель E",
        "note": "",
        "seq": "t1post",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro-completion/empyema-postcontrast-5.jpg",
        "label": "T1 после контраста · панель F",
        "note": "",
        "seq": "t1post",
        "plane": "unknown"
      }
    ]
  },
  "meningioma/PMC3948902-Fig14": {
    "title": "Вовлечение верхнего сагиттального синуса",
    "page": "meningioma",
    "id": "PMC3948902-Fig14",
    "condition": "Вовлечение верхнего сагиттального синуса",
    "phase": "Гистология в публикации: WHO grade 3",
    "note": "Опухоль расширяет заднюю часть верхнего сагиттального синуса.",
    "authors": "PMC3948902",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3948902/",
    "license": "© The Author(s) 2014Open Access This article is distributed under the terms of the Creative Commons Attribution License which permits any use, distribution, and reproduction in any medium, provided the original author(s) and the source are credited.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro291/PMC3948902-Fig14-0.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "Опухоль расширяет заднюю часть верхнего сагиттального синуса.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "brain-cysts/dermoid-rupture": {
    "title": "Разрыв дермоидной кисты · SAG T1",
    "page": "brain-cysts",
    "id": "dermoid-rupture",
    "condition": "dermoid",
    "phase": "Опубликованный клинический пример",
    "note": "T1-яркие капли в бороздах — диссеминация жирового содержимого.",
    "authors": "Pereira et al., 2021",
    "source": "https://doi.org/10.1590/0100-3984.2019.0144",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro289/dermoid-rupture.png",
        "label": "SAG T1",
        "note": "T1-яркие капли в бороздах — диссеминация жирового содержимого.",
        "seq": "t1unknown",
        "plane": "sag"
      }
    ]
  },
  "nvc310/v-penetrating": {
    "title": "Тройничная невралгия · прохождение артерии через нерв",
    "page": "nvc310",
    "id": "v-penetrating",
    "condition": "v-compression",
    "phase": "",
    "note": "",
    "authors": "Zhang Xinyu, Li Yang, Zhou Mi et al.",
    "source": "https://doi.org/10.1186/s12883-022-02765-4",
    "license": "Open Access This article is licensed under a Creative Commons Attribution 4.0 International License, which permits use, sharing, adaptation, distribution and reproduction in any medium or format, as long as you give appropriate credit to the original author(s) and the source, provide a link to the Creative Commons licence, and indicate if changes were made. The images or other third party material in this article are included in the article's Creative Commons licence, unless indicated otherwise in a credit line to the material. If material is not included in the article's Creative Commons licence and your intended use is not permitted by statutory regulation or exceeds the permitted use, you will need to obtain permission directly from the copyright holder. To view a copy of this licence, visit  http://creativecommons.org/licenses/by/4.0/ . The Creative Commons Public Domain Dedication waiver ( http://creativecommons.org/publicdomain/zero/1.0/ ) applies to the data made available in this article, unless otherwise stated in a credit line to the data.",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "neuro299/nvc-0.jpg",
        "label": "A · 3D FIESTA · нерв и сосуд",
        "note": "",
        "seq": "fiesta",
        "plane": "unknown"
      }
    ]
  },
  "demyelination/optic": {
    "title": "Протяжённый оптический неврит",
    "page": "demyelination",
    "id": "optic",
    "condition": "nmosd",
    "phase": "",
    "note": "Протяжённое усиление левого зрительного нерва.",
    "authors": "Carnero Contentti et al., 2024",
    "source": "https://doi.org/10.3389/fimmu.2024.1515481",
    "license": "CC BY 4.0",
    "licenseURL": "",
    "panels": [
      {
        "index": 0,
        "file": "demy286/optic.png",
        "label": "AX T1 после Gd",
        "note": "Протяжённое усиление левого зрительного нерва.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "vascular-malformations/avm-contrast": {
    "title": "АВМ · AX T1 +C",
    "page": "vascular-malformations",
    "id": "avm-contrast",
    "condition": "combined",
    "phase": "Клинический пример · по публикации",
    "note": "Клубок сосудистых структур, после контраста — интенсивное сосудистое усиление.",
    "authors": "Penckofer et al., 2024",
    "source": "https://doi.org/10.3389/fnins.2024.1408288",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/avm-contrast.png",
        "label": "AX T1 +C",
        "note": "Клубок сосудистых структур, после контраста — интенсивное сосудистое усиление.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "vascular-malformations/dva-t1": {
    "title": "ВАР с глубоким дренажем",
    "page": "vascular-malformations",
    "id": "dva-t1",
    "condition": "dva",
    "phase": "Клинический пример · по публикации",
    "note": "Радиальные медуллярные вены сходятся в коллектор с глубоким дренажем.",
    "authors": "Nicolosi et al.",
    "source": "https://doi.org/10.1186/s13244-026-02209-4",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/dva-t1.png",
        "label": "AX T1 +C",
        "note": "Радиальные медуллярные вены сходятся в коллектор с глубоким дренажем.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "vascular-malformations/davf-1": {
    "title": "Расширенные питающие артерии дуральной фистулы при хроническом тромбозе.",
    "page": "vascular-malformations",
    "id": "davf-1",
    "condition": "davf",
    "phase": "Клинический пример · по публикации",
    "note": "Расширенные питающие артерии дуральной фистулы при хроническом тромбозе.",
    "authors": "Oliveira et al.",
    "source": "https://doi.org/10.1590/0100-3984.2021.0019",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/davf-1.png",
        "label": "AX TOF MIP",
        "note": "Расширенные питающие артерии дуральной фистулы при хроническом тромбозе.",
        "seq": "tofmip",
        "plane": "ax"
      }
    ]
  },
  "venous-aneurysm-sah/mrv-2": {
    "title": "Правый латеральный синус · CE-MRV · исходный срез",
    "page": "venous-aneurysm-sah",
    "id": "mrv-2",
    "condition": "sinus",
    "phase": "Клинический пример · по публикации",
    "note": "Прерывание заполнения на MIP и внутрисинусный дефект на нативных срезах.",
    "authors": "Sadik et al.",
    "source": "https://doi.org/10.3390/life12081215",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/mrv-2.png",
        "label": "CE-MRV · исходный срез",
        "note": "Прерывание заполнения на MIP и внутрисинусный дефект на нативных срезах.",
        "seq": "cemrvsrc",
        "plane": "unknown"
      }
    ]
  },
  "venous-aneurysm-sah/granulation-1": {
    "title": "Арахноидальная грануляция · CE-MRV",
    "page": "venous-aneurysm-sah",
    "id": "granulation-1",
    "condition": "sinus",
    "phase": "Клинический пример · по публикации",
    "note": "Округлый локальный дефект наполнения синуса, типичный для арахноидальной грануляции по авторам.",
    "authors": "Sadik et al.",
    "source": "https://doi.org/10.3390/life12081215",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/granulation-1.png",
        "label": "CE-MRV",
        "note": "Округлый локальный дефект наполнения синуса, типичный для арахноидальной грануляции по авторам.",
        "seq": "cemrv",
        "plane": "unknown"
      }
    ]
  },
  "venous-aneurysm-sah/aneurysm": {
    "title": "Аневризма и устье передней хориоидальной артерии",
    "page": "venous-aneurysm-sah",
    "id": "aneurysm",
    "condition": "saccular",
    "phase": "",
    "note": "",
    "authors": "",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7714200/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 1,
        "file": "neuro302/aneurysm-1.jpg",
        "label": "c · TOF · корональная реконструкция",
        "note": "На TOF связь выпячивания с устьем передней хориоидальной артерии неясна.",
        "seq": "tofcor",
        "plane": "cor"
      },
      {
        "index": 4,
        "file": "neuro302/aneurysm-4.jpg",
        "label": "f · 3D-PD — трёхмерная протонно-плотностная МРТ",
        "note": "В данном исследовательском протоколе ветвь и мешок лучше разделяются. Это не DSA и не стандартная TOF.",
        "seq": "pd3d",
        "plane": "unknown"
      },
      {
        "index": 0,
        "file": "neuro302/aneurysm-0.jpg",
        "label": "a · TOF-MRA — времяпролётная МР-ангиография",
        "note": "Объёмная реконструкция показывает выпячивание. Для шейки и отходящей ветви нужны исходные срезы.",
        "seq": "tof",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro302/aneurysm-2.jpg",
        "label": "d · TOF · соседний срез",
        "note": "Сопоставлять последовательные исходные срезы, а не единственную проекцию.",
        "seq": "tof",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro302/aneurysm-3.jpg",
        "label": "e · TOF · соседний срез",
        "note": "Проекционное наложение мешает отделить шейку от ветви.",
        "seq": "tof",
        "plane": "unknown"
      },
      {
        "index": 5,
        "file": "neuro302/aneurysm-5.jpg",
        "label": "g · 3D-PD · соседний срез",
        "note": "Отдельно проследить сосуд и аневризматическое выпячивание.",
        "seq": "pd3d",
        "plane": "unknown"
      },
      {
        "index": 6,
        "file": "neuro302/aneurysm-6.jpg",
        "label": "h · 3D-PD · соседний срез",
        "note": "Сравнение показывает полезность дополнительной серии. Катетерная ангиография вынесена в целую фигуру, не считается МРТ.",
        "seq": "pd3d",
        "plane": "unknown"
      }
    ]
  },
  "venous-aneurysm-sah/infundibulum": {
    "title": "Инфундибулярное расширение · ветвь из вершины",
    "page": "venous-aneurysm-sah",
    "id": "infundibulum",
    "condition": "infundibulum",
    "phase": "",
    "note": "",
    "authors": "",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11136948/",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro302/infundibulum-0.jpg",
        "label": "A · обычная МР-ангиография · объёмная реконструкция",
        "note": "Небольшое выпячивание в зоне передней соединительной артерии; проекция сама по себе не разделяет аневризму и инфундибулум.",
        "seq": "mravol",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro302/infundibulum-1.jpg",
        "label": "A · обычная МР-ангиография · сагиттальная реконструкция",
        "note": "На исходном исследовании отходящая ветвь прослеживается недостаточно.",
        "seq": "mrasag",
        "plane": "sag"
      },
      {
        "index": 2,
        "file": "neuro302/infundibulum-2.jpg",
        "label": "B · TOF высокого разрешения · объёмная реконструкция",
        "note": "Само повышение пространственного разрешения не всегда устраняет неопределённость.",
        "seq": "tofhrvol",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro302/infundibulum-3.jpg",
        "label": "B · TOF высокого разрешения · сагиттальная реконструкция",
        "note": "Подозреваемая тонкая ветвь плохо отделяется от выпячивания.",
        "seq": "tofhrsag",
        "plane": "sag"
      },
      {
        "index": 4,
        "file": "neuro302/infundibulum-4.jpg",
        "label": "C · PD-MRA — протонно-плотностная МР-ангиография",
        "note": "Специальная МР-последовательность из исследовательской работы; не считать её обычной TOF.",
        "seq": "pdmravol",
        "plane": "unknown"
      },
      {
        "index": 5,
        "file": "neuro302/infundibulum-5.jpg",
        "label": "C · PD-MRA · сагиттальная реконструкция",
        "note": "Ветвь выходит из вершины расширения, что поддерживает инфундибулум в этом подтверждённом случае. Если ветвь не видна, нельзя автоматически ставить аневризму.",
        "seq": "pdmrasag",
        "plane": "sag"
      }
    ]
  },
  "rcvs306/rcvs9": {
    "title": "Клинический случай 6; обратимость сужений на контрольной ангиографии.",
    "page": "rcvs306",
    "id": "rcvs9",
    "condition": "rcvs9",
    "phase": "",
    "note": "Клинический случай 6; обратимость сужений на контрольной ангиографии.",
    "authors": "Kim SA, Kim EY, Wang SJ et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12036309/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "vascular306/rcvs9-1.jpg",
        "label": "A · TOF-MRA: у 30-летней пациентки после родов множественные сужения M1, A1 и A2 — сегментов средней и передней мозговых артерий.",
        "note": "",
        "seq": "tof",
        "plane": "unknown"
      }
    ]
  },
  "pacns306/biopsy2": {
    "title": "38-летний мужчина; PACNS подтверждён биопсией мозга. Изображение само по себе не подтверждает васкулит.",
    "page": "pacns306",
    "id": "biopsy2",
    "condition": "biopsy2",
    "phase": "",
    "note": "38-летний мужчина; PACNS подтверждён биопсией мозга. Изображение само по себе не подтверждает васкулит.",
    "authors": "Gaonkar RS, Priya PS",
    "source": "https://link.springer.com/article/10.1186/s43055-026-01732-0",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "vascular306/biopsy2-1.jpg",
        "label": "a · Аксиальная 3D T1 TSE после гадолиния: точечное периваскулярное усиление.",
        "note": "",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "vascular306/biopsy2-2.jpg",
        "label": "b · Сагиттальная 3D T1 TSE после гадолиния: периваскулярное усиление, включая заднюю черепную ямку.",
        "note": "",
        "seq": "t1post",
        "plane": "sag"
      }
    ]
  },
  "vascular-mimics306/rcvs12": {
    "title": "Случай 9: диссекция подтверждена по МРТ стенки сосуда в публикации, не гистологически.",
    "page": "vascular-mimics306",
    "id": "rcvs12",
    "condition": "rcvs12",
    "phase": "",
    "note": "Случай 9: диссекция подтверждена по МРТ стенки сосуда в публикации, не гистологически.",
    "authors": "Kim SA, Kim EY, Wang SJ et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12036309/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "vascular306/rcvs12-1.jpg",
        "label": "A · MRA: локальное расширение левого сегмента A2 передней мозговой артерии у пациента с громоподобной головной болью.",
        "note": "",
        "seq": "mra",
        "plane": "unknown"
      }
    ]
  },
  "vascular-mimics306/rcvs14": {
    "title": "Случай 11: моямоя как имитатор RCVS. Стадия Suzuki по этим МР-панелям не назначается.",
    "page": "vascular-mimics306",
    "id": "rcvs14",
    "condition": "rcvs14",
    "phase": "",
    "note": "Случай 11: моямоя как имитатор RCVS. Стадия Suzuki по этим МР-панелям не назначается.",
    "authors": "Kim SA, Kim EY, Wang SJ et al.",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12036309/",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "vascular306/rcvs14-1.jpg",
        "label": "A · MRA, 1-й день: окклюзия дистальной левой внутренней сонной артерии.",
        "note": "",
        "seq": "mra",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "vascular306/rcvs14-2.jpg",
        "label": "B · MRA, 8-й день: присоединился стеноз правой внутренней сонной артерии; дистальные сужения напоминают RCVS.",
        "note": "",
        "seq": "mra",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "vascular306/rcvs14-3.jpg",
        "label": "C · MRA, через год: обратимости нет, формируется базальная коллатеральная сеть.",
        "note": "",
        "seq": "mra",
        "plane": "unknown"
      }
    ]
  },
  "vascular-malformations/ccm2-2": {
    "title": "Кавернома II типа · AX T2*",
    "page": "vascular-malformations",
    "id": "ccm2-2",
    "condition": "cavernoma",
    "phase": "Zabramski II · по авторам",
    "note": "Неоднородное «попкорноподобное» ядро с тёмным периферическим ободком; II тип по авторам.",
    "authors": "Nicolosi et al.",
    "source": "https://doi.org/10.1186/s13244-026-02209-4",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/ccm2-2.png",
        "label": "AX T2*",
        "note": "Неоднородное «попкорноподобное» ядро с тёмным периферическим ободком; II тип по авторам.",
        "seq": "t2star",
        "plane": "ax"
      }
    ]
  },
  "venous-aneurysm-sah/csah": {
    "title": "Конвекситальное САК · обратимая церебральная вазоконстрикция",
    "page": "venous-aneurysm-sah",
    "id": "csah",
    "condition": "csah",
    "phase": "",
    "note": "",
    "authors": "",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10579515/",
    "license": "CC BY-NC 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro302/csah-0.jpg",
        "label": "B · FLAIR · исходно",
        "note": "Локальный высокий сигнал борозды соответствует конвекситальному САК в клиническом случае. По одному FLAIR причина не устанавливается.",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "neuro302/csah-1.jpg",
        "label": "C · T1 · исходно",
        "note": "Слабое повышение T1-сигнала в соответствующей борозде. Учитывать нативную серию и сроки.",
        "seq": "t1unknown",
        "plane": "unknown"
      },
      {
        "index": 2,
        "file": "neuro302/csah-2.jpg",
        "label": "D · SWI · исходно",
        "note": "SWI в острой фазе без видимых изменений: отрицательная SWI не исключает острое малое САК.",
        "seq": "swi",
        "plane": "unknown"
      },
      {
        "index": 3,
        "file": "neuro302/csah-3.jpg",
        "label": "F · FLAIR · контроль",
        "note": "Исчезновение исходного бороздового повышения сигнала при контрольном исследовании.",
        "seq": "flair",
        "plane": "unknown"
      },
      {
        "index": 4,
        "file": "neuro302/csah-4.jpg",
        "label": "G · SWI · контроль",
        "note": "Остаточный поверхностный сидероз становится заметен позднее. Это динамика одного пациента, не два независимых диагноза.",
        "seq": "swi",
        "plane": "unknown"
      }
    ]
  },
  "venous-aneurysm-sah/deep-0": {
    "title": "Глубокий венозный тромбоз · AX SWI",
    "page": "venous-aneurysm-sah",
    "id": "deep-0",
    "condition": "deep",
    "phase": "Клинический пример · по публикации",
    "note": "SWI-признаки тромбоза глубоких вен/прямого синуса, T1-яркость прямого синуса; FLAIR-признак тромба латерального синуса на отдельной панели.",
    "authors": "Sadik et al.",
    "source": "https://doi.org/10.3390/life12081215",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/deep-0.png",
        "label": "AX SWI",
        "note": "SWI-признаки тромбоза глубоких вен/прямого синуса, T1-яркость прямого синуса; FLAIR-признак тромба латерального синуса на отдельной панели.",
        "seq": "swi",
        "plane": "ax"
      }
    ]
  },
  "sellar/pitnet-3": {
    "title": "Нефункционирующая макроаденома · Knosp 4 по источнику",
    "page": "sellar",
    "id": "pitnet-3",
    "condition": "knosp",
    "phase": "",
    "note": "",
    "authors": "Celtikci et al., 2021",
    "source": "https://doi.org/10.3389/fonc.2021.733838",
    "license": "CC BY 4.0; кадрирование и русские пояснения добавлены MRIAtlas",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro300/pitnet-3-0.jpg",
        "label": "Корональная T1 после контраста · до операции",
        "note": "Сопоставьте опухоль, хиазмальную область и кавернозные отделы ВСА. Степень справа и слева оценивать по полной серии.",
        "seq": "t1post",
        "plane": "cor"
      }
    ]
  },
  "brain-metastases/met-2-01": {
    "title": "Кольцевидное усиление с масс-эффектом на IV желудочек.",
    "page": "brain-metastases",
    "id": "met-2-01",
    "condition": "ventricle",
    "phase": "До лечения · серия опубликованного случая",
    "note": "Кольцевидное усиление с масс-эффектом на IV желудочек.",
    "authors": "Fink et al.",
    "source": "https://doi.org/10.4103/2152-7806.111298",
    "license": "CC BY-NC-SA 3.0",
    "licenseURL": "https://creativecommons.org/licenses/by-nc-sa/3.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/met-2-01.png",
        "label": "AX T1 +C",
        "note": "Кольцевидное усиление с масс-эффектом на IV желудочек.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "vascular-malformations/tel-02": {
    "title": "Телеангиэктазия моста · AX T1 +C",
    "page": "vascular-malformations",
    "id": "tel-02",
    "condition": "combined",
    "phase": "Клинический пример · по публикации",
    "note": "Парамедианный понтинный очаг с усилением и susceptibility-сигналом; диагноз по авторам.",
    "authors": "Nicolosi et al.",
    "source": "https://doi.org/10.1186/s13244-026-02209-4",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/tel-02.png",
        "label": "AX T1 +C",
        "note": "Парамедианный понтинный очаг с усилением и susceptibility-сигналом; диагноз по авторам.",
        "seq": "t1post",
        "plane": "ax"
      }
    ]
  },
  "vascular-malformations/tel-11": {
    "title": "Телеангиэктазия моста · AX SWI",
    "page": "vascular-malformations",
    "id": "tel-11",
    "condition": "telangiectasia",
    "phase": "Клинический пример · по публикации",
    "note": "Парамедианный понтинный очаг с усилением и susceptibility-сигналом; диагноз по авторам.",
    "authors": "Nicolosi et al.",
    "source": "https://doi.org/10.1186/s13244-026-02209-4",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "neuro290/tel-11.png",
        "label": "AX SWI",
        "note": "Парамедианный понтинный очаг с усилением и susceptibility-сигналом; диагноз по авторам.",
        "seq": "swi",
        "plane": "ax"
      }
    ]
  },
  "nvc310/stage8-viii": {
    "title": "VIII нерв · контакт с AICA на CISS и TOF",
    "page": "nvc310",
    "id": "stage8-viii",
    "condition": "viii",
    "phase": "",
    "note": "Контакт в цистернальном сегменте правого VIII нерва; на TOF соответствующая петля передней нижней мозжечковой артерии (AICA).",
    "authors": "Dieterich и Brandt, 2025, рис. 3A–B",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11814022/#Fig3",
    "license": "CC BY 4.0",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "derivedSource": "brain-stage8-console.js",
    "panels": [
      {
        "index": 0,
        "file": "temporal-bone/viii-conflict-ciss.webp",
        "label": "A · 3D CISS",
        "note": "Контакт в цистернальном сегменте правого VIII нерва.",
        "seq": "ciss",
        "plane": "unknown"
      },
      {
        "index": 1,
        "file": "temporal-bone/viii-conflict-tof.webp",
        "label": "B · TOF",
        "note": "Соответствующая петля правой AICA.",
        "seq": "tof",
        "plane": "unknown"
      }
    ]
  },
  "brain-ventricular328/oa-chordoid-6913282": {
    "title": "Хордоидная глиома III желудочка · три плоскости",
    "page": "brain-ventricular328",
    "id": "oa-chordoid-6913282",
    "condition": "chordoid",
    "phase": "",
    "note": "Передний отдел III желудочка: интенсивное преимущественно однородное усиление, небольшой кистозный компонент; компрессия хиазмы и отёк зрительных трактов.",
    "authors": "Suetens K, Swinnen J, Stessens L et al. · 2019 · рис. 2 A–F",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6913282/",
    "license": "CC BY 4.0 · кадрирование MRIAtlas",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "brain-nav-external/chordoid-d.jpg",
        "label": "T1 после контраста · сагиттально",
        "note": "Связь с передним отделом III желудочка.",
        "seq": "t1post",
        "plane": "sag"
      },
      {
        "index": 1,
        "file": "brain-nav-external/chordoid-b.jpg",
        "label": "T1 после контраста · коронально",
        "note": "Интенсивное усиление опухоли.",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 2,
        "file": "brain-nav-external/chordoid-c.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "Контур и небольшой центральный компонент.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 3,
        "file": "brain-nav-external/chordoid-a.jpg",
        "label": "T1 до контраста · коронально",
        "note": "Сигнал близок к серому веществу.",
        "seq": "t1pre",
        "plane": "cor"
      },
      {
        "index": 4,
        "file": "brain-nav-external/chordoid-e.jpg",
        "label": "T2 · аксиально",
        "note": "Красная стрелка: небольшой кистозный компонент.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 5,
        "file": "brain-nav-external/chordoid-f.jpg",
        "label": "T2 · аксиально",
        "note": "Жёлтая стрелка: отёк зрительного тракта.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "glioneuronal/oa-rgnt-8369514": {
    "title": "RGNT · IV желудочек, T2",
    "page": "glioneuronal",
    "id": "oa-rgnt-8369514",
    "condition": "rgnt",
    "phase": "",
    "note": "Гистологически подтверждённая розеткообразующая глионейрональная опухоль IV желудочка. Хорошо очерченное образование на T2.",
    "authors": "Verbančič T, Ravnik J, Kavalar R · 2021 · рис. 1B",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8369514/",
    "license": "CC BY 4.0 · кадрирование MRIAtlas",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "brain-nav-external/rgnt-t2.jpg",
        "label": "T2 · аксиально",
        "note": "Образование заполняет область IV желудочка. Служебные поля исходника исключены.",
        "seq": "t2",
        "plane": "ax"
      }
    ]
  },
  "stroke/oa-medulla-12552016": {
    "title": "Острый левосторонний инфаркт продолговатого мозга",
    "page": "stroke",
    "id": "oa-medulla-12552016",
    "condition": "ischemia",
    "phase": "",
    "note": "Левосторонний очаг в продолговатом мозге: гиперинтенсивность на DWI и FLAIR по публикации.",
    "authors": "Khalid M, Mahmood M · 2025 · рис. 1–2",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12552016/",
    "license": "CC BY 4.0 · без изменений",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "brain-nav-external/medulla-dwi.jpg",
        "label": "DWI · аксиально",
        "note": "Стрелка автора указывает на очаг.",
        "seq": "dwi",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "brain-nav-external/medulla-flair.jpg",
        "label": "FLAIR · аксиально",
        "note": "Стрелка автора указывает на соответствующую область.",
        "seq": "flair",
        "plane": "ax"
      }
    ]
  },
  "vestibular/oa-vs-10669422": {
    "title": "Кистозная вестибулярная шваннома · один пациент",
    "page": "vestibular",
    "id": "oa-vs-10669422",
    "condition": "koos",
    "phase": "",
    "note": "Крупное кистозное образование мостомозжечкового угла с масс-эффектом; дооперационные кадры одного пациента.",
    "authors": "Keles A, Ozaydin B, Erginoglu U et al. · 2023 · случай 2, рис. 4",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10669422/",
    "license": "CC BY 4.0 · кадрирование MRIAtlas",
    "licenseURL": "https://creativecommons.org/licenses/by/4.0/",
    "panels": [
      {
        "index": 0,
        "file": "brain-nav-external/vs-a.jpg",
        "label": "T1 после контраста · аксиально",
        "note": "Контрастирующий солидный компонент и кистозные участки.",
        "seq": "t1post",
        "plane": "ax"
      },
      {
        "index": 1,
        "file": "brain-nav-external/vs-b.jpg",
        "label": "T2 · аксиально",
        "note": "Кистозные участки и отношение к стволу.",
        "seq": "t2",
        "plane": "ax"
      },
      {
        "index": 2,
        "file": "brain-nav-external/vs-c.jpg",
        "label": "T1 после контраста · коронально",
        "note": "Корональная оценка протяжённости.",
        "seq": "t1post",
        "plane": "cor"
      },
      {
        "index": 3,
        "file": "brain-nav-external/vs-d.jpg",
        "label": "FLAIR · коронально",
        "note": "Дополнительная плоскость.",
        "seq": "flair",
        "plane": "cor"
      }
    ]
  }
};
