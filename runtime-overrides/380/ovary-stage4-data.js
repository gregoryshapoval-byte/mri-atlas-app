export const stage4Cases=[
  {
    "id": "normal-atlas",
    "title": "Норма · яичник на T2 в трёх плоскостях",
    "figure": "атлас",
    "original": "female-pelvis-mri-images/629-contraste_-0005.jpg",
    "panels": [
      {
        "src": "female-pelvis-mri-images/629-contraste_-0005.jpg",
        "label": "AX",
        "caption": "T2 AX · яичник по исходной разметке атласа."
      },
      {
        "src": "female-pelvis-mri-images/630-contraste_-0029.jpg",
        "label": "SAG",
        "caption": "T2 SAG · ориентиры придатков."
      },
      {
        "src": "female-pelvis-mri-images/631-contraste_-0059.jpg",
        "label": "COR",
        "caption": "T2 COR · яичник по исходной разметке."
      }
    ],
    "key": "Учебный анатомический атлас; MRI 1 применим при отсутствии патологического образования на достаточном исследовании.",
    "trap": "Это отдельные обзорные кадры, без O-RADS оценки конкретного пациента.",
    "source": {
      "author": "Исходный атлас женского таза",
      "url": null
    },
    "criterion": [
      "1",
      "normal"
    ],
    "report": "Нормальная топография придатков — для сопоставления с патологией; учебные кадры.",
    "scheme": "normal"
  },
  {
    "id": "hydrosalpinx",
    "title": "Гидросальпинкс · три плоскости T2",
    "figure": 3,
    "original": "ovary-stage4/foti3.jpg",
    "panels": [
      {
        "src": "ovary-stage4/foti3.jpg",
        "label": "a",
        "caption": "T2 AX: извитые жидкостные структуры у матки, стрелки.",
        "crop": [
          0.00192,
          0.00232,
          0.48846,
          0.48492
        ],
        "aspect": 1.21531
      },
      {
        "src": "ovary-stage4/foti3.jpg",
        "label": "b",
        "caption": "T2 COR: двусторонний трубный компонент.",
        "crop": [
          0.50962,
          0.00232,
          0.48846,
          0.48492
        ],
        "aspect": 1.21531
      },
      {
        "src": "ovary-stage4/foti3.jpg",
        "label": "c",
        "caption": "T2 SAG: трубчатая структура и уровень жидкости.",
        "crop": [
          0.00192,
          0.51044,
          0.48846,
          0.48724
        ],
        "aspect": 1.20952,
        "focus": [
          0.03,
          0.16,
          0.89,
          0.76
        ]
      },
      {
        "src": "ovary-stage4/foti3.jpg",
        "label": "d",
        "caption": "T2 SAG: другая сторона, стрелка.",
        "crop": [
          0.50962,
          0.51044,
          0.48846,
          0.48724
        ],
        "aspect": 1.20952,
        "focus": [
          0.1,
          0.12,
          0.82,
          0.82
        ]
      }
    ],
    "key": "Гидросальпинкс после перевязки труб.",
    "trap": "Для O-RADS MRI 2 подтвердить простое содержимое, тонкие гладкие стенки и отсутствие усиливающейся солидной ткани; на этих T2 это не доказано.",
    "source": {
      "author": "Foti et al. · Insights Imaging 2016",
      "url": "https://doi.org/10.1007/s13244-016-0484-7",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "2",
      "tube"
    ],
    "report": "Двусторонние извилистые жидкостные структуры около матки. Трубный характер виден на T2 в трёх проекциях.",
    "scheme": "tube"
  },
  {
    "id": "hematosalpinx",
    "title": "Гематосальпинкс при эндометриозе",
    "figure": 8,
    "original": "ovary-stage4/foti8.jpg",
    "panels": [
      {
        "src": "ovary-stage4/foti8.jpg",
        "label": "a",
        "caption": "T2 AX: трубчатая структура с уровнем содержимого.",
        "crop": [
          0.00192,
          0.00139,
          0.49231,
          0.32497
        ],
        "aspect": 1.09871
      },
      {
        "src": "ovary-stage4/foti8.jpg",
        "label": "b",
        "caption": "T2 SAG: извитая расширенная труба.",
        "crop": [
          0.50769,
          0.00139,
          0.49038,
          0.32497
        ],
        "aspect": 1.09442
      },
      {
        "src": "ovary-stage4/foti8.jpg",
        "label": "c",
        "caption": "T1 FS AX: кровь гиперинтенсивна.",
        "crop": [
          0.00192,
          0.33612,
          0.49231,
          0.32636
        ],
        "aspect": 1.09402
      },
      {
        "src": "ovary-stage4/foti8.jpg",
        "label": "d",
        "caption": "T1 FS SAG: яркое содержимое трубы; рядом эндометриома.",
        "crop": [
          0.50769,
          0.33612,
          0.49038,
          0.32636
        ],
        "aspect": 1.08974
      },
      {
        "src": "ovary-stage4/foti8.jpg",
        "label": "e",
        "caption": "DWI b800 AX: высокий сигнал содержимого.",
        "crop": [
          0.00192,
          0.67225,
          0.49231,
          0.32636
        ],
        "aspect": 1.09402
      },
      {
        "src": "ovary-stage4/foti8.jpg",
        "label": "f",
        "caption": "ADC AX: снижение сигнала содержимого.",
        "crop": [
          0.50769,
          0.67225,
          0.49038,
          0.32636
        ],
        "aspect": 1.08974
      }
    ],
    "key": "В статье гематосальпинкс у пациентки с эндометриозом.",
    "trap": "Кровь может ограничивать диффузию; это не доказательство опухоли. Не присваивать MRI 3 без полного подтверждения стенки и отсутствия солидной ткани.",
    "source": {
      "author": "Foti et al. · Insights Imaging 2016",
      "url": "https://doi.org/10.1007/s13244-016-0484-7",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "3",
      "tubeComplex"
    ],
    "report": "Расширенная извитая левая маточная труба с геморрагическим содержимым и ограничением диффузии.",
    "scheme": "tube"
  },
  {
    "id": "pyosalpinx",
    "title": "Пиосальпинкс · воспалительный имитатор",
    "figure": 10,
    "original": "ovary-stage4/foti10.jpg",
    "panels": [
      {
        "src": "ovary-stage4/foti10.jpg",
        "label": "a",
        "caption": "T2 SAG: расширенная труба с неоднородным содержимым.",
        "crop": [
          0.00141,
          0.00244,
          0.2158,
          0.49756
        ],
        "aspect": 0.75
      },
      {
        "src": "ovary-stage4/foti10.jpg",
        "label": "b",
        "caption": "T2 FS COR: расширение левой трубы.",
        "crop": [
          0.22708,
          0.00244,
          0.2567,
          0.49756
        ],
        "aspect": 0.89216
      },
      {
        "src": "ovary-stage4/foti10.jpg",
        "label": "c",
        "caption": "DWI b800 AX: высокий сигнал гнойного содержимого.",
        "crop": [
          0.49224,
          0.00244,
          0.24824,
          0.49756
        ],
        "aspect": 0.86275
      },
      {
        "src": "ovary-stage4/foti10.jpg",
        "label": "d",
        "caption": "ADC AX: низкий сигнал содержимого.",
        "crop": [
          0.75035,
          0.00244,
          0.24824,
          0.49756
        ],
        "aspect": 0.86275
      },
      {
        "src": "ovary-stage4/foti10.jpg",
        "label": "e",
        "caption": "T1 FS post SAG: усиленная утолщённая стенка.",
        "crop": [
          0.00141,
          0.5122,
          0.2158,
          0.48537
        ],
        "aspect": 0.76884
      },
      {
        "src": "ovary-stage4/foti10.jpg",
        "label": "f",
        "caption": "T1 FS post COR: усиление стенки.",
        "crop": [
          0.22708,
          0.5122,
          0.2567,
          0.48537
        ],
        "aspect": 0.91457
      }
    ],
    "key": "Гистологически подтверждённое воспаление в публикации.",
    "trap": "При подозрении на острый воспалительный процесс стандартный O-RADS MRI для оценки риска опухоли не применять.",
    "source": {
      "author": "Foti et al. · Insights Imaging 2016",
      "url": "https://doi.org/10.1007/s13244-016-0484-7",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": null,
    "report": "Расширенная труба с ограничением диффузии содержимого и усилением утолщённой стенки — признаки пиосальпинкса в соответствующем клиническом контексте.",
    "scheme": "tube"
  },
  {
    "id": "dermoid-confirmed",
    "title": "Зрелая тератома · опубликованный O-RADS MRI 2",
    "figure": 2,
    "original": "ovary-stage4/elged2.jpg",
    "panels": [
      {
        "src": "ovary-stage4/elged2.jpg",
        "label": "a",
        "caption": "T2 AX: образование правого яичника неоднородно; слева фолликул.",
        "crop": [
          0.0,
          0.00149,
          0.329,
          0.49627
        ],
        "aspect": 0.9875
      },
      {
        "src": "ovary-stage4/elged2.jpg",
        "label": "b",
        "caption": "T1 AX: яркий жировой компонент.",
        "crop": [
          0.334,
          0.00149,
          0.331,
          0.49627
        ],
        "aspect": 0.9935
      },
      {
        "src": "ovary-stage4/elged2.jpg",
        "label": "c",
        "caption": "T1 FS AX: падение сигнала жира.",
        "crop": [
          0.67,
          0.00149,
          0.329,
          0.49627
        ],
        "aspect": 0.9875
      },
      {
        "src": "ovary-stage4/elged2.jpg",
        "label": "d",
        "caption": "T1 post AX: гладкие перегородки, без усиливающегося тканевого узла.",
        "crop": [
          0.0,
          0.50522,
          0.329,
          0.4918
        ],
        "aspect": 0.99647
      },
      {
        "src": "ovary-stage4/elged2.jpg",
        "label": "e",
        "caption": "DWI b1000 AX: высокий сигнал кистозного компонента.",
        "crop": [
          0.334,
          0.50522,
          0.331,
          0.4918
        ],
        "aspect": 1.00253
      },
      {
        "src": "ovary-stage4/elged2.jpg",
        "label": "f",
        "caption": "ADC AX: низкий сигнал кистозного компонента.",
        "crop": [
          0.67,
          0.50522,
          0.329,
          0.4918
        ],
        "aspect": 0.99647
      }
    ],
    "key": "В публикации зрелая тератома подтверждена патологически; MRI 2.",
    "trap": "Ограничение диффузии возможно у доброкачественной тератомы.",
    "source": {
      "author": "Elged et al. · BMC Medical Imaging 2026",
      "url": "https://doi.org/10.1186/s12880-026-02498-7",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "2",
      "fat"
    ],
    "report": "Жиросодержащее образование правого яичника без усиливающейся солидной ткани. По опубликованному полному исследованию MRI 2.",
    "scheme": "fat"
  },
  {
    "id": "dysgerminoma",
    "title": "Дисгерминома и геморрагическая киста · MRI 4 и 3",
    "figure": 3,
    "original": "ovary-stage4/elged3.jpg",
    "panels": [
      {
        "src": "ovary-stage4/elged3.jpg",
        "label": "a",
        "caption": "T2 AX: крупная солидная масса слева, отдельная киста справа.",
        "crop": [
          0.0,
          0.00176,
          0.29,
          0.46573
        ],
        "aspect": 1.09498
      },
      {
        "src": "ovary-stage4/elged3.jpg",
        "label": "b",
        "caption": "T1 FS AX: небольшие яркие геморрагические участки.",
        "crop": [
          0.294,
          0.00176,
          0.353,
          0.46573
        ],
        "aspect": 1.33286
      },
      {
        "src": "ovary-stage4/elged3.jpg",
        "label": "c",
        "caption": "T1 post AX: усиление солидной ткани сопоставимо с миометрием на ранней фазе.",
        "crop": [
          0.651,
          0.00176,
          0.348,
          0.46573
        ],
        "aspect": 1.31398
      },
      {
        "src": "ovary-stage4/elged3.jpg",
        "label": "d",
        "caption": "T1 post SAG: строение солидной массы и кисты.",
        "crop": [
          0.0,
          0.47452,
          0.29,
          0.52373
        ],
        "aspect": 0.97372
      },
      {
        "src": "ovary-stage4/elged3.jpg",
        "label": "e",
        "caption": "DWI b1000 AX: сигнал солидной ткани.",
        "crop": [
          0.294,
          0.47452,
          0.353,
          0.52373
        ],
        "aspect": 1.18526
      },
      {
        "src": "ovary-stage4/elged3.jpg",
        "label": "f",
        "caption": "ADC AX: снижение сигнала солидной ткани по данным статьи.",
        "crop": [
          0.651,
          0.47452,
          0.348,
          0.52373
        ],
        "aspect": 1.16847
      }
    ],
    "key": "Слева дисгерминома MRI 4, справа геморрагическая киста MRI 3 — два образования одного пациента, отдельные оценки.",
    "trap": "Не объединять баллы разных образований. Non-DCE менее точна, чем полноценная DCE.",
    "source": {
      "author": "Elged et al. · BMC Medical Imaging 2026",
      "url": "https://doi.org/10.1186/s12880-026-02498-7",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "4",
      "earlyLow"
    ],
    "report": "Солидное образование левых придатков, раннее усиление равно миометрию; отдельная киста правого яичника без усиливающейся солидной ткани. По публикации MRI 4 слева, MRI 3 справа.",
    "scheme": "solid"
  },
  {
    "id": "serous-highgrade",
    "title": "Серозная карцинома высокой степени · MRI 5",
    "figure": 4,
    "original": "ovary-stage4/elged4.jpg",
    "panels": [
      {
        "src": "ovary-stage4/elged4.jpg",
        "label": "a",
        "caption": "T2 AX: крупная кистозно-солидная масса.",
        "crop": [
          0.0,
          0.0,
          0.324,
          0.50166
        ],
        "aspect": 1.06931
      },
      {
        "src": "ovary-stage4/elged4.jpg",
        "label": "b",
        "caption": "T1 AX: камера с промежуточным сигналом.",
        "crop": [
          0.328,
          0.0,
          0.334,
          0.50166
        ],
        "aspect": 1.10231
      },
      {
        "src": "ovary-stage4/elged4.jpg",
        "label": "c",
        "caption": "T1 FS AX: отсутствие подавления содержимого — не жир.",
        "crop": [
          0.667,
          0.0,
          0.332,
          0.50166
        ],
        "aspect": 1.09571
      },
      {
        "src": "ovary-stage4/elged4.jpg",
        "label": "d",
        "caption": "T1 post AX: тканевой узел L усиливается больше миометрия на 30–40 с.",
        "crop": [
          0.0,
          0.50993,
          0.324,
          0.48841
        ],
        "aspect": 1.09831
      },
      {
        "src": "ovary-stage4/elged4.jpg",
        "label": "e",
        "caption": "DWI b1000 AX: высокий сигнал солидной ткани.",
        "crop": [
          0.328,
          0.50993,
          0.334,
          0.48841
        ],
        "aspect": 1.1322
      },
      {
        "src": "ovary-stage4/elged4.jpg",
        "label": "f",
        "caption": "ADC AX: низкий сигнал солидной ткани.",
        "crop": [
          0.667,
          0.50993,
          0.332,
          0.48841
        ],
        "aspect": 1.12542
      }
    ],
    "key": "В публикации подтверждена high-grade serous carcinoma; MRI 5.",
    "trap": "Категория основана на полном исследовании, не на яркости одного кадра.",
    "source": {
      "author": "Elged et al. · BMC Medical Imaging 2026",
      "url": "https://doi.org/10.1186/s12880-026-02498-7",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "5",
      "earlyHigh"
    ],
    "report": "Кистозно-солидная масса левых придатков с интенсивным ранним усилением узла и ограничением диффузии; опубликованная категория MRI 5.",
    "scheme": "solid"
  },
  {
    "id": "dce-incomplete",
    "title": "DCE без нативной фазы · ошибка MRI 0",
    "figure": "3A",
    "original": "ovary-stage4/cabedo3.jpg",
    "panels": [
      {
        "src": "ovary-stage4/cabedo3.jpg",
        "label": "A · T2",
        "caption": "T2: солидное образование правых придатков, зелёная стрелка.",
        "crop": [
          0.001,
          0.03059,
          0.36008,
          0.46353
        ],
        "aspect": 0.91105
      },
      {
        "src": "ovary-stage4/cabedo3.jpg",
        "label": "A · DCE",
        "caption": "DCE: ROI в ткани образования.",
        "crop": [
          0.36209,
          0.03059,
          0.2678,
          0.25176
        ],
        "aspect": 1.2475
      },
      {
        "src": "ovary-stage4/cabedo3.jpg",
        "label": "A · TIC",
        "caption": "Опубликованный график TIC: кривая начинается без нативной исходной точки.",
        "crop": [
          0.6319,
          0.03059,
          0.3661,
          0.46353
        ],
        "aspect": 0.92628
      }
    ],
    "key": "Фибротекома по патологии; авторы указали ошибку получения кривой и необходимость MRI 0.",
    "trap": "Начало регистрации уже после болюса искажает кривую; нельзя присваивать MRI 5 автоматически.",
    "source": {
      "author": "Cabedo et al. · Insights Imaging 2024",
      "url": "https://doi.org/10.1186/s13244-024-01670-3",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "0",
      "incomplete"
    ],
    "report": "Технически неполная динамическая оценка солидной ткани: отсутствует надёжная нативная точка. MRI 0.",
    "scheme": "solid"
  },
  {
    "id": "immature-teratoma",
    "title": "Незрелая тератома · жир и большая тканевая часть",
    "figure": "4A",
    "original": "ovary-stage4/cabedo4.jpg",
    "panels": [
      {
        "src": "ovary-stage4/cabedo4.jpg",
        "label": "A · T1",
        "caption": "T1: макроскопический жир (стрелка).",
        "crop": [
          0.00221,
          0.03059,
          0.27685,
          0.26706
        ],
        "aspect": 1.10207
      },
      {
        "src": "ovary-stage4/cabedo4.jpg",
        "label": "A · T2",
        "caption": "T2: крупная неоднородная масса.",
        "crop": [
          0.28128,
          0.03059,
          0.25692,
          0.26706
        ],
        "aspect": 1.02272
      },
      {
        "src": "ovary-stage4/cabedo4.jpg",
        "label": "A · T1 FS",
        "caption": "T1 FS: подавление жира.",
        "crop": [
          0.00221,
          0.30118,
          0.27685,
          0.22706
        ],
        "aspect": 1.29622
      },
      {
        "src": "ovary-stage4/cabedo4.jpg",
        "label": "A · post",
        "caption": "T1 FS post: большой объём усиливающейся ткани.",
        "crop": [
          0.28128,
          0.30118,
          0.25692,
          0.22706
        ],
        "aspect": 1.20289
      },
      {
        "src": "ovary-stage4/cabedo4.jpg",
        "label": "A · TIC",
        "caption": "Опубликованный график DCE: кривая образования и миометрия.",
        "crop": [
          0.54042,
          0.03059,
          0.45736,
          0.49765
        ],
        "aspect": 0.97702
      }
    ],
    "key": "Незрелая тератома по гистологии; большое количество усиливающейся ткани в жиросодержащей массе соответствует MRI 4.",
    "trap": "Не путать с малым узлом Рокитанского.",
    "source": {
      "author": "Cabedo et al. · Insights Imaging 2024",
      "url": "https://doi.org/10.1186/s13244-024-01670-3",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "4",
      "fatSolid"
    ],
    "report": "Крупное жиросодержащее образование с выраженным усиливающимся мягкотканным компонентом. MRI 4 по паттерну.",
    "scheme": "fat"
  },
  {
    "id": "clearcell-dce",
    "title": "Светлоклеточная карцинома · промежуточная TIC",
    "figure": "4B",
    "original": "ovary-stage4/cabedo4.jpg",
    "panels": [
      {
        "src": "ovary-stage4/cabedo4.jpg",
        "label": "B · T2",
        "caption": "T2 SAG: кистозно-солидная масса, жёлтая стрелка.",
        "crop": [
          0.00332,
          0.56824,
          0.29457,
          0.42824
        ],
        "aspect": 0.73127
      },
      {
        "src": "ovary-stage4/cabedo4.jpg",
        "label": "B · post",
        "caption": "T1 FS post: усиление тканевой части.",
        "crop": [
          0.30011,
          0.56824,
          0.28239,
          0.21412
        ],
        "aspect": 1.40205
      },
      {
        "src": "ovary-stage4/cabedo4.jpg",
        "label": "B · TIC",
        "caption": "Опубликованный график: начальное усиление ниже миометрия с плато.",
        "crop": [
          0.58472,
          0.56824,
          0.41307,
          0.42824
        ],
        "aspect": 1.02542
      }
    ],
    "key": "Авторы описали промежуточную кривую и светлоклеточную карциному по патологии.",
    "trap": "Не интерпретировать плато как тип 1.",
    "source": {
      "author": "Cabedo et al. · Insights Imaging 2024",
      "url": "https://doi.org/10.1186/s13244-024-01670-3",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "4",
      "solidIntermediate"
    ],
    "report": "Кистозно-солидное образование с усиливающейся тканью и промежуточной кривой; MRI 4 при полном протоколе.",
    "scheme": "solid"
  },
  {
    "id": "borderline-dce",
    "title": "Серозная пограничная опухоль · ловушка DCE",
    "figure": "5A",
    "original": "ovary-stage4/cabedo5.jpg",
    "panels": [
      {
        "src": "ovary-stage4/cabedo5.jpg",
        "label": "A · T2",
        "caption": "T2 SAG: тканевая часть с ветвящейся морфологией.",
        "crop": [
          0.00102,
          0.03294,
          0.35678,
          0.45529
        ],
        "aspect": 0.90418
      },
      {
        "src": "ovary-stage4/cabedo5.jpg",
        "label": "A · DCE",
        "caption": "DCE: размещение ROI.",
        "crop": [
          0.36086,
          0.03294,
          0.26809,
          0.24824
        ],
        "aspect": 1.24615
      },
      {
        "src": "ovary-stage4/cabedo5.jpg",
        "label": "A · TIC",
        "caption": "Опубликованный график: медленное усиление относительно миометрия.",
        "crop": [
          0.63201,
          0.03294,
          0.36595,
          0.45529
        ],
        "aspect": 0.92743
      }
    ],
    "key": "Пограничная серозная опухоль по патологии; в статье младший эксперт ошибся при интерпретации низкорисковой TIC.",
    "trap": "Не присваивать окончательный балл по этому сокращённому набору; низкорисковая кривая не исключает пограничную опухоль.",
    "source": {
      "author": "Cabedo et al. · Insights Imaging 2024",
      "url": "https://doi.org/10.1186/s13244-024-01670-3",
      "license": "https://creativecommons.org/licenses/by/4.0/"
    },
    "criterion": [
      "3",
      "solidLow"
    ],
    "report": "Аднексальное образование с ветвящимся тканевым компонентом. По публикации пограничная серозная опухоль; учитывать морфологию и корректность DCE.",
    "scheme": "solid"
  }
];
