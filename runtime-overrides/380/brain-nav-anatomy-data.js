export const catalog = {
  "patterns": {
    "mass": "Образование / масс-эффект",
    "flair": "Изменение T2 / FLAIR",
    "diff": "ДВИ / ИКД",
    "enhance": "Контрастное усиление",
    "blood": "SWAN / кровяные продукты",
    "csf": "Ликвор / полость / конфигурация",
    "atrophy": "Атрофия / объём",
    "nerve": "Контакт / деформация нерва",
    "vascular": "Сосудистая архитектура",
    "t1": "Изменение T1",
    "structure": "Нарушение строения",
    "follow": "После лечения"
  },
  "regions": [
    {
      "id": "cortex",
      "label": "Кора и юкстакортикальные отделы",
      "blocks": [
        {
          "pattern": "structure",
          "entries": [
            {
              "title": "Фокальная кортикальная дисплазия",
              "url": "epilepsy.html?condition306=fcd&case306=PMC8813621-F3&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro291/PMC8813621-F3-0.jpg",
              "previewLabel": "A · корональная FLAIR"
            },
            {
              "title": "Гетеротопия серого вещества",
              "url": "epilepsy.html?condition306=heterotopia&case306=PMC8813621-F2&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro291/PMC8813621-F2-0.jpg",
              "previewLabel": "A · корональная T2"
            },
            {
              "title": "Полимикрогирия",
              "url": "epilepsy.html?condition306=pmg#neuro306",
              "type": "reference"
            },
            {
              "title": "Шизэнцефалия",
              "url": "epilepsy.html?condition306=schiz#neuro306",
              "type": "reference"
            },
            {
              "title": "Туберы",
              "url": "epilepsy.html?condition306=tuber&case306=cortical-tubers311&panel306=1#neuro306",
              "type": "case",
              "preview": "epilepsy311/JCIS-12-3-g006.jpg",
              "previewLabel": "A · FLAIR. B · T2. C · SWI"
            },
            {
              "title": "Дисплазия, DNET и ганглиоглиома",
              "url": "epilepsy.html?stage8Compare=3&condition306=fcd&case306=PMC8813621-F3&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Деструктивный глиоз и кортикальная дисплазия",
              "url": "epilepsy.html?stage8Compare=7&condition306=scar&case306=gliosis-scar311&panel306=1#stage8-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Ганглиоглиома и прилежащая кортикальная дисплазия",
              "url": "glioneuronal.html?case306=ganglio#neuro306",
              "type": "case",
              "preview": "neuro301/ganglio-0.jpg",
              "previewLabel": "A · корональная T2"
            },
            {
              "title": "DNET — дизэмбриопластическая нейроэпителиальная опухоль",
              "url": "glioneuronal.html?case306=dnet&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro301/dnet-1.jpg",
              "previewLabel": "B · аксиальная T2"
            },
            {
              "title": "MVNT · узелки у глубокой поверхности коры",
              "url": "glioneuronal.html?case306=exp34-mvnt#neuro306",
              "type": "case",
              "preview": "neuro-expansion/mvnt-0.jpg",
              "previewLabel": "T2 · аксиально"
            },
            {
              "title": "Ангиоцентрическая глиома · левый лобный очаг",
              "url": "glioneuronal.html?case306=exp34-angiocentric-typical#neuro306",
              "type": "case",
              "preview": "neuro-expansion/angiocentric-typical-0.jpg",
              "previewLabel": "T2 · коронально"
            }
          ]
        },
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "РС · юкстакортикальный очаг FLAIR",
              "url": "demyelination.html?condition306=ms&case306=ms-jc&panel306=1#neuro306",
              "type": "case",
              "preview": "demy286/ms-jc.png",
              "previewLabel": "AX FLAIR"
            },
            {
              "title": "Пери-иктальные изменения",
              "url": "epilepsy.html?condition306=periictal&case306=periictal-evolution311&panel306=1#neuro306",
              "type": "case",
              "preview": "epilepsy311/amjcaserep-25-e942715-g003.jpg",
              "previewLabel": "4-е сутки · аксиальные FLAIR, T2, ADC и DWI"
            },
            {
              "title": "БКЯ · ДВИ, ИКД и FLAIR",
              "url": "brain-clinical299.html?stage8Compare=2&condition306=cjd&case306=cjd-adc&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Кортикальный височный очаг",
              "url": "demyelination.html?case306=ms-cortical#neuro306",
              "type": "case",
              "preview": "demy286/ms-cortical.png",
              "previewLabel": "COR T2"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Пери-иктальные изменения · динамика",
              "url": "epilepsy.html?stage8Compare=5&condition306=periictal&case306=periictal-evolution311&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "БКЯ · ДВИ, ИКД и FLAIR",
              "url": "brain-clinical299.html?stage8Compare=2&condition306=cjd&case306=cjd-adc&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "БКЯ · нарастание корковых изменений за два дня",
              "url": "brain-clinical299.html?case306=cjd-real&panel306=6#neuro306",
              "type": "case",
              "preview": "neuro299/cjd-real-5.jpg",
              "previewLabel": "F · DWI · через два дня"
            }
          ]
        },
        {
          "pattern": "atrophy",
          "entries": [
            {
              "title": "GCA 0–3 · борозды и объём извилин",
              "url": "atrophy.html?stage7Compare=2&condition306=gca&case306=gca0&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Koedam 0–3 · задняя атрофия",
              "url": "atrophy.html?stage7Compare=3&condition306=pa&case306=pa0&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Микрокровоизлияния · сравнение локализаций",
              "url": "small-vessel.html?condition306=microbleeds&case306=cmb1&wmCompare=3#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "Геморрагический ушиб · SWI и FLAIR",
              "url": "brain-trauma.html?stage8Compare=0&condition306=contusion&case306=contusion-swi312&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Геморрагический ушиб правой височной доли",
              "url": "brain-trauma.html?case306=contusion-swi312#neuro306",
              "type": "case",
              "preview": "trauma312/JMDH-17-2921-g0002-1.png",
              "previewLabel": "A · SWI"
            }
          ]
        },
        {
          "pattern": "enhance",
          "entries": [
            {
              "title": "Подострый инфаркт · усиление коры и постконтрастная FLAIR",
              "url": "stroke.html?case306=exp34-subacute-infarct&panel306=4#neuro306",
              "type": "case",
              "preview": "neuro-expansion/subacute-infarct-3.jpg",
              "previewLabel": "FLAIR после контраста · аксиально"
            }
          ]
        }
      ],
      "normal": {
        "name": "Лобная доля",
        "series": "ax",
        "frame": 44,
        "point": 6553,
        "image": "brain-images/ax-044.jpg"
      }
    },
    {
      "id": "temporal",
      "label": "Медиальные височные отделы и гиппокамп",
      "blocks": [
        {
          "pattern": "structure",
          "entries": [
            {
              "title": "Гиппокампальный склероз",
              "url": "epilepsy.html?condition306=hs&case306=PMC8813621-F4&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro291/PMC8813621-F4-0.jpg",
              "previewLabel": "A · корональная FLAIR"
            },
            {
              "title": "Неполная инверсия гиппокампа",
              "url": "epilepsy.html?condition306=himal&case306=hippocampal-inversion311&panel306=1#neuro306",
              "type": "case",
              "preview": "epilepsy311/fnana-09-00160-g0002.jpg",
              "previewLabel": "Корональная T1 · критерии C1–C5"
            },
            {
              "title": "Гиппокампальный склероз и неполная инверсия",
              "url": "epilepsy.html?stage8Compare=0&condition306=hs&case306=PMC8813621-F4&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Височное энцефалоцеле и гиппокампальный склероз",
              "url": "epilepsy.html?stage8Compare=4&condition306=encephalocele&case306=temporal-encephalocele311&panel306=1#stage8-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "Энцефалит: медиальная височная область и островок",
              "url": "brain-infections.html?condition306=hsv&case306=hsv-temporal&panel306=1&infectionCompare=8#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Энцефалит: поздние структурные изменения",
              "url": "brain-infections.html?condition306=hsv&case306=hsv-temporal&panel306=1&infectionCompare=9#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Пери-иктальные изменения · динамика",
              "url": "epilepsy.html?stage8Compare=5&condition306=periictal&case306=periictal-evolution311&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "HSV: медиальная височная область",
              "url": "brain-infections.html?case306=hsv-temporal#neuro306",
              "type": "case",
              "preview": "infect287/hsv-temporal.png",
              "previewLabel": "AX FLAIR"
            }
          ]
        },
        {
          "pattern": "atrophy",
          "entries": [
            {
              "title": "MTA 0–4 · все степени",
              "url": "atrophy.html?stage7Compare=0&condition306=mta&case306=mta0&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "MTA · асимметрия",
              "url": "atrophy.html?stage7Compare=1&condition306=mta&case306=mta-asym0&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "После HSV: поздняя деструкция",
              "url": "brain-infections.html?case306=hsv-late#neuro306",
              "type": "case",
              "preview": "infect287/hsv-late.png",
              "previewLabel": "AX FLAIR"
            },
            {
              "title": "MTA 2 справа / 3 слева",
              "url": "atrophy.html?case306=mta-asym1#neuro306",
              "type": "case",
              "preview": "neuro288/mta-asym1.png",
              "previewLabel": "COR T1"
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Ганглиоглиома: кистозно-солидный височный очаг",
              "url": "glioneuronal.html?case306=pediatric-ganglioglioma#neuro306",
              "type": "case",
              "preview": "neuro306-panels/pediatric-010-0.jpg",
              "previewLabel": "A · AX T2"
            },
            {
              "title": "МР-паттерн MVNT · левый височный очаг",
              "url": "glioneuronal.html?case306=exp34-mvnt-complete#neuro306",
              "type": "case",
              "preview": "neuro-expansion/mvnt-complete-t2-0.jpg",
              "previewLabel": "T2 · аксиально, уровень A"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Кавернозная мальформация правого крючка",
              "url": "vascular-malformations.html?case306=exp34-cortical-cavernoma&panel306=4#neuro306",
              "type": "case",
              "preview": "neuro-expansion/cortical-cavernoma-3.jpg",
              "previewLabel": "SWI · аксиально"
            }
          ]
        },
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Расширенное периваскулярное пространство · передняя височная область",
              "url": "brain-cysts.html?case306=exp34-pvs&panel306=6#neuro306",
              "type": "case",
              "preview": "neuro-expansion/pvs-5.jpg",
              "previewLabel": "T2 · аксиально"
            },
            {
              "title": "Периваскулярные",
              "url": "brain-cysts.html?condition306=pvs&case306=pvs&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro289/pvs.png",
              "previewLabel": "AX FLAIR"
            }
          ]
        }
      ],
      "normal": {
        "name": "Гиппокамп",
        "series": "ax",
        "frame": 80,
        "point": 6760,
        "image": "brain-images/ax-080.jpg"
      }
    },
    {
      "id": "hemisphere",
      "label": "Вещество полушарий · объёмный очаг",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Глиобластома · подтверждённый случай из сравнительного исследования",
              "url": "glioblastoma.html?case306=gbm#neuro306",
              "type": "case",
              "preview": "neuro300/gbm-0.jpg",
              "previewLabel": "T1 после контраста"
            },
            {
              "title": "Глиобластома · множественные правополушарные очаги",
              "url": "glioblastoma.html?case306=gbm-multiple#neuro306",
              "type": "case",
              "preview": "recovery305/gbm-multiple-0.jpg",
              "previewLabel": "C · предоперационная МРТ"
            },
            {
              "title": "Первичная лимфома ЦНС · типичная солидная опухоль",
              "url": "cns-lymphoma.html?case306=pcnsl&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro300/pcnsl-1.jpg",
              "previewLabel": "B · T1 после контраста"
            },
            {
              "title": "Супратенториальная эпендимома · кистозный вариант",
              "url": "ependymal.html?case306=ep-supra&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro301/ep-supra-1.jpg",
              "previewLabel": "B · аксиальная T2"
            },
            {
              "title": "Абсцесс",
              "url": "brain-infections.html?condition306=abscess&case306=infection-abscess&panel306=1#neuro306",
              "type": "case"
            },
            {
              "title": "Кольцевидное усиление: абсцесс, глиобластома, тумефактивная демиелинизация",
              "url": "brain-infections.html?condition306=abscess&case306=abscess-gd&panel306=1&infectionCompare=1#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Астроцитома IDH-mutant · динамика grade 2 → grade 4",
              "url": "diffuse-gliomas.html?case306=PMC10411771-f1&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro291/PMC10411771-f1-1.jpg",
              "previewLabel": "B · FLAIR · 2010"
            },
            {
              "title": "Олигодендроглиома · IDH-mutant / 1p19q-codeleted",
              "url": "diffuse-gliomas.html?case306=PMC10411771-f2#neuro306",
              "type": "case",
              "preview": "neuro291/PMC10411771-f2-0.jpg",
              "previewLabel": "B · T1 после контраста"
            },
            {
              "title": "PXA · солидно-кистозное образование",
              "url": "brain-oncology-reference327.html?case306=exp34-import-pxa#neuro306",
              "type": "case",
              "scopeNote": "Точная топография в исходной подписи не уточнена; пример опухоли полушарий.",
              "preview": "neuro-expansion/import-pxa-0.jpg",
              "previewLabel": "T1 после контраста · коронально"
            }
          ]
        },
        {
          "pattern": "enhance",
          "entries": [
            {
              "title": "Кольцевидное усиление: абсцесс, глиобластома, тумефактивная демиелинизация",
              "url": "brain-infections.html?condition306=abscess&case306=abscess-gd&panel306=1&infectionCompare=1#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Токсоплазмоз и лимфома",
              "url": "brain-infections.html?condition306=toxo&case306=toxo-gd&panel306=1&infectionCompare=10#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Туберкулёмы: T2, ДВИ, ИКД и усиление",
              "url": "brain-infections.html?condition306=tb&case306=tb-t2&panel306=1&infectionCompare=11#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Лимфома с центральным некрозом · важный имитатор глиобластомы",
              "url": "cns-lymphoma.html?case306=pcnsl-atypical#neuro306",
              "type": "case",
              "preview": "neuro300/pcnsl-atypical-0.jpg",
              "previewLabel": "E · T1 после контраста"
            },
            {
              "title": "Кольцевидно усиливающийся правотеменной метастаз рака лёгкого.",
              "url": "brain-metastases.html?case306=met-1-01#neuro306",
              "type": "case",
              "preview": "neuro290/met-1-01.png",
              "previewLabel": "AX T1 +C"
            },
            {
              "title": "Пиогенный абсцесс: капсула",
              "url": "brain-infections.html?case306=abscess-gd#neuro306",
              "type": "case",
              "preview": "infect287/abscess-gd.png",
              "previewLabel": "AX T1 после Gd"
            },
            {
              "title": "Токсоплазмоз: кольцевое усиление",
              "url": "brain-infections.html?case306=toxo-gd#neuro306",
              "type": "case",
              "preview": "infect287/toxo-gd.png",
              "previewLabel": "AX T1 после Gd"
            },
            {
              "title": "Нейроцистицеркоз · одиночный очаг в динамике",
              "url": "brain-infections.html?case306=completion-ncc&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-completion/ncc-cor.jpg",
              "previewLabel": "МРТ с периферическим усилением · коронально"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Абсцесс: T2, ДВИ, ИКД, T1 с контрастом",
              "url": "brain-infections.html?condition306=abscess&case306=abscess-t2&panel306=1&infectionCompare=0#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Истинное ограничение: полость абсцесса, солидная лимфома, край демиелинизации",
              "url": "brain-infections.html?condition306=abscess&case306=abscess-dwi&panel306=1&infectionCompare=2#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Водораздельный инфаркт · AX DWI",
              "url": "stroke.html?case306=ischemia-2#neuro306",
              "type": "case",
              "preview": "neuro289/ischemia-2.png",
              "previewLabel": "AX DWI"
            },
            {
              "title": "Пиогенный абсцесс: ADC",
              "url": "brain-infections.html?case306=abscess-adc#neuro306",
              "type": "case",
              "scopeNote": "Низкий ИКД в полости абсцесса; отдельно подписанная панель, не самостоятельный новый пациент.",
              "preview": "infect287/abscess-adc.png",
              "previewLabel": "AX ADC"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Кровь в одном очаге; остальные в этом примере не имеют такого susceptibility-сигнала.",
              "url": "brain-metastases.html?case306=met-3-21#neuro306",
              "type": "case",
              "preview": "neuro290/met-3-21.png",
              "previewLabel": "AX T2*"
            }
          ]
        },
        {
          "pattern": "follow",
          "entries": [
            {
              "title": "Глиома · лучевой некроз, гистология",
              "url": "glioma-followup.html?case306=hist-glioma-necrosis#neuro306",
              "type": "case"
            },
            {
              "title": "Глиома · рецидив, гистология",
              "url": "glioma-followup.html?case306=hist-glioma-recurrence#neuro306",
              "type": "case"
            },
            {
              "title": "Метастаз после СРХ · некроз, гистология",
              "url": "brain-metastases-followup.html?case306=hist-mets-necrosis#neuro306",
              "type": "case"
            },
            {
              "title": "Метастаз после СРХ · рецидив, гистология",
              "url": "brain-metastases-followup.html?case306=hist-mets-recurrence#neuro306",
              "type": "case"
            },
            {
              "title": "После операции · краевая ишемия с усилением",
              "url": "glioma-followup.html?case306=completion-postop-ischemia#neuro306",
              "type": "case",
              "preview": "neuro-completion/glioma-postop-3.jpg",
              "previewLabel": "DWI · край резекционной полости"
            },
            {
              "title": "Лучевой некроз после лечения глиомы · 26 месяцев",
              "url": "glioma-followup.html?case306=completion-radiation-necrosis#neuro306",
              "type": "case",
              "preview": "neuro-completion/glioma-rn-6.jpg",
              "previewLabel": "T2 · позднее наблюдение"
            }
          ]
        }
      ],
      "normal": {
        "name": "Теменная доля",
        "series": "ax",
        "frame": 46,
        "point": 6566,
        "image": "brain-images/ax-046.jpg"
      }
    },
    {
      "id": "white",
      "label": "Глубокое и перивентрикулярное белое вещество",
      "blocks": [
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "РС и микроангиопатия · сопоставление T2",
              "url": "demyelination.html?condition306=ms&case306=ms-t2&wmCompare=0#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "Fazekas · сравнение глубоких очагов 1–3",
              "url": "small-vessel.html?condition306=fazekas&case306=dwmh2&wmCompare=0#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "Fazekas · сравнение перивентрикулярных степеней 1–3",
              "url": "small-vessel.html?condition306=fazekas&case306=pvh2&wmCompare=1#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "ПМЛ и воспалительный вариант IRIS",
              "url": "brain-infections.html?condition306=pml&case306=pml-flair&panel306=1&infectionCompare=12#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Сливное и менее сливное поражение белого вещества",
              "url": "toxic-hypoxic.html?stage8Compare=2&condition306=dphl&case306=dphl&panel306=5#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Наследственные артериопатии · CADASIL, HTRA1, COL4A1",
              "url": "brain-clinical299.html?stage8Compare=0&condition306=genetic&case306=cadasil&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "РС · перивентрикулярные очаги FLAIR",
              "url": "demyelination.html?condition306=ms&case306=ms-pv&panel306=1#neuro306",
              "type": "case",
              "preview": "demy286/ms-pv.png",
              "previewLabel": "AX FLAIR"
            },
            {
              "title": "PVH 2",
              "url": "small-vessel.html?case306=pvh2#neuro306",
              "type": "case",
              "preview": "neuro288/pvh2.png",
              "previewLabel": "AX T2"
            },
            {
              "title": "DWMH 2",
              "url": "small-vessel.html?case306=dwmh2#neuro306",
              "type": "case",
              "preview": "neuro288/dwmh2.png",
              "previewLabel": "AX T2"
            },
            {
              "title": "CADASIL · височные полюса и наружные капсулы",
              "url": "brain-clinical299.html?case306=cadasil#neuro306",
              "type": "case",
              "preview": "neuro299/cadasil-0.jpg",
              "previewLabel": "a · FLAIR · передние височные отделы"
            },
            {
              "title": "Отсроченная постгипоксическая лейкоэнцефалопатия · до и после ухудшения",
              "url": "toxic-hypoxic.html?case306=dphl&panel306=5#neuro306",
              "type": "case",
              "preview": "neuro299/hie-4.jpg",
              "previewLabel": "E · FLAIR · при неврологическом ухудшении"
            },
            {
              "title": "ПМЛ: асимметричное поражение белого вещества",
              "url": "brain-infections.html?case306=pml-flair#neuro306",
              "type": "case",
              "preview": "infect287/pml-flair.png",
              "previewLabel": "AX FLAIR"
            },
            {
              "title": "Бало-подобный очаг при РС · исходно и через три месяца",
              "url": "demyelination.html?case306=completion-balo&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-completion/balo-1.jpg",
              "previewLabel": "FLAIR · исходно"
            },
            {
              "title": "ОДЭМ · ребёнок шести лет",
              "url": "demyelination.html?case306=completion-adem&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-completion/adem-t2-0.jpg",
              "previewLabel": "T2 · коронально"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Водораздельный инфаркт · все четыре панели",
              "url": "stroke.html?condition306=ischemia&case306=series-watershed&panel306=1#neuro306",
              "type": "compare"
            },
            {
              "title": "Водораздельный инфаркт · FLAIR, ДВИ и ИКД",
              "url": "stroke.html?condition306=ischemia&case306=ischemia-1&panel306=1&vascularCompare=0#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Отсроченные изменения белого вещества · исходно и контроль",
              "url": "toxic-hypoxic.html?stage8Compare=1&condition306=dphl&case306=dphl&panel306=1#stage8-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Лакуна или периваскулярное пространство",
              "url": "small-vessel.html?condition306=lacune-pvs&case306=lacune&wmCompare=2#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "Перивентрикулярный сигнал: отёк или шапочки",
              "url": "csf-disorders.html?stage7Compare=4&condition306=communicating&case306=edema0&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Ликворные полости: ПВП, нейроглиальная киста, порэнцефалия",
              "url": "brain-cysts.html?stage7Compare=7&condition306=pvs&case306=pvs&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Тумефактивный очаг · ДВИ, ИКД и КУ",
              "url": "demyelination.html?condition306=tdl&case306=completion-tdl&panel306=3#neuro306",
              "type": "case",
              "preview": "infect287/tdl-gd.png",
              "previewLabel": "AX T1 после Gd"
            },
            {
              "title": "Кольцевидное усиление: абсцесс, глиобластома, тумефактивная демиелинизация",
              "url": "brain-infections.html?condition306=abscess&case306=abscess-gd&panel306=1&infectionCompare=1#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Глиобластома · множественные правополушарные очаги",
              "url": "glioblastoma.html?case306=gbm-multiple#neuro306",
              "type": "case",
              "preview": "recovery305/gbm-multiple-0.jpg",
              "previewLabel": "C · предоперационная МРТ"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Микрокровоизлияния · сравнение локализаций",
              "url": "small-vessel.html?condition306=microbleeds&case306=cmb1&wmCompare=3#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "Наследственные артериопатии · кровечувствительные серии",
              "url": "brain-clinical299.html?stage8Compare=1&condition306=genetic&case306=carasil&panel306=9#stage8-comparisons",
              "type": "compare"
            }
          ]
        }
      ],
      "normal": {
        "name": "Передний рог бокового желудочка",
        "series": "ax",
        "frame": 57,
        "point": 6671,
        "image": "brain-images/ax-057.jpg"
      }
    },
    {
      "id": "callosal",
      "label": "Мозолистое тело",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Глиобластома · колено мозолистого тела",
              "url": "glioblastoma.html?case306=gbm-genu#neuro306",
              "type": "case",
              "preview": "recovery305/gbm-genu-0.jpg",
              "previewLabel": "A · МРТ"
            },
            {
              "title": "Глиобластома · височный очаг и валик мозолистого тела",
              "url": "glioblastoma.html?case306=gbm-splenium#neuro306",
              "type": "case",
              "preview": "recovery305/gbm-splenium-0.jpg",
              "previewLabel": "A · МРТ"
            }
          ]
        },
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "РС · каллозосептальный интерфейс",
              "url": "demyelination.html?condition306=ms&case306=ms-callosal&panel306=1#neuro306",
              "type": "case",
              "preview": "demy286/ms-callosal.png",
              "previewLabel": "SAG T1"
            },
            {
              "title": "Аксональное повреждение · мозолистое тело и ствол",
              "url": "brain-trauma.html?stage8Compare=4&condition306=tai&case306=PMC7192808-F5&panel306=1#stage8-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Аксональное повреждение · FLAIR, T2, ДВИ, ИКД",
              "url": "brain-trauma.html?stage8Compare=3&condition306=tai&case306=PMC7192808-F5&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Аксональное повреждение · мозолистое тело и ствол",
              "url": "brain-trauma.html?stage8Compare=4&condition306=tai&case306=PMC7192808-F5&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Травматическое аксональное повреждение · пациент 48 лет",
              "url": "brain-trauma.html?case306=PMC7192808-F5&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro291/PMC7192808-F5-2.jpg",
              "previewLabel": "C · DWI"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Аксональное повреждение · мозолистое тело и ствол",
              "url": "brain-trauma.html?stage8Compare=4&condition306=tai&case306=PMC7192808-F5&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Аксональное повреждение · белое вещество и валик",
              "url": "brain-trauma.html?case306=tai-vo312&panel306=2#neuro306",
              "type": "case",
              "preview": "trauma312/gr2.jpg",
              "previewLabel": "A–B · FLAIR · C · DWI · D · ADC"
            }
          ]
        }
      ],
      "normal": {
        "name": "Тело мозолистого тела",
        "series": "sag",
        "frame": 10,
        "point": 6642,
        "image": "brain-images/sag-010.jpg"
      }
    },
    {
      "id": "basal",
      "label": "Базальные ядра и капсулы",
      "blocks": [
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Лакуна или периваскулярное пространство",
              "url": "small-vessel.html?condition306=lacune-pvs&case306=lacune&wmCompare=2#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "ПВП · сочетание серий",
              "url": "brain-cysts.html?stage7Compare=8&condition306=pvs&case306=exp34-pvs&panel306=1#stage7-comparisons",
              "type": "compare",
              "scopeNote": "Общий дифференциальный ориентир; локализация каждой панели указана в профильном сравнении."
            }
          ]
        },
        {
          "pattern": "t1",
          "entries": [
            {
              "title": "Печёночная энцефалопатия · T1",
              "url": "toxic-hypoxic.html?stage8Compare=6&condition306=liver&case306=PMC4433303-f02&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Симметричные глубокие ядра: T1 и диффузия",
              "url": "toxic-hypoxic.html?stage8Compare=7&condition306=liver&case306=PMC4433303-f02&panel306=3#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Хроническая печёночная энцефалопатия · пациентка 69 лет",
              "url": "toxic-hypoxic.html?case306=PMC4433303-f02&panel306=4#neuro306",
              "type": "case",
              "preview": "neuro291/PMC4433303-f02-3.jpg",
              "previewLabel": "D · T1 аксиально"
            }
          ]
        },
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "Атипичный паркинсонизм · средний мозг и скорлупа",
              "url": "brain-clinical299.html?stage8Compare=3&condition306=parkinson&case306=psp&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Токсоплазмоз: множественные очаги",
              "url": "brain-infections.html?case306=toxo-t2#neuro306",
              "type": "case",
              "preview": "infect287/toxo-t2.png",
              "previewLabel": "AX T2"
            },
            {
              "title": "MSA-P · изменения скорлупы",
              "url": "brain-clinical299.html?case306=msa-real#neuro306",
              "type": "case",
              "preview": "neuro299/msa-real-0.jpg",
              "previewLabel": "Слева · T2 · скорлупа"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Микрокровоизлияния · сравнение локализаций",
              "url": "small-vessel.html?condition306=microbleeds&case306=cmb1&wmCompare=3#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "Глубокие микрокровоизлияния",
              "url": "small-vessel.html?case306=cmb1#neuro306",
              "type": "case",
              "preview": "neuro288/cmb1.png",
              "previewLabel": "AX GRE T2*"
            },
            {
              "title": "Острая гематома · AX SWI",
              "url": "stroke.html?case306=acute-4#neuro306",
              "type": "case",
              "preview": "neuro289/acute-4.png",
              "previewLabel": "AX SWI"
            },
            {
              "title": "Геморрагическая трансформация венозного инфаркта в хвостатом ядре и таламусе слева.",
              "url": "venous-aneurysm-sah.html?case306=pattern-7-1#neuro306",
              "type": "case",
              "preview": "neuro290/pattern-7-1.png",
              "previewLabel": "AX SWI"
            }
          ]
        },
        {
          "pattern": "atrophy",
          "entries": [
            {
              "title": "Атипичный паркинсонизм · MSA и PSP",
              "url": "atrophy.html?stage7Compare=5&condition306=parkinson&case306=stage7-msa&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Атипичный паркинсонизм · средний мозг и скорлупа",
              "url": "brain-clinical299.html?stage8Compare=3&condition306=parkinson&case306=psp&panel306=1#stage8-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Интоксикация метанолом · пациентка 25 лет",
              "url": "toxic-hypoxic.html?case306=PMC4433303-f04&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro291/PMC4433303-f04-1.jpg",
              "previewLabel": "B · DWI"
            }
          ]
        }
      ],
      "normal": {
        "name": "Скорлупа",
        "series": "ax",
        "frame": 64,
        "point": 6838,
        "image": "brain-images/ax-064.jpg"
      }
    },
    {
      "id": "thalamus",
      "label": "Таламусы и промежуточный мозг",
      "blocks": [
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Глубокий венозный инфаркт",
              "url": "venous-aneurysm-sah.html?condition306=deep&case306=pattern-7-0&panel306=1&vascularCompare=3#vascular-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "Паттерн Вернике · FLAIR, T2 и усиление",
              "url": "toxic-hypoxic.html?stage8Compare=4&condition306=wernicke&case306=PMC4433303-f01&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Энцефалопатия Вернике · пациентка 47 лет",
              "url": "toxic-hypoxic.html?case306=PMC4433303-f01#neuro306",
              "type": "case",
              "preview": "neuro291/PMC4433303-f01-0.jpg",
              "previewLabel": "A · корональная FLAIR"
            },
            {
              "title": "Гипоталамический паттерн",
              "url": "demyelination.html?case306=hypothalamus#neuro306",
              "type": "case",
              "preview": "demy286/hypothalamus.png",
              "previewLabel": "AX FLAIR"
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Глиобластома · множественные правополушарные очаги",
              "url": "glioblastoma.html?case306=gbm-multiple#neuro306",
              "type": "case",
              "preview": "recovery305/gbm-multiple-0.jpg",
              "previewLabel": "C · предоперационная МРТ"
            },
            {
              "title": "Глиальная опухоль гипоталамической области",
              "url": "brain-midline329.html?case306=exp34-hypothalamic-glioma#neuro306",
              "type": "case",
              "preview": "neuro-expansion/hypothalamic-glioma-0.jpg",
              "previewLabel": "T2 · аксиально"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Микрокровоизлияния · сравнение локализаций",
              "url": "small-vessel.html?condition306=microbleeds&case306=cmb1&wmCompare=3#white-matter-comparisons",
              "type": "compare"
            },
            {
              "title": "Глубокие микрокровоизлияния",
              "url": "small-vessel.html?case306=cmb1#neuro306",
              "type": "case",
              "preview": "neuro288/cmb1.png",
              "previewLabel": "AX GRE T2*"
            },
            {
              "title": "Геморрагическая трансформация венозного инфаркта в хвостатом ядре и таламусе слева.",
              "url": "venous-aneurysm-sah.html?case306=pattern-7-1#neuro306",
              "type": "case",
              "preview": "neuro290/pattern-7-1.png",
              "previewLabel": "AX SWI"
            }
          ]
        },
        {
          "pattern": "enhance",
          "entries": [
            {
              "title": "Энцефалопатия Вернике · пациентка 47 лет",
              "url": "toxic-hypoxic.html?case306=PMC4433303-f01&panel306=4#neuro306",
              "type": "case",
              "preview": "neuro291/PMC4433303-f01-3.jpg",
              "previewLabel": "D · T1 после контраста"
            }
          ]
        }
      ],
      "normal": {
        "name": "Таламус",
        "series": "ax",
        "frame": 63,
        "point": 6328,
        "image": "brain-images/ax-063.jpg"
      }
    },
    {
      "id": "midbrain",
      "label": "Средний мозг",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Пилоцитарная астроцитома · средний мозг",
              "url": "pilocytic.html?case306=pa-midbrain&panel306=5#neuro306",
              "type": "case",
              "preview": "neuro304/pa-midbrain-4.jpg",
              "previewLabel": "E · аксиальная T1 после контраста"
            }
          ]
        },
        {
          "pattern": "atrophy",
          "entries": [
            {
              "title": "Атипичный паркинсонизм · MSA и PSP",
              "url": "atrophy.html?stage7Compare=5&condition306=parkinson&case306=stage7-msa&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Атипичный паркинсонизм · средний мозг и скорлупа",
              "url": "brain-clinical299.html?stage8Compare=3&condition306=parkinson&case306=psp&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "PSP · атрофия среднего мозга",
              "url": "brain-clinical299.html?case306=psp#neuro306",
              "type": "case",
              "preview": "neuro299/psp-0.jpg",
              "previewLabel": "Сагиттальная T1 · симптом колибри"
            }
          ]
        },
        {
          "pattern": "structure",
          "entries": [
            {
              "title": "Киари 1,5 · положение ствола и obex",
              "url": "chiari.html?stage7Compare=1&condition306=chiari15&case306=chiari-15a&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Вторичные изменения ствола и инфаркты",
              "url": "brain-trauma.html?stage8Compare=6&condition306=herniation&case306=PMC7192808-F9&panel306=1#stage8-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Аксональное повреждение · ствол мозга",
              "url": "brain-trauma.html?case306=tai-stem312#neuro306",
              "type": "case",
              "preview": "trauma312/JMDH-17-2921-g0004-1.png",
              "previewLabel": "A · SWI"
            }
          ]
        },
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "Вторичное повреждение ножки мозга · феномен Кернохана",
              "url": "brain-trauma.html?case306=PMC7192808-F9#neuro306",
              "type": "case",
              "scopeNote": "Вторичное повреждение ножки мозга после дислокации; не первичная ишемия без контекста.",
              "preview": "neuro291/PMC7192808-F9-0.jpg",
              "previewLabel": "C · T2"
            }
          ]
        }
      ],
      "normal": {
        "name": "Средний мозг",
        "series": "sag",
        "frame": 8,
        "point": 5812,
        "image": "brain-images/sag-008.jpg"
      }
    },
    {
      "id": "pons",
      "label": "Мост",
      "blocks": [
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "Осмотическая демиелинизация · мост",
              "url": "toxic-hypoxic.html?stage8Compare=5&condition306=ods&case306=PMC4433303-f03&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Осмотическая демиелинизация · пациент 49 лет",
              "url": "toxic-hypoxic.html?case306=PMC4433303-f03#neuro306",
              "type": "case",
              "preview": "neuro291/PMC4433303-f03-0.jpg",
              "previewLabel": "A · аксиальная T2"
            },
            {
              "title": "Телеангиэктазия моста · AX T2",
              "url": "vascular-malformations.html?case306=tel-00&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro290/tel-00.png",
              "previewLabel": "AX T2",
              "scopeNote": "T2; усиление и магнитная восприимчивость — отдельно."
            }
          ]
        },
        {
          "pattern": "enhance",
          "entries": [
            {
              "title": "Телеангиэктазия моста · шесть панелей",
              "url": "vascular-malformations.html?condition306=telangiectasia&case306=series-tel&panel306=1#neuro306",
              "type": "compare"
            },
            {
              "title": "Телеангиэктазия моста · T2, усиление и SWI",
              "url": "vascular-malformations.html?condition306=telangiectasia&case306=tel-00&panel306=1&vascularCompare=2#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Телеангиэктазия моста · AX T1 +C",
              "url": "vascular-malformations.html?case306=tel-02&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro290/tel-02.png",
              "previewLabel": "AX T1 +C"
            },
            {
              "title": "Телеангиэктазия и понтинная ВАР",
              "url": "vascular-malformations.html?case306=tel-dva-0#neuro306",
              "type": "case",
              "preview": "neuro290/tel-dva-0.png",
              "previewLabel": "AX T1 +C"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Телеангиэктазия моста · T2, усиление и SWI",
              "url": "vascular-malformations.html?condition306=telangiectasia&case306=tel-00&panel306=1&vascularCompare=2#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Аксональное повреждение · мозолистое тело и ствол",
              "url": "brain-trauma.html?stage8Compare=4&condition306=tai&case306=PMC7192808-F5&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Телеангиэктазия моста · AX SWI",
              "url": "vascular-malformations.html?case306=tel-11&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro290/tel-11.png",
              "previewLabel": "AX SWI"
            },
            {
              "title": "Аксональное повреждение · ствол мозга",
              "url": "brain-trauma.html?case306=tai-stem312#neuro306",
              "type": "case",
              "preview": "trauma312/JMDH-17-2921-g0004-1.png",
              "previewLabel": "A · SWI"
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Усиление дополнительного понтинного очага; предположен метастаз по клиническому контексту.",
              "url": "brain-metastases.html?case306=met-2-21#neuro306",
              "type": "case",
              "preview": "neuro290/met-2-21.png",
              "previewLabel": "AX T1 +C"
            },
            {
              "title": "Диффузная срединная глиома: мало усиления",
              "url": "diffuse-gliomas.html?case306=pediatric-dmg#neuro306",
              "type": "case",
              "preview": "neuro306-panels/pediatric-006a-0.jpg",
              "previewLabel": "A · AX T2"
            }
          ]
        }
      ],
      "normal": {
        "name": "Мост",
        "series": "ax",
        "frame": 97,
        "point": 5819,
        "image": "brain-images/ax-097.jpg"
      }
    },
    {
      "id": "medulla",
      "label": "Продолговатый мозг и краниовертебральный переход",
      "blocks": [
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Острый левосторонний инфаркт продолговатого мозга",
              "url": "stroke.html?case306=oa-medulla-12552016&panel306=1#neuro306",
              "type": "case",
              "preview": "brain-nav-external/medulla-dwi.jpg",
              "previewLabel": "DWI · аксиально"
            }
          ]
        },
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "Острый левосторонний инфаркт продолговатого мозга",
              "url": "stroke.html?case306=oa-medulla-12552016&panel306=2#neuro306",
              "type": "case",
              "preview": "brain-nav-external/medulla-flair.jpg",
              "previewLabel": "FLAIR · аксиально"
            },
            {
              "title": "NMOSD · область area postrema",
              "url": "demyelination.html?condition306=nmosd&case306=postrema&panel306=1#neuro306",
              "type": "case",
              "preview": "demy286/postrema.png",
              "previewLabel": "SAG T2"
            }
          ]
        },
        {
          "pattern": "structure",
          "entries": [
            {
              "title": "Киари I",
              "url": "chiari.html?condition306=chiari&case306=chiari-1&panel306=1#cases",
              "type": "case"
            },
            {
              "title": "Киари 1,5",
              "url": "chiari.html?condition306=chiari15&case306=chiari-15a&panel306=1#cases",
              "type": "case"
            },
            {
              "title": "Киари 1,5 · положение ствола и obex",
              "url": "chiari.html?stage7Compare=1&condition306=chiari15&case306=chiari-15a&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Киари I и приобретённое опущение",
              "url": "chiari.html?stage7Compare=2&condition306=chiari&case306=chiari-1&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Эпендимома задней черепной ямки · PFB по публикации",
              "url": "ependymal.html?case306=ep-pfb&panel306=4#neuro306",
              "type": "case",
              "scopeNote": "Смежная опухоль ЗЧЯ и компрессия ствола; не первичный очаг в продолговатом мозге.",
              "preview": "neuro301/ep-pfb-3.jpg",
              "previewLabel": "D · сагиттальная T1 после контраста"
            }
          ]
        }
      ],
      "normal": {
        "name": "Продолговатый мозг",
        "series": "ax",
        "frame": 108,
        "point": 5808,
        "image": "brain-images/ax-108.jpg"
      }
    },
    {
      "id": "cerebellum",
      "label": "Мозжечок и его миндалины",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Пилоцитарная астроцитома · киста с узлом",
              "url": "pilocytic.html?case306=pa-cerebellum&panel306=4#neuro306",
              "type": "case",
              "preview": "neuro301/pa-cerebellum-3.jpg",
              "previewLabel": "D · аксиальная T1 после контраста"
            },
            {
              "title": "Гемангиобластома · кистозно-солидный вариант",
              "url": "hemangioblastoma.html?case306=hb&panel306=4#neuro306",
              "type": "case",
              "preview": "neuro301/hb-3.jpg",
              "previewLabel": "D · аксиальная T1 после контраста"
            },
            {
              "title": "Глиобластома мозжечка · редкая локализация",
              "url": "glioblastoma.html?case306=gbm-cerebellum#neuro306",
              "type": "case",
              "preview": "recovery305/gbm-cerebellum-0.jpg",
              "previewLabel": "A · МРТ"
            },
            {
              "title": "Кольцевидное усиление с масс-эффектом на IV желудочек.",
              "url": "brain-metastases.html?case306=met-2-01&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro290/met-2-01.png",
              "previewLabel": "AX T1 +C",
              "scopeNote": "Мозжечковый очаг с масс-эффектом на IV желудочек, не первичная опухоль его просвета."
            },
            {
              "title": "Медуллобластома: диффузия, усиление и дополнительные методы",
              "url": "brain-oncology-reference327.html?case306=pediatric-medullo#neuro306",
              "type": "case",
              "scopeNote": "Срединная опухоль задней черепной ямки; точный компартмент уточняется в профильном разборе.",
              "preview": "neuro306-panels/pediatric-001a-0.jpg",
              "previewLabel": "A · AX T2"
            }
          ]
        },
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Mega cisterna magna",
              "url": "brain-cysts.html?condition306=mega#neuro306",
              "type": "reference"
            },
            {
              "title": "Киари I",
              "url": "chiari.html?condition306=chiari&case306=chiari-1&panel306=1#cases",
              "type": "case"
            },
            {
              "title": "Киари I и приобретённое опущение",
              "url": "chiari.html?stage7Compare=2&condition306=chiari&case306=chiari-1&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Микрокровоизлияния · сравнение локализаций",
              "url": "small-vessel.html?condition306=microbleeds&case306=cmb1&wmCompare=3#white-matter-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "structure",
          "entries": [
            {
              "title": "Измерение по линии Мак-Рея",
              "url": "chiari.html?condition306=measure&case306=chiari-measure-a&panel306=1#cases",
              "type": "case"
            },
            {
              "title": "Киари I и измерение по линии Мак-Рея",
              "url": "chiari.html?stage7Compare=0&condition306=chiari&case306=chiari-1&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Пилоцитарная астроцитома · киста с узлом",
              "url": "pilocytic.html?case306=pa-cerebellum&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro301/pa-cerebellum-2.jpg",
              "previewLabel": "C · ADC — измеряемый коэффициент диффузии"
            },
            {
              "title": "Гемангиобластома · кистозно-солидный вариант",
              "url": "hemangioblastoma.html?case306=hb&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro301/hb-2.jpg",
              "previewLabel": "C · ADC — измеряемый коэффициент диффузии"
            }
          ]
        },
        {
          "pattern": "vascular",
          "entries": [
            {
              "title": "Мозжечковая ВАР · COR 3D T1 +C",
              "url": "vascular-malformations.html?case306=dva-cerebellum-0#neuro306",
              "type": "case",
              "preview": "neuro290/dva-cerebellum-0.png",
              "previewLabel": "COR 3D T1 +C"
            }
          ]
        },
        {
          "pattern": "follow",
          "entries": [
            {
              "title": "Перфузия: постлечебные изменения · AX T1 +C",
              "url": "brain-metastases-followup.html?case306=cbv-10#neuro306",
              "type": "case",
              "preview": "neuro290/cbv-10.png",
              "previewLabel": "AX T1 +C"
            }
          ]
        }
      ],
      "normal": {
        "name": "Задняя доля мозжечка",
        "series": "ax",
        "frame": 108,
        "point": 6274,
        "image": "brain-images/ax-108.jpg"
      }
    },
    {
      "id": "ventricles",
      "label": "Боковые и III желудочек, водопровод",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Хордоидная глиома III желудочка · три плоскости",
              "url": "brain-ventricular328.html?case306=oa-chordoid-6913282&panel306=1#neuro306",
              "type": "case",
              "preview": "brain-nav-external/chordoid-d.jpg",
              "previewLabel": "T1 после контраста · сагиттально"
            },
            {
              "title": "Центральная нейроцитома · септальная связь и микрокисты",
              "url": "neurocytoma.html?case306=cn&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro302/cn-1.jpg",
              "previewLabel": "B · аксиальная T1 после контраста"
            },
            {
              "title": "Менингиома бокового желудочка · без дурального основания",
              "url": "meningioma.html?case306=exp34-iv-meningioma#neuro306",
              "type": "case",
              "preview": "neuro-expansion/iv-meningioma-0.jpg",
              "previewLabel": "T2 · аксиально"
            },
            {
              "title": "Внутрижелудочковый метастаз плоскоклеточного рака лёгкого",
              "url": "brain-metastases.html?case306=exp34-iv-met&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-expansion/iv-met-1.jpg",
              "previewLabel": "T1 после контраста · коронально"
            },
            {
              "title": "Хордоидная глиома III желудочка · опубликованный случай",
              "url": "brain-ventricular328.html?case306=exp34-chordoid&panel306=4#neuro306",
              "type": "case",
              "preview": "neuro-expansion/chordoid-3.jpg",
              "previewLabel": "T1 после контраста · сагиттально"
            },
            {
              "title": "SEGA у ребёнка8 лет с туберозным склерозом",
              "url": "brain-ventricular328.html?case306=exp34-import-sega&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro-expansion/import-sega-2.jpg",
              "previewLabel": "C · Корональная T1 после контраста"
            },
            {
              "title": "Папиллома сосудистого сплетения · мальчик10 лет",
              "url": "brain-oncology-reference327.html?case306=exp34-import-plexus&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro-expansion/import-plexus-2.jpg",
              "previewLabel": "C · Корональная T1 после контраста"
            }
          ]
        },
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Обструктивная гидроцефалия",
              "url": "csf-disorders.html?condition306=obstruction&case306=aqueduct1&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro288/aqueduct1.png",
              "previewLabel": "SAG heavily T2 3D-SPACE"
            },
            {
              "title": "Сообщающаяся / вторичная гидроцефалия",
              "url": "csf-disorders.html?condition306=communicating&case306=edema1&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro288/edema1.png",
              "previewLabel": "AX FLAIR"
            },
            {
              "title": "Нормотензивная гидроцефалия · DESH",
              "url": "csf-disorders.html?condition306=nph&case306=nph&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro288/nph.png",
              "previewLabel": "COR T1"
            },
            {
              "title": "Расширение ex vacuo · атрофический паттерн",
              "url": "csf-disorders.html?condition306=exvacuo&case306=exvacuo&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro288/exvacuo.png",
              "previewLabel": "COR T1"
            },
            {
              "title": "Нормотензивная гидроцефалия и ex vacuo",
              "url": "csf-disorders.html?stage7Compare=0&condition306=nph&case306=nph&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "НТГ · индекс Эванса и каллозальный угол",
              "url": "csf-disorders.html?stage7Compare=1&condition306=nph&case306=evans&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Водопровод · норма и обструкция",
              "url": "csf-disorders.html?stage7Compare=3&condition306=obstruction&case306=aqueduct0&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Киста и блок водопровода",
              "url": "csf-disorders.html?stage7Compare=7&condition306=obstruction&case306=aqueduct1&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Коллоидная киста · T1/T2",
              "url": "brain-cysts.html?stage7Compare=4&condition306=colloid&case306=colloid-t1&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Коллоидная киста · SAG T1",
              "url": "brain-cysts.html?case306=colloid-t1#neuro306",
              "type": "case",
              "preview": "neuro289/colloid-t1.png",
              "previewLabel": "SAG T1"
            },
            {
              "title": "Перивентрикулярные «шапочки»: имитатор",
              "url": "csf-disorders.html?case306=edema2#neuro306",
              "type": "case",
              "preview": "neuro288/edema2.png",
              "previewLabel": "AX FLAIR"
            },
            {
              "title": "Порэнцефалическая полость · AX T2",
              "url": "brain-cysts.html?case306=porencephaly#neuro306",
              "type": "case",
              "scopeNote": "Пример полости, сообщающейся с желудочком; не перивентрикулярный очаг.",
              "preview": "neuro289/porencephaly.png",
              "previewLabel": "AX T2"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Внутрижелудочковое кровоизлияние",
              "url": "brain-trauma.html?condition306=ivh&case306=traumatic-ivh312&panel306=1#neuro306",
              "type": "case",
              "preview": "trauma312/JMDH-17-2921-g0008-1.png",
              "previewLabel": "A · FLAIR"
            },
            {
              "title": "САК и внутрижелудочковая кровь · FLAIR",
              "url": "brain-trauma.html?stage8Compare=5&condition306=sah&case306=traumatic-sah312&panel306=1#stage8-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Центральная нейроцитома · септальная связь и микрокисты",
              "url": "neurocytoma.html?case306=cn&panel306=6#neuro306",
              "type": "case",
              "preview": "neuro302/cn-5.jpg",
              "previewLabel": "B · ADC — измеряемый коэффициент диффузии"
            },
            {
              "title": "Вентрикулит",
              "url": "brain-infections.html?condition306=ventriculitis&case306=completion-ventriculitis&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro-completion/ventriculitis-acute-0.jpg",
              "previewLabel": "DWI · третьи сутки, уровень A"
            },
            {
              "title": "Вентрикулит: исходные и контрольные кадры",
              "url": "brain-infections.html?condition306=ventriculitis&case306=completion-ventriculitis&panel306=1&infectionCompare=4#infection-comparisons",
              "type": "compare"
            }
          ]
        }
      ],
      "normal": {
        "name": "Передний рог бокового желудочка",
        "series": "ax",
        "frame": 57,
        "point": 6671,
        "image": "brain-images/ax-057.jpg"
      }
    },
    {
      "id": "fourth",
      "label": "IV желудочек",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "RGNT · IV желудочек, T2",
              "url": "glioneuronal.html?case306=oa-rgnt-8369514&panel306=1#neuro306",
              "type": "case",
              "preview": "brain-nav-external/rgnt-t2.jpg",
              "previewLabel": "T2 · аксиально"
            },
            {
              "title": "Эпендимома задней черепной ямки · PFB по публикации",
              "url": "ependymal.html?case306=ep-pfb&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro301/ep-pfb-2.jpg",
              "previewLabel": "C · аксиальная T1 после контраста"
            },
            {
              "title": "Эпендимома: IV желудочек и выход через Люшка",
              "url": "ependymal.html?case306=pediatric-ependymoma&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro306-panels/pediatric-009-1.jpg",
              "previewLabel": "B · AX T2"
            },
            {
              "title": "Субэпендимома IV желудочка · спектр усиления",
              "url": "ependymal.html?case306=subependymoma&panel306=4#neuro306",
              "type": "case",
              "preview": "neuro304/subependymoma-3.jpg",
              "previewLabel": "D · аксиальная T2"
            },
            {
              "title": "RGNT · образование IV желудочка",
              "url": "glioneuronal.html?case306=exp34-rgnt&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-expansion/rgnt-1.jpg",
              "previewLabel": "T2 · аксиально"
            }
          ]
        },
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Обструктивная гидроцефалия",
              "url": "csf-disorders.html?condition306=obstruction&case306=aqueduct1&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro288/aqueduct1.png",
              "previewLabel": "SAG heavily T2 3D-SPACE"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Эпендимома: IV желудочек и выход через Люшка",
              "url": "ependymal.html?case306=pediatric-ependymoma&panel306=6#neuro306",
              "type": "case",
              "preview": "neuro306-panels/pediatric-009-5.jpg",
              "previewLabel": "F · ADC"
            }
          ]
        }
      ],
      "normal": {
        "name": "IV желудочек",
        "series": "ax",
        "frame": 103,
        "point": 6099,
        "image": "brain-images/ax-103.jpg"
      }
    },
    {
      "id": "pineal",
      "label": "Пинеальная область",
      "blocks": [
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Пинеальная",
              "url": "brain-cysts.html?condition306=pineal&case306=exp34-pineal-cyst&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro-expansion/pineal-cyst-0.jpg",
              "previewLabel": "FLAIR · аксиально"
            },
            {
              "title": "Пинеальная киста · сдавление водопровода",
              "url": "brain-cysts.html?stage7Compare=3&condition306=pineal&case306=exp34-pineal-cyst&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Герминогенная опухоль: пинеальный и супраселлярный очаги",
              "url": "brain-oncology-reference327.html?case306=pediatric-bifocal&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro306-panels/pediatric-012-2.jpg",
              "previewLabel": "C · SAG T1 после Gd"
            },
            {
              "title": "Пинеальная тератома · неоднородный МР-сигнал",
              "url": "brain-oncology-reference327.html?case306=exp34-teratoma#neuro306",
              "type": "case",
              "preview": "neuro-expansion/teratoma-0.jpg",
              "previewLabel": "T1 до контраста · сагиттально"
            },
            {
              "title": "PPTID · пинеальная опухоль промежуточной дифференцировки",
              "url": "brain-oncology-reference327.html?case306=exp34-pptid&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro-expansion/pptid-2.jpg",
              "previewLabel": "T1 после контраста · сагиттально"
            },
            {
              "title": "Пинеоцитома · женщина 65 лет",
              "url": "brain-oncology-reference327.html?case306=exp34-import-pineal-parenchymal&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-expansion/import-pineal-parenchymal-1.jpg",
              "previewLabel": "b · T1 после контраста, аксиально"
            },
            {
              "title": "Пинеобластома · ребёнок 18 месяцев",
              "url": "brain-oncology-reference327.html?case306=exp34-pineoblastoma&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro-expansion/pineoblastoma-2.jpg",
              "previewLabel": "T1 после контраста · сагиттально"
            }
          ]
        },
        {
          "pattern": "structure",
          "entries": [
            {
              "title": "Пинеальная киста · сдавление водопровода",
              "url": "brain-cysts.html?stage7Compare=3&condition306=pineal&case306=exp34-pineal-cyst&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "t1",
          "entries": [
            {
              "title": "Пинеальная липома · подтверждение жирового сигнала",
              "url": "brain-cysts.html?case306=exp34-lipoma#neuro306",
              "type": "case",
              "preview": "neuro-expansion/lipoma-0.jpg",
              "previewLabel": "T1 до контраста · сагиттально"
            }
          ]
        }
      ],
      "normal": {
        "name": "Шишковидная железа",
        "series": "cor",
        "frame": 90,
        "point": 3837,
        "image": "brain-images/cor-090.jpg"
      }
    },
    {
      "id": "sellar",
      "label": "Гипофиз и супраселлярная область",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Нефункционирующая макроаденома · Knosp 4 по источнику",
              "url": "sellar.html?case306=pitnet-3&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro300/pitnet-3-0.jpg",
              "previewLabel": "Корональная T1 после контраста · до операции",
              "scopeNote": "Другой опубликованный пациент; предоперационный КУ-кадр. Остальные серии в профильном разделе."
            },
            {
              "title": "Соматотропная микроаденома · прицельные корональные серии",
              "url": "sellar.html?case306=exp34-pitnet-micro&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-expansion/pitnet-micro-1.jpg",
              "previewLabel": "T1 после контраста · коронально"
            },
            {
              "title": "Адамантиноматозная краниофарингиома",
              "url": "craniopharyngioma.html?case306=acp#neuro306",
              "type": "case",
              "preview": "neuro301/acp-0.jpg",
              "previewLabel": "A · сагиттальная T2"
            },
            {
              "title": "Папиллярная краниофарингиома · взрослый пациент",
              "url": "craniopharyngioma.html?case306=pcp&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro301/pcp-2.jpg",
              "previewLabel": "C · сагиттальная T1 после контраста"
            },
            {
              "title": "Гипоталамическая гамартома · связь с серым бугром",
              "url": "epilepsy.html?case306=exp34-hamartoma#neuro306",
              "type": "case",
              "preview": "neuro-expansion/hamartoma-0.jpg",
              "previewLabel": "T2 · сагиттально"
            }
          ]
        },
        {
          "pattern": "enhance",
          "entries": [
            {
              "title": "Гипофизит · нативная T1, T2 и усиление",
              "url": "sellar.html?case306=exp34-hypophysitis-pattern&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro-expansion/hypophysitis-pattern-2.jpg",
              "previewLabel": "T1 после контраста · сагиттально"
            },
            {
              "title": "Саркоидоз · инфильтративное поражение железы и воронки",
              "url": "sellar.html?case306=exp34-stalk-sarcoid&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro-expansion/stalk-sarcoid-2.jpg",
              "previewLabel": "T1 после контраста · коронально"
            },
            {
              "title": "Knosp 3A · верхний отдел кавернозного синуса",
              "url": "sellar.html?case306=knosp3a#neuro306",
              "type": "case",
              "preview": "recovery305/knosp3a-0.jpg",
              "previewLabel": "A1 · корональная предоперационная МРТ"
            },
            {
              "title": "Лимфоцитарный гипофизит · железа и воронка",
              "url": "sellar.html?case306=exp34-hypophysitis-tissue&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-expansion/hypophysitis-tissue-1.jpg",
              "previewLabel": "T1 после контраста · коронально"
            },
            {
              "title": "Метастаз рака щитовидной железы · селлярный инфильтративный дифряд",
              "url": "sellar.html?case306=exp34-stalk-met&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-expansion/stalk-met-1.jpg",
              "previewLabel": "T1 после контраста · сагиттально"
            }
          ]
        },
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Кармана Ратке",
              "url": "brain-cysts.html?condition306=rathke&case306=exp34-import-rathke&panel306=1#neuro306",
              "type": "case",
              "preview": "neuro-expansion/import-rathke-0.jpg",
              "previewLabel": "A · T2 сагиттально"
            },
            {
              "title": "Киста Ратке · внутрикистозный узел",
              "url": "brain-cysts.html?stage7Compare=5&condition306=rathke&case306=exp34-import-rathke&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Внутричерепная гипертензия · пустое седло и орбиты",
              "url": "csf-disorders.html?stage7Compare=6&condition306=high&case306=stage7-iih11&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Апоплексия макроаденомы · острый / ранний подострый пример",
              "url": "sellar.html?case306=completion-apoplexy-acute&panel306=5#neuro306",
              "type": "case",
              "preview": "neuro-completion/apoplexy-acute-4.jpg",
              "previewLabel": "T2 · коронально"
            },
            {
              "title": "Апоплексия · подострое кровоизлияние и компрессия зрительных путей",
              "url": "sellar.html?case306=completion-apoplexy-subacute&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-completion/apoplexy-subacute-1.jpg",
              "previewLabel": "T1 до контраста · коронально"
            }
          ]
        }
      ],
      "normal": {
        "name": "Задняя доля гипофиза",
        "series": "cor",
        "frame": 60,
        "point": 3834,
        "image": "brain-images/cor-060.jpg"
      }
    },
    {
      "id": "cpa",
      "label": "Мостомозжечковый угол и внутренний слуховой проход",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Кистозная вестибулярная шваннома · один пациент",
              "url": "vestibular.html?case306=oa-vs-10669422&panel306=1#neuro306",
              "type": "case",
              "preview": "brain-nav-external/vs-a.jpg",
              "previewLabel": "T1 после контраста · аксиально"
            },
            {
              "title": "Реальные МРТ · Koos I–IV",
              "url": "vestibular.html?case306=koos&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro300/koos-2.jpg",
              "previewLabel": "Koos III · T1 после контраста"
            },
            {
              "title": "Менингиома мостомозжечкового угла",
              "url": "meningioma.html?case306=PMC3948902-Fig10#neuro306",
              "type": "case",
              "preview": "neuro291/PMC3948902-Fig10-0.jpg",
              "previewLabel": "T1 после контраста · аксиально"
            },
            {
              "title": "NF2 · внутричерепные шванномы и менингиомы",
              "url": "neurofibromatosis.html?condition306=nf2vest&case306=vestibular-bilateral&panel306=1#neuro306",
              "type": "case",
              "preview": "neurofibromatosis/vestibular-bilateral.jpg",
              "previewLabel": "Аксиальная T1 после контраста · A–C",
              "scopeNote": "Исходная составная фигура: двусторонние вестибулярные шванномы, V нервы и менингиома; разные панели не выдаются за одну серию.",
              "derivedPreview": true
            },
            {
              "title": "AT/RT: неоднородная опухоль ЗЧЯ у маленького ребёнка",
              "url": "brain-oncology-reference327.html?case306=pediatric-atrt&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro306-panels/pediatric-004a-1.jpg",
              "previewLabel": "B · AX T1 после Gd"
            }
          ]
        },
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Арахноидальная и эпидермоидная киста",
              "url": "brain-cysts.html?stage7Compare=1&condition306=arachnoid&case306=arach-ax&panel306=1#stage7-comparisons",
              "type": "compare",
              "scopeNote": "Сравнительные примеры жидкостных образований в других локализациях; не выдаются за случай ММУ."
            },
            {
              "title": "Эпидермоид · FLAIR и ДВИ",
              "url": "brain-cysts.html?stage7Compare=2&condition306=epidermoid&case306=epid-flair&panel306=1#stage7-comparisons",
              "type": "compare",
              "scopeNote": "Сравнительные примеры жидкостных образований в других локализациях; не выдаются за случай ММУ."
            }
          ]
        },
        {
          "pattern": "nerve",
          "entries": [
            {
              "title": "VII нерв · контакт и деформация",
              "url": "nvc310.html?stage8Compare=2&condition306=vii-contact&case306=vii-contact&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "VII и VIII · анатомия и сегменты",
              "url": "nvc310.html?stage8Compare=4&condition306=anatomy&case306=vii-recon&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "VIII нерв · сопоставление CISS и TOF",
              "url": "nvc310.html?stage8Compare=5&condition306=viii&case306=stage8-viii&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "VIII нерв · вестибулярный контакт",
              "url": "nvc310.html?condition306=viii&case306=stage8-viii&panel306=1#neuro306",
              "type": "case",
              "preview": "temporal-bone/viii-conflict-ciss.webp",
              "previewLabel": "A · 3D CISS",
              "scopeNote": "Исходная панель CISS; контакт не доказывает симптомность.",
              "derivedPreview": true
            }
          ]
        }
      ],
      "normal": {
        "name": "Мостомозжечковый угол",
        "series": "ax",
        "frame": 112,
        "point": 5980,
        "image": "brain-images/ax-112.jpg"
      }
    },
    {
      "id": "meninges",
      "label": "Оболочки и внеаксиальные пространства",
      "blocks": [
        {
          "pattern": "enhance",
          "entries": [
            {
              "title": "Менингит",
              "url": "brain-infections.html?condition306=meningitis&case306=completion-meningitis&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-completion/meningitis-post.jpg",
              "previewLabel": "FLAIR после контраста · аксиально"
            },
            {
              "title": "Гипертрофический пахименингит",
              "url": "brain-infections.html?condition306=pachy&case306=inflammation-pachy&panel306=1#neuro306",
              "type": "case"
            },
            {
              "title": "Менингит: нативная FLAIR, постконтрастная FLAIR и T1",
              "url": "brain-infections.html?condition306=meningitis&case306=completion-meningitis&panel306=1&infectionCompare=6#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Лептоменингеальное и пахименингеальное усиление",
              "url": "brain-infections.html?condition306=meningitis&case306=completion-meningitis&panel306=2&infectionCompare=7#infection-comparisons",
              "type": "compare"
            },
            {
              "title": "Внутричерепная гипотензия · мозг и оболочки",
              "url": "csf-disorders.html?stage7Compare=5&condition306=low&case306=stage7-sih&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Лептоменингеальное усиление; злокачественные клетки в ликворе подтвердили диагноз.",
              "url": "brain-metastases.html?case306=met-7-11#neuro306",
              "type": "case",
              "preview": "neuro290/met-7-11.png",
              "previewLabel": "COR T1 +C"
            },
            {
              "title": "Субдуральная эмпиема · распространение вдоль серпа и конвекситально",
              "url": "brain-infections.html?case306=completion-empyema-enhancement#neuro306",
              "type": "case",
              "preview": "neuro-completion/empyema-postcontrast-4.jpg",
              "previewLabel": "T1 после контраста · панель E"
            },
            {
              "title": "Эмпиема",
              "url": "brain-infections.html?condition306=empyema&case306=completion-empyema&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro-completion/empyema-recurrent.jpg",
              "previewLabel": "T1 с подавлением жира после контраста · рецидив через три недели после краниэктомии"
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Менингиома en plaque",
              "url": "meningioma.html?case306=PMC3948902-Fig6#neuro306",
              "type": "case",
              "preview": "neuro291/PMC3948902-Fig6-0.jpg",
              "previewLabel": "T1 после контраста · коронально"
            },
            {
              "title": "Имитатор: дуральный метастаз",
              "url": "meningioma.html?case306=PMC3948902-Fig20#neuro306",
              "type": "case",
              "preview": "neuro291/PMC3948902-Fig20-0.jpg",
              "previewLabel": "T1 после контраста · коронально"
            },
            {
              "title": "Многоочаговая дуральная лимфома",
              "url": "cns-lymphoma.html?case306=exp34-import-dural-lymphoma&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-expansion/import-dural-lymphoma-1.jpg",
              "previewLabel": "b · T1 после контраста · аксиально"
            },
            {
              "title": "Солитарная фиброзная опухоль · опубликованный случай",
              "url": "brain-oncology-reference327.html?case306=exp34-import-sft&panel306=2#neuro306",
              "type": "case",
              "preview": "neuro-expansion/import-sft-1.jpg",
              "previewLabel": "b · T1 после контраста · аксиально"
            },
            {
              "title": "Вовлечение верхнего сагиттального синуса",
              "url": "meningioma.html?case306=PMC3948902-Fig14#neuro306",
              "type": "case",
              "preview": "neuro291/PMC3948902-Fig14-0.jpg",
              "previewLabel": "T1 после контраста · аксиально"
            }
          ]
        },
        {
          "pattern": "csf",
          "entries": [
            {
              "title": "Арахноидальная",
              "url": "brain-cysts.html?condition306=arachnoid&case306=stage7-arach&panel306=1#neuro306",
              "type": "case"
            },
            {
              "title": "Арахноидальная киста · три плоскости",
              "url": "brain-cysts.html?stage7Compare=0&condition306=arachnoid&case306=arach-ax&panel306=1#stage7-comparisons",
              "type": "compare"
            },
            {
              "title": "Гигрома",
              "url": "brain-trauma.html?condition306=hygroma#neuro306",
              "type": "reference"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Конвекситальное САК · исходно и контроль",
              "url": "venous-aneurysm-sah.html?condition306=csah&case306=csah&panel306=1&vascularCompare=5#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Субдуральная гематома",
              "url": "brain-trauma.html?condition306=sdh&case306=subdural-mr312&panel306=1#neuro306",
              "type": "case",
              "preview": "trauma312/JMDH-17-2921-g0006-1.png",
              "previewLabel": "A · FLAIR"
            },
            {
              "title": "Эпидуральная гематома",
              "url": "brain-trauma.html?condition306=edh&case306=epidural-mr312&panel306=1#neuro306",
              "type": "case",
              "preview": "trauma312/JMDH-17-2921-g0005-1.png",
              "previewLabel": "A · T2, коллекция"
            },
            {
              "title": "Субдуральная и эпидуральная гематома · МРТ",
              "url": "brain-trauma.html?stage8Compare=1&condition306=sdh&case306=subdural-mr312&panel306=1#stage8-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Эмпиема: парафальцинное скопление и рецидив",
              "url": "brain-infections.html?condition306=empyema&case306=completion-empyema&panel306=1&infectionCompare=5#infection-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "t1",
          "entries": [
            {
              "title": "Разрыв дермоидной кисты · SAG T1",
              "url": "brain-cysts.html?case306=dermoid-rupture#neuro306",
              "type": "case",
              "preview": "neuro289/dermoid-rupture.png",
              "previewLabel": "SAG T1"
            }
          ]
        }
      ],
      "normal": {
        "name": "Твёрдая мозговая оболочка",
        "series": "ax",
        "frame": 67,
        "point": 5620,
        "image": "brain-images/ax-067.jpg"
      }
    },
    {
      "id": "nerves",
      "label": "Черепные нервы · V, VII, VIII, IX",
      "blocks": [
        {
          "pattern": "nerve",
          "entries": [
            {
              "title": "V нерв · морфологическая компрессия",
              "url": "nvc310.html?condition306=v-compression&case306=v-indentation&panel306=1#neuro306",
              "type": "case",
              "preview": "nvc310/hao-1.png",
              "previewLabel": "a · MRTA · авторская оценка 2 балла в этой плоскости"
            },
            {
              "title": "V нерв · контакт без деформации",
              "url": "nvc310.html?condition306=v-contact&case306=v-contact-fiesta&panel306=1#neuro306",
              "type": "case",
              "preview": "nvc310/v-contact-fig1.png",
              "previewLabel": "FIESTA · аксиальная и корональная реконструкции",
              "scopeNote": "Исходная фигура двух реконструкций.",
              "derivedPreview": true
            },
            {
              "title": "VII нерв · контакт",
              "url": "nvc310.html?condition306=vii-contact&case306=vii-contact&panel306=1#neuro306",
              "type": "case",
              "preview": "nvc310/li4-a.png",
              "previewLabel": "a · 3D FIESTA-C · AX: AICA касается VII нерва"
            },
            {
              "title": "VII нерв · деформация",
              "url": "nvc310.html?condition306=vii-deformity&case306=vii-deformity&panel306=1#neuro306",
              "type": "case",
              "preview": "nvc310/li4-d.png",
              "previewLabel": "d · 3D FIESTA-C · AX: VA деформирует VII нерв"
            },
            {
              "title": "Бессимптомные находки VII",
              "url": "nvc310.html?condition306=incidental&case306=asym-contact&panel306=1#neuro306",
              "type": "case",
              "preview": "nvc310/saman-fig8-original.jpg",
              "previewLabel": "A — AX; B — COR CISS. VII: жёлтая стрелка; VA: красная."
            },
            {
              "title": "VIII нерв · вестибулярный контакт",
              "url": "nvc310.html?condition306=viii&case306=stage8-viii&panel306=1#neuro306",
              "type": "case",
              "preview": "temporal-bone/viii-conflict-ciss.webp",
              "previewLabel": "A · 3D CISS",
              "scopeNote": "Исходная панель CISS; контакт не доказывает симптомность.",
              "derivedPreview": true
            },
            {
              "title": "IX нерв · языкоглоточный нерв",
              "url": "nvc310.html?condition306=ix#neuro306",
              "type": "reference"
            },
            {
              "title": "V нерв · контакт или деформация",
              "url": "nvc310.html?stage8Compare=0&condition306=v-contact&case306=v-contact-fiesta&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "VII нерв · контакт и деформация",
              "url": "nvc310.html?stage8Compare=2&condition306=vii-contact&case306=vii-contact&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "VIII нерв · сопоставление CISS и TOF",
              "url": "nvc310.html?stage8Compare=5&condition306=viii&case306=stage8-viii&panel306=1#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Тройничная невралгия · прохождение артерии через нерв",
              "url": "nvc310.html?case306=v-penetrating#neuro306",
              "type": "case",
              "preview": "neuro299/nvc-0.jpg",
              "previewLabel": "A · 3D FIESTA · нерв и сосуд"
            },
            {
              "title": "Бессимптомная находка · вдавление VII нервa AICA",
              "url": "nvc310.html?case306=asym-indent#neuro306",
              "type": "case",
              "preview": "nvc310/saman-fig4-original.jpg",
              "previewLabel": "A — AX; B — косая COR CISS. VII: белая стрелка; AICA: красная."
            }
          ]
        },
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "Кистозная вестибулярная шваннома · один пациент",
              "url": "vestibular.html?case306=oa-vs-10669422&panel306=1#neuro306",
              "type": "case",
              "preview": "brain-nav-external/vs-a.jpg",
              "previewLabel": "T1 после контраста · аксиально"
            },
            {
              "title": "NF2 · внутричерепные шванномы и менингиомы",
              "url": "neurofibromatosis.html?condition306=nf2vest&case306=vestibular-bilateral&panel306=1#neuro306",
              "type": "case",
              "preview": "neurofibromatosis/vestibular-bilateral.jpg",
              "previewLabel": "Аксиальная T1 после контраста · A–C",
              "scopeNote": "Исходная составная фигура: двусторонние вестибулярные шванномы, V нервы и менингиома; разные панели не выдаются за одну серию.",
              "derivedPreview": true
            },
            {
              "title": "Реальные МРТ · Koos I–IV",
              "url": "vestibular.html?case306=koos&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro300/koos-2.jpg",
              "previewLabel": "Koos III · T1 после контраста"
            }
          ]
        }
      ],
      "normal": {
        "name": "Тройничный нерв (V)",
        "series": "ax",
        "frame": 96,
        "point": 7033,
        "image": "brain-images/ax-096.jpg"
      }
    },
    {
      "id": "optic",
      "label": "Зрительный нерв и хиазма",
      "blocks": [
        {
          "pattern": "mass",
          "entries": [
            {
              "title": "NF1 · глиома зрительного пути",
              "url": "neurofibromatosis.html?condition306=optic&case306=optic-glioma&panel306=1#neuro306",
              "type": "case",
              "preview": "neurofibromatosis/optic-glioma.jpg",
              "previewLabel": "Аксиальная T2 · глиома и отдельные очаги",
              "scopeNote": "Исходная составная фигура, не одиночный срез.",
              "derivedPreview": true
            },
            {
              "title": "NF1 · FASI или опухоль зрительного пути",
              "url": "neurofibromatosis.html?stage8Compare=0&condition306=optic&case306=optic-glioma&panel306=2#stage8-comparisons",
              "type": "compare"
            },
            {
              "title": "Пилоцитарная астроцитома зрительного нерва · NF1",
              "url": "pilocytic.html?case306=pa-optic&panel306=3#neuro306",
              "type": "case",
              "preview": "neuro304/pa-optic-2.jpg",
              "previewLabel": "C · аксиальная T1 после контраста"
            }
          ]
        },
        {
          "pattern": "flair",
          "entries": [
            {
              "title": "NMOSD · задний оптический путь",
              "url": "demyelination.html?condition306=nmosd&case306=chiasm&panel306=1#neuro306",
              "type": "case",
              "preview": "demy286/chiasm.png",
              "previewLabel": "AX FLAIR"
            }
          ]
        },
        {
          "pattern": "structure",
          "entries": [
            {
              "title": "Внутричерепная гипертензия · пустое седло и орбиты",
              "url": "csf-disorders.html?stage7Compare=6&condition306=high&case306=stage7-iih11&panel306=1#stage7-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "enhance",
          "entries": [
            {
              "title": "Протяжённый оптический неврит",
              "url": "demyelination.html?case306=optic#neuro306",
              "type": "case",
              "preview": "demy286/optic.png",
              "previewLabel": "AX T1 после Gd"
            }
          ]
        }
      ],
      "normal": {
        "name": "Зрительный нерв",
        "series": "cor",
        "frame": 38,
        "point": 7024,
        "image": "brain-images/cor-038.jpg"
      }
    },
    {
      "id": "vessels",
      "label": "Артерии, вены и синусы",
      "blocks": [
        {
          "pattern": "vascular",
          "entries": [
            {
              "title": "Венозная аномалия развития · T1 и GRE",
              "url": "vascular-malformations.html?condition306=dva&case306=dva-t1&panel306=1&vascularCompare=3#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "АВМ и дуральная фистула",
              "url": "vascular-malformations.html?condition306=combined&case306=avm-contrast&panel306=1&vascularCompare=4#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Тромб латерального синуса · четыре серии",
              "url": "venous-aneurysm-sah.html?condition306=sinus&case306=series-lateral&panel306=1#neuro306",
              "type": "compare"
            },
            {
              "title": "Тромбоз · MIP и исходные венограммы",
              "url": "venous-aneurysm-sah.html?condition306=sinus&case306=series-mrv&panel306=1#neuro306",
              "type": "compare"
            },
            {
              "title": "Тромб латерального синуса · мультипараметрическая МРТ",
              "url": "venous-aneurysm-sah.html?condition306=sinus&case306=lateral-0&panel306=1&vascularCompare=0#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Тромб или арахноидальная грануляция",
              "url": "venous-aneurysm-sah.html?condition306=sinus&case306=mrv-2&panel306=1&vascularCompare=1#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Глубокие вены · SWI и нативная T1",
              "url": "venous-aneurysm-sah.html?condition306=deep&case306=deep-0&panel306=1&vascularCompare=2#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Аневризма или инфундибулум",
              "url": "venous-aneurysm-sah.html?condition306=saccular&case306=aneurysm&panel306=1&vascularCompare=4#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Обратимые сужения, васкулит и моямоя",
              "url": "rcvs306.html?condition306=rcvs7&case306=rcvs7&panel306=1&vascularCompare=1#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Моямоя · стадии Suzuki I–VI",
              "url": "moyamoya306.html?condition306=moya1&case306=moya1&panel306=1&vascularCompare=0#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Диссекция · просвет и стенка",
              "url": "vascular-mimics306.html?condition306=rcvs12&case306=rcvs12&panel306=1&vascularCompare=1#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "АВМ · AX T1 +C",
              "url": "vascular-malformations.html?case306=avm-contrast#neuro306",
              "type": "case",
              "preview": "neuro290/avm-contrast.png",
              "previewLabel": "AX T1 +C"
            },
            {
              "title": "ВАР с глубоким дренажем",
              "url": "vascular-malformations.html?case306=dva-t1#neuro306",
              "type": "case",
              "preview": "neuro290/dva-t1.png",
              "previewLabel": "AX T1 +C"
            },
            {
              "title": "Расширенные питающие артерии дуральной фистулы при хроническом тромбозе.",
              "url": "vascular-malformations.html?case306=davf-1#neuro306",
              "type": "case",
              "preview": "neuro290/davf-1.png",
              "previewLabel": "AX TOF MIP"
            },
            {
              "title": "Правый латеральный синус · CE-MRV · исходный срез",
              "url": "venous-aneurysm-sah.html?case306=mrv-2#neuro306",
              "type": "case",
              "preview": "neuro290/mrv-2.png",
              "previewLabel": "CE-MRV · исходный срез"
            },
            {
              "title": "Арахноидальная грануляция · CE-MRV",
              "url": "venous-aneurysm-sah.html?case306=granulation-1#neuro306",
              "type": "case",
              "preview": "neuro290/granulation-1.png",
              "previewLabel": "CE-MRV"
            },
            {
              "title": "Аневризма и устье передней хориоидальной артерии",
              "url": "venous-aneurysm-sah.html?case306=aneurysm#neuro306",
              "type": "case",
              "preview": "neuro302/aneurysm-0.jpg",
              "previewLabel": "a · TOF-MRA — времяпролётная МР-ангиография"
            },
            {
              "title": "Инфундибулярное расширение · ветвь из вершины",
              "url": "venous-aneurysm-sah.html?case306=infundibulum#neuro306",
              "type": "case",
              "preview": "neuro302/infundibulum-0.jpg",
              "previewLabel": "A · обычная МР-ангиография · объёмная реконструкция"
            },
            {
              "title": "Клинический случай 6; обратимость сужений на контрольной ангиографии.",
              "url": "rcvs306.html?case306=rcvs9#neuro306",
              "type": "case",
              "preview": "vascular306/rcvs9-1.jpg",
              "previewLabel": "A · TOF-MRA: у 30-летней пациентки после родов множественные сужения M1, A1 и A2 — сегментов средней и передней мозговых артерий."
            },
            {
              "title": "38-летний мужчина; PACNS подтверждён биопсией мозга. Изображение само по себе не подтверждает васкулит.",
              "url": "pacns306.html?case306=biopsy2#neuro306",
              "type": "case",
              "preview": "vascular306/biopsy2-1.jpg",
              "previewLabel": "a · Аксиальная 3D T1 TSE после гадолиния: точечное периваскулярное усиление."
            },
            {
              "title": "Случай 9: диссекция подтверждена по МРТ стенки сосуда в публикации, не гистологически.",
              "url": "vascular-mimics306.html?case306=rcvs12#neuro306",
              "type": "case",
              "preview": "vascular306/rcvs12-1.jpg",
              "previewLabel": "A · MRA: локальное расширение левого сегмента A2 передней мозговой артерии у пациента с громоподобной головной болью."
            },
            {
              "title": "Случай 11: моямоя как имитатор RCVS. Стадия Suzuki по этим МР-панелям не назначается.",
              "url": "vascular-mimics306.html?case306=rcvs14#neuro306",
              "type": "case",
              "preview": "vascular306/rcvs14-1.jpg",
              "previewLabel": "A · MRA, 1-й день: окклюзия дистальной левой внутренней сонной артерии."
            },
            {
              "title": "Глубокий венозный тромбоз · AX SWI",
              "url": "venous-aneurysm-sah.html?case306=deep-0#neuro306",
              "type": "case",
              "preview": "neuro290/deep-0.png",
              "previewLabel": "AX SWI"
            }
          ]
        },
        {
          "pattern": "diff",
          "entries": [
            {
              "title": "Артериальный и венозный инфаркт",
              "url": "stroke.html?condition306=ischemia&case306=ischemia-1&panel306=1&vascularCompare=5#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Глубокий венозный инфаркт",
              "url": "venous-aneurysm-sah.html?condition306=deep&case306=pattern-7-0&panel306=1&vascularCompare=3#vascular-comparisons",
              "type": "compare"
            }
          ]
        },
        {
          "pattern": "blood",
          "entries": [
            {
              "title": "Сверхострая гематома · пять серий",
              "url": "stroke.html?condition306=blood-super&case306=series-hyper&panel306=1#neuro306",
              "type": "compare"
            },
            {
              "title": "Геморрагическая трансформация · FLAIR/GRE/T1",
              "url": "stroke.html?condition306=transformation&case306=series-ht&panel306=1#neuro306",
              "type": "compare"
            },
            {
              "title": "Кавернома II типа · T1/T2/T2*",
              "url": "vascular-malformations.html?condition306=cavernoma&case306=series-ccm2&panel306=1#neuro306",
              "type": "compare"
            },
            {
              "title": "Конвекситальное САК · исходно и контроль",
              "url": "venous-aneurysm-sah.html?condition306=csah&case306=csah&panel306=1&vascularCompare=5#vascular-comparisons",
              "type": "compare"
            },
            {
              "title": "Кавернома II типа · AX T2*",
              "url": "vascular-malformations.html?case306=ccm2-2#neuro306",
              "type": "case",
              "preview": "neuro290/ccm2-2.png",
              "previewLabel": "AX T2*"
            },
            {
              "title": "Конвекситальное САК · обратимая церебральная вазоконстрикция",
              "url": "venous-aneurysm-sah.html?case306=csah#neuro306",
              "type": "case",
              "preview": "neuro302/csah-0.jpg",
              "previewLabel": "B · FLAIR · исходно"
            }
          ]
        }
      ],
      "normal": {
        "name": "Артериальная анатомия",
        "set": "vascular",
        "series": "arteries3d",
        "image": "brain-images/arteries3d-001.jpg"
      }
    }
  ]
};
