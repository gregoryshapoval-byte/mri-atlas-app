export const cases = [
  {
    "id": "normal-ssp",
    "group": "supra",
    "title": "Норма",
    "visibility": "Ориентир",
    "frames": [
      {
        "src": "shoulder-mri-source/24477d51296c51f4f12db0f1fb121810fb22b8411f819b00b06d74f393372298.jpg",
        "caption": "Косая корональная PD-SPIR · норма"
      }
    ],
    "scheme": 0,
    "tip": "Проследите низкосигнальные волокна к верхней площадке большого бугорка.",
    "description": "Сухожилие надостной мышцы непрерывно до места прикрепления, патологической жидкостной щели нет.",
    "conclusion": "МР-признаков разрыва надостного сухожилия нет.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Исходный пользовательский учебный атлас IMAIOS · норма; напряжённость поля не указана"
  },
  {
    "id": "tendinosis",
    "group": "supra",
    "title": "Тендинопатия",
    "visibility": "Обычно видима",
    "frames": [
      {
        "src": "cuff279/1a.jpg",
        "caption": "Косая корональная PD FS · сигнал без видимой сквозной щели"
      }
    ],
    "scheme": 1,
    "tip": "Сравнить с длинным TE: magic angle не равен разрыву.",
    "description": "Сухожилие надостной мышцы умеренно утолщено, сигнал неоднородно повышен, непрерывность волокон сохранена.",
    "conclusion": "Тендинопатия надостного сухожилия, без убедительного дефекта волокон.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Koganti и соавт., 2022 · CC BY 3.0 · выделенная панель",
    "sourceUrl": "https://doi.org/10.7759/cureus.21025"
  },
  {
    "id": "articular",
    "group": "supra",
    "title": "Суставной частичный",
    "visibility": "Мелкие — ограниченно",
    "frames": [
      {
        "src": "cuff279/2a.jpg",
        "caption": "Косая корональная PD FS · суставная поверхность"
      }
    ],
    "scheme": 2,
    "tip": "Измерить глубину перпендикулярно слоям и переднезаднюю ширину.",
    "description": "У прикрепления надостного сухожилия суставной дефект глубиной 4 мм (около 40% толщины), шириной 9 мм, бурсальный слой сохранён.",
    "conclusion": "Частичный суставной разрыв надостного сухожилия, Ellman II (A).",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Koganti и соавт., 2022 · CC BY 3.0 · выделенная панель",
    "sourceUrl": "https://doi.org/10.7759/cureus.21025"
  },
  {
    "id": "bursal",
    "group": "supra",
    "title": "Бурсальный частичный",
    "visibility": "Мелкие — ограниченно",
    "frames": [
      {
        "src": "cuff279/2c.jpg",
        "caption": "Косая корональная PD FS · дефект бурсальной поверхности"
      }
    ],
    "scheme": 3,
    "tip": "Бурсит сам по себе не доказывает разрыв.",
    "description": "У прикрепления надостного сухожилия бурсальный дефект глубиной 2 мм, шириной 7 мм, глубокий слой непрерывен.",
    "conclusion": "Частичный бурсальный разрыв надостного сухожилия, Ellman I (B).",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Koganti и соавт., 2022 · CC BY 3.0 · выделенная панель",
    "sourceUrl": "https://doi.org/10.7759/cureus.21025"
  },
  {
    "id": "intrasubstance",
    "group": "supra",
    "title": "Внутрисухожильный",
    "visibility": "Мелкие — ограниченно",
    "frames": [
      {
        "src": "cuff279/2b.jpg",
        "caption": "Косая корональная PD FS · щель в толще"
      }
    ],
    "scheme": 4,
    "tip": "Исключить выход на обе поверхности по смежным срезам.",
    "description": "В дистальной части надостного сухожилия горизонтальная жидкостная щель 8 × 3 мм, убедительного выхода на поверхности не определяется.",
    "conclusion": "Внутрисухожильный частичный разрыв надостного сухожилия.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Koganti и соавт., 2022 · CC BY 3.0 · выделенная панель",
    "sourceUrl": "https://doi.org/10.7759/cureus.21025"
  },
  {
    "id": "full",
    "group": "supra",
    "title": "Полнослойный",
    "visibility": "Обычно видим",
    "frames": [
      {
        "src": "cuff279/1c.jpg",
        "caption": "Косая корональная PD FS · сквозной дефект"
      }
    ],
    "scheme": 5,
    "tip": "Полная толщина не означает полную ширину.",
    "description": "В передней части надостного сухожилия сквозной дефект 11 мм в переднезаднем направлении, медиолатерально 8 мм; ретракция края 8 мм; задние волокна сохранены.",
    "conclusion": "Полнослойный разрыв части ширины надостного сухожилия.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Koganti и соавт., 2022 · CC BY 3.0 · выделенная панель",
    "sourceUrl": "https://doi.org/10.7759/cureus.21025"
  },
  {
    "id": "magic",
    "group": "supra",
    "title": "Ловушка: magic angle",
    "visibility": "Сопоставлять серии",
    "frames": [
      {
        "src": "shoulder380/magic-angle.jpg",
        "caption": "Косая корональная PD (A) и T2 (B), один пациент"
      }
    ],
    "scheme": 0,
    "tip": "Угол около 55° к B0 повышает сигнал на коротком TE; проверять длинный TE, морфологию и вторую плоскость.",
    "description": "На коротком TE повышен сигнал без дефекта волокон; на длинном TE патологического сигнала нет.",
    "conclusion": "Убедительных признаков разрыва не выявлено; эффект магического угла.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Marcon и Macedo, рис. 6 · CC BY",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4567363/#f06"
  },
  {
    "id": "mra",
    "group": "supra",
    "title": "Артрография: узкий дефект",
    "visibility": "Не нативная МРТ",
    "frames": [
      {
        "src": "shoulder380/supraspinatus-sagittal.webp",
        "caption": "Кососагиттальная PD FS · МР-артрография"
      }
    ],
    "scheme": 5,
    "tip": "Артрографический контраст делает малые сообщения заметнее; не переносить видимость на нативную 1,5 Т.",
    "description": "Сквозной дефект переднего участка надостного сухожилия, контраст проходит в субакромиальную сумку.",
    "conclusion": "Полнослойный разрыв части ширины надостного сухожилия.",
    "normal": [
      "657-contraste_dp",
      53,
      9316
    ],
    "source": "Perez Yubran и соавт., 2024 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10899560/"
  },
  {
    "id": "normal-isp",
    "group": "infra",
    "title": "Норма",
    "visibility": "Ориентир",
    "frames": [
      {
        "src": "shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg",
        "caption": "Аксиальная PD-SPIR · подостное сухожилие"
      }
    ],
    "scheme": "anatomy",
    "tip": "Проверять заднее прикрепление и переход к надостному.",
    "description": "Подостное сухожилие непрерывно до средней площадки большого бугорка.",
    "conclusion": "МР-признаков разрыва подостного сухожилия нет.",
    "normal": [
      "656-contraste_dp",
      19,
      9319
    ],
    "source": "Исходный пользовательский учебный атлас IMAIOS · норма; напряжённость поля не указана"
  },
  {
    "id": "isp-layer",
    "group": "infra",
    "title": "Деламинация подостного",
    "visibility": "Мелкие — ограниченно",
    "frames": [
      {
        "src": "shoulder380/infraspinatus.jpg",
        "caption": "Кососагиттальная (A) и корональная (B) PD FS · одно наблюдение"
      }
    ],
    "scheme": 8,
    "tip": "Описать, какой слой смещён, и мышечно-сухожильный переход.",
    "description": "Горизонтальное расслоение дистального подостного сухожилия с медиальным смещением части волокон на 13 мм.",
    "conclusion": "Деламинирующий разрыв подостного сухожилия.",
    "normal": [
      "657-contraste_dp",
      54,
      9319
    ],
    "source": "Ashir и соавт., рис. 6 · CC BY-NC-ND 4.0 · исходная композиция",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7509696/#F6"
  },
  {
    "id": "combined",
    "group": "infra",
    "title": "Надостное + подостное",
    "visibility": "Обычно видим",
    "frames": [
      {
        "src": "shoulder380/supraspinatus-infraspinatus.webp",
        "caption": "Кососагиттальная PD FS · два сухожилия"
      }
    ],
    "scheme": 6,
    "tip": "Измерить каждое сухожилие отдельно, не объединять их ретракцию в одно число.",
    "description": "Полнослойный дефект всей ширины надостного и верхней части подостного сухожилия; ретракция 25 и 14 мм соответственно.",
    "conclusion": "Комбинированный полнослойный разрыв сухожилий манжеты.",
    "normal": [
      "657-contraste_dp",
      54,
      9319
    ],
    "source": "Perez Yubran и соавт., 2024 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10899560/"
  },
  {
    "id": "normal-ssc",
    "group": "subscap",
    "title": "Норма",
    "visibility": "Ориентир",
    "frames": [
      {
        "src": "shoulder-capsule-mri/8767392-fig3-a.png",
        "caption": "Аксиальная T2 FS"
      },
      {
        "src": "shoulder-capsule-mri/8767392-fig3-b.png",
        "caption": "Кососагиттальная T1 · то же наблюдение"
      }
    ],
    "scheme": "anatomy",
    "tip": "Верхние волокна у малого бугорка и положение бицепса.",
    "description": "Подлопаточное сухожилие непрерывно; длинная головка бицепса в межбугорковой борозде.",
    "conclusion": "МР-признаков разрыва подлопаточного сухожилия нет.",
    "normal": [
      "656-contraste_dp",
      15,
      9318
    ],
    "source": "Ahmad и соавт., 2022 · CC BY 4.0 · выделенные панели",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8767392/"
  },
  {
    "id": "ssc-part",
    "group": "subscap",
    "title": "Частичный разрыв",
    "visibility": "Нативная МРТ · ограниченная видимость малых дефектов; отдельно — МР-артрография",
    "frames": [
      {
        "src": "shoulder-capsule-mri/8767392-fig7-a.png",
        "caption": "Аксиальная T2 FS"
      },
      {
        "src": "shoulder-capsule-mri/8767392-fig7-b.png",
        "caption": "Кососагиттальная T2 FS"
      },
      {
        "src": "shoulder-capsule-mri/8767392-fig7-c.png",
        "caption": "Кососагиттальная T1 · одно наблюдение"
      },
      {
        "src": "shoulder-stage11/ssc-part-mra.jpg",
        "caption": "МР-артрография, косая сагиттальная PD FS · частичный разрыв верхней трети подлопаточного",
        "source": "Yubran и соавт., 2024 · рис. 19d · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МР-артрография",
        "plane": "sag",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "657-contraste_dp",
          53,
          9318
        ]
      }
    ],
    "scheme": 10,
    "tip": "Указать верхнюю/среднюю/нижнюю треть, толщину, остаточные волокна и бицепс.",
    "description": "Частичный суставной дефект верхней трети подлопаточного сухожилия у малого бугорка; нижние волокна сохранены.",
    "conclusion": "Частичный разрыв верхней трети подлопаточного сухожилия (МР-картина типа I по Lafosse).",
    "normal": [
      "656-contraste_dp",
      15,
      9318
    ],
    "source": "Ahmad и соавт., 2022 · CC BY 4.0 · выделенные панели",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8767392/"
  },
  {
    "id": "ssc-sublux",
    "group": "subscap",
    "title": "Разрыв + подвывих бицепса",
    "visibility": "Обычно видим",
    "frames": [
      {
        "src": "shoulder-capsule-mri/8767392-fig9-a.png",
        "caption": "Аксиальная T2 FS"
      }
    ],
    "scheme": 10,
    "tip": "Медиальный подвывих поддерживает повреждение удерживающего комплекса, но не доказывает разрыв каждой связки.",
    "description": "Дефект верхних волокон подлопаточного сухожилия; длинная головка бицепса смещена медиально, частично сохраняет контакт с бороздой.",
    "conclusion": "Разрыв верхних волокон подлопаточного сухожилия с медиальным подвывихом длинной головки бицепса.",
    "normal": [
      "656-contraste_dp",
      15,
      9318
    ],
    "source": "Ahmad и соавт., 2022 · CC BY 4.0 · выделенные панели",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8767392/"
  },
  {
    "id": "ssc-disloc",
    "group": "subscap",
    "title": "Вывих бицепса",
    "visibility": "Обычно видим",
    "frames": [
      {
        "src": "shoulder-capsule-mri/8767392-fig8-a.png",
        "caption": "Аксиальная T2 FS A"
      },
      {
        "src": "shoulder-capsule-mri/8767392-fig8-b.png",
        "caption": "Аксиальная T2 FS B"
      },
      {
        "src": "shoulder-capsule-mri/8767392-fig8-c.png",
        "caption": "Кососагиттальная T1 · одно наблюдение"
      }
    ],
    "scheme": 10,
    "tip": "Проследить ход бицепса на соседних срезах; оценить надостное и ротаторный интервал.",
    "description": "Длинная головка бицепса расположена медиальнее борозды на фоне дефекта верхних волокон подлопаточного сухожилия.",
    "conclusion": "Медиальный вывих длинной головки бицепса, разрыв подлопаточного сухожилия.",
    "normal": [
      "656-contraste_dp",
      15,
      9318
    ],
    "source": "Ahmad и соавт., 2022 · CC BY 4.0 · выделенные панели",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8767392/"
  },
  {
    "id": "ssc-full",
    "group": "subscap",
    "title": "Полнослойный разрыв",
    "visibility": "Нативная МРТ · отдельные наблюдения; в конце — примеры МР-артрографии верхней и средней части",
    "frames": [
      {
        "src": "shoulder-stage11/ssc-full-b.jpg",
        "caption": "Нативная аксиальная PD FS · тот же полный разрыв, головка центрирована",
        "source": "Yubran и соавт., 2024 · рис. 20 · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МРТ",
        "plane": "ax",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "656-contraste_dp",
          15,
          9318
        ]
      },
      {
        "src": "shoulder-stage11/ssc-full-a.jpg",
        "caption": "Нативная косая сагиттальная PD FS · полный разрыв подлопаточного с ретракцией",
        "source": "Yubran и соавт., 2024 · рис. 20 · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МРТ",
        "plane": "sag",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "657-contraste_dp",
          53,
          9318
        ]
      },
      {
        "src": "shoulder-stage11/ssc-full-c.jpg",
        "caption": "Нативная аксиальная PD FS · другой случай, массивный разрыв и передний подвывих головки",
        "source": "Yubran и соавт., 2024 · рис. 20 · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МРТ",
        "plane": "ax",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "656-contraste_dp",
          15,
          9318
        ]
      },
      {
        "src": "shoulder-stage11/ssc-full-d.jpg",
        "caption": "Косая сагиттальная PD · тот же массивный разрыв, жировая инфильтрация",
        "source": "Yubran и соавт., 2024 · рис. 20 · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МРТ",
        "plane": "sag",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "657-contraste_dp",
          53,
          9318
        ]
      },
      {
        "src": "shoulder-stage11/ssc-trauma-a.jpg",
        "caption": "Аксиальная PD FS · острый полный разрыв подлопаточного с ретракцией",
        "source": "Yubran и соавт., 2024 · рис. 21 · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МРТ",
        "plane": "ax",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "656-contraste_dp",
          15,
          9318
        ]
      },
      {
        "src": "shoulder-capsule-mri/8767392-fig5-a.png",
        "caption": "Аксиальная PD"
      },
      {
        "src": "shoulder-capsule-mri/8767392-fig5-b.png",
        "caption": "Аксиальная T2 FS · одно наблюдение"
      },
      {
        "src": "shoulder-stage11/ssc-bridge.jpg",
        "caption": "Косая корональная PD FS · краниальные волокна подлопаточного смещены суперомедиально, признак мостика удерживающего комплекса",
        "source": "Yubran и соавт., 2024 · рис. 22 · CC BY 4.0 · исходная иллюстрация; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МРТ",
        "plane": "cor",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "658-contraste_dp",
          91,
          9318
        ]
      },
      {
        "src": "shoulder-stage11/ssc-upper-full-mra.jpg",
        "caption": "МР-артрография, косая сагиттальная PD FS · полный разрыв верхней трети",
        "source": "Yubran и соавт., 2024 · рис. 19e · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МР-артрография",
        "plane": "sag",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "657-contraste_dp",
          53,
          9318
        ]
      },
      {
        "src": "shoulder-stage11/ssc-upper-middle-mra.jpg",
        "caption": "МР-артрография, косая сагиттальная PD FS · полный разрыв верхней и средней части, нижняя сохранена",
        "source": "Yubran и соавт., 2024 · рис. 19f · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МР-артрография",
        "plane": "sag",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "657-contraste_dp",
          53,
          9318
        ]
      }
    ],
    "scheme": 10,
    "tip": "Полнослойный не обязательно занимает всю высоту; Lafosse только при уверенном определении протяжённости.",
    "description": "Полнослойный разрыв верхней части подлопаточного сухожилия с ретракцией 12 мм. Нижняя часть непрерывна.",
    "conclusion": "Полнослойный разрыв части высоты подлопаточного сухожилия.",
    "normal": [
      "656-contraste_dp",
      15,
      9318
    ],
    "source": "Ahmad и соавт., 2022 · CC BY 4.0 · выделенные панели",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8767392/"
  },
  {
    "id": "tm-normal",
    "group": "teres",
    "title": "Норма · сухожилие и мышца",
    "visibility": "Ориентир",
    "frames": [
      {
        "src": "shoulder-mri-source/87500d5b9b2d4f84704bcc7152a75387dac46e6d8a1cf7c47dc25bddbe6a7dc0.jpg",
        "caption": "Аксиальная PD-SPIR · прикрепление"
      },
      {
        "src": "shoulder-mri-source/7467e081e2cd0a56752a77b18c23e12e7da98654112c80b68bacd8ba61198fae.jpg",
        "caption": "Кососагиттальная PD-SPIR · мышца"
      }
    ],
    "scheme": "anatomy",
    "tip": "Изолированные изменения мышцы могут отражать денервацию. Оценить подмышечный нерв и четырёхстороннее отверстие.",
    "description": "Сухожилие малой круглой мышцы непрерывно; в мышце нет патологического отёка или выраженного замещения жиром.",
    "conclusion": "МР-признаков разрыва малой круглой мышцы нет.",
    "normal": [
      "656-contraste_dp",
      22,
      9354
    ],
    "source": "Исходный пользовательский учебный атлас IMAIOS · норма; напряжённость поля не указана"
  },
  {
    "id": "tm-tear",
    "group": "teres",
    "title": "Изолированный разрыв",
    "visibility": "Редкий · подтверждённый МР-пример мышечно-сухожильного разрыва",
    "frames": [
      {
        "src": "shoulder-stage11/teres-minor.jpg",
        "caption": "Пять МР-панелей одного пациента · изолированный разрыв малой круглой мышцы в области мышечно-сухожильного перехода; ограниченное исходное разрешение",
        "source": "Jacquot и соавт., 2019 · рис. 2 · CC BY-NC 3.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.13107/jocr.2250-0685.1418",
        "method": "МРТ",
        "plane": "",
        "licenseUrl": "https://creativecommons.org/licenses/by-nc/3.0/"
      }
    ],
    "scheme": "teres-tear",
    "tip": "Проследить мышечно-сухожильный переход и дистальное прикрепление малой круглой; разграничивать дефект волокон и денервационный отёк. Представлен редкий изолированный разрыв перехода, не отрыв от бугорка.",
    "description": "В области мышечно-сухожильного перехода малой круглой мышцы определяется нарушение непрерывности волокон с перифокальным отёком. Другие сухожилия манжеты без признаков разрыва.",
    "conclusion": "Изолированное повреждение мышечно-сухожильного перехода малой круглой мышцы.",
    "normal": [
      "656-contraste_dp",
      22,
      9354
    ],
    "source": "Jacquot и соавт., 2019 · рис. 2 · CC BY-NC 3.0 · выделена исходная панель; JPEG без улучшения сигнала",
    "sourceUrl": "https://doi.org/10.13107/jocr.2250-0685.1418"
  },
  {
    "id": "joint-layer",
    "group": "layers",
    "title": "Суставной слой ретрагирован",
    "visibility": "Мелкие — ограниченно",
    "frames": [
      {
        "src": "shoulder380/delamination-joint.webp",
        "caption": "Косая корональная PD FS · отдельное наблюдение"
      }
    ],
    "scheme": 8,
    "tip": "Измерить свободный край каждого слоя.",
    "description": "Горизонтальное расслоение надостного сухожилия: суставной слой ретрагирован на 19 мм, бурсальный — на 8 мм.",
    "conclusion": "Деламинирующее повреждение надостного сухожилия.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Perez Yubran и соавт., 2024 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10899560/"
  },
  {
    "id": "bursa-layer",
    "group": "layers",
    "title": "Бурсальный слой ретрагирован",
    "visibility": "Мелкие — ограниченно",
    "frames": [
      {
        "src": "shoulder380/delamination-bursal.webp",
        "caption": "Косая корональная PD FS · отдельное наблюдение"
      }
    ],
    "scheme": 8,
    "tip": "Направление ретракции слоёв может различаться.",
    "description": "Горизонтальное расслоение надостного сухожилия: бурсальный слой ретрагирован на 16 мм, суставной — на 6 мм.",
    "conclusion": "Деламинирующее повреждение надостного сухожилия.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Perez Yubran и соавт., 2024 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10899560/"
  },
  {
    "id": "partial-layer",
    "group": "layers",
    "title": "Частичный с деламинацией",
    "visibility": "Мелкие — ограниченно",
    "frames": [
      {
        "src": "shoulder380/delamination-partial.webp",
        "caption": "Косая корональная PD FS · отдельное наблюдение"
      }
    ],
    "scheme": 8,
    "tip": "Отдельно указать выход на поверхность и внутрисухожильное продолжение.",
    "description": "Частичный суставной дефект надостного сухожилия с горизонтальной внутрисухожильной щелью длиной 14 мм.",
    "conclusion": "Деламинирующее повреждение надостного сухожилия.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Perez Yubran и соавт., 2024 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10899560/"
  },
  {
    "id": "mtj",
    "group": "layers",
    "title": "Мышечно-сухожильный переход",
    "visibility": "При отёке обычно видим",
    "frames": [
      {
        "src": "shoulder-stage11/mtj-partial.jpg",
        "caption": "Аксиальная PD FS · частичный разрыв мышечно-сухожильного перехода надостной мышцы и отёк",
        "source": "Yubran и соавт., 2024 · рис. 18 · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МРТ",
        "plane": "ax",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "656-contraste_dp",
          13,
          9316
        ]
      },
      {
        "src": "shoulder-stage11/mtj-full.jpg",
        "caption": "Аксиальная PD FS · сквозной ретрагированный разрыв перехода переднего брюшка надостной мышцы",
        "source": "Yubran и соавт., 2024 · рис. 18 · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13244-024-01607-w",
        "method": "МРТ",
        "plane": "ax",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/",
        "normalTarget": [
          "656-contraste_dp",
          13,
          9316
        ]
      }
    ],
    "scheme": 9,
    "tip": "Сопоставить отёк, дефект и ретракцию мышечно-сухожильного перехода с сохранным дистальным прикреплением. Исключить изолированный денервационный отёк. Два разных случая надостной мышцы.",
    "description": "В переднем брюшке надостной мышцы на уровне мышечно-сухожильного перехода определяется дефект части волокон и перифокальный отёк; дистальное сухожильное прикрепление сохранено.",
    "conclusion": "Частичный разрыв мышечно-сухожильного перехода надостной мышцы.",
    "normal": [
      "657-contraste_dp",
      53,
      9316
    ],
    "source": "Yubran и соавт., 2024 · рис. 18 · CC BY 4.0 · выделена исходная панель; JPEG без улучшения сигнала",
    "sourceUrl": "https://doi.org/10.1186/s13244-024-01607-w"
  },
  {
    "id": "patte1",
    "group": "measure",
    "title": "Patte 1",
    "visibility": "Обычно видим",
    "frames": [
      {
        "src": "shoulder-review/patte-c.png",
        "caption": "Косая корональная PD FS · отдельный пример"
      }
    ],
    "scheme": "patte1",
    "tip": "Положение культи относительно прикрепления, головки и гленоида; дополнительно измерить мм.",
    "description": "Полнослойный разрыв надостного сухожилия; свободный край у прикрепления, ретракция 5 мм.",
    "conclusion": "Полнослойный разрыв надостного сухожилия, ретракция Patte 1.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Albano и соавт., 2026 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13668910/#Fig1"
  },
  {
    "id": "patte2",
    "group": "measure",
    "title": "Patte 2",
    "visibility": "Обычно видим",
    "frames": [
      {
        "src": "shoulder-review/patte-d.png",
        "caption": "Косая корональная PD FS · отдельный пример"
      }
    ],
    "scheme": "patte2",
    "tip": "Положение культи относительно прикрепления, головки и гленоида; дополнительно измерить мм.",
    "description": "Полнослойный разрыв надостного сухожилия; свободный край на уровне головки, ретракция 22 мм.",
    "conclusion": "Полнослойный разрыв надостного сухожилия, ретракция Patte 2.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Albano и соавт., 2026 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13668910/#Fig1"
  },
  {
    "id": "patte3",
    "group": "measure",
    "title": "Patte 3",
    "visibility": "Обычно видим",
    "frames": [
      {
        "src": "shoulder-review/patte-b.png",
        "caption": "Косая корональная PD FS · отдельный пример"
      }
    ],
    "scheme": "patte3",
    "tip": "Положение культи относительно прикрепления, головки и гленоида; дополнительно измерить мм.",
    "description": "Полнослойный разрыв надостного сухожилия; свободный край у гленоида, ретракция 40 мм.",
    "conclusion": "Полнослойный разрыв надостного сухожилия, ретракция Patte 3.",
    "normal": [
      "658-contraste_dp",
      97,
      9316
    ],
    "source": "Albano и соавт., 2026 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13668910/#Fig1"
  },
  {
    "id": "goutallier",
    "group": "muscle",
    "title": "Жировая инфильтрация 0–4",
    "visibility": "Обычно видима",
    "frames": [
      {
        "src": "shoulder380/goutallier-series.webp",
        "caption": "Кососагиттальная T1 · пять отдельных примеров, не динамика"
      }
    ],
    "scheme": "fat2",
    "tip": "Жир оценивать отдельно для четырёх мышц на одинаковом уровне, не по PD FS.",
    "description": "Жировая инфильтрация надостной мышцы Goutallier 2, подостной 1, подлопаточной и малой круглой 0.",
    "conclusion": "Жировая дегенерация надостной и подостной мышц.",
    "normal": [
      "657-contraste_",
      69,
      146201
    ],
    "source": "Perez Yubran и соавт., 2024 · CC BY 4.0 · выделенная панель",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10899560/"
  },
  {
    "id": "tangent",
    "group": "muscle",
    "title": "Атрофия надостной",
    "visibility": "Выраженная — видима",
    "frames": [
      {
        "src": "shoulder380/tangent.jpg",
        "caption": "Кососагиттальная T1 · положительный признак касательной"
      }
    ],
    "scheme": "tan1",
    "tip": "На латеральном Y-срезе верхний контур надостной ниже линии клювовидный отросток — ость. Отдельно оценить жир.",
    "description": "Объём надостной мышцы уменьшен; признак касательной положительный; жировая инфильтрация Goutallier 2.",
    "conclusion": "Атрофия и жировая дегенерация надостной мышцы.",
    "normal": [
      "657-contraste_",
      69,
      146201
    ],
    "source": "Naimark и соавт., рис. 3 · CC BY-NC-ND 4.0 · исходная фигура",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6683312/"
  }
];
