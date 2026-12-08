export const dimensions={
  "anomaly-stage11/kraiem-fig1.jpg": [434, 446],
  "anomaly-stage11/aboueddahab-fig3-deidentified.png": [482, 469],

  "anomaly-stage11/esur1.png": [
    2052,
    632
  ],
  "anomaly-stage11/esur3.png": [
    1524,
    740
  ],
  "anomaly-stage11/esur4.png": [
    1299,
    1204
  ],
  "anomaly-stage11/esur6.png": [
    1299,
    1276
  ],
  "anomaly-stage11/fig10.png": [
    1975,
    1939
  ],
  "anomaly-stage11/fig11.png": [
    1350,
    1213
  ],
  "anomaly-stage11/fig12.png": [
    1975,
    2037
  ],
  "anomaly-stage11/fig4.png": [
    1350,
    1559
  ],
  "anomaly-stage11/fig5.png": [
    1975,
    539
  ],
  "anomaly-stage11/fig6.png": [
    1975,
    1386
  ],
  "anomaly-stage11/fig7.png": [
    1350,
    1063
  ],
  "anomaly-stage11/fig8.png": [
    1975,
    1266
  ],
  "anomaly-stage11/fig9.png": [
    1975,
    1401
  ],
  "female-pelvis-mri-images/629-contraste_-0005.jpg": [
    511,
    541
  ],
  "female-pelvis-mri-images/630-contraste_-0035.jpg": [
    511,
    541
  ],
  "female-pelvis-mri-images/631-contraste_-0054.jpg": [
    511,
    541
  ],
  "female-clinical/ohvira.jpg": [
    767,
    501
  ]
};
export const topics=[
  {
    "id": "plane",
    "title": "Норма и выбор истинной COR",
    "group": "Контур и полость",
    "signs": "Выведите оба маточных угла, полость и наружное дно одновременно. Сагиттальная T2 задаёт длинную ось; по поперечному срезу уточните наклон COR.",
    "trap": "Обзорная COR таза не равна истинной COR матки. При асимметрии нужны отдельные плоскости каждого тела. Последние четыре панели — сравнительный пример полной перегородки (ESUR), не норма.",
    "report": "Матка с единой полостью, наружное дно без глубокой выемки. Для классификации необходима корректная истинная корональная плоскость.",
    "panels": [
      {
        "src": "female-pelvis-mri-images/629-contraste_-0005.jpg",
        "label": "T2 AX · норма",
        "modality": "МРТ",
        "focus": [
          0.52,
          0.48,
          0.62
        ]
      },
      {
        "src": "female-pelvis-mri-images/630-contraste_-0035.jpg",
        "label": "T2 SAG · норма",
        "modality": "МРТ",
        "focus": [
          0.44,
          0.48,
          0.7
        ]
      },
      {
        "src": "female-pelvis-mri-images/631-contraste_-0054.jpg",
        "label": "T2 COR · норма",
        "modality": "МРТ",
        "focus": [
          0.5,
          0.49,
          0.7
        ]
      },
      {
        "src": "anomaly-stage11/esur4.png",
        "label": "4a · Прицельная T2, полная перегородка у другой пациентки",
        "box": [
          0,
          0,
          0.49,
          0.5
        ],
        "focus": [
          0.51,
          0.51,
          0.92
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 4 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/4",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur4.png",
        "label": "4b · Та же пациентка, обзорная T2",
        "box": [
          0.51,
          0,
          0.49,
          0.5
        ],
        "focus": [
          0.5,
          0.49,
          0.93
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 4 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/4",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur4.png",
        "label": "4c · SAG T2, планирование по оси матки",
        "box": [
          0,
          0.51,
          0.49,
          0.49
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 4 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/4",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur4.png",
        "label": "4d · SAG T2, стандартное планирование таза",
        "box": [
          0.51,
          0.51,
          0.49,
          0.49
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 4 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/4",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "normal",
    "compare": "septate"
  },
  {
    "id": "septate",
    "title": "Частичная перегородка",
    "group": "Контур и полость",
    "signs": "Разделение полости с сохранённым внешним дном; MAC2021: внутреннее углубление >10 мм и угол <90°. Оцените ткань и протяжённость до внутреннего зева.",
    "trap": "Не измерять от серозы; не считать перегородку показанием к вмешательству.",
    "report": "В истинной COR наружный контур дна ровный; внутреннее углубление 18 мм, угол 65°, перегородка не доходит до внутреннего зева. Заключение: частичная перегородка (ASRM MAC2021).",
    "panels": [
      {
        "src": "anomaly-stage11/fig10.png",
        "label": "10.3 · T2, частичная перегородка",
        "box": [
          0.003,
          0.675,
          0.332,
          0.28
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 10 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/10",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "septate",
    "compare": "bicornuate"
  },
  {
    "id": "bicornuate",
    "title": "Двурогая матка, одна шейка",
    "group": "Контур и полость",
    "signs": "Два рога с глубокой наружной выемкой; MAC2021 >10 мм от линии наружных вершин; проследите слияние полостей и шейку.",
    "trap": "Две полости без наружного контура недостаточны; смешанная форма возможна.",
    "report": "Наружная выемка дна 19 мм; два рога сходятся к единому цервикальному каналу. Заключение: двурогая матка с одной шейкой по MAC2021.",
    "panels": [
      {
        "src": "anomaly-stage11/fig9.png",
        "label": "9.2 · COR T2, выемка и единая шейка",
        "box": [
          0.263,
          0.435,
          0.409,
          0.515
        ],
        "focus": [
          0.49,
          0.49,
          0.91
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 9 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "bicornuate",
    "compare": "septate"
  },
  {
    "id": "arcuate",
    "title": "Дугообразная / нормальная матка",
    "group": "Контур и полость",
    "signs": "Широкое плавное вдавление полости при сохранённом наружном контуре; MAC2021 объединяет normal/arcuate по клинической значимости.",
    "trap": "При несогласующихся глубине и угле сохраняйте числа; авторы опубликованного примера используют 15 мм, не переносить этот порог в MAC2021.",
    "report": "Широкое внутреннее углубление 7 мм, угол 125°, наружная выемка отсутствует. Заключение: нормальный/дугообразный контур (MAC2021).",
    "panels": [
      {
        "src": "anomaly-stage11/fig11.png",
        "label": "11.2a · T2, пологая выемка",
        "box": [
          0.01,
          0.518,
          0.552,
          0.445
        ],
        "focus": [
          0.51,
          0.48,
          0.95
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 11 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/11",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "arcuate",
    "compare": "septate"
  },
  {
    "id": "didelphys",
    "title": "Uterus didelphys · двойная шейка",
    "group": "Удвоение",
    "signs": "Два раздельных тела, две полости, два цервикальных канала; проследите влагалище.",
    "trap": "Две шейки бывают и при полной перегородке; различие по наружному контуру и разделению тел.",
    "report": "Два раздельных тела матки с двумя шейками и продольной необструктивной перегородкой влагалища. Заключение: uterus didelphys.",
    "panels": [
      {
        "src": "anomaly-stage11/fig8.png",
        "label": "8.2a · AX T2, тела",
        "box": [
          0.003,
          0.553,
          0.255,
          0.377
        ],
        "focus": [
          0.53,
          0.72,
          0.82
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 8 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/8",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig8.png",
        "label": "8.2b · AX T2, двойная шейка",
        "box": [
          0.263,
          0.553,
          0.253,
          0.377
        ],
        "focus": [
          0.5,
          0.7,
          0.83
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 8 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/8",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig8.png",
        "label": "8.2c · AX T2, два влагалищных канала",
        "box": [
          0.52,
          0.545,
          0.25,
          0.385
        ],
        "focus": [
          0.52,
          0.6,
          0.88
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 8 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/8",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig8.png",
        "label": "8.2d · COR T2 FS, две полости",
        "box": [
          0.774,
          0.553,
          0.226,
          0.377
        ],
        "focus": [
          0.5,
          0.6,
          0.9
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 8 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/8",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "didelphys",
    "compare": "bicornuate"
  },
  {
    "id": "complete-septate",
    "title": "Полная перегородка с обструкцией",
    "group": "Удвоение",
    "signs": "Разделение одной матки перегородкой до шейки/влагалища; пример с правой обструкцией и ипсилатеральной агенезией почки.",
    "trap": "Не ставить didelphys по двум полостям. Указывать связь каждого канала и почки.",
    "report": "Полная маточная перегородка, продольная перегородка влагалища с блоком справа; гематокольпос, правая почка не выявлена. Заключение: обструктивная мюллерова аномалия.",
    "panels": [
      {
        "src": "anomaly-stage11/fig10.png",
        "label": "10.2a · COR T2, перегородка/гематокольпос",
        "box": [
          0.006,
          0.363,
          0.246,
          0.231
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 10 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/10",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig10.png",
        "label": "10.2b · AX T1, кровь",
        "box": [
          0.255,
          0.363,
          0.249,
          0.231
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 10 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/10",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig10.png",
        "label": "10.2c · AX T2, гемивагины",
        "box": [
          0.507,
          0.363,
          0.229,
          0.231
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 10 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/10",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig10.png",
        "label": "10.2d · COR T2, почки",
        "box": [
          0.74,
          0.363,
          0.253,
          0.231
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 10 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/10",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "complete",
    "compare": "didelphys"
  },
  {
    "id": "unicornuate",
    "title": "Однорогая матка",
    "group": "Рудименты и агенезия",
    "signs": "Латерализованное узкое тело с единой полостью и шейкой; ищите контралатеральный рог и почку.",
    "trap": "Отсутствие рудимента на одном срезе не доказывает агенезию.",
    "report": "Левосторонняя гемиматка; справа рудиментарная маточная ткань не визуализируется в объёме исследования. Заключение: однорогая матка.",
    "panels": [
      {
        "src": "anomaly-stage11/fig7.png",
        "label": "7.2a · COR T2 FS, левый рог",
        "box": [
          0.113,
          0.475,
          0.4,
          0.468
        ],
        "focus": [
          0.55,
          0.5,
          0.9
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 7 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/7",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "unicornuate",
    "compare": "rudimentary"
  },
  {
    "id": "rudimentary",
    "title": "Рудиментарный рог: полость и сообщение",
    "group": "Рудименты и агенезия",
    "signs": "Ищите эндометрий, миометрий, гематометру, связь с главным рогом и шейкой; различайте сообщающийся и несообщающийся кавитарный рог и некавитарный остаток.",
    "trap": "Геморрагический рудимент может имитировать эндометриому; отсутствие видимого сообщения не равно доказанной изоляции.",
    "report": "Справа от левой гемиматки рудимент с полостью и эндометриальным сигналом; сообщение не прослеживается. Заключение: кавитарный рудиментарный рог, вероятно несообщающийся.",
    "panels": [
      {
        "src": "anomaly-stage11/esur1.png",
        "label": "1b · T2 FS, несообщающийся правый рог",
        "box": [
          0.337,
          0,
          0.329,
          1
        ],
        "focus": [
          0.5,
          0.48,
          0.85
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 1 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur1.png",
        "label": "1c · T1 FS, гематометра в рудименте",
        "box": [
          0.67,
          0,
          0.33,
          1
        ],
        "focus": [
          0.48,
          0.45,
          0.85
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 1 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "rudimentary",
    "compare": "unicornuate"
  },
  {
    "id": "mrkh",
    "title": "MRKH · гипоплазия и рудименты",
    "group": "Рудименты и агенезия",
    "signs": "Поиск рудиментов, функционального эндометрия, шейки и верхнего влагалища; оценивайте оба яичника и почки.",
    "trap": "MRKH не устанавливается только по МРТ; отличать от CAIS с учётом клиники/генетики.",
    "report": "Рудиментарная маточная ткань с плохо различимой зональной анатомией; верхнее влагалище укорочено. Оценить яичники и почки. Заключение: мюллерова гипоплазия, возможен MRKH.",
    "panels": [
      {
        "src": "anomaly-stage11/fig4.png",
        "label": "4.2b · SAG T2, рудимент",
        "box": [
          0.405,
          0.35,
          0.386,
          0.3
        ],
        "focus": [
          0.55,
          0.52,
          0.95
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 4 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/4",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig4.png",
        "label": "4.2c · SAG T2 после частичного опорожнения пузыря",
        "box": [
          0.017,
          0.657,
          0.386,
          0.302
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 4 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/4",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig4.png",
        "label": "4.2d · COR T2, обе почки",
        "box": [
          0.405,
          0.657,
          0.386,
          0.302
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 4 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/4",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "mrkh",
    "compare": "cais"
  },
  {
    "id": "cais",
    "title": "Андрогенная нечувствительность · дифряд",
    "group": "Рудименты и агенезия",
    "signs": "Отсутствие матки/шейки, укороченное влагалище; паховые гонады при опубликованном CAIS 46XY.",
    "trap": "МРТ не определяет кариотип или эндокринный диагноз.",
    "report": "Матка и шейка не определяются; в паховых каналах структуры, соответствующие гонадам. Требуется клинико-генетическая корреляция.",
    "panels": [
      {
        "src": "anomaly-stage11/fig5.png",
        "label": "5b · SAG T2, влагалище без матки",
        "box": [
          0.33,
          0,
          0.33,
          1
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 5 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/5",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig5.png",
        "label": "5c · AX T2, паховые гонады",
        "box": [
          0.662,
          0,
          0.338,
          1
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 5 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/5",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "cais",
    "compare": "mrkh"
  },
  {
    "id": "cervical-agenesis",
    "title": "Агенезия/атрезия шейки",
    "group": "Обструкция",
    "signs": "Опишите наличие стромы и просвета, длину отсутствующего сегмента, гематометру и влагалище независимо.",
    "trap": "Отличайте агенезию шейки от истмического блока, при котором шейка сохранена.",
    "report": "Шейка не сформирована, тело матки с расширенной геморрагическим содержимым полостью; влагалище оценено отдельно. Заключение: подозрение на агенезию шейки.",
    "panels": [
      {
        "src": "anomaly-stage11/kraiem-fig1.jpg",
        "label": "SAG МРТ · полная агенезия шейки: красная стрелка — влагалище, зелёная — перешеек, жёлтая — отсутствующая шейка",
        "box": [
          0,
          0,
          1,
          1
        ],
        "focus": [
          0.47,
          0.52,
          1
        ],
        "modality": "МРТ",
        "credit": "Kraiem et al., 2020, рис. 1 · CC BY 4.0",
        "url": "https://www.panafrican-med-journal.com/content/article/36/211/full/",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "cervix",
    "compare": "isthmus"
  },
  {
    "id": "isthmus",
    "title": "Истмическая агенезия",
    "group": "Обструкция",
    "signs": "Разрыв непрерывности между телом и сохранённой шейкой, гематометра и ретроградная менструация.",
    "trap": "Сохранённая шейка не исключает обструкцию выше неё.",
    "report": "Полость матки расширена кровью; связь с сохранённым цервикальным каналом не прослеживается. Заключение: истмический блок, вероятная истмическая агенезия.",
    "panels": [
      {
        "src": "anomaly-stage11/fig6.png",
        "label": "6.2a · COR T2, матка и шейка",
        "box": [
          0.02,
          0.55,
          0.32,
          0.365
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 6 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig6.png",
        "label": "6.2b · AX T1, кровь и придатки",
        "box": [
          0.349,
          0.55,
          0.324,
          0.365
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 6 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig6.png",
        "label": "6.2c · AX T2, сохранённое влагалище",
        "box": [
          0.68,
          0.55,
          0.32,
          0.365
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 6 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "isthmus",
    "compare": "cervical-agenesis"
  },
  {
    "id": "longitudinal",
    "title": "Продольная перегородка влагалища",
    "group": "Обструкция",
    "signs": "На AX T2 два просвета; на SAG/COR длина, толщина, верхний/нижний край и связь с шейками.",
    "trap": "Не путать с двумя спавшимися стенками; проверить асимметрию и кровь. Dixit и ESUR — разные пациентки.",
    "report": "Продольная перегородка до верхней трети влагалища; оба просвета проходимы, коллекций нет. Заключение: необструктивная продольная перегородка.",
    "panels": [
      {
        "src": "anomaly-stage11/fig8.png",
        "label": "8.2c · AX T2, два канала при didelphys",
        "box": [
          0.52,
          0.545,
          0.25,
          0.385
        ],
        "focus": [
          0.52,
          0.6,
          0.88
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 8 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/8",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur3.png",
        "label": "3a · COR T2, другая пациентка, заполнение гелем",
        "box": [
          0,
          0,
          0.5,
          1
        ],
        "focus": [
          0.53,
          0.53,
          0.95
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 3 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/3",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur3.png",
        "label": "3b · AX T2, продольная перегородка",
        "box": [
          0.5,
          0,
          0.5,
          1
        ],
        "focus": [
          0.5,
          0.48,
          0.82
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 3 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/3",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "longitudinal",
    "compare": "ohvira"
  },
  {
    "id": "transverse",
    "title": "Поперечная перегородка влагалища",
    "group": "Обструкция",
    "signs": "Низкосигнальная поперечная ткань на уровне блока, выше гематокольпос; укажите расстояние от преддверия и толщину.",
    "trap": "Отличите от дистальной агенезии и неперфорированной плевы; осмотр необходим при дистальном блоке.",
    "report": "Поперечная перегородка средней трети влагалища, выше расширение влагалища и матки геморрагическим содержимым. Заключение: обструктивная поперечная перегородка.",
    "panels": [
      {
        "src": "anomaly-stage11/fig12.png",
        "label": "12.3a · COR T2, уровень перегородки",
        "box": [
          0.023,
          0.64,
          0.324,
          0.33
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 12 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/12",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig12.png",
        "label": "12.3b · AX T1, гематокольпос",
        "box": [
          0.354,
          0.665,
          0.286,
          0.226
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 12 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/12",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig12.png",
        "label": "12.3c · AX T1, кровь в полости матки",
        "box": [
          0.643,
          0.665,
          0.312,
          0.226
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 12 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/12",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "transverse",
    "compare": "distal"
  },
  {
    "id": "distal",
    "title": "Дистальная агенезия / неперфорированная плева",
    "group": "Обструкция",
    "signs": "Определите нижний край растянутого влагалища, длину отсутствующего отдела и отношение к входу.",
    "trap": "Точный тип дистального блока требует клинического осмотра; не подменять снимком другого механизма.",
    "report": "Гематокольпос до дистального уровня. Дистальный просвет не определяется; корреляция с осмотром для различения атрезии и неперфорированной плевы.",
    "panels": [
      {
        "src": "anomaly-stage11/aboueddahab-fig3-deidentified.png",
        "label": "SAG МРТ · гематометрокольпос при сочетании неперфорированной плевы и поперечной перегородки; не пример изолированной агенезии. Экранная накладка обезличена.",
        "box": [
          0,
          0,
          1,
          1
        ],
        "focus": [
          0.51,
          0.54,
          0.9
        ],
        "modality": "МРТ",
        "credit": "Aboueddahab et al., 2022, рис. 3 · CC BY 4.0",
        "url": "https://www.panafrican-med-journal.com/content/article/42/207/full/",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "distal",
    "compare": "transverse"
  },
  {
    "id": "ohvira",
    "title": "OHVIRA · обструкция гемивлагалища",
    "group": "Обструкция",
    "signs": "Обструктивная гемивагина и ипсилатеральная аномалия почки; часто didelphys, но возможны другие формы матки.",
    "trap": "Сопоставить сторону блока и почечной аномалии; искать эктопию почки и осложнения. Osnytska, Dixit и ESUR — три независимых примера.",
    "report": "Два тела матки; правое гемивлагалище растянуто кровью, правая почка отсутствует при достаточном обзоре. Заключение: комплекс OHVIRA.",
    "panels": [
      {
        "src": "female-clinical/ohvira.jpg",
        "label": "AX МРТ · гематокольпос и правая матка",
        "modality": "МРТ",
        "focus": [
          0.54,
          0.52,
          0.79
        ],
        "credit": "Osnytska et al., 2023, рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jcm12237227",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig10.png",
        "label": "10.2c · AX T2, другой пример при полной перегородке",
        "box": [
          0.507,
          0.363,
          0.229,
          0.231
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 10 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/10",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig10.png",
        "label": "10.2d · COR T2, отсутствие правой почки",
        "box": [
          0.74,
          0.363,
          0.253,
          0.231
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 10 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/10",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur6.png",
        "label": "6a · Отдельная пациентка ESUR: AX T1, гематокольпос",
        "box": [
          0,
          0,
          0.51,
          0.48
        ],
        "focus": [
          0.48,
          0.53,
          0.88
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 6 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur6.png",
        "label": "6b · SAG T2, кровь в гемивагине",
        "box": [
          0.52,
          0,
          0.48,
          0.48
        ],
        "focus": [
          0.53,
          0.62,
          0.88
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 6 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur6.png",
        "label": "6c · COR T2, расходящиеся рога didelphys",
        "box": [
          0,
          0.49,
          0.51,
          0.51
        ],
        "focus": [
          0.5,
          0.47,
          0.93
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 6 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/esur6.png",
        "label": "6d · COR T2 HASTE, правая почка отсутствует",
        "box": [
          0.52,
          0.49,
          0.48,
          0.51
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Maciel et al., ESUR 2020, рис. 6 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1007/s00330-020-06750-8/figures/6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "ohvira",
    "compare": "complete-septate"
  },
  {
    "id": "robert",
    "title": "Матка Роберта",
    "group": "Сложные формы",
    "signs": "Асимметричная перегородка с одной обструктивной гемиполостью и единственной проходимой полостью, обычно без глубокой наружной выемки.",
    "trap": "Не путать с непроходимым рудиментарным рогом; проследить наружный контур и миометриальную непрерывность.",
    "report": "Наружный контур дна сохранён; асимметричная перегородка отделяет слепую гемиполость с кровью. Заключение: подозрение на матку Роберта.",
    "panels": [],
    "scheme": "robert",
    "compare": "rudimentary"
  },
  {
    "id": "combined",
    "title": "Смешанная двурогая и перегородчатая форма",
    "group": "Сложные формы",
    "signs": "Глубокая наружная выемка плюс дополнительная внутренняя перегородка; отдельно положение шеек и влагалища.",
    "trap": "Порог глубины и угла не выдаёт автоматически сложную категорию.",
    "report": "Два рога с наружной выемкой 16 мм и дополнительным внутриполостным разделением; шейки описаны отдельно. Заключение: сложная комбинированная аномалия.",
    "panels": [],
    "scheme": "combined",
    "compare": "bicornuate"
  },
  {
    "id": "kidneys",
    "title": "Почки и эктопия яичников",
    "group": "Сложные формы",
    "signs": "Обзор от почечных лож до таза; поиск эктопии, расширения мочеточников и яичников выше входа в таз.",
    "trap": "Почка вне зоны обзора не означает агенезию.",
    "report": "В правом почечном ложе почка не определяется; в доступных отделах эктопическая почка не выявлена. Необходима оценка полного мочевого тракта.",
    "panels": [
      {
        "src": "anomaly-stage11/fig4.png",
        "label": "4.2d · COR T2, обе почки при MRKH I",
        "box": [
          0.405,
          0.657,
          0.386,
          0.302
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 4 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/4",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "anomaly-stage11/fig10.png",
        "label": "10.2d · COR T2, отсутствие правой почки при обструкции, другой пациент",
        "box": [
          0.74,
          0.363,
          0.253,
          0.231
        ],
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "credit": "Dixit, Duggireddy, Pradhan, 2024, рис. 10 · CC BY 4.0",
        "url": "https://link.springer.com/article/10.1186/s13244-024-01879-2/figures/10",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "kidneys",
    "compare": "ohvira"
  }
];
