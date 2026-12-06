export const featureDefinitions = [
  {
    "id": "side",
    "label": "Симметрия и сторона",
    "options": [
      [
        "symmetric",
        "Симметричное"
      ],
      [
        "asymmetric",
        "Асимметричное"
      ],
      [
        "bilateral",
        "Двустороннее"
      ],
      [
        "left",
        "Левосторонний очаг"
      ],
      [
        "right",
        "Правосторонний очаг"
      ]
    ]
  },
  {
    "id": "count",
    "label": "Количество очагов",
    "options": [
      [
        "multiple",
        "Множественные"
      ],
      [
        "two",
        "Два очага"
      ],
      [
        "single",
        "Один описанный очаг"
      ]
    ]
  },
  {
    "id": "spread",
    "label": "Распределение",
    "options": [
      [
        "cortical",
        "Корковое / юкстакортикальное"
      ],
      [
        "periventricular",
        "Перивентрикулярное"
      ],
      [
        "callosal",
        "Мозолистое тело"
      ],
      [
        "crossmidline",
        "Через срединную линию"
      ],
      [
        "central",
        "Центральное"
      ],
      [
        "confluent",
        "Сливное"
      ],
      [
        "exophytic",
        "Экзофитный рост"
      ],
      [
        "intraventricular",
        "Внутрижелудочковое"
      ],
      [
        "meningeal",
        "Оболочечное"
      ],
      [
        "cystic",
        "Кистозное / кистозно-солидное"
      ]
    ]
  },
  {
    "id": "enhancement",
    "label": "Контрастное усиление",
    "options": [
      [
        "present",
        "Есть усиление"
      ],
      [
        "none",
        "Нет усиления"
      ],
      [
        "ring",
        "Кольцевидное"
      ],
      [
        "openring",
        "Незамкнутое кольцо"
      ],
      [
        "homogeneous",
        "Относительно однородное"
      ],
      [
        "heterogeneous",
        "Неоднородное"
      ],
      [
        "nodular",
        "Узловое"
      ],
      [
        "meningeal",
        "Менингеальное"
      ],
      [
        "peripheral",
        "Периферическое"
      ]
    ]
  },
  {
    "id": "diffusion",
    "label": "Диффузия (ДВИ / ИКД)",
    "options": [
      [
        "restricted",
        "Ограничение / снижение ИКД"
      ],
      [
        "increased",
        "Повышенный ИКД / облегчённая"
      ],
      [
        "notrestricted",
        "Нет ограничения"
      ],
      [
        "mixed",
        "Различается по компонентам"
      ]
    ]
  },
  {
    "id": "swan",
    "label": "SWAN / SWI / T2*",
    "options": [
      [
        "susceptibility",
        "Эффект магнитной восприимчивости"
      ],
      [
        "blood",
        "Продукты крови"
      ],
      [
        "none",
        "Эффект не выявлен"
      ]
    ]
  },
  {
    "id": "age",
    "label": "Возраст в примере",
    "options": [
      [
        "child",
        "Детский / подростковый"
      ],
      [
        "adult",
        "Взрослый"
      ],
      [
        "older",
        "65 лет и старше"
      ]
    ]
  }
];
export const caseEvidence = {
  "epilepsy/PMC8813621-F3": {
    "age": [
      {
        "value": "child",
        "quote": "пациент 14 лет"
      }
    ],
    "side": [
      {
        "value": "left",
        "quote": "Левая лобная кора утолщена"
      }
    ],
    "spread": [
      {
        "value": "cortical",
        "quote": "Левая лобная кора утолщена"
      }
    ]
  },
  "epilepsy/PMC8813621-F2": {
    "age": [
      {
        "value": "child",
        "quote": "пациентка 12 лет"
      }
    ],
    "side": [
      {
        "value": "right",
        "quote": "Узлы серого вещества справа"
      }
    ],
    "count": [
      {
        "value": "multiple",
        "quote": "Узлы серого вещества"
      }
    ],
    "spread": [
      {
        "value": "periventricular",
        "quote": "перивентрикулярно и субкортикально"
      }
    ]
  },
  "epilepsy/cortical-tubers311": {
    "count": [
      {
        "value": "multiple",
        "quote": "Кортикальные туберы, радиальные полосы и субэпендимальные узлы"
      }
    ],
    "spread": [
      {
        "value": "cortical",
        "quote": "Кортикальные туберы"
      }
    ],
    "swan": [
      {
        "value": "susceptibility",
        "quote": "На SWI субэпендимальные узлы дают эффект магнитной восприимчивости"
      }
    ]
  },
  "glioneuronal/ganglio": {
    "side": [
      {
        "value": "right",
        "quote": "Кистозная опухоль правой височной коры"
      }
    ],
    "spread": [
      {
        "value": "cortical",
        "quote": "Кистозная опухоль правой височной коры"
      },
      {
        "value": "cystic",
        "quote": "Кистозная опухоль"
      }
    ],
    "enhancement": [
      {
        "value": "none",
        "quote": "Заметного усиления нет"
      }
    ]
  },
  "glioneuronal/dnet": {
    "side": [
      {
        "value": "right",
        "quote": "Кистоподобное образование правой медиальной височной области"
      }
    ],
    "spread": [
      {
        "value": "cystic",
        "quote": "Кистоподобное образование"
      },
      {
        "value": "cortical",
        "quote": "кортикальная/юкстакортикальная локализация"
      }
    ],
    "enhancement": [
      {
        "value": "nodular",
        "quote": "В данном случае есть узловое усиление"
      }
    ]
  },
  "glioneuronal/exp34-mvnt": {
    "count": [
      {
        "value": "multiple",
        "quote": "Мелкие сгруппированные T2-яркие неусиливающиеся узелки"
      }
    ],
    "enhancement": [
      {
        "value": "none",
        "quote": "неусиливающиеся узелки"
      }
    ],
    "spread": [
      {
        "value": "cortical",
        "quote": "узелки у глубокой поверхности коры"
      }
    ]
  },
  "glioneuronal/exp34-angiocentric-typical": {
    "age": [
      {
        "value": "adult",
        "quote": "пациента 43 лет"
      }
    ],
    "side": [
      {
        "value": "left",
        "quote": "левый лобный очаг"
      }
    ]
  },
  "demyelination/ms-jc": {
    "spread": [
      {
        "value": "cortical",
        "quote": "Очаг прилежит к коре"
      }
    ]
  },
  "epilepsy/PMC8813621-F4": {
    "age": [
      {
        "value": "adult",
        "quote": "пациент 23 лет"
      }
    ],
    "side": [
      {
        "value": "left",
        "quote": "уменьшение объёма левого гиппокампа"
      }
    ]
  },
  "glioneuronal/pediatric-ganglioglioma": {
    "age": [
      {
        "value": "child",
        "quote": "у подростка с приступами"
      }
    ],
    "spread": [
      {
        "value": "cystic",
        "quote": "кистозный очаг с усиливающейся солидной тканью"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "усиливающейся солидной тканью"
      }
    ]
  },
  "glioneuronal/exp34-mvnt-complete": {
    "side": [
      {
        "value": "left",
        "quote": "левый височный очаг"
      }
    ],
    "count": [
      {
        "value": "multiple",
        "quote": "узелки сохраняют высокий FLAIR-сигнал"
      }
    ]
  },
  "glioblastoma/gbm": {
    "side": [
      {
        "value": "left",
        "quote": "Леволобная опухоль"
      }
    ],
    "enhancement": [
      {
        "value": "heterogeneous",
        "quote": "неоднородным усилением"
      }
    ]
  },
  "glioblastoma/gbm-multiple": {
    "count": [
      {
        "value": "multiple",
        "quote": "множественные правополушарные очаги"
      }
    ],
    "side": [
      {
        "value": "right",
        "quote": "множественные правополушарные очаги"
      }
    ],
    "spread": [
      {
        "value": "periventricular",
        "quote": "Глубокий перивентрикулярный очаг"
      }
    ]
  },
  "cns-lymphoma/pcnsl": {
    "side": [
      {
        "value": "left",
        "quote": "Левозатылочная солидная опухоль"
      }
    ],
    "enhancement": [
      {
        "value": "homogeneous",
        "quote": "Относительно однородное усиление солидного компонента"
      }
    ],
    "diffusion": [
      {
        "value": "restricted",
        "quote": "Выраженное снижение ADC"
      }
    ]
  },
  "ependymal/ep-supra": {
    "side": [
      {
        "value": "left",
        "quote": "Кистозное образование левой затылочной доли"
      }
    ],
    "spread": [
      {
        "value": "cystic",
        "quote": "Кистозное образование"
      }
    ],
    "enhancement": [
      {
        "value": "peripheral",
        "quote": "Усиление периферической ткани"
      }
    ]
  },
  "cns-lymphoma/pcnsl-atypical": {
    "enhancement": [
      {
        "value": "ring",
        "quote": "Кольцевидное усиление и центральный некроз"
      }
    ]
  },
  "brain-metastases/met-1-01": {
    "side": [
      {
        "value": "right",
        "quote": "правотеменной метастаз"
      }
    ],
    "enhancement": [
      {
        "value": "ring",
        "quote": "Кольцевидно усиливающийся"
      }
    ]
  },
  "brain-metastases/met-3-21": {
    "count": [
      {
        "value": "multiple",
        "quote": "Кровь в одном очаге; остальные"
      }
    ],
    "swan": [
      {
        "value": "blood",
        "quote": "Кровь в одном очаге"
      }
    ]
  },
  "demyelination/ms-pv": {
    "spread": [
      {
        "value": "periventricular",
        "quote": "Очаги у стенок боковых желудочков"
      }
    ],
    "count": [
      {
        "value": "multiple",
        "quote": "Очаги у стенок боковых желудочков"
      }
    ]
  },
  "demyelination/completion-tdl": {
    "enhancement": [
      {
        "value": "openring",
        "quote": "Незамкнутое кольцевое усиление в подтверждённом случае"
      }
    ]
  },
  "glioblastoma/gbm-genu": {
    "side": [
      {
        "value": "bilateral",
        "quote": "Двусторонний лобный компонент"
      }
    ],
    "spread": [
      {
        "value": "callosal",
        "quote": "центром в колене мозолистого тела"
      },
      {
        "value": "crossmidline",
        "quote": "Изменения пересекают срединную линию"
      }
    ],
    "count": [
      {
        "value": "multiple",
        "quote": "Дополнительный очаг в правой верхней лобной извилине"
      }
    ]
  },
  "glioblastoma/gbm-splenium": {
    "side": [
      {
        "value": "bilateral",
        "quote": "распространяется в оба полушария"
      }
    ],
    "spread": [
      {
        "value": "callosal",
        "quote": "валик мозолистого тела"
      },
      {
        "value": "crossmidline",
        "quote": "распространяется в оба полушария"
      },
      {
        "value": "cystic",
        "quote": "кистозно-некротический центр"
      }
    ],
    "enhancement": [
      {
        "value": "peripheral",
        "quote": "Периферическое усиление"
      }
    ]
  },
  "demyelination/ms-callosal": {
    "spread": [
      {
        "value": "callosal",
        "quote": "каллозосептальной зоне"
      }
    ]
  },
  "brain-cysts/pvs": {
    "side": [
      {
        "value": "left",
        "quote": "Кистоподобная полость в левой височной доле"
      }
    ],
    "spread": [
      {
        "value": "cystic",
        "quote": "Кистоподобная полость"
      }
    ]
  },
  "toxic-hypoxic/PMC4433303-f04": {
    "age": [
      {
        "value": "adult",
        "quote": "пациентка 25 лет"
      }
    ],
    "side": [
      {
        "value": "symmetric",
        "quote": "Симметричное поражение скорлупы"
      }
    ],
    "diffusion": [
      {
        "value": "restricted",
        "quote": "с ограничением диффузии"
      }
    ]
  },
  "pilocytic/pa-midbrain": {
    "side": [
      {
        "value": "right",
        "quote": "Экзофитная опухоль правой ножки мозга"
      }
    ],
    "spread": [
      {
        "value": "exophytic",
        "quote": "Экзофитная опухоль"
      }
    ],
    "enhancement": [
      {
        "value": "heterogeneous",
        "quote": "Неоднородное усиление"
      }
    ]
  },
  "brain-metastases/met-2-21": {
    "enhancement": [
      {
        "value": "present",
        "quote": "Усиление дополнительного понтинного очага"
      }
    ]
  },
  "pilocytic/pa-cerebellum": {
    "spread": [
      {
        "value": "cystic",
        "quote": "Кистозный компонент и дорсальный солидный узел"
      }
    ],
    "diffusion": [
      {
        "value": "increased",
        "quote": "Повышенная диффузия в узле"
      }
    ],
    "enhancement": [
      {
        "value": "nodular",
        "quote": "Яркое усиление узла"
      }
    ]
  },
  "hemangioblastoma/hb": {
    "spread": [
      {
        "value": "cystic",
        "quote": "Многокамерная кистозная опухоль"
      }
    ],
    "diffusion": [
      {
        "value": "notrestricted",
        "quote": "В источнике нет ограничения диффузии"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "Интенсивное усиление солидной ткани"
      }
    ]
  },
  "neurocytoma/cn": {
    "spread": [
      {
        "value": "intraventricular",
        "quote": "Внутрижелудочковое дольчатое образование"
      },
      {
        "value": "cystic",
        "quote": "кистозные включения"
      }
    ],
    "enhancement": [
      {
        "value": "heterogeneous",
        "quote": "Неоднородное усиление солидной ткани"
      }
    ],
    "diffusion": [
      {
        "value": "restricted",
        "quote": "Снижение сигнала солидной ткани подтверждает рестрикцию в примере"
      }
    ]
  },
  "meningioma/exp34-iv-meningioma": {
    "spread": [
      {
        "value": "intraventricular",
        "quote": "Менингиома бокового желудочка"
      }
    ]
  },
  "brain-metastases/exp34-iv-met": {
    "spread": [
      {
        "value": "intraventricular",
        "quote": "Внутрижелудочковый метастаз"
      }
    ]
  },
  "ependymal/ep-pfb": {
    "spread": [
      {
        "value": "cystic",
        "quote": "Солидные и кистозные участки"
      }
    ],
    "enhancement": [
      {
        "value": "heterogeneous",
        "quote": "Неоднородно усиливающаяся ткань"
      }
    ]
  },
  "ependymal/pediatric-ependymoma": {
    "spread": [
      {
        "value": "intraventricular",
        "quote": "Неоднородная опухоль IV желудочка"
      }
    ],
    "diffusion": [
      {
        "value": "increased",
        "quote": "ADC повышен относительно окружающей ткани"
      }
    ]
  },
  "glioneuronal/exp34-rgnt": {
    "spread": [
      {
        "value": "intraventricular",
        "quote": "образование IV желудочка"
      }
    ]
  },
  "brain-cysts/exp34-pineal-cyst": {
    "spread": [
      {
        "value": "cystic",
        "quote": "Киста эпифиза"
      }
    ],
    "enhancement": [
      {
        "value": "peripheral",
        "quote": "тонкое периферическое усиление"
      }
    ]
  },
  "brain-oncology247/pediatric-bifocal": {
    "count": [
      {
        "value": "two",
        "quote": "второй очаг в области ножки"
      }
    ]
  },
  "brain-oncology247/exp34-import-pineal-parenchymal": {
    "age": [
      {
        "value": "older",
        "quote": "женщина 65 лет"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "Усиление ткани"
      }
    ]
  },
  "sellar/exp34-pitnet-micro": {
    "side": [
      {
        "value": "left",
        "quote": "Небольшой очаг слева"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "усиливается слабее окружающей железы"
      }
    ]
  },
  "craniopharyngioma/acp": {
    "spread": [
      {
        "value": "cystic",
        "quote": "Многокамерная супраселлярная опухоль"
      }
    ],
    "enhancement": [
      {
        "value": "heterogeneous",
        "quote": "Неоднородное усиление"
      }
    ]
  },
  "craniopharyngioma/pcp": {
    "age": [
      {
        "value": "adult",
        "quote": "взрослый пациент"
      }
    ],
    "spread": [
      {
        "value": "intraventricular",
        "quote": "распространением в III желудочек"
      },
      {
        "value": "cystic",
        "quote": "небольшими кистозными участками"
      }
    ],
    "enhancement": [
      {
        "value": "homogeneous",
        "quote": "Выраженное относительно однородное усиление"
      }
    ]
  },
  "sellar/exp34-hypophysitis-pattern": {
    "enhancement": [
      {
        "value": "present",
        "quote": "отсутствие задней T1-яркой точки и усиление"
      }
    ]
  },
  "brain-cysts/exp34-import-rathke": {
    "spread": [
      {
        "value": "cystic",
        "quote": "Супраселлярная киста"
      }
    ],
    "enhancement": [
      {
        "value": "none",
        "quote": "Узел не усиливается"
      }
    ]
  },
  "meningioma/PMC3948902-Fig10": {
    "spread": [
      {
        "value": "meningeal",
        "quote": "Широкое дуральное основание"
      }
    ]
  },
  "brain-infections/completion-meningitis": {
    "enhancement": [
      {
        "value": "meningeal",
        "quote": "бороздное усиление заметнее на FLAIR"
      }
    ]
  },
  "brain-metastases/met-7-11": {
    "enhancement": [
      {
        "value": "meningeal",
        "quote": "Лептоменингеальное усиление"
      }
    ],
    "spread": [
      {
        "value": "meningeal",
        "quote": "Лептоменингеальное усиление"
      }
    ]
  },
  "meningioma/PMC3948902-Fig6": {
    "spread": [
      {
        "value": "meningeal",
        "quote": "Утолщение твёрдой оболочки"
      }
    ]
  },
  "meningioma/PMC3948902-Fig20": {
    "spread": [
      {
        "value": "meningeal",
        "quote": "Дуральное образование"
      }
    ]
  },
  "cns-lymphoma/exp34-import-dural-lymphoma": {
    "count": [
      {
        "value": "multiple",
        "quote": "Многоочаговая дуральная лимфома"
      }
    ],
    "spread": [
      {
        "value": "meningeal",
        "quote": "утолщение ТМО"
      }
    ],
    "diffusion": [
      {
        "value": "restricted",
        "quote": "низким ADC"
      }
    ]
  },
  "brain-trauma/subdural-mr312": {
    "side": [
      {
        "value": "left",
        "quote": "Слева видна серповидная субдуральная коллекция"
      }
    ]
  },
  "brain-trauma/epidural-mr312": {
    "side": [
      {
        "value": "right",
        "quote": "Справа височно-теменная двояковыпуклая коллекция"
      }
    ]
  },
  "brain-infections/completion-empyema": {
    "side": [
      {
        "value": "left",
        "quote": "парафальцинное скопление слева"
      }
    ]
  },
  "pilocytic/pa-optic": {
    "side": [
      {
        "value": "right",
        "quote": "Утолщение и извитость правого зрительного нерва"
      }
    ],
    "age": [
      {
        "value": "child",
        "quote": "Это детский пример"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "Усиление заднего экстраконального компонента"
      }
    ]
  },
  "toxic-hypoxic/PMC4433303-f02": {
    "age": [
      {
        "value": "older",
        "quote": "пациентка 69 лет"
      }
    ]
  },
  "toxic-hypoxic/PMC4433303-f03": {
    "age": [
      {
        "value": "adult",
        "quote": "пациент 49 лет"
      }
    ],
    "spread": [
      {
        "value": "central",
        "quote": "Центральный высокий T2-сигнал моста с сохранением периферии"
      }
    ]
  },
  "toxic-hypoxic/PMC4433303-f01": {
    "age": [
      {
        "value": "adult",
        "quote": "пациентка 47 лет"
      }
    ],
    "spread": [
      {
        "value": "periventricular",
        "quote": "Паравентрикулярные и периакведуктальные изменения"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "усиление мамиллярных тел"
      }
    ]
  },
  "vascular-malformations/tel-00": {
    "enhancement": [
      {
        "value": "present",
        "quote": "очаг с усилением"
      }
    ],
    "swan": [
      {
        "value": "susceptibility",
        "quote": "susceptibility-сигналом"
      }
    ]
  },
  "brain-infections/hsv-temporal": {
    "side": [
      {
        "value": "left",
        "quote": "переднемедиальной височной области слева"
      }
    ]
  },
  "brain-infections/abscess-gd": {
    "enhancement": [
      {
        "value": "ring",
        "quote": "Кольцевое усиление капсулы"
      }
    ]
  },
  "brain-infections/toxo-gd": {
    "count": [
      {
        "value": "multiple",
        "quote": "Множественные кольцевидно усиливающиеся очаги"
      }
    ],
    "enhancement": [
      {
        "value": "ring",
        "quote": "кольцевидно усиливающиеся очаги"
      }
    ]
  },
  "small-vessel/cmb1": {
    "count": [
      {
        "value": "multiple",
        "quote": "Глубокие очаги в таламусе и скорлупе"
      }
    ],
    "swan": [
      {
        "value": "blood",
        "quote": "Глубокие микрокровоизлияния"
      }
    ]
  },
  "small-vessel/pvh2": {
    "spread": [
      {
        "value": "periventricular",
        "quote": "Гладкий перивентрикулярный ореол"
      }
    ]
  },
  "small-vessel/dwmh2": {
    "count": [
      {
        "value": "multiple",
        "quote": "Начинающееся слияние очагов"
      }
    ]
  },
  "brain-trauma/PMC7192808-F5": {
    "age": [
      {
        "value": "adult",
        "quote": "пациент 48 лет"
      }
    ],
    "spread": [
      {
        "value": "callosal",
        "quote": "Поражение мозолистого тела"
      }
    ],
    "diffusion": [
      {
        "value": "restricted",
        "quote": "DWI↑ и ADC↓"
      }
    ]
  },
  "toxic-hypoxic/dphl": {
    "side": [
      {
        "value": "symmetric",
        "quote": "симметричные сливные изменения белого вещества"
      }
    ],
    "spread": [
      {
        "value": "confluent",
        "quote": "сливные изменения белого вещества"
      }
    ]
  },
  "sellar/exp34-hypophysitis-tissue": {
    "side": [
      {
        "value": "symmetric",
        "quote": "Симметричное увеличение железы"
      }
    ]
  },
  "brain-infections/pml-flair": {
    "side": [
      {
        "value": "asymmetric",
        "quote": "асимметричное поражение белого вещества"
      }
    ]
  },
  "brain-infections/completion-ncc": {
    "count": [
      {
        "value": "single",
        "quote": "одиночный очаг в динамике"
      }
    ]
  },
  "demyelination/ms-cortical": {
    "spread": [
      {
        "value": "cortical",
        "quote": "Кортикальное поражение в опубликованном примере РС"
      }
    ]
  },
  "brain-trauma/contusion-swi312": {
    "side": [
      {
        "value": "right",
        "quote": "правой височной доли"
      }
    ],
    "spread": [
      {
        "value": "cortical",
        "quote": "Передневисочный кортикальный очаг"
      }
    ],
    "swan": [
      {
        "value": "blood",
        "quote": "Геморрагический ушиб"
      }
    ]
  },
  "brain-oncology247/exp34-import-pxa": {
    "spread": [
      {
        "value": "cystic",
        "quote": "усиливающаяся ткань и кистозные компоненты"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "усиливающаяся ткань"
      }
    ]
  },
  "vascular-malformations/exp34-cortical-cavernoma": {
    "side": [
      {
        "value": "right",
        "quote": "правого крючка"
      }
    ],
    "swan": [
      {
        "value": "susceptibility",
        "quote": "тёмный ободок и blooming"
      }
    ]
  },
  "brain-infections/hsv-late": {
    "spread": [
      {
        "value": "cystic",
        "quote": "Поздние кистозные изменения"
      }
    ]
  },
  "atrophy/mta-asym1": {
    "side": [
      {
        "value": "asymmetric",
        "quote": "MTA 2 справа / 3 слева"
      }
    ]
  },
  "brain-infections/abscess-adc": {
    "diffusion": [
      {
        "value": "restricted",
        "quote": "Низкий ADC в содержимом полости соответствует DWI-гиперинтенсивности"
      }
    ]
  },
  "stroke/ischemia-2": {
    "side": [
      {
        "value": "left",
        "quote": "Острый левый лобно-теменной водораздельный инфаркт"
      }
    ],
    "diffusion": [
      {
        "value": "restricted",
        "quote": "DWI/ADC подтверждают ограничение диффузии"
      }
    ]
  },
  "demyelination/completion-adem": {
    "age": [
      {
        "value": "child",
        "quote": "ребёнок шести лет"
      }
    ]
  },
  "brain-cysts/porencephaly": {
    "side": [
      {
        "value": "left",
        "quote": "Ликвороподобная затылочная полость слева"
      }
    ],
    "spread": [
      {
        "value": "cystic",
        "quote": "Ликвороподобная затылочная полость"
      }
    ]
  },
  "stroke/acute-4": {
    "side": [
      {
        "value": "right",
        "quote": "Гематома базальных ганглиев справа"
      }
    ],
    "swan": [
      {
        "value": "blood",
        "quote": "Гематома базальных ганглиев справа"
      }
    ]
  },
  "brain-infections/toxo-t2": {
    "count": [
      {
        "value": "multiple",
        "quote": "Множественные очаги с отёком"
      }
    ]
  },
  "venous-aneurysm-sah/pattern-7-1": {
    "side": [
      {
        "value": "left",
        "quote": "таламусе слева"
      }
    ],
    "swan": [
      {
        "value": "blood",
        "quote": "Геморрагическая трансформация венозного инфаркта"
      }
    ]
  },
  "brain-midline329/exp34-hypothalamic-glioma": {
    "enhancement": [
      {
        "value": "present",
        "quote": "небольшой усиливающийся участок"
      }
    ]
  },
  "demyelination/hypothalamus": {
    "spread": [
      {
        "value": "periventricular",
        "quote": "периепендимальное распределение"
      }
    ]
  },
  "brain-trauma/tai-stem312": {
    "count": [
      {
        "value": "multiple",
        "quote": "Геморрагические очаги в среднем мозге и мосту"
      }
    ],
    "swan": [
      {
        "value": "blood",
        "quote": "Геморрагические очаги"
      }
    ]
  },
  "brain-trauma/PMC7192808-F9": {
    "side": [
      {
        "value": "right",
        "quote": "Очаг в правой ножке мозга"
      }
    ]
  },
  "diffuse-gliomas/pediatric-dmg": {
    "enhancement": [
      {
        "value": "present",
        "quote": "с минимальным усилением"
      }
    ]
  },
  "vascular-malformations/tel-dva-0": {
    "enhancement": [
      {
        "value": "present",
        "quote": "Фокальное усиление телеангиэктазии"
      }
    ]
  },
  "brain-oncology247/pediatric-medullo": {
    "age": [
      {
        "value": "child",
        "quote": "7-летнего ребёнка"
      }
    ],
    "diffusion": [
      {
        "value": "restricted",
        "quote": "рестрикцией солидной ткани"
      }
    ]
  },
  "vascular-malformations/dva-cerebellum-0": {
    "side": [
      {
        "value": "right",
        "quote": "правой мозжечковой ВАР"
      }
    ]
  },
  "brain-ventricular328/exp34-chordoid": {
    "spread": [
      {
        "value": "intraventricular",
        "quote": "внутрижелудочковое распространение"
      }
    ]
  },
  "brain-ventricular328/exp34-import-sega": {
    "age": [
      {
        "value": "child",
        "quote": "ребёнка8 лет"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "и усиление"
      }
    ]
  },
  "brain-oncology247/exp34-import-plexus": {
    "age": [
      {
        "value": "child",
        "quote": "мальчик10 лет"
      }
    ],
    "side": [
      {
        "value": "left",
        "quote": "опухоль левого бокового желудочка"
      }
    ],
    "spread": [
      {
        "value": "intraventricular",
        "quote": "опухоль левого бокового желудочка"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "с усилением и гидроцефалией"
      }
    ]
  },
  "brain-cysts/colloid-t1": {
    "spread": [
      {
        "value": "intraventricular",
        "quote": "киста передневерхнего отдела III желудочка"
      },
      {
        "value": "cystic",
        "quote": "T1-гиперинтенсивная киста"
      }
    ]
  },
  "csf-disorders/edema2": {
    "age": [
      {
        "value": "adult",
        "quote": "взрослого пациента"
      }
    ],
    "spread": [
      {
        "value": "periventricular",
        "quote": "Перивентрикулярные caps"
      }
    ]
  },
  "brain-oncology247/exp34-pineoblastoma": {
    "age": [
      {
        "value": "child",
        "quote": "ребёнок 18 месяцев"
      }
    ]
  },
  "epilepsy/exp34-hamartoma": {
    "enhancement": [
      {
        "value": "none",
        "quote": "Неусиливающееся образование серого бугра"
      }
    ]
  },
  "brain-oncology247/pediatric-atrt": {
    "age": [
      {
        "value": "child",
        "quote": "у маленького ребёнка"
      }
    ],
    "side": [
      {
        "value": "bilateral",
        "quote": "контралатеральным очагом в ВСП"
      }
    ],
    "count": [
      {
        "value": "multiple",
        "quote": "контралатеральным очагом в ВСП"
      }
    ]
  },
  "brain-infections/completion-empyema-enhancement": {
    "side": [
      {
        "value": "left",
        "quote": "субдуральная эмпиема слева"
      }
    ],
    "enhancement": [
      {
        "value": "meningeal",
        "quote": "усиливаются прилежащие оболочки"
      }
    ]
  },
  "demyelination/optic": {
    "side": [
      {
        "value": "left",
        "quote": "усиление левого зрительного нерва"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "Протяжённое усиление"
      }
    ]
  },
  "nvc310/asym-indent": {
    "side": [
      {
        "value": "left",
        "quote": "цистернального сегмента слева"
      }
    ]
  },
  "vascular-malformations/avm-contrast": {
    "enhancement": [
      {
        "value": "present",
        "quote": "интенсивное сосудистое усиление"
      }
    ]
  },
  "pacns306/biopsy2": {
    "age": [
      {
        "value": "adult",
        "quote": "38-летний мужчина"
      }
    ],
    "enhancement": [
      {
        "value": "present",
        "quote": "точечное периваскулярное усиление"
      }
    ]
  },
  "brain-metastases/met-2-01": {
    "enhancement": [
      {
        "value": "ring",
        "quote": "Кольцевидное усиление с масс-эффектом на IV желудочек"
      }
    ]
  },
  "vascular-malformations/tel-02": {
    "enhancement": [
      {
        "value": "present",
        "quote": "очаг с усилением"
      }
    ]
  },
  "vascular-malformations/tel-11": {
    "swan": [
      {
        "value": "susceptibility",
        "quote": "susceptibility-сигналом"
      }
    ]
  },
  "brain-ventricular328/oa-chordoid-6913282": {
    "enhancement": [
      {
        "value": "present",
        "quote": "интенсивное преимущественно однородное усиление"
      }
    ]
  },
  "glioneuronal/oa-rgnt-8369514": {
    "spread": [
      {
        "value": "intraventricular",
        "quote": "опухоль IV желудочка"
      }
    ]
  },
  "stroke/oa-medulla-12552016": {
    "side": [
      {
        "value": "left",
        "quote": "Левосторонний очаг"
      }
    ]
  },
  "vestibular/oa-vs-10669422": {
    "enhancement": [
      {
        "value": "present",
        "quote": "Контрастирующий солидный компонент"
      }
    ]
  }
};
