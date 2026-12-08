export const dimensions={
  "female-post-stage13/mic1.png": [
    4117,
    2582
  ],
  "female-post-stage13/mic3.png": [
    4119,
    1217
  ],
  "female-post-stage13/mic4.png": [
    4293,
    1217
  ],
  "female-post-stage13/mic5.png": [
    4255,
    1408
  ],
  "female-post-stage13/mic6.png": [
    4359,
    1364
  ],
  "female-post-stage13/ton1.png": [
    520,
    258
  ],
  "female-post-stage13/ton2.png": [
    709,
    232
  ],
  "female-post-stage13/ton3.png": [
    520,
    520
  ],
  "female-post-stage13/ton4.png": [
    520,
    520
  ],
  "female-post-stage13/ton6.png": [
    709,
    471
  ],
  "female-post-stage13/zh2.jpg": [
    1959,
    803
  ],
  "female-post-stage13/zh3.jpg": [
    1959,
    810
  ],
  "female-clinical/fibrosis.webp": [
    960,
    1280
  ],
  "female-clinical/residual.webp": [
    1280,
    1158
  ],
  "female-clinical/edema.webp": [
    1200,
    408
  ],
  "female-clinical/recurrence.webp": [
    1350,
    1012
  ],
  "floor-stage12/ton5.png": [
    1181,
    572
  ],
  "floor-stage12/ton15.png": [
    1418,
    943
  ]
};
export const topics=[
  {
    "id": "hysterectomy",
    "title": "Гистерэктомия · ожидаемая культя",
    "group": "После операции",
    "target": "vagina",
    "scheme": "cuff",
    "panels": [
      {
        "src": "female-post-stage13/ton1.png",
        "label": "A · SAG КТ · закрытая культя",
        "modality": "КТ",
        "box": [
          0.0,
          0.0,
          0.5,
          1.0
        ],
        "focus": [
          0.55,
          0.72,
          0.85
        ],
        "credit": "Tonolini, 2018 · рис. 1 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton1.png",
        "label": "B · AX КТ · тонкая стенка",
        "modality": "КТ",
        "box": [
          0.5,
          0.0,
          0.5,
          1.0
        ],
        "focus": [
          0.55,
          0.65,
          0.85
        ],
        "credit": "Tonolini, 2018 · рис. 1 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "После тотальной гистерэктомии матка и шейка отсутствуют; культя с ровными контурами, обычно низкий T2 стенки. Оценить сохранённые придатки, ложе, мочеточники, ЛУ.",
    "trap": "КТ иллюстрирует раннюю топографию, не МР-сигнал. Не путать надвлагалищную ампутацию с тотальной операцией.",
    "report": "Матка и шейка удалены. Культя влагалища __; узловая ткань __. Паравагинальная клетчатка __.",
    "conclusion": "Послеоперационные изменения; данные за локальный рецидив __.",
    "comparison": "",
    "links": []
  },
  {
    "id": "trachelectomy",
    "title": "Трахелэктомия · маточно-влагалищный анастомоз",
    "group": "После операции",
    "target": "cervix",
    "scheme": "anastomosis",
    "panels": [],
    "signs": "Тело матки сохранено; искать анастомоз, неосвод, остаточный канал, серкляж, расширение полости. Ранние изменения могут быть узловидными.",
    "trap": "Отсутствие привычной шейки не равно дефекту; грануляции и рубец могут усиливаться. Уточнить объём операции.",
    "report": "Тело матки сохранено. Маточно-влагалищный анастомоз __, проходимость канала __, фокальная ткань __.",
    "conclusion": "Изменения после трахелэктомии; оценка анастомоза __.",
    "comparison": "",
    "links": []
  },
  {
    "id": "postop-edema",
    "title": "Ранний послеоперационный отёк культи",
    "group": "После операции",
    "target": "vagina",
    "scheme": "edema",
    "panels": [
      {
        "src": "female-post-stage13/ton2.png",
        "label": "A · SAG КТ · отёк стенок",
        "modality": "КТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "focus": [
          0.5,
          0.65,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 2 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton2.png",
        "label": "B · AX КТ · циркулярное утолщение",
        "modality": "КТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "focus": [
          0.5,
          0.6,
          0.84
        ],
        "credit": "Tonolini, 2018 · рис. 2 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton2.png",
        "label": "C · COR КТ · равномерное усиление",
        "modality": "КТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "focus": [
          0.5,
          0.6,
          0.84
        ],
        "credit": "Tonolini, 2018 · рис. 2 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Диффузное симметричное утолщение, отёк на T2, гладкое усиление слизистой; учитывайте срок.",
    "trap": "Нарастание боли, лихорадка, дефект культи или коллекция требуют оценки осложнений; КТ в острой ситуации.",
    "report": "В стенках влагалища диффузные изменения __; узлового компонента __; коллекции __.",
    "conclusion": "Изменения вероятнее послеоперационные; сопоставить со сроком и клиникой.",
    "comparison": "",
    "links": []
  },
  {
    "id": "granulation",
    "title": "Грануляции и рубец культи",
    "group": "После операции",
    "target": "vagina",
    "scheme": "scar",
    "panels": [],
    "signs": "Линейная низкая T2 ткань поддерживает рубец. Грануляции могут иметь промежуточный T2 и усиление, особенно после операции.",
    "trap": "Фокальный рост, истинная рестрикция и асимметричный узел подозрительны; ни усиление, ни ADC сами по себе не разделяют ткани.",
    "report": "В области культи участок __ мм, T2 __, DWI/ADC __, КУ __, динамика __.",
    "conclusion": "Характер ткани __; при неопределённости сопоставление с осмотром и морфологией.",
    "comparison": "",
    "links": []
  },
  {
    "id": "complete",
    "title": "ХЛТ · полный МР-ответ",
    "group": "Ответ на ХЛТ",
    "target": "cervix",
    "scheme": "scar",
    "panels": [
      {
        "src": "female-post-stage13/mic1.png",
        "label": "A · SAG T2 · до ХЛТ",
        "modality": "МРТ",
        "box": [
          0.00558659217877095,
          0,
          0.4576147680349769,
          0.94
        ],
        "focus": [
          0.53,
          0.63,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 1 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic1.png",
        "label": "B · SAG T2 · после ХЛТ",
        "modality": "МРТ",
        "box": [
          0.5336410007286859,
          0,
          0.4610153024046636,
          0.94
        ],
        "focus": [
          0.52,
          0.63,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 1 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/fibrosis.webp",
        "label": "A · SAG T2 · до ХЛТ",
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.5,
          0.25
        ],
        "focus": [
          0.52,
          0.58,
          0.9
        ],
        "credit": "Ciulla et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/fibrosis.webp",
        "label": "E · SAG T2 · после ХЛТ",
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.5,
          0.25
        ],
        "focus": [
          0.52,
          0.58,
          0.9
        ],
        "credit": "Ciulla et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/fibrosis.webp",
        "label": "B · AX T2 · до ХЛТ",
        "modality": "МРТ",
        "box": [
          0.0,
          0.25,
          0.5,
          0.25
        ],
        "focus": [
          0.52,
          0.58,
          0.9
        ],
        "credit": "Ciulla et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/fibrosis.webp",
        "label": "F · AX T2 · после ХЛТ",
        "modality": "МРТ",
        "box": [
          0.5,
          0.25,
          0.5,
          0.25
        ],
        "focus": [
          0.52,
          0.58,
          0.9
        ],
        "credit": "Ciulla et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/fibrosis.webp",
        "label": "C · DWI · до ХЛТ",
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.5,
          0.25
        ],
        "focus": [
          0.52,
          0.58,
          0.9
        ],
        "credit": "Ciulla et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/fibrosis.webp",
        "label": "G · DWI · после ХЛТ",
        "modality": "МРТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.25
        ],
        "focus": [
          0.52,
          0.58,
          0.9
        ],
        "credit": "Ciulla et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/fibrosis.webp",
        "label": "D · ADC · до ХЛТ",
        "modality": "МРТ",
        "box": [
          0.0,
          0.75,
          0.5,
          0.25
        ],
        "focus": [
          0.52,
          0.58,
          0.9
        ],
        "credit": "Ciulla et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/fibrosis.webp",
        "label": "H · ADC · после ХЛТ",
        "modality": "МРТ",
        "box": [
          0.5,
          0.75,
          0.5,
          0.25
        ],
        "focus": [
          0.52,
          0.58,
          0.9
        ],
        "credit": "Ciulla et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Исчезновение массы, восстановление низкой T2 стромы, отсутствие убедительного фокального высокого b и низкого ADC.",
    "trap": "Два разных опубликованных исследования; сравнивать только внутри одного источника. МР-ответ не равен доказанной гистологической ремиссии.",
    "report": "В сравнении с __ объём опухолевой ткани значительно уменьшился; фокальная рестрикция __; строма __.",
    "conclusion": "МР-признаки полного локального ответа; оценка узлов и отдалённых очагов отдельно.",
    "comparison": "Miccò рис. 1 — одна пара T2; Ciulla рис. 5 — отдельная пациентка, исходная и контрольная серии. Сопоставление в двух окнах ограничено парой Miccò; остальные кадры доступны по порядку.",
    "links": []
  },
  {
    "id": "radiation-edema",
    "title": "ХЛТ · отёк и остаточная опухоль в одном исследовании",
    "group": "Ответ на ХЛТ",
    "target": "cervix",
    "scheme": "edema",
    "panels": [
      {
        "src": "female-clinical/edema.webp",
        "label": "A · AX T2",
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "focus": [
          0.51,
          0.58,
          0.82
        ],
        "credit": "Thomeer et al., 2019 · рис. 1 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00330-018-5510-3",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/edema.webp",
        "label": "B · DWI",
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "focus": [
          0.51,
          0.58,
          0.82
        ],
        "credit": "Thomeer et al., 2019 · рис. 1 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00330-018-5510-3",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/edema.webp",
        "label": "C · ADC",
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          1.0
        ],
        "focus": [
          0.51,
          0.58,
          0.82
        ],
        "credit": "Thomeer et al., 2019 · рис. 1 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s00330-018-5510-3",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Диффузный отёк слизистой может давать высокий T2; локальную ткань с согласованной рестрикцией рассматривают отдельно. В этом примере остаток подтверждён биопсией.",
    "trap": "T2 shine-through, воспаление, некроз и геометрические искажения DWI. Не считать весь отёк опухолью.",
    "report": "В зоне лечения диффузное повышение T2 __; отдельно очаг __ мм с DWI/ADC __ и КУ __.",
    "conclusion": "Неоднозначные постлучевые изменения / подозрение на остаточную ткань в __.",
    "comparison": "",
    "links": []
  },
  {
    "id": "residual",
    "title": "ХЛТ · остаточная опухоль / неполный ответ",
    "group": "Ответ на ХЛТ",
    "target": "cervix",
    "scheme": "mass",
    "panels": [
      {
        "src": "female-clinical/residual.webp",
        "label": "A · SAG T2 · до лечения",
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.5,
          0.5
        ],
        "focus": [
          0.53,
          0.64,
          0.8
        ],
        "credit": "Ciulla et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/residual.webp",
        "label": "B · AX DWI · до лечения",
        "modality": "МРТ",
        "box": [
          0.5,
          0.0,
          0.5,
          0.5
        ],
        "focus": [
          0.5,
          0.55,
          0.8
        ],
        "credit": "Ciulla et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/residual.webp",
        "label": "C · SAG T2 · после лечения",
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.5,
          0.5
        ],
        "focus": [
          0.52,
          0.66,
          0.8
        ],
        "credit": "Ciulla et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/residual.webp",
        "label": "D · AX DWI · после лечения",
        "modality": "МРТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "focus": [
          0.5,
          0.55,
          0.8
        ],
        "credit": "Ciulla et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.3389/fonc.2022.1003930",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Уменьшение опухоли с сохраняющейся фокальной тканью; измерить остаточную массу, оценить ADC, КУ, узлы.",
    "trap": "На ранних сроках воспаление имитирует остаток. Неполный ответ не называть рецидивом без документированного исчезновения.",
    "report": "По сравнению с __ сохраняется участок __ × __ × __ мм; T2 __, высокий b __, ADC __, КУ __.",
    "conclusion": "Подозрение на остаточную опухоль / частичный МР-ответ.",
    "comparison": "Ciulla рис. 2: до и после одной пациентки.",
    "links": []
  },
  {
    "id": "cervix-recurrence",
    "title": "Рецидив в сохранённой шейке",
    "group": "Рецидив",
    "target": "cervix",
    "scheme": "mass",
    "panels": [
      {
        "src": "female-clinical/recurrence.webp",
        "label": "A · SAG T2 · узел",
        "modality": "МРТ",
        "box": [
          0,
          0,
          0.5,
          1
        ],
        "focus": [
          0.55,
          0.63,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/recurrence.webp",
        "label": "B · AX T2 · нарушение стромы",
        "modality": "МРТ",
        "box": [
          0.5,
          0,
          0.5,
          0.5
        ],
        "focus": [
          0.52,
          0.55,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-clinical/recurrence.webp",
        "label": "C · AX DWI · фокальный высокий сигнал",
        "modality": "МРТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "focus": [
          0.52,
          0.51,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Новая очаговая ткань на фоне низкосигнальной стромы, высокий b; сверить ADC и динамику.",
    "trap": "Не переносить FIGO первичной опухоли на рецидив. Высокий DWI без ADC недостаточен.",
    "report": "В передних отделах шейки узловая ткань __ мм; распространение __; DWI/ADC __.",
    "conclusion": "МР-картина подозрительна на местный рецидив при подтверждённом прежнем ответе.",
    "comparison": "",
    "links": []
  },
  {
    "id": "cuff-recurrence",
    "title": "Рецидив в культе влагалища",
    "group": "Рецидив",
    "target": "vagina",
    "scheme": "cuffmass",
    "panels": [
      {
        "src": "female-post-stage13/mic4.png",
        "label": "A · SAG T2 · узел культи",
        "modality": "МРТ",
        "box": [
          0.00815280689494526,
          0,
          0.3261122757978104,
          0.94
        ],
        "focus": [
          0.58,
          0.63,
          0.8
        ],
        "credit": "Miccò et al., 2022 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic4.png",
        "label": "B · AX T2 · узел культи",
        "modality": "МРТ",
        "box": [
          0.35313300722105756,
          0,
          0.3293733985557885,
          0.94
        ],
        "focus": [
          0.5,
          0.53,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic4.png",
        "label": "C · DWI · высокий сигнал",
        "modality": "МРТ",
        "box": [
          0.7099930118798043,
          0,
          0.2841835546238062,
          0.94
        ],
        "focus": [
          0.52,
          0.55,
          0.8
        ],
        "credit": "Miccò et al., 2022 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Нарушение гладкого низкосигнального контура культи узловой тканью; оценить паравагинальную клетчатку, стенки пузыря/кишки.",
    "trap": "Не смешивать рецидив с грануляциями, гематомой и кистами. В публикации нет ADC в этой композиции.",
    "report": "В области культи влагалища узел __ × __ × __ мм с __ T2, DWI/ADC __, КУ __. Распространение __.",
    "conclusion": "Подозрение на рецидив в культе влагалища.",
    "comparison": "",
    "links": []
  },
  {
    "id": "parametrial",
    "title": "Рецидив параметрия и мочеточник",
    "group": "Рецидив",
    "target": "urinary",
    "scheme": "lateral",
    "panels": [
      {
        "src": "female-post-stage13/mic3.png",
        "label": "A · COR T2 · правый параметрий",
        "modality": "МРТ",
        "box": [
          0.009468317552804079,
          0,
          0.31415392085457633,
          0.94
        ],
        "focus": [
          0.42,
          0.54,
          0.86
        ],
        "credit": "Miccò et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic3.png",
        "label": "B · AX T2 · контакт с мочеточником",
        "modality": "МРТ",
        "box": [
          0.3452294246176256,
          0,
          0.3126972566156834,
          0.94
        ],
        "focus": [
          0.43,
          0.56,
          0.85
        ],
        "credit": "Miccò et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic3.png",
        "label": "C · DWI · высокий сигнал",
        "modality": "МРТ",
        "box": [
          0.6795338674435543,
          0,
          0.3143966982277252,
          0.94
        ],
        "focus": [
          0.46,
          0.57,
          0.85
        ],
        "credit": "Miccò et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Односторонняя узловая ткань в параметрии, вовлечение мочеточника; проверить уровень обструкции, боковую стенку, сосуды.",
    "trap": "Линейный рубец может стирать жировую прослойку. Охват мочеточника без документированной опухолевой ткани не доказывает рецидив.",
    "report": "Справа в параметрии ткань __ мм, контакт/охват мочеточника __, гидроуретер __; сосуды __.",
    "conclusion": "Подозрение на параметриальный рецидив; оценка обструкции и распространения.",
    "comparison": "",
    "links": []
  },
  {
    "id": "anterior",
    "title": "Передний рецидив · мочевой пузырь",
    "group": "Рецидив",
    "target": "urinary",
    "scheme": "anterior",
    "panels": [
      {
        "src": "female-post-stage13/mic5.png",
        "label": "A · SAG T2 · задняя стенка пузыря",
        "modality": "МРТ",
        "box": [
          0.007285546415981199,
          0,
          0.3593419506462985,
          0.94
        ],
        "focus": [
          0.52,
          0.55,
          0.85
        ],
        "credit": "Miccò et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic5.png",
        "label": "B · AX T2 · ткань в просвете",
        "modality": "МРТ",
        "box": [
          0.38213866039953,
          0,
          0.35769682726204466,
          0.94
        ],
        "focus": [
          0.52,
          0.48,
          0.8
        ],
        "credit": "Miccò et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic5.png",
        "label": "C · DWI · высокий сигнал",
        "modality": "МРТ",
        "box": [
          0.7619271445358402,
          0,
          0.2329024676850764,
          0.94
        ],
        "focus": [
          0.48,
          0.49,
          0.86
        ],
        "credit": "Miccò et al., 2022 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Узловая ткань прерывает стенку и распространяется в просвет; оценить треугольник, устья и уретру.",
    "trap": "Буллёзный отёк и диффузный цистит не равны инвазии; важны непрерывность массы, DWI/ADC и клиническая оценка.",
    "report": "Рецидивная ткань __; задняя стенка пузыря __, внутрипузырный компонент __; устья __.",
    "conclusion": "Подозрение на рецидив с распространением на мочевой пузырь.",
    "comparison": "",
    "links": []
  },
  {
    "id": "posterior",
    "title": "Задний рецидив · прямая кишка",
    "group": "Рецидив",
    "target": "rectum",
    "scheme": "posterior",
    "panels": [
      {
        "src": "female-post-stage13/mic6.png",
        "label": "A · SAG T2 · стенка кишки",
        "modality": "МРТ",
        "box": [
          0.005964670796054141,
          0,
          0.31245698554714385,
          0.94
        ],
        "focus": [
          0.55,
          0.6,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 6 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic6.png",
        "label": "B · AX T2 · сужение просвета",
        "modality": "МРТ",
        "box": [
          0.3356274374856619,
          0,
          0.3537508602890571,
          0.94
        ],
        "focus": [
          0.5,
          0.53,
          0.84
        ],
        "credit": "Miccò et al., 2022 · рис. 6 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Опухолевая ткань распространяется к прямой кишке, деформирует и суживает просвет; определить слой, длину контакта и осложнения.",
    "trap": "В этой же композиции C — КТ другой пациентки с сигмовидной кишкой, не динамика; не считать отёк пузыря инвазией.",
    "report": "Ткань в заднем компартменте __ мм; стенка прямой кишки __, просвет __, свищ __.",
    "conclusion": "Подозрение на рецидив с вовлечением прямой кишки.",
    "comparison": "",
    "links": []
  },
  {
    "id": "sidewall",
    "title": "Боковая стенка, сосуды, нервы и ЛУ",
    "group": "Рецидив",
    "target": "cervix",
    "scheme": "lateral",
    "panels": [],
    "signs": "Описать латеральную ткань, obturator internus/piriformis, расстояние и контакт с сосудисто-нервными структурами, мочеточник и станции ЛУ.",
    "trap": "Отсутствие жировой прослойки после ЛТ неспецифично; размер ЛУ сам по себе не определяет метастаз.",
    "report": "Латеральное распространение __; мышцы __; сосуды __; мочеточник __; ЛУ по станциям и короткой оси __.",
    "conclusion": "Распространение рецидивной ткани __; стадирование системного распространения отдельно.",
    "comparison": "",
    "links": [
      [
        "Территории ЛУ",
        "female-pelvis-mri.html?nodes=all&series=629-contraste_&frame=9"
      ]
    ]
  },
  {
    "id": "lymphocele",
    "title": "Лимфоцеле после лимфодиссекции",
    "group": "Осложнения",
    "target": "urinary",
    "scheme": "collection",
    "panels": [
      {
        "src": "female-post-stage13/ton4.png",
        "label": "A · AX КТ · 3-и сутки",
        "modality": "КТ",
        "box": [
          0.0,
          0.0,
          0.5,
          0.5
        ],
        "focus": [
          0.42,
          0.5,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton4.png",
        "label": "B · COR КТ · 4 недели",
        "modality": "КТ",
        "box": [
          0.5,
          0.0,
          0.5,
          0.5
        ],
        "focus": [
          0.56,
          0.55,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton4.png",
        "label": "C · AX КТ · другой пациент",
        "modality": "КТ",
        "box": [
          0.0,
          0.5,
          0.5,
          0.5
        ],
        "focus": [
          0.54,
          0.55,
          0.84
        ],
        "credit": "Tonolini, 2018 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton4.png",
        "label": "D · COR КТ · тот же второй пациент",
        "modality": "КТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "focus": [
          0.55,
          0.57,
          0.88
        ],
        "credit": "Tonolini, 2018 · рис. 4 · CC BY 4.0",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Жидкостное образование вдоль подвздошных сосудов/клипс: низкий T1, высокий T2, тонкая стенка без солидного компонента.",
    "trap": "Сложное содержимое, толстая стенка, рестрикция или рост требуют исключения инфекции, гематомы и опухоли. КТ в примере.",
    "report": "Вдоль подвздошных сосудов __ жидкостное образование __ мм; стенка __; компрессия сосудов/мочеточника __.",
    "conclusion": "Послеоперационное лимфоцеле, признаки осложнения __.",
    "comparison": "A–B: динамика одной пациентки; C–D: другая пациентка.",
    "links": []
  },
  {
    "id": "hematoma",
    "title": "Гематома культи и кровотечение",
    "group": "Осложнения",
    "target": "vagina",
    "scheme": "collection",
    "panels": [
      {
        "src": "female-post-stage13/ton3.png",
        "label": "A · SAG КТ без КУ · гематома",
        "modality": "КТ",
        "box": [
          0.0,
          0.0,
          0.5,
          0.5
        ],
        "focus": [
          0.55,
          0.55,
          0.85
        ],
        "credit": "Tonolini, 2018 · рис. 3 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton3.png",
        "label": "B · AX КТ до КУ · другая пациентка",
        "modality": "КТ",
        "box": [
          0.5,
          0.0,
          0.5,
          0.5
        ],
        "focus": [
          0.5,
          0.5,
          0.84
        ],
        "credit": "Tonolini, 2018 · рис. 3 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton3.png",
        "label": "C · SAG КТ после КУ",
        "modality": "КТ",
        "box": [
          0.0,
          0.5,
          0.5,
          0.5
        ],
        "focus": [
          0.55,
          0.54,
          0.85
        ],
        "credit": "Tonolini, 2018 · рис. 3 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton3.png",
        "label": "D · COR КТ после КУ",
        "modality": "КТ",
        "box": [
          0.5,
          0.5,
          0.5,
          0.5
        ],
        "focus": [
          0.54,
          0.58,
          0.85
        ],
        "credit": "Tonolini, 2018 · рис. 3 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Сигнал крови меняется во времени; T1 FS высокая интенсивность при метгемоглобине, T2 вариабелен, возможны уровни.",
    "trap": "Кольцевое усиление не доказывает абсцесс. При вероятном активном кровотечении приоритет срочной КТ/КТ-ангиографии.",
    "report": "Над культёй скопление __ мм; T1/T2 __, признаки крови __, КУ __; масс-эффект __.",
    "conclusion": "Вероятная гематома; при клиническом подозрении на активное кровотечение срочная оценка.",
    "comparison": "A — один случай; B–D — другой случай, не динамика первого.",
    "links": []
  },
  {
    "id": "abscess",
    "title": "Послеоперационный абсцесс / инфекция",
    "group": "Осложнения",
    "target": "vagina",
    "scheme": "collection",
    "panels": [
      {
        "src": "female-post-stage13/ton6.png",
        "label": "A · AX КТ · коллекция",
        "modality": "КТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.58,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 6 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton6.png",
        "label": "B · SAG КТ · первый случай",
        "modality": "КТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.58,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 6 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton6.png",
        "label": "C · AX КТ · первый случай",
        "modality": "КТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.58,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 6 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton6.png",
        "label": "D · SAG КТ · абсцесс второго случая",
        "modality": "КТ",
        "box": [
          0.0,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.58,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 6 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton6.png",
        "label": "E · AX КТ · второй случай",
        "modality": "КТ",
        "box": [
          0.3333333333333333,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.58,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 6 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/ton6.png",
        "label": "F · COR КТ · второй случай",
        "modality": "КТ",
        "box": [
          0.6666666666666666,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.58,
          0.86
        ],
        "credit": "Tonolini, 2018 · рис. 6 · CC BY 4.0 · частично воспроизведено из EuroRAD 15268 (Tonolini)",
        "url": "https://doi.org/10.1007/s13244-018-0610-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Коллекция с неровной усиливающейся стенкой, перифокальным отёком, возможным газом и рестрикцией гнойного содержимого.",
    "trap": "Гематома, гемостатический материал и некротическая опухоль могут имитировать абсцесс. Лихорадка/сепсис требуют срочной клинической оценки.",
    "report": "В ложе операции жидкостная коллекция __ мм; стенка __; DWI/ADC __; газ/свищ __.",
    "conclusion": "Подозрение на инфицированную коллекцию/абсцесс.",
    "comparison": "A–C и D–F — два разных случая.",
    "links": []
  },
  {
    "id": "fistula",
    "title": "Лучевой ректовагинальный свищ",
    "group": "Осложнения",
    "target": "rectum",
    "scheme": "fistula",
    "panels": [
      {
        "src": "floor-stage12/ton5.png",
        "label": "B · SAG T2 · сообщение с заполненной калом прямой кишкой",
        "modality": "МРТ",
        "box": [
          0.5,
          0,
          0.5,
          1
        ],
        "focus": [
          0.52,
          0.7,
          0.82
        ],
        "credit": "Tonolini, 2019 · рис. 5 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-019-0812-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Непосредственный ход между стенками, дефект, газ или содержимое кишки во влагалище; оценить воспаление и опухолевую ткань.",
    "trap": "Свищ после ЛТ не исключает рецидив, опухолевый свищ может сосуществовать с радиационным повреждением.",
    "report": "Сообщение между __ и влагалищем на уровне __; длина __, полости __; опухолевая ткань __.",
    "conclusion": "МР-признаки ректовагинального свища.",
    "comparison": "",
    "links": [
      [
        "Галерея влагалищных свищей",
        "perianal-cases.html?pelvisOrigin=female&fistCase=radiation#vaginal"
      ]
    ]
  },
  {
    "id": "urinary-fistula",
    "title": "Послеоперационный пузырно- / мочеточниково-влагалищный свищ",
    "group": "Осложнения",
    "target": "urinary",
    "scheme": "fistula",
    "panels": [
      {
        "src": "floor-stage12/ton15.png",
        "label": "A · A · послеоперационная топография",
        "modality": "КТ-урография",
        "box": [
          0,
          0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.55,
          0.88
        ],
        "credit": "Tonolini, 2019 · рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-019-0812-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "floor-stage12/ton15.png",
        "label": "B · B · контраст в пузыре",
        "modality": "КТ-урография",
        "box": [
          0.3333333333333333,
          0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.55,
          0.88
        ],
        "credit": "Tonolini, 2019 · рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-019-0812-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "floor-stage12/ton15.png",
        "label": "C · C · короткий ход к влагалищу",
        "modality": "КТ-урография",
        "box": [
          0.6666666666666666,
          0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.55,
          0.88
        ],
        "credit": "Tonolini, 2019 · рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-019-0812-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "floor-stage12/ton15.png",
        "label": "D · D · расширенное влагалище",
        "modality": "КТ-урография",
        "box": [
          0,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.55,
          0.9
        ],
        "credit": "Tonolini, 2019 · рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-019-0812-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "floor-stage12/ton15.png",
        "label": "E · E · отсроченная фаза",
        "modality": "КТ-урография",
        "box": [
          0.3333333333333333,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.55,
          0.9
        ],
        "credit": "Tonolini, 2019 · рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-019-0812-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "floor-stage12/ton15.png",
        "label": "F · F · утечка из мочеточника",
        "modality": "КТ-урография",
        "box": [
          0.6666666666666666,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.55,
          0.9
        ],
        "credit": "Tonolini, 2019 · рис. 15 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s13244-019-0812-9",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "На T2 искать жидкостный ход и дефект; при утечке мочи КТ-урография с отсроченной фазой или цистография по клиническому вопросу.",
    "trap": "КТ-урография в примерах, не МРТ. Контраст во влагалище не определяет источник без прослеживания хода.",
    "report": "Ход от __ до __, дефект __, утечка __, мочеточники и почки __.",
    "conclusion": "Подозрение на мочевой свищ; уточнить источник.",
    "comparison": "",
    "links": [
      [
        "Влагалищные свищи",
        "perianal-cases.html?pelvisOrigin=female&fistCase=vesico-post#vaginal"
      ]
    ]
  },
  {
    "id": "cystitis",
    "title": "Лучевой цистит · буллёзный отёк",
    "group": "Осложнения",
    "target": "urinary",
    "scheme": "edema",
    "panels": [
      {
        "src": "female-post-stage13/mic6.png",
        "label": "A · SAG T2 · отёк слизистой при рецидиве",
        "modality": "МРТ",
        "box": [
          0.005964670796054141,
          0,
          0.31245698554714385,
          0.94
        ],
        "focus": [
          0.48,
          0.42,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 6 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/mic6.png",
        "label": "B · AX T2 · задняя стенка",
        "modality": "МРТ",
        "box": [
          0.3356274374856619,
          0,
          0.3537508602890571,
          0.94
        ],
        "focus": [
          0.5,
          0.29,
          0.82
        ],
        "credit": "Miccò et al., 2022 · рис. 6 · CC BY 4.0",
        "url": "https://doi.org/10.3390/jpm12050755",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Диффузное утолщение с субмукозным T2-отёком; поздний фиброз — уменьшение ёмкости. Здесь одновременно имеется задний рецидив.",
    "trap": "Сопоставить с наполнением, инфекцией, гематурией и цистоскопией; изолированного примера цистита нет.",
    "report": "Мочевой пузырь __ наполнения; стенка диффузно __, слизистая __; узловой компонент __.",
    "conclusion": "Изменения стенки могут соответствовать постлучевому циститу; исключить другие причины по клинике.",
    "comparison": "",
    "links": []
  },
  {
    "id": "proctitis",
    "title": "Лучевой проктит и стеноз",
    "group": "Осложнения",
    "target": "rectum",
    "scheme": "edema",
    "panels": [],
    "signs": "Длинносегментарное равномерное утолщение, T2-отёк подслизистой, усиление слизистой; позднее фиброз, уменьшение эластичности, стеноз.",
    "trap": "Неспецифично: инфекция, ВЗК, опухоль, ишемия. Фокальная асимметричная ткань требует дополнительной оценки.",
    "report": "Стенка прямой кишки на протяжении __ мм утолщена до __ мм, T2 __, КУ __, просвет __, мезоректум __.",
    "conclusion": "Изменения могут соответствовать лучевому проктиту; клинико-эндоскопическая корреляция.",
    "comparison": "",
    "links": []
  },
  {
    "id": "fracture",
    "title": "Недостаточностный перелом крестца после ЛТ",
    "group": "Осложнения",
    "target": "floor",
    "scheme": "bone",
    "panels": [
      {
        "src": "female-post-stage13/zh2.jpg",
        "label": "A · AX T1 · снижение сигнала",
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.52,
          0.58,
          0.85
        ],
        "credit": "Zhong et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh2.jpg",
        "label": "B · COR FS T2 · линия перелома",
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.53,
          0.5,
          0.9
        ],
        "credit": "Zhong et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh2.jpg",
        "label": "C · AX T1 после КУ",
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.53,
          0.58,
          0.85
        ],
        "credit": "Zhong et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh2.jpg",
        "label": "D · SAG T1 после КУ",
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.6,
          0.62,
          0.86
        ],
        "credit": "Zhong et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh2.jpg",
        "label": "E · COR КТ",
        "modality": "КТ",
        "box": [
          0.3333333333333333,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": null,
        "credit": "Zhong et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh2.jpg",
        "label": "F · AX КТ",
        "modality": "КТ",
        "box": [
          0.6666666666666666,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": null,
        "credit": "Zhong et al., 2022 · рис. 2 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Полосовидный отёк крыла крестца, низкий T1 и высокий STIR/T2 FS, линия перелома; отсутствие экспансивной мягкотканной массы поддерживает перелом.",
    "trap": "Линия не всегда различима; усиление возможно. КТ может быть отрицательной в ранней фазе. Сравнить с полем ЛТ и динамикой.",
    "report": "В правом/левом крыле крестца отёк костного мозга __, линия перелома __, мягкотканный компонент __.",
    "conclusion": "МР-признаки недостаточностного перелома крестца после ЛТ.",
    "comparison": "",
    "links": [
      [
        "Переломы таза",
        "pelvis-stress.html?pelvisOrigin=female"
      ]
    ]
  },
  {
    "id": "multiple-fractures",
    "title": "Множественные постлучевые переломы",
    "group": "Осложнения",
    "target": "floor",
    "scheme": "bone",
    "panels": [
      {
        "src": "female-post-stage13/zh3.jpg",
        "label": "A · AX T1 · крестец",
        "modality": "МРТ",
        "box": [
          0.0,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.6,
          0.9
        ],
        "credit": "Zhong et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh3.jpg",
        "label": "B · AX T1 после КУ",
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.6,
          0.9
        ],
        "credit": "Zhong et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh3.jpg",
        "label": "C · COR FS T2 · оба крыла",
        "modality": "МРТ",
        "box": [
          0.6666666666666666,
          0.0,
          0.3333333333333333,
          0.5
        ],
        "focus": null,
        "credit": "Zhong et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh3.jpg",
        "label": "D · COR FS T2 · вертлужная впадина",
        "modality": "МРТ",
        "box": [
          0.0,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.6,
          0.6,
          0.86
        ],
        "credit": "Zhong et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh3.jpg",
        "label": "E · COR FS T2 · L5",
        "modality": "МРТ",
        "box": [
          0.3333333333333333,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": [
          0.5,
          0.42,
          0.86
        ],
        "credit": "Zhong et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "female-post-stage13/zh3.jpg",
        "label": "F · COR КТ · склероз",
        "modality": "КТ",
        "box": [
          0.6666666666666666,
          0.5,
          0.3333333333333333,
          0.5
        ],
        "focus": null,
        "credit": "Zhong et al., 2022 · рис. 3 · CC BY 4.0",
        "url": "https://doi.org/10.1186/s12905-022-01758-2",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "signs": "Обзор обеих половин таза и L5: сочетание сакральных, ацетабулярных и поясничных повреждений.",
    "trap": "Не ограничиваться одним уровнем; очаговая мягкотканная масса или агрессивное разрушение требует исключения метастаза.",
    "report": "Множественные зоны отёка __, линии перелома __, мягкотканная ткань __.",
    "conclusion": "МР-картина множественных недостаточностных переломов.",
    "comparison": "",
    "links": []
  },
  {
    "id": "endometriosis-post",
    "title": "После операции по поводу эндометриоза",
    "group": "После эндометриоза",
    "target": "rectum",
    "scheme": "scar",
    "panels": [],
    "signs": "Уточнить тип резекции, швы и анастомоз, яичники и уретеры. Оценить остаточные/новые T2-низкие узлы, T1 FS гиперинтенсивные фокусы, спайки, обструкцию, осложнения.",
    "trap": "Фиброз после операции и глубокий эндометриоз могут совпадать по T2; отсутствие геморрагических фокусов не исключает активный очаг. Не называть рецидивом без динамики.",
    "report": "После __. В зонах операции рубцовые изменения __. Очаги __, T1 FS __, кишечник __, мочеточники __.",
    "conclusion": "Послеоперационные изменения; признаки остаточного/повторного эндометриоза __.",
    "comparison": "",
    "links": [
      [
        "Карта эндометриоза ESUR",
        "endometriosis.html"
      ]
    ]
  },
  {
    "id": "endometriosis-complications",
    "title": "После операции по поводу эндометриоза · осложнения",
    "group": "После эндометриоза",
    "target": "urinary",
    "scheme": "collection",
    "panels": [],
    "signs": "Искать гидроуретер, гематому, коллекцию, свищ, несостоятельность анастомоза, обструкцию кишки. Описывать местоположение и распространение, а не только размер.",
    "trap": "При острой боли, лихорадке или подозрении на утечку/кровотечение КТ или другой целевой метод может быть предпочтительнее.",
    "report": "Ложе операции __. Коллекции __; кишечный анастомоз __; мочеточники __; свищ __.",
    "conclusion": "Признаки послеоперационного осложнения __ / ограничение оценки __.",
    "comparison": "",
    "links": []
  }
];
