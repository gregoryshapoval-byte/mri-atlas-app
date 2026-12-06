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
  }
};
