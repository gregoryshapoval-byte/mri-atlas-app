import {cysts} from './female-pelvis-clinical-data.js';
import {media} from './female-pelvis-clinical-media.js';
export const dimensions={
  "anomaly-stage11/fig12.png": [1975,2037],
  "vaginal-stage10/hood5.jpg": [
    1498,
    776
  ],
  "vaginal-stage10/hood16.jpg": [
    1770,
    556
  ],
  "vaginal-stage10/hood20.jpg": [
    1496,
    728
  ],
  "vaginal-stage10/hood18.jpg": [
    1498,
    899
  ],
  "female-clinical/gartner.jpg": [
    1453,
    1578
  ],
  "female-clinical/bartholin.jpg": [
    1721,
    1154
  ],
  "female-clinical/skene.jpg": [
    1518,
    1591
  ],
  "female-clinical/diverticulum.jpg": [
    1753,
    556
  ],
  "female-clinical/inclusion.jpg": [
    1558,
    1553
  ],
  "female-clinical/mullerian.webp": [
    395,
    288
  ],
  "female-clinical/nabothian.jpg": [
    715,
    403
  ],
  "female-clinical/obstruction.webp": [
    1200,
    1237
  ],
  "female-pelvis-mri-images/629-contraste_-0018.jpg": [
    511,
    541
  ],
  "female-pelvis-mri-images/630-contraste_-0035.jpg": [
    511,
    541
  ],
  "female-pelvis-mri-images/631-contraste_-0058.jpg": [
    511,
    541
  ],
  "vaginal-stage10/hood3.jpg": [
    966,
    702
  ],
  "vaginal-stage10/hood1.jpg": [
    1498,
    399
  ],
  "vaginal-stage10/hood17.jpg": [
    1770,
    379
  ],
  "vaginal-stage10/hood7.jpg": [
    2029,
    1281
  ],
  "vaginal-stage10/hood8.jpg": [
    2029,
    648
  ],
  "vaginal-stage10/hood10.jpg": [
    1498,
    991
  ],
  "vaginal-stage10/hood11.jpg": [
    1498,
    832
  ],
  "vaginal-stage10/hood12.jpg": [
    966,
    328
  ],
  "vaginal-stage10/hood13.jpg": [
    967,
    333
  ],
  "vaginal-stage10/esur3.jpg": [
    1959,
    586
  ],
  "vaginal-stage10/esur5.jpg": [
    1770,
    1583
  ],
  "vaginal-stage10/esur9.png": [
    1959,
    1902
  ],
  "vaginal-stage10/esur8.jpg": [
    1770,
    1368
  ],
  "vaginal-stage10/hood15.jpg": [
    1498,
    1637
  ],
  "vaginal-stage10/hood19.jpg": [
    1498,
    641
  ],
  "endo-stage5/esur4.jpg": [
    980,
    2500
  ],
  "vaginal-stage10/chow8.jpg": [
    1770,
    1711
  ],
  "vaginal-stage10/chow9.jpg": [
    1770,
    1410
  ],
  "vaginal-stage10/chow10.jpg": [
    1770,
    914
  ],
  "vaginal-stage10/chow12.jpg": [
    1770,
    824
  ]
};
export const topics=[
  {
    "id": "gartner",
    "title": "",
    "group": "Кисты и обструкция",
    "where": "",
    "signs": "",
    "trap": "",
    "report": "В переднебоковой стенке верхней трети влагалища тонкостенная киста. Связь с уретрой не прослеживается. Заключение: наиболее вероятна киста Гартнера.",
    "panels": [
      {
        "src": "vaginal-stage10/hood5.jpg",
        "label": "A · SAG T2 FS · киста передней стенки",
        "focus": [
          0.6,
          0.72,
          0.65
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.5,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood5.jpg",
        "label": "B · SAG T2 FS · иной пациент",
        "focus": [
          0.6,
          0.65,
          0.8
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.5,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/gartner.jpg",
        "label": "МРТ · исходная композиция A–D, T2/T1 FS",
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ"
      }
    ],
    "scheme": "gartner",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "bartholin",
    "title": "",
    "group": "Кисты и обструкция",
    "where": "",
    "signs": "",
    "trap": "",
    "report": "В заднебоковых отделах преддверия ниже промежностной мембраны двусторонние кисты без солидного компонента. Заключение: кисты бартолиновых желёз.",
    "panels": [
      {
        "src": "vaginal-stage10/hood16.jpg",
        "label": "A · AX T2 FS · двусторонние кисты",
        "focus": [
          0.51,
          0.65,
          0.75
        ],
        "modality": "МРТ",
        "box": [
          0,
          0,
          0.3,
          1
        ],
        "credit": "Golden et al., 2025, рис. 16 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood16.jpg",
        "label": "B · COR T2 FS · преддверие",
        "focus": [
          0.5,
          0.69,
          0.72
        ],
        "modality": "МРТ",
        "box": [
          0.3,
          0,
          0.33,
          1
        ],
        "credit": "Golden et al., 2025, рис. 16 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood16.jpg",
        "label": "C · SAG T1 post · без усиления",
        "focus": [
          0.5,
          0.65,
          0.84
        ],
        "modality": "МРТ",
        "box": [
          0.63,
          0,
          0.37,
          1
        ],
        "credit": "Golden et al., 2025, рис. 16 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/bartholin.jpg",
        "label": "A–C МРТ; D–E КТ другого случая",
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ/КТ"
      }
    ],
    "scheme": "bartholin",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "skene",
    "title": "",
    "group": "Кисты и обструкция",
    "where": "",
    "signs": "",
    "trap": "",
    "report": "Парамеатальная киста в непосредственной близости от дистальной уретры; убедительной шейки не выявлено. Заключение: вероятна киста железы Скина.",
    "panels": [
      {
        "src": "vaginal-stage10/hood20.jpg",
        "label": "A · AX · дистальная парауретральная киста",
        "focus": [
          0.52,
          0.65,
          0.69
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.5,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 20 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood20.jpg",
        "label": "B · SAG · область меатуса",
        "focus": [
          0.68,
          0.52,
          0.78
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.5,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 20 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/skene.jpg",
        "label": "МРТ · исходная композиция A–D",
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ"
      }
    ],
    "scheme": "skene",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "diverticulum",
    "title": "",
    "group": "Кисты и обструкция",
    "where": "",
    "signs": "",
    "trap": "",
    "report": "Многокамерное жидкостное образование, седловидно охватывающее среднюю уретру. Определяется сообщение с её просветом. Заключение: дивертикул уретры.",
    "panels": [
      {
        "src": "vaginal-stage10/hood18.jpg",
        "label": "A · AX T2 · простой, отдельный пациент",
        "focus": [
          0.5,
          0.58,
          0.83
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 18 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood18.jpg",
        "label": "B · AX T2 · U-образный, другой пациент",
        "focus": [
          0.5,
          0.54,
          0.88
        ],
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 18 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood18.jpg",
        "label": "C · AX T2 · сложный, другой пациент",
        "focus": [
          0.5,
          0.52,
          0.85
        ],
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 18 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood18.jpg",
        "label": "D · SAG T2 · рецидив, иной пациент",
        "focus": [
          0.65,
          0.6,
          0.84
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 18 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood18.jpg",
        "label": "E · AX oblique T2 · охват уретры",
        "focus": [
          0.5,
          0.5,
          0.9
        ],
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 18 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood18.jpg",
        "label": "F · AX postvoid T1 FS · сообщение с уретрой",
        "focus": [
          0.5,
          0.5,
          0.92
        ],
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 18 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/diverticulum.jpg",
        "label": "A–B МРТ; C — операция",
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ/фото"
      }
    ],
    "scheme": "diverticulum",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "inclusion",
    "title": "",
    "group": "Кисты и обструкция",
    "where": "",
    "signs": "",
    "trap": "Старая композиция CC BY-NC-ND сохранена без обрезки. Поверхностная эпидермальная киста может иметь необычный T1/T2 и низкий ADC из-за кератина.",
    "report": "Поверхностное образование в подкожной клетчатке вульвы без усиливающегося узла. Заключение: вероятная эпидермальная киста включения.",
    "panels": [
      {
        "src": "female-clinical/inclusion.jpg",
        "label": "МРТ · исходная композиция A–D",
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ"
      }
    ],
    "scheme": "inclusion",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "mullerian",
    "title": "",
    "group": "Кисты и обструкция",
    "where": "",
    "signs": "",
    "trap": "",
    "report": "Киста переднебоковой стенки влагалища. Заключение: влагалищная киста; тип эпителия по МРТ не устанавливается.",
    "panels": [
      {
        "src": "female-clinical/mullerian.webp",
        "label": "УЗИ · гистологически подтверждённая мюллерова киста",
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "УЗИ"
      }
    ],
    "scheme": "mullerian",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "nabothian",
    "title": "",
    "group": "Кисты и обструкция",
    "where": "",
    "signs": "",
    "trap": "",
    "report": "В строме шейки чёткие кистозные образования без подозрительного усиливающегося компонента. Заключение: наботовы кисты.",
    "panels": [
      {
        "src": "female-clinical/nabothian.jpg",
        "label": "A КТ; B–E МРТ · кисты шейки",
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "КТ/МРТ"
      }
    ],
    "scheme": "nabothian",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "obstruction",
    "title": "",
    "group": "Кисты и обструкция",
    "where": "",
    "signs": "",
    "trap": "Оцените уровень препятствия, матку и почки; не путайте толстостенную кисту с расширенным просветом влагалища.",
    "report": "Расширен просвет влагалища геморрагическим содержимым до уровня препятствия. Оценить шейку, матку и почки. Заключение: гематокольпос; уточнить уровень и причину обструкции.",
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
      },
      {
        "src": "female-clinical/obstruction.webp",
        "label": "МРТ · панель 12.3: гематометрокольпос",
        "focus": [
          0.5,
          0.5,
          1
        ],
        "modality": "МРТ",
        "box": [
          0,
          0.65,
          1,
          0.28
        ]
      }
    ],
    "scheme": "obstruction",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "normal",
    "title": "Норма · влагалище, уретра, клитор",
    "group": "Топография",
    "where": "Влагалище позади уретры; клитор и луковицы преддверия ниже лобковой дуги.",
    "signs": "На T2 мышечная стенка влагалища относительно тёмная; уретра имеет слоистое строение.",
    "trap": "Нормальный контрастирующийся клитор не следует принимать за опухоль. Железы без кистозного расширения обычно не видны.",
    "report": "Стенки влагалища и уретра обычной толщины, парауретральных образований нет.",
    "panels": [
      {
        "src": "female-pelvis-mri-images/629-contraste_-0018.jpg",
        "label": "T2 AX",
        "focus": [
          0.51,
          0.43,
          0.65
        ],
        "modality": "МРТ"
      },
      {
        "src": "female-pelvis-mri-images/630-contraste_-0035.jpg",
        "label": "T2 SAG",
        "focus": [
          0.38,
          0.61,
          0.7
        ],
        "modality": "МРТ"
      },
      {
        "src": "female-pelvis-mri-images/631-contraste_-0058.jpg",
        "label": "T2 COR",
        "focus": [
          0.49,
          0.55,
          0.65
        ],
        "modality": "МРТ"
      },
      {
        "src": "vaginal-stage10/hood3.jpg",
        "label": "A · AX T2 FS · слои уретры",
        "focus": [
          0.5,
          0.47,
          0.9
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          1.0,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood1.jpg",
        "label": "A · AX T2 · ножки и луковицы",
        "focus": [
          0.5,
          0.62,
          0.94
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 1 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood1.jpg",
        "label": "B · SAG T2 FS · тело клитора",
        "focus": [
          0.49,
          0.62,
          0.95
        ],
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 1 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood1.jpg",
        "label": "C · SAG · наружные ориентиры клитора",
        "focus": [
          0.51,
          0.57,
          0.9
        ],
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 1 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/chow8.jpg",
        "label": "A · SAG T2 · три отдела и своды",
        "focus": [
          0.61,
          0.63,
          0.85
        ],
        "modality": "МРТ",
        "box": [
          0,
          0,
          0.51,
          0.49
        ],
        "credit": "Chow et al., 2021, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/chow8.jpg",
        "label": "B · COR T2 · боковые своды",
        "focus": [
          0.49,
          0.55,
          0.87
        ],
        "modality": "МРТ",
        "box": [
          0.51,
          0,
          0.49,
          0.49
        ],
        "credit": "Chow et al., 2021, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/chow8.jpg",
        "label": "C · COR T2 · леваторы",
        "focus": [
          0.5,
          0.58,
          0.87
        ],
        "modality": "МРТ",
        "box": [
          0.26,
          0.5,
          0.48,
          0.5
        ],
        "credit": "Chow et al., 2021, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "normal",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "abscess-bartholin",
    "title": "Абсцесс бартолиновой железы",
    "group": "Воспаление",
    "where": "Заднебоковая часть входа во влагалище.",
    "signs": "Сложная жидкость, воспаление клетчатки, усиление стенки; рестрикция содержимого возможна.",
    "trap": "Кольцевое усиление не специфично; узловая солидная ткань требует отдельной оценки.",
    "report": "В заднебоковом преддверии жидкостное образование с воспалительными изменениями окружающих тканей. Заключение: МР-признаки абсцесса бартолиновой железы.",
    "panels": [
      {
        "src": "vaginal-stage10/hood17.jpg",
        "label": "C · AX T2 FS · после установки Word-катетера",
        "focus": [
          0.5,
          0.6,
          0.83
        ],
        "modality": "МРТ",
        "box": [
          0.53,
          0,
          0.24,
          1
        ],
        "credit": "Golden et al., 2025, рис. 17 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "bartholin",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "abscess-clitoris",
    "title": "Абсцесс капюшона клитора",
    "group": "Воспаление",
    "where": "Кпереди и ниже головки клитора.",
    "signs": "T2-светлое содержимое, усиление по периферии, DWI высокий и ADC низкий.",
    "trap": "Не считать любой рестриктирующий очаг опухолью; учитывать клинические признаки воспаления.",
    "report": "Жидкостный очаг в капюшоне клитора, периферическое усиление и рестрикция содержимого. Заключение: вероятный абсцесс.",
    "panels": [
      {
        "src": "vaginal-stage10/hood7.jpg",
        "label": "A · AX T2",
        "focus": [
          0.43,
          0.4,
          0.82
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 7 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood7.jpg",
        "label": "B · T1 post · кольцевое усиление",
        "focus": [
          0.48,
          0.4,
          0.8
        ],
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 7 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood7.jpg",
        "label": "C · SAG T2",
        "focus": [
          0.54,
          0.56,
          0.82
        ],
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 7 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood7.jpg",
        "label": "D · DWI",
        "focus": [
          0.49,
          0.51,
          0.84
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 7 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood7.jpg",
        "label": "E · ADC",
        "focus": [
          0.5,
          0.5,
          0.82
        ],
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 7 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "clitoris",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "hemangioma",
    "title": "Гемангиома вульвы",
    "group": "Доброкачественные опухоли",
    "where": "Губа, поверхностные мягкие ткани.",
    "signs": "Овальный T2-светлый усиливающийся узел; оценить сосудистые связи.",
    "trap": "Сигнал неспецифичен; дифференцировать с венозной мальформацией и солидной опухолью.",
    "report": "Узел мягких тканей губы с высоким сигналом T2 и выраженным усилением. Заключение: вероятно сосудистое образование вульвы. Требуется морфологическая верификация.",
    "panels": [
      {
        "src": "vaginal-stage10/hood8.jpg",
        "label": "A · AX T2 FS",
        "focus": [
          0.5,
          0.61,
          0.83
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.2,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood8.jpg",
        "label": "B · AX T1 до",
        "focus": [
          0.5,
          0.61,
          0.83
        ],
        "modality": "МРТ",
        "box": [
          0.2,
          0.0,
          0.2,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood8.jpg",
        "label": "C · AX T1 после",
        "focus": [
          0.5,
          0.61,
          0.83
        ],
        "modality": "МРТ",
        "box": [
          0.4,
          0.0,
          0.2,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood8.jpg",
        "label": "D · COR T2 FS",
        "focus": [
          0.5,
          0.61,
          0.83
        ],
        "modality": "МРТ",
        "box": [
          0.6,
          0.0,
          0.2,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood8.jpg",
        "label": "E · COR T1 после",
        "focus": [
          0.5,
          0.61,
          0.83
        ],
        "modality": "МРТ",
        "box": [
          0.8,
          0.0,
          0.2,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "vulva",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "angiomyxoma",
    "title": "Глубокая ангиомиксома",
    "group": "Доброкачественные опухоли",
    "where": "Паравагинально, тазовое дно и промежность.",
    "signs": "Выраженно T2-светлая ткань с завихрёнными тёмными полосами; усиление, распространение через тазовое дно.",
    "trap": "Не путать с простой кистой; размеры и отношение к мышцам важны для хирургии.",
    "report": "Объёмное паравагинальное образование с распространением в промежность и слоистым T2-рисунком. Заключение: по характеру роста и структуре вероятна глубокая ангиомиксома.",
    "panels": [
      {
        "src": "vaginal-stage10/hood10.jpg",
        "label": "A · SAG T1 post",
        "focus": [
          0.5,
          0.61,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0,
          0,
          0.31,
          0.55
        ],
        "credit": "Golden et al., 2025, рис. 10 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood10.jpg",
        "label": "B · AX T2",
        "focus": [
          0.5,
          0.61,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0,
          0.55,
          0.31,
          0.45
        ],
        "credit": "Golden et al., 2025, рис. 10 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood10.jpg",
        "label": "C · SAG T2 FS",
        "focus": [
          0.5,
          0.61,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0.31,
          0,
          0.32,
          0.55
        ],
        "credit": "Golden et al., 2025, рис. 10 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood10.jpg",
        "label": "D · AX T1 post",
        "focus": [
          0.5,
          0.61,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0.31,
          0.55,
          0.32,
          0.45
        ],
        "credit": "Golden et al., 2025, рис. 10 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood10.jpg",
        "label": "E · COR T1 post",
        "focus": [
          0.5,
          0.61,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0.63,
          0,
          0.37,
          0.68
        ],
        "credit": "Golden et al., 2025, рис. 10 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood11.jpg",
        "label": "A · AX T2 · другой пациент",
        "focus": [
          0.5,
          0.61,
          0.97
        ],
        "modality": "МРТ",
        "box": [
          0,
          0,
          0.35,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 11 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood11.jpg",
        "label": "B · SAG T2",
        "focus": [
          0.5,
          0.55,
          0.97
        ],
        "modality": "МРТ",
        "box": [
          0,
          0.5,
          0.35,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 11 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood11.jpg",
        "label": "C · AX T2 FS · промежность",
        "focus": [
          0.5,
          0.54,
          1
        ],
        "modality": "МРТ",
        "box": [
          0.35,
          0,
          0.32,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 11 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood11.jpg",
        "label": "D · AX T1 post · субтракция",
        "focus": [
          0.5,
          0.55,
          1
        ],
        "modality": "МРТ",
        "box": [
          0.35,
          0.53,
          0.32,
          0.46
        ],
        "credit": "Golden et al., 2025, рис. 11 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood11.jpg",
        "label": "E · COR T1",
        "focus": [
          0.5,
          0.55,
          0.96
        ],
        "modality": "МРТ",
        "box": [
          0.67,
          0,
          0.33,
          0.55
        ],
        "credit": "Golden et al., 2025, рис. 11 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "paravag",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "angiomyofibroblastoma",
    "title": "Ангиомиофибробластома",
    "group": "Доброкачественные опухоли",
    "where": "Обычно отграниченный поверхностный узел вульвы/влагалища.",
    "signs": "T2-светлый солидный узел с усилением; проверить отсутствие протяжённой инфильтрации.",
    "trap": "МРТ не различает уверенно все мезенхимальные опухоли.",
    "report": "Ограниченный солидный узел вульвы с контрастным усилением. Заключение: мезенхимальное образование; требуется морфология.",
    "panels": [
      {
        "src": "vaginal-stage10/hood12.jpg",
        "label": "A · AX T2 FS",
        "focus": [
          0.49,
          0.56,
          0.85
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 12 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood12.jpg",
        "label": "B · AX T1 до",
        "focus": [
          0.49,
          0.56,
          0.85
        ],
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 12 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood12.jpg",
        "label": "C · AX T1 после",
        "focus": [
          0.49,
          0.56,
          0.85
        ],
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 12 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "vulva",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "vulva-scc",
    "title": "Плоскоклеточный рак вульвы",
    "group": "Онкология",
    "where": "Кожа и ткани вульвы; определить эпицентр и длину по срединной линии.",
    "signs": "T2-промежуточный узел, рестрикция и усиление; проверить клитор, уретру, влагалище, анус.",
    "trap": "Глубина инвазии 1 мм — морфология, не измерять по МРТ.",
    "report": "Узловое образование вульвы с ограничением диффузии и усилением. Описать размеры, отношение к срединной линии и соседним структурам. Заключение: подозрение на опухоль вульвы.",
    "panels": [
      {
        "src": "vaginal-stage10/hood13.jpg",
        "label": "A · AX T2",
        "focus": [
          0.5,
          0.57,
          0.84
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.25,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 13 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood13.jpg",
        "label": "B · DWI",
        "focus": [
          0.5,
          0.57,
          0.84
        ],
        "modality": "МРТ",
        "box": [
          0.25,
          0.0,
          0.25,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 13 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood13.jpg",
        "label": "C · ADC",
        "focus": [
          0.5,
          0.57,
          0.84
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.25,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 13 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood13.jpg",
        "label": "D · AX post T1",
        "focus": [
          0.5,
          0.57,
          0.84
        ],
        "modality": "МРТ",
        "box": [
          0.75,
          0.0,
          0.25,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 13 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur3.jpg",
        "label": "A · AX T2 · другой пациент",
        "focus": [
          0.5,
          0.59,
          0.86
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Nikolić et al., 2021, рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur3.jpg",
        "label": "B · AX T1 FS до",
        "focus": [
          0.5,
          0.59,
          0.86
        ],
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Nikolić et al., 2021, рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur3.jpg",
        "label": "C · AX T1 FS после",
        "focus": [
          0.5,
          0.59,
          0.86
        ],
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Nikolić et al., 2021, рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "vulva",
    "source": "https://doi.org/10.1186/s13244-021-01075-6"
  },
  {
    "id": "vulva-urethra",
    "title": "Рак вульвы · нижняя треть уретры",
    "group": "Онкология",
    "where": "Меатус и дистальная уретра.",
    "signs": "Непрерывное распространение ткани к уретре, некроз и рестрикция солидной части.",
    "trap": "FIGO 2021 II при нижней трети и отрицательных узлах; верхние 2/3 — критерий IIIA, не прежний IVA.",
    "report": "Опухоль вульвы с вовлечением наружного отверстия уретры, центральным некрозом. Заключение: местно распространённая опухоль; оценить узлы.",
    "panels": [
      {
        "src": "vaginal-stage10/esur5.jpg",
        "label": "A · AX T2",
        "focus": [
          0.5,
          0.53,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur5.jpg",
        "label": "B · DWI b1000",
        "focus": [
          0.5,
          0.53,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur5.jpg",
        "label": "C · ADC",
        "focus": [
          0.5,
          0.53,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur5.jpg",
        "label": "D · AX T1 FS после",
        "focus": [
          0.5,
          0.53,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "urethra",
    "source": "https://doi.org/10.1186/s13244-021-01075-6"
  },
  {
    "id": "vulva-upper",
    "title": "Рак вульвы · проксимальное распространение",
    "group": "Онкология",
    "where": "Верхние 2/3 уретры/влагалища или слизистая пузыря/кишки.",
    "signs": "Описать конкретную анатомическую границу, протяжённость и непрерывность опухолевой ткани.",
    "trap": "Исторический рисунок 2009 использовал IVA; по FIGO 2021 эти признаки соответствуют местному критерию IIIA. Не определять слизистую только по контакту.",
    "report": "Опухоль вульвы с распространением к верхним отделам смежной структуры. Уточнить слизистую при клинической корреляции.",
    "panels": [
      {
        "src": "vaginal-stage10/esur9.png",
        "label": "B · SAG T2 · верхняя уретра",
        "focus": [
          0.5,
          0.6,
          0.93
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 9 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur9.png",
        "label": "C · SAG post T1 · верхнее влагалище, другой пациент",
        "focus": [
          0.5,
          0.61,
          0.91
        ],
        "modality": "МРТ",
        "box": [
          0,
          0.5,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 9 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur9.png",
        "label": "D · SAG T2 · прямая кишка, другой пациент",
        "focus": [
          0.5,
          0.58,
          0.92
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 9 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "paravag",
    "source": "https://doi.org/10.1186/s13244-021-01075-6"
  },
  {
    "id": "vulva-nodes",
    "title": "Рак вульвы · пахово-бедренные узлы",
    "group": "Онкология",
    "where": "Обе пахово-бедренные области; тазовые станции отдельно.",
    "signs": "Оценивайте короткую ось, форму, ворота, некроз и признаки экстракапсулярного распространения.",
    "trap": "Не подменять размер метастатического депозита размером узла; реактивные узлы возможны.",
    "report": "Подозрительный пахово-бедренный лимфоузел: сторона, станция, короткая ось, некроз и отношение к соседним тканям. Заключение: подозрение на метастатическое поражение.",
    "panels": [
      {
        "src": "vaginal-stage10/esur8.jpg",
        "label": "A · AX post T1 · паховый узел",
        "focus": [
          0.58,
          0.25,
          0.72
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur8.jpg",
        "label": "B · DWI · паховый узел",
        "focus": [
          0.58,
          0.25,
          0.72
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur8.jpg",
        "label": "C · AX post T1 · наружная запирательная мышца",
        "focus": [
          0.5,
          0.48,
          0.95
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/esur8.jpg",
        "label": "D · DWI · первичная опухоль",
        "focus": [
          0.5,
          0.57,
          0.92
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "credit": "Nikolić et al., 2021, рис. 8 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-021-01075-6",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "nodes",
    "source": "https://doi.org/10.1186/s13244-021-01075-6"
  },
  {
    "id": "melanoma",
    "title": "Меланома вульвы и влагалища",
    "group": "Онкология",
    "where": "Преддверие и нижняя часть влагалища.",
    "signs": "Возможен собственный высокий T1-сигнал, солидное усиление на субтракции.",
    "trap": "Амеланотические формы не имеют типичного T1-сигнала; гистотип устанавливается биопсией, не применять FIGO SCC автоматически.",
    "report": "Солидная опухоль в области входа во влагалище с охватом уретры; T1-гиперинтенсивная ткань с усилением. Заключение: подозрение на опухоль, необходима морфология.",
    "panels": [
      {
        "src": "vaginal-stage10/hood15.jpg",
        "label": "A · AX 3D T2",
        "focus": [
          0.5,
          0.59,
          0.88
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.5,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood15.jpg",
        "label": "B · AX 3D T2 · уретра",
        "focus": [
          0.5,
          0.59,
          0.88
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.5,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood15.jpg",
        "label": "C · AX T1 FS до",
        "focus": [
          0.5,
          0.59,
          0.88
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.5,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood15.jpg",
        "label": "D · AX T1 FS субтракция",
        "focus": [
          0.5,
          0.59,
          0.88
        ],
        "modality": "МРТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "credit": "Golden et al., 2025, рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "paravag",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "secondary",
    "title": "Вторичная опухоль влагалища · рак шейки",
    "group": "Онкология",
    "where": "Шейка, влагалище и уретра; после ХЛТ.",
    "signs": "Массоподобное утолщение, усиление, циркулярное вовлечение уретры.",
    "trap": "Не классифицировать как первичный рак влагалища; фиброз и воспаление после лечения требуют сопоставления.",
    "report": "Утолщение стенок влагалища и шейки с вовлечением уретры. Заключение: подозрение на рецидив рака шейки, морфологическая верификация.",
    "panels": [
      {
        "src": "vaginal-stage10/hood19.jpg",
        "label": "A · SAG T2",
        "focus": [
          0.5,
          0.58,
          0.89
        ],
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 19 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood19.jpg",
        "label": "B · AX T2",
        "focus": [
          0.5,
          0.58,
          0.89
        ],
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 19 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/hood19.jpg",
        "label": "C · AX контрастная серия",
        "focus": [
          0.5,
          0.58,
          0.89
        ],
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "credit": "Golden et al., 2025, рис. 19 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-025-05179-1",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "paravag",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "vaginal-scc",
    "title": "Первичный рак влагалища",
    "group": "Онкология",
    "where": "Уточнить треть, стенку, длину, эпицентр и отсутствие первичной опухоли шейки/вульвы.",
    "signs": "Нарушение T2-тёмной стенки, паравагинальная распространённость, мышцы, слизистая соседних органов. В опубликованном примере FIGO I: опухоль ограничена стенкой.",
    "trap": "FIGO влагалища клиническая; МРТ дополняет оценку, не присваивать окончательную стадию автоматически.",
    "report": "Опухолевое образование стенки влагалища. Описать локализацию, размеры, паравагинальную клетчатку, соседние органы и узлы. Заключение: опухоль влагалища; уточнить первичный эпицентр морфологически.",
    "panels": [
      {
        "src": "vaginal-stage10/chow9.jpg",
        "label": "A · AX T1 FS post · стенка",
        "focus": [
          0.5,
          0.53,
          0.9
        ],
        "modality": "МРТ",
        "box": [
          0,
          0,
          0.52,
          0.55
        ],
        "credit": "Chow et al., 2021, рис. 9 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/chow9.jpg",
        "label": "B · AX T2 · паравагинальная клетчатка сохранена",
        "focus": [
          0.5,
          0.52,
          0.92
        ],
        "modality": "МРТ",
        "box": [
          0.52,
          0,
          0.48,
          0.55
        ],
        "credit": "Chow et al., 2021, рис. 9 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/chow9.jpg",
        "label": "C · SAG T2 · ограничение стенкой",
        "focus": [
          0.5,
          0.57,
          0.87
        ],
        "modality": "МРТ",
        "box": [
          0.28,
          0.56,
          0.45,
          0.44
        ],
        "credit": "Chow et al., 2021, рис. 9 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "paravag",
    "source": "https://doi.org/10.1002/ijgo.70325"
  },
  {
    "id": "urethral-cancer",
    "title": "Опухоль уретры",
    "group": "Онкология",
    "where": "Эпицентр в уретре или стенке дивертикула.",
    "signs": "Солидный усиливающийся узел, нарушение слоёв уретры, оценить распространение в влагалище.",
    "trap": "Воспаление и грануляции в дивертикуле могут усиливаться; не переносить FIGO вульвы на уретру.",
    "report": "Солидный компонент в стенке уретры/дивертикула с усилением, подозрительный на опухоль; требуется верификация.",
    "panels": [],
    "scheme": "urethra",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "vaginitis",
    "title": "Вагинит и реактивный отёк",
    "group": "Воспаление",
    "where": "Стенки влагалища, диффузное или сегментарное утолщение.",
    "signs": "Отёк, усиление, возможна рестрикция, выделения; оценить паравагинальную клетчатку.",
    "trap": "При фокальном узле или стойких изменениях исключать опухоль морфологически.",
    "report": "Диффузный отёк и усиление стенок влагалища без убедительного солидного узла. Заключение: вероятные воспалительные изменения.",
    "panels": [],
    "scheme": "paravag",
    "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12170129/"
  },
  {
    "id": "vaginal-endo",
    "title": "Эндометриоз заднего свода",
    "group": "Доброкачественные опухоли",
    "where": "Задний свод и ректовагинальная перегородка.",
    "signs": "T2-тёмный фиброзный узел, T1 FS яркие геморрагические точки, связь с торусом и кишкой.",
    "trap": "Не смешивать свод и ректовагинальную перегородку; измерить каждую зону.",
    "report": "Узловое утолщение заднего свода с геморрагическими включениями. Заключение: МР-признаки глубокого эндометриоза.",
    "panels": [
      {
        "src": "endo-stage5/esur4.jpg",
        "label": "I · AX T2 · задний свод",
        "focus": [
          0.54,
          0.57,
          0.63
        ],
        "modality": "МРТ",
        "box": [
          0.5224489795918368,
          0.5324,
          0.4775510204081633,
          0.1716
        ],
        "credit": "ESUR 2025 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00330-025-11611-3",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "endo-stage5/esur4.jpg",
        "label": "J · AX T1 FS · кровь",
        "focus": [
          0.51,
          0.61,
          0.63
        ],
        "modality": "МРТ",
        "box": [
          0.5224489795918368,
          0.7048,
          0.4775510204081633,
          0.1568
        ],
        "credit": "ESUR 2025 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00330-025-11611-3",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "paravag",
    "source": "https://doi.org/10.1007/s00330-025-11611-3"
  },
  {
    "id": "vaginal-paravaginal",
    "title": "Рак влагалища · паравагинальная инвазия",
    "group": "Онкология",
    "where": "Левая стенка влагалища и прилежащая клетчатка.",
    "signs": "Ткань за пределами стенки, усиливающийся паравагинальный компонент.",
    "trap": "Не считать отёк самостоятельным доказательством; исключить распространение до стенки таза.",
    "report": "Опухоль левой стенки влагалища распространяется в паравагинальную клетчатку. Заключение: МР-признаки местной инвазии, критерий II при отсутствии более высоких критериев.",
    "panels": [
      {
        "src": "vaginal-stage10/chow10.jpg",
        "label": "A · COR oblique T2",
        "focus": [
          0.7,
          0.62,
          0.8
        ],
        "modality": "МРТ",
        "box": [
          0,
          0,
          0.55,
          1
        ],
        "credit": "Chow et al., 2021, рис. 10 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/chow10.jpg",
        "label": "B · COR T1 post",
        "focus": [
          0.57,
          0.6,
          0.79
        ],
        "modality": "МРТ",
        "box": [
          0.55,
          0,
          0.45,
          1
        ],
        "credit": "Chow et al., 2021, рис. 10 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "paravag",
    "source": "https://doi.org/10.1002/ijgo.70325"
  },
  {
    "id": "vaginal-rectum",
    "title": "Рак влагалища · соседние органы",
    "group": "Онкология",
    "where": "Верхняя часть влагалища/культя, прямая кишка.",
    "signs": "Непрерывная опухолевая ткань, деформация стенки кишки.",
    "trap": "Контакт и утолщение стенки не доказывают инвазию слизистой; уточнить эндоскопически.",
    "report": "Образование культи влагалища с распространением к верхней прямой кишке. Заключение: местно распространённая опухоль с подозрением на инвазию кишки.",
    "panels": [
      {
        "src": "vaginal-stage10/chow12.jpg",
        "label": "A · AX T2 · культя",
        "focus": [
          0.34,
          0.39,
          0.84
        ],
        "modality": "МРТ",
        "box": [
          0,
          0,
          0.57,
          1
        ],
        "credit": "Chow et al., 2021, рис. 12 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "vaginal-stage10/chow12.jpg",
        "label": "B · SAG T2 · кишка",
        "focus": [
          0.55,
          0.43,
          0.83
        ],
        "modality": "МРТ",
        "box": [
          0.57,
          0,
          0.43,
          1
        ],
        "credit": "Chow et al., 2021, рис. 12 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00261-021-03209-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "scheme": "paravag",
    "source": "https://doi.org/10.1002/ijgo.70325"
  }
];
export const catalog=topics.map(t=>{
 const c=cysts.find(c=>c.id===t.id);
 if(!c)return t;
 const m=media[t.id];
 return {...t,title:c.title,where:c.where,signs:c.check,trap:t.trap|| (t.id==='mullerian'?'МР-представление мюллеровой кисты может совпадать с кистой Гартнера. Единственный локальный пример в этой теме — УЗИ.':t.id==='diverticulum'?'Невидимая шейка не исключает дивертикул. Укажите численность, длину контакта, сложность, камни и солидные участки.':'Учитывайте локализацию, содержимое и наличие истинного усиливающегося солидного компонента; не устанавливайте гистотип по одному сигналу.'),panels:t.panels.map(p=>p.src===m.image?{...p,credit:m.credit+' · '+m.license,url:m.url,licenseUrl:m.licenseUrl,clue:m.caption}:p)};
});
