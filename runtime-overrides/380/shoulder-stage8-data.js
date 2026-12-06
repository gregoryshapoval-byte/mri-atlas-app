export const cases = [
  {
    "id": "oa",
    "group": "bone",
    "title": "Гленогумеральный артроз",
    "frames": [],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 146402,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 17",
        "series": "656-contraste_dp",
        "frame": 17,
        "structure": 146401,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "oa",
    "sign": "Хрящ головки и гленоида, краевые остеофиты, субхондральный склероз, кисты, ось и задняя децентрация головки.",
    "trap": "Рентген/КТ лучше характеризуют костную геометрию; тонкий хрящ гленоида на 1,5 Т оценивать в двух плоскостях.",
    "description": "Неравномерное выраженное истончение хряща суставных поверхностей с обнажением субхондральной кости, краевыми остеофитами и мелкими субхондральными кистами.",
    "conclusion": "Гленогумеральный остеоартроз.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/"
  },
  {
    "id": "cartilage",
    "group": "bone",
    "title": "Хондральный дефект · передний GLAD и задний дефект",
    "frames": [
      {
        "src": "shoulder380/glad-native.webp",
        "caption": "Аксиальная T2 FS · короткая стрелка — хрящевой дефект; длинная — губа.",
        "source": "Jana и соавт., 2011 · CC BY-NC-SA 3.0 · панель A",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3137866/#F6",
        "normal": {
          "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
          "caption": "PD-SPIR · Аксиальный · срез 17",
          "series": "656-contraste_dp",
          "frame": 17,
          "structure": 146402,
          "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
        }
      },
      {
        "src": "shoulder-followup-mri/posterior-chondral-a.png",
        "caption": "Другой случай · аксиальная МРТ: задняя губа и дефект прилежащего хряща.",
        "source": "Paksoy и соавт. · рис. 6A · CC BY-NC 4.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11099582/#fig6",
        "normal": {
          "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
          "caption": "PD-SPIR · Аксиальный · срез 17",
          "series": "656-contraste_dp",
          "frame": 17,
          "structure": 146402,
          "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
        }
      },
      {
        "src": "shoulder-followup-mri/posterior-chondral-b.png",
        "caption": "Тот же задний случай · корональная МРТ; артроскопическое подтверждение.",
        "source": "Paksoy и соавт. · рис. 6B · CC BY-NC 4.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11099582/#fig6",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 146402,
          "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
        }
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 17",
        "series": "656-contraste_dp",
        "frame": 17,
        "structure": 146402,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 146402,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "cartilage",
    "sign": "Оценить локализацию дефекта, глубину, протяжённость и состояние прилежащей губы. GLAD — повреждение губы с прилежащим дефектом суставного хряща.",
    "trap": "Частичный объём имитирует дефект; отсутствие видимого дефекта на нативной 1,5 Т не исключает поверхностное повреждение.",
    "description": "В передненижнем отделе гленоида определяется локальный дефект хряща до субхондральной пластинки, протяжённостью 7 мм, с повреждением прилежащей губы.",
    "conclusion": "Повреждение передненижней губы и суставного хряща (GLAD).",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3548665/"
  },
  {
    "id": "osteochondral",
    "group": "bone",
    "title": "Остеохондральный дефект",
    "frames": [],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 146401,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "osteochondral",
    "sign": "Нарушение контура хряща и субхондральной пластинки, костномозговой отёк, отделившийся фрагмент; указать донорскую зону и размер.",
    "trap": "Не приравнивать субхондральную кисту к остеохондральному дефекту; КТ уточняет костный фрагмент.",
    "description": "В задневерхнем отделе головки плеча — дефект хряща и субхондральной пластинки 9 × 6 мм с прилежащим отёком костного мозга.",
    "conclusion": "Локальное остеохондральное повреждение головки плечевой кости.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3548665/"
  },
  {
    "id": "fracture",
    "group": "bone",
    "title": "Перелом большого бугорка / проксимального плеча",
    "frames": [],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "fracture",
    "sign": "На T1 ищите линию низкого сигнала и нарушение кортикального контура, на PD FS — отёк. Укажите локализацию, смещение, распространение на шейку, манжету.",
    "trap": "Изолированный отёк не доказывает перелом. При сомнении в костной линии или смещении — рентген/КТ.",
    "description": "В большом бугорке определяется линейный дефект низкого сигнала на T1 с окружающим отёком, без значимого смещения.",
    "conclusion": "МР-признаки недислоцированного перелома большого бугорка.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11329025/"
  },
  {
    "id": "bony",
    "group": "bone",
    "title": "Костный Bankart · перелом края гленоида",
    "frames": [
      {
        "src": "shoulder-capsule-mri/8767392-fig9-a.png",
        "caption": "Аксиальная T2 FS · овал — костный Bankart, короткие стрелки — Hill–Sachs.",
        "source": "Ahmad и соавт. · рис. 9A · CC BY 4.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8767392/#fig9",
        "normal": {
          "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
          "caption": "PD-SPIR · Аксиальный · срез 17",
          "series": "656-contraste_dp",
          "frame": 17,
          "structure": 146402,
          "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
        }
      },
      {
        "src": "shoulder380/bony-bankart.jpg",
        "caption": "Другой пример · аксиальная и сагиттальная МР-артрография.",
        "source": "Jana и соавт. · рис. 3 · CC BY-NC-SA 3.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3137866/#F3"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 17",
        "series": "656-contraste_dp",
        "frame": 17,
        "structure": 146402,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "bony",
    "sign": "Проследить передненижний край гленоида, искать костно-лабральный фрагмент и сопутствующую импрессию головки.",
    "trap": "Количественная оценка костной потери требует подходящих реконструкций; КТ часто предпочтительна. МР-артрография показана отдельно.",
    "description": "От передненижнего края гленоида отделён костно-лабральный фрагмент со смещением медиально. Сопутствующая заднелатеральная импрессия головки плеча.",
    "conclusion": "Костный Bankart и Hill–Sachs.",
    "visibility": "Нативная МРТ и отдельно МР-артрография",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8767392/"
  },
  {
    "id": "on",
    "group": "bone",
    "title": "Остеонекроз головки · Cruess I–V",
    "frames": [],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 146401,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "on",
    "sign": "На T1 ищите отграниченный субхондральный сегмент с извилистым ободком, на PD/T2 FS — реактивный отёк, линию субхондрального перелома и коллапс.",
    "trap": "Не переносить ARCO для бедра на плечо. Cruess опирается также на рентгенографию; оценку коллапса уточняет КТ. Не путать с ушибом или субхондральным переломом.",
    "description": "В верхнем отделе головки участок костного мозга с дугообразным гипоинтенсивным ободком на T1; сферичность головки сохранена, субхондрального коллапса нет.",
    "conclusion": "МР-признаки остеонекроза головки плечевой кости без коллапса.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7670135/"
  },
  {
    "id": "loose",
    "group": "bone",
    "title": "Свободные тела и синовиальный хондроматоз",
    "frames": [],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 143201,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/d7b4faf13640d29e4b7c8269f76fc4959f758e0c1181935858e3060534637cff.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 16",
        "series": "656-contraste_dp",
        "frame": 16,
        "structure": 143103,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "loose",
    "sign": "Искать тела в аксиллярном, подлопаточном и заднем заворотах, влагалище бицепса. Указать число, размеры, минерализацию и донорский дефект.",
    "trap": "Неминерализованные хрящевые узлы могут быть T2-гиперинтенсивными. Кальцинаты лучше на рентгене/КТ; не путать с пузырьками газа и синовиальными складками.",
    "description": "В аксиллярном и подлопаточном заворотах определяются множественные округлые внутрисуставные образования до 8 мм.",
    "conclusion": "Множественные внутрисуставные тела; возможен синовиальный хондроматоз.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/"
  },
  {
    "id": "proximal",
    "group": "nerve",
    "title": "Надлопаточный нерв · проксимальный уровень",
    "frames": [
      {
        "src": "shoulder321/nerve-1.jpg",
        "caption": "Киста на уровне надлопаточной вырезки.",
        "source": "Keppens и соавт. · CC BY-NC 4.0 · рис. 1, панели выделены ранее",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12801232/#F1"
      },
      {
        "src": "shoulder321/nerve-2.jpg",
        "caption": "Киста у спиногленоидальной вырезки.",
        "source": "Keppens и соавт. · CC BY-NC 4.0 · рис. 1, панели выделены ранее",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12801232/#F1"
      },
      {
        "src": "shoulder321/nerve-3.jpg",
        "caption": "Сообщение между участками кисты.",
        "source": "Keppens и соавт. · CC BY-NC 4.0 · рис. 1, панели выделены ранее",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12801232/#F1"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/8db4d71990b86d48c615660eaca1a691c4f4454a9b5e1d00718fc95b8cdd3e09.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 15",
        "series": "656-contraste_dp",
        "frame": 15,
        "structure": 146502,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146201,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146202,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "proximal",
    "sign": "При поражении у надлопаточной вырезки возможна денервация надостной и подостной мышц. Проследить вырезку, оценить кисты и объёмные процессы.",
    "trap": "Двухуровневый ганглий на кадрах не является изолированной проксимальной компрессией. При мультифокальном отёке проверить сплетение и невралгическую амиотрофию.",
    "description": "Кистозное образование у надлопаточной и спиногленоидальной вырезок с распространением вдоль надлопаточного нерва.",
    "conclusion": "МР-признаки кистозного поражения по ходу надлопаточного нерва.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/"
  },
  {
    "id": "distal",
    "group": "nerve",
    "title": "Надлопаточный нерв · спиногленоидальная вырезка",
    "frames": [
      {
        "src": "shoulder-nerve-mri/8a.png",
        "caption": "Аксиальная T2 · киста и нерв (стрелки).",
        "source": "Bordalo, 2025 · CC BY 4.0 · исходный файл из APK 3.80",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/#Fig8",
        "normal": {
          "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
          "caption": "PD-SPIR · Аксиальный · срез 17",
          "series": "656-contraste_dp",
          "frame": 17,
          "structure": 146202,
          "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
        }
      },
      {
        "src": "shoulder-nerve-mri/8b.png",
        "caption": "Сагиттальная T2 FS · денервационный отёк подостной.",
        "source": "Bordalo, 2025 · CC BY 4.0 · исходный файл из APK 3.80",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/#Fig8",
        "normal": {
          "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
          "caption": "T1 · Сагиттальный · срез 69",
          "series": "657-contraste_",
          "frame": 69,
          "structure": 146202,
          "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
        }
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 17",
        "series": "656-contraste_dp",
        "frame": 17,
        "structure": 146202,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146202,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "distal",
    "sign": "Киста рядом с задневерхней губой; изолированный отёк или атрофия подостной мышцы при сохранной надостной.",
    "trap": "Нерв может не отграничиваться на рутинной 1,5 Т; по паттерну мышц предполагают уровень, но не доказывают причину.",
    "description": "Паралабральная киста в спиногленоидальной вырезке. Подостная мышца с диффузным повышением сигнала на T2 FS без разрыва волокон.",
    "conclusion": "МР-признаки компрессионной невропатии надлопаточного нерва на уровне спиногленоидальной вырезки.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/"
  },
  {
    "id": "axillary",
    "group": "nerve",
    "title": "Подмышечный нерв · четырёхстороннее отверстие",
    "frames": [
      {
        "src": "shoulder-nerve-mri/fig9.png",
        "caption": "Сагиттальная T1 · атрофия малой круглой мышцы.",
        "source": "Bordalo, 2025 · CC BY 4.0 · исходный файл из APK 3.80",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/#Fig9",
        "normal": {
          "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
          "caption": "T1 · Сагиттальный · срез 69",
          "series": "657-contraste_",
          "frame": 69,
          "structure": 146204,
          "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
        }
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146204,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "axillary",
    "sign": "Малая круглая и дельтовидная мышцы: отёк на FS, жировая атрофия на T1; поиск компримирующего образования и следов травмы.",
    "trap": "Изолированная атрофия малой круглой не доказывает синдром четырёхстороннего отверстия. Осмотр, ЭНМГ и при необходимости нейрография.",
    "description": "Выраженная жировая атрофия малой круглой мышцы. Уверенно различимого образования в четырёхстороннем отверстии нет.",
    "conclusion": "Жировая атрофия малой круглой мышцы; возможны хронические денервационные изменения.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/"
  },
  {
    "id": "mrn",
    "group": "nerve",
    "title": "Подмышечный нерв · МР-нейрография",
    "frames": [
      {
        "src": "shoulder-nerve-mri/fig10.png",
        "caption": "Специальная МР-нейрография · стрелки показывают нерв.",
        "source": "Bordalo, 2025 · CC BY 4.0 · исходный файл из APK 3.80",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/#Fig10"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146204,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "mrn",
    "sign": "Прицельная нейрография позволяет оценить калибр и сигнал нерва, отношение к образованию. На стандартном плече приоритет — косвенные признаки в мышцах.",
    "trap": "Не выдавать специальную нейрографию за обычную МРТ 1,5 Т. Не диагностировать компрессию только по видимой траектории.",
    "description": "По ходу подмышечного нерва в зоне четырёхстороннего отверстия определяется локальное утолщение и повышение сигнала.",
    "conclusion": "МР-признаки невропатии подмышечного нерва; требуется клиническая корреляция.",
    "visibility": "Специальная МР-нейрография · отдельно от рутинного исследования",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/"
  },
  {
    "id": "plexus",
    "group": "nerve",
    "title": "Мультифокальная денервация · сплетение",
    "frames": [],
    "normals": [
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146201,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146202,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146203,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      },
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146204,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "plexus",
    "sign": "Сравнить распределение изменений надостной, подостной, дельтовидной, малой круглой и подлопаточной. При вовлечении разных нервов проверить сплетение и корешки.",
    "trap": "Отёк мышцы неспецифичен (миозит, травма, перегрузка). Невралгическую амиотрофию нельзя устанавливать только по МРТ плеча.",
    "description": "Диффузный отёк надостной и дельтовидной мышц без нарушения целости волокон; локальной компримирующей массы не видно.",
    "conclusion": "Мышечные изменения, подозрительные на мультифокальную денервацию; рекомендована клинико-ЭНМГ корреляция.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11971187/"
  },
  {
    "id": "effusion",
    "group": "arthritis",
    "title": "Выпот без доказанного синовита",
    "frames": [
      {
        "src": "shoulder-review/patte-b.png",
        "caption": "PD FS · жидкость в аксиллярном кармане на фоне разрыва манжеты.",
        "source": "Albano и соавт. · CC BY 4.0 · рис. 1B",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13668910/#Fig1"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 143201,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "effusion",
    "sign": "Жидкость повторяет контур суставных заворотов. Синовиальную оболочку оценивать отдельно, после контраста — её усиление.",
    "trap": "Выпот не равен синовиту; учитывать травму, разрыв манжеты и артроз.",
    "description": "В аксиллярном завороте умеренное количество жидкости, убедительного узлового утолщения синовии не выявлено.",
    "conclusion": "Умеренный выпот в плечевом суставе.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/"
  },
  {
    "id": "ra",
    "group": "arthritis",
    "title": "Эрозивный синовит · ревматоидный паттерн",
    "frames": [
      {
        "src": "shoulder-inflammation/gr1.jpg",
        "caption": "A аксиальная PD; B корональная PD; C сагиттальная T1 · выпот, синовия и эрозия.",
        "source": "Prakash и соавт., 2024 · исходный файл из APK 3.80, без редактирования; условия повторной публикации не проверены",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/#fig1"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 17",
        "series": "656-contraste_dp",
        "frame": 17,
        "structure": 146402,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "ra",
    "sign": "Утолщение синовии, краевые эрозии, отёк костного мозга, теносиновит; оценить обе суставные поверхности.",
    "trap": "Этиология определяется с клиникой; нормальная задняя борозда головки не равна эрозии.",
    "description": "Выраженный выпот с синовиальной пролиферацией, краевые эрозии головки плеча с перифокальным отёком костного мозга.",
    "conclusion": "Эрозивный синовит плечевого сустава; возможна воспалительная артропатия.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/"
  },
  {
    "id": "septic",
    "group": "arthritis",
    "title": "Септический артрит · опасный паттерн",
    "frames": [
      {
        "src": "shoulder-inflammation/gr4.jpg",
        "caption": "A аксиальная PD; B постконтрастная МРТ; C КТ грудной клетки того же пациента.",
        "source": "Prakash и соавт., 2024 · исходный файл из APK 3.80, без редактирования; условия повторной публикации не проверены",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/#fig4"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 143201,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "septic",
    "sign": "Искать выраженное усиление синовии, отёк мягких тканей, эрозии, сопутствующий остеомиелит и абсцесс.",
    "trap": "МРТ не исключает инфекцию и не отличает её достоверно от стерильного артрита. При подозрении срочная клиническая оценка и пункция сустава.",
    "description": "Выраженный выпот, диффузное утолщение и интенсивное контрастирование синовии, периартикулярный отёк.",
    "conclusion": "Активный синовит; при соответствующей клинике необходимо срочно исключить септический артрит.",
    "visibility": "Нативная и постконтрастная МРТ · исходная смешанная композиция",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/"
  },
  {
    "id": "cppd",
    "group": "arthritis",
    "title": "Кристаллические артропатии · CPPD / гидроксиапатит",
    "frames": [
      {
        "src": "shoulder-inflammation/gr6.jpg",
        "caption": "A корональная T2; B аксиальная PD; C сагиттальная T1 · кальцинат, бурсит.",
        "source": "Prakash и соавт., 2024 · исходный файл из APK 3.80, без редактирования; условия повторной публикации не проверены",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/#fig6"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 146402,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "cppd",
    "sign": "Хондрокальциноз (CPPD — отложение пирофосфата кальция), дегенеративные изменения, свободные тела. Гидроксиапатит может проявляться кальцифицирующей тендинопатией и бурситом.",
    "trap": "Минералы неспецифичны на МРТ; рентген/КТ и лабораторная корреляция важнее. Пример ниже — гидроксиапатитная тендинопатия, не CPPD.",
    "description": "Низкосигнальный депозит в сухожилии надостной мышцы с реактивным отёком и жидкостью в подакромиально-поддельтовидной сумке.",
    "conclusion": "Кальцифицирующая тендинопатия надостной мышцы с реактивным бурситом.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/"
  },
  {
    "id": "tgct",
    "group": "arthritis",
    "title": "Теносиновиальная гигантоклеточная опухоль (ТГКО)",
    "frames": [],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 143201,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "tgct",
    "sign": "Узловая/диффузная синовиальная пролиферация, низкий сигнал на T2, эффект blooming на чувствительных к магнитной восприимчивости сериях.",
    "trap": "Низкий сигнал также у кальцинатов и фиброза. Отсутствие blooming не исключает опухоль.",
    "description": "В суставных заворотах узловое утолщение синовии низкого сигнала на T2 с усилением эффекта магнитной восприимчивости.",
    "conclusion": "Синовиальное пролиферативное образование; подозрение на ТГКО.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/"
  },
  {
    "id": "bicepsfluid",
    "group": "arthritis",
    "title": "Влагалище бицепса · жидкость против теносиновита",
    "frames": [
      {
        "src": "shoulder-inflammation/biceps-axial.png",
        "caption": "Аксиальная STIR · жидкость вокруг сухожилия.",
        "source": "Ultrasound Versus Magnetic Resonance Imaging… · рис. 1B · CC BY 4.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9635959/",
        "normal": {
          "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
          "caption": "PD-SPIR · Аксиальный · срез 17",
          "series": "656-contraste_dp",
          "frame": 17,
          "structure": 144103,
          "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
        }
      },
      {
        "src": "shoulder-inflammation/biceps-coronal.png",
        "caption": "Корональная STIR · протяжённость жидкости.",
        "source": "Тот же случай · рис. 1C · CC BY 4.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9635959/"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/02bc5496a9861b72f30839abb8a9937d27267c6cf98160ddc14045d66de16eef.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 17",
        "series": "656-contraste_dp",
        "frame": 17,
        "structure": 144103,
        "source": "Исходный пользовательский атлас IMAIOS · поле не указано"
      }
    ],
    "scheme": "bicepsfluid",
    "sign": "Сопоставить объём жидкости во влагалище с суставным выпотом; синовиальное утолщение и усиление поддерживают теносиновит.",
    "trap": "Влагалище сообщается с суставом, поэтому изолированная жидкость неспецифична.",
    "description": "Умеренное количество жидкости во влагалище длинной головки бицепса, без убедительного утолщения его синовиальной оболочки.",
    "conclusion": "Жидкость во влагалище сухожилия длинной головки бицепса.",
    "visibility": "Нативная МРТ · практические ориентиры для 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10998274/"
  }
];
