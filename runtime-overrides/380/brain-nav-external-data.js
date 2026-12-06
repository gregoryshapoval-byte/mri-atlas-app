export const externalBrainCases = {
  "brain-ventricular328": [
    {
      "id": "oa-chordoid-6913282",
      "condition": "chordoid",
      "title": "Хордоидная глиома III желудочка · три плоскости",
      "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6913282/",
      "authors": "Suetens K, Swinnen J, Stessens L et al. · 2019 · рис. 2 A–F",
      "license": "CC BY 4.0 · кадрирование MRIAtlas",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "note": "Передний отдел III желудочка: интенсивное преимущественно однородное усиление, небольшой кистозный компонент; компрессия хиазмы и отёк зрительных трактов.",
      "trap": "МР-признаки не устанавливают гистологический тип. Отдельный гистологически подтверждённый случай.",
      "panels": [
        {
          "file": "brain-nav-external/chordoid-d.jpg",
          "label": "T1 после контраста · сагиттально",
          "note": "Связь с передним отделом III желудочка.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/chordoid-b.jpg",
          "label": "T1 после контраста · коронально",
          "note": "Интенсивное усиление опухоли.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/chordoid-c.jpg",
          "label": "T1 после контраста · аксиально",
          "note": "Контур и небольшой центральный компонент.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/chordoid-a.jpg",
          "label": "T1 до контраста · коронально",
          "note": "Сигнал близок к серому веществу.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/chordoid-e.jpg",
          "label": "T2 · аксиально",
          "note": "Красная стрелка: небольшой кистозный компонент.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/chordoid-f.jpg",
          "label": "T2 · аксиально",
          "note": "Жёлтая стрелка: отёк зрительного тракта.",
          "modality": "MRI"
        }
      ]
    }
  ],
  "glioneuronal": [
    {
      "id": "oa-rgnt-8369514",
      "condition": "rgnt",
      "title": "RGNT · IV желудочек, T2",
      "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8369514/",
      "authors": "Verbančič T, Ravnik J, Kavalar R · 2021 · рис. 1B",
      "license": "CC BY 4.0 · кадрирование MRIAtlas",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "note": "Гистологически подтверждённая розеткообразующая глионейрональная опухоль IV желудочка. Хорошо очерченное образование на T2.",
      "trap": "Единственная МР-панель; ДВИ/ИКД и контрастная МР-серия не опубликованы в этой фигуре. Другой пациент, не часть прежнего случая.",
      "panels": [
        {
          "file": "brain-nav-external/rgnt-t2.jpg",
          "label": "T2 · аксиально",
          "note": "Образование заполняет область IV желудочка. Служебные поля исходника исключены.",
          "modality": "MRI"
        }
      ]
    }
  ],
  "stroke": [
    {
      "id": "oa-medulla-12552016",
      "condition": "ischemia",
      "title": "Острый левосторонний инфаркт продолговатого мозга",
      "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12552016/",
      "authors": "Khalid M, Mahmood M · 2025 · рис. 1–2",
      "license": "CC BY 4.0 · без изменений",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "note": "Левосторонний очаг в продолговатом мозге: гиперинтенсивность на DWI и FLAIR по публикации.",
      "trap": "Карта ИКД не опубликована: по одной DWI нельзя самостоятельно подтвердить снижение ИКД.",
      "panels": [
        {
          "file": "brain-nav-external/medulla-dwi.jpg",
          "label": "DWI · аксиально",
          "note": "Стрелка автора указывает на очаг.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/medulla-flair.jpg",
          "label": "FLAIR · аксиально",
          "note": "Стрелка автора указывает на соответствующую область.",
          "modality": "MRI"
        }
      ]
    }
  ],
  "vestibular": [
    {
      "id": "oa-vs-10669422",
      "condition": "koos",
      "title": "Кистозная вестибулярная шваннома · один пациент",
      "source": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10669422/",
      "authors": "Keles A, Ozaydin B, Erginoglu U et al. · 2023 · случай 2, рис. 4",
      "license": "CC BY 4.0 · кадрирование MRIAtlas",
      "license_url": "https://creativecommons.org/licenses/by/4.0/",
      "note": "Крупное кистозное образование мостомозжечкового угла с масс-эффектом; дооперационные кадры одного пациента.",
      "trap": "Не присваиваем степень Koos без отдельной оценки критериев; исходная иллюстрация классификации сохранена.",
      "panels": [
        {
          "file": "brain-nav-external/vs-a.jpg",
          "label": "T1 после контраста · аксиально",
          "note": "Контрастирующий солидный компонент и кистозные участки.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/vs-b.jpg",
          "label": "T2 · аксиально",
          "note": "Кистозные участки и отношение к стволу.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/vs-c.jpg",
          "label": "T1 после контраста · коронально",
          "note": "Корональная оценка протяжённости.",
          "modality": "MRI"
        },
        {
          "file": "brain-nav-external/vs-d.jpg",
          "label": "FLAIR · коронально",
          "note": "Дополнительная плоскость.",
          "modality": "MRI"
        }
      ]
    }
  ]
};
export const externalBrainFeatured = {"brain-ventricular328":{"chordoid":"oa-chordoid-6913282"}};
