export const cases = [
  {
    "id": "sugaya-i",
    "group": "sugaya",
    "title": "I · достаточная толщина, низкий сигнал",
    "frames": [
      {
        "src": "shoulder-stage9/sugaya-i-v.png",
        "caption": "Корональная МРТ через 2 года. A — заживший шов, тип I; B — другой случай, тип V.",
        "source": "Meng и соавт., 2026 · рис. 3 · CC BY-NC-ND 4.0 · фигура целиком",
        "url": "https://link.springer.com/article/10.1186/s12891-026-09785-y",
        "method": "МРТ"
      },
      {
        "src": "shoulder-stage9/sugaya-all.jpg",
        "caption": "Сравнительный ряд I–V · нужный тип — панель a. Отдельные примеры, не динамика одного пациента.",
        "source": "Li и соавт., 2026 · исправленный рис. 3 · CC BY-NC-ND 4.0 · фигура целиком",
        "url": "https://link.springer.com/article/10.1186/s40001-026-05541-z",
        "method": "МРТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "sugaya-i",
    "sign": "Достаточная толщина сухожилия, однородно низкий сигнал, непрерывное прикрепление.",
    "trap": "На ранних сроках сигнал может оставаться неоднородным; степень не устанавливать по одному срезу.",
    "description": "Восстановленное надостное сухожилие достаточной толщины, однородно низкого сигнала на T2, непрерывно до площадки фиксации.",
    "conclusion": "Восстановленное надостное сухожилие без признаков повторного разрыва, Sugaya I.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/article/10.1186/s10195-022-00642-x"
  },
  {
    "id": "sugaya-ii",
    "group": "sugaya",
    "title": "II · достаточная толщина, высокий сигнал",
    "frames": [
      {
        "src": "shoulder-stage9/sugaya-ii.jpg",
        "caption": "Sugaya II · локальная зона повышенного сигнала при сохранённой толщине и непрерывности.",
        "source": "Vecchini и соавт., 2022 · рис. 1 · CC BY 4.0 · оригинал",
        "url": "https://link.springer.com/article/10.1186/s10195-022-00642-x",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      },
      {
        "src": "shoulder-stage9/sugaya-all.jpg",
        "caption": "Сравнительный ряд I–V · нужный тип — панель b. Отдельные примеры, не динамика одного пациента.",
        "source": "Li и соавт., 2026 · исправленный рис. 3 · CC BY-NC-ND 4.0 · фигура целиком",
        "url": "https://link.springer.com/article/10.1186/s40001-026-05541-z",
        "method": "МРТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "sugaya-ii",
    "sign": "Толщина достаточная, локальный высокий внутрисухожильный сигнал без сквозного дефекта.",
    "trap": "Не путать послеоперационный сигнал с жидкостным сквозным дефектом.",
    "description": "Сухожилие надостной мышцы достаточной толщины, неоднородного сигнала с локальным повышением на T2; прослеживается непрерывно до кости.",
    "conclusion": "Послеоперационные изменения без сквозного дефекта, Sugaya II.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/article/10.1186/s10195-022-00642-x"
  },
  {
    "id": "sugaya-iii",
    "group": "sugaya",
    "title": "III · истончение без прерывания",
    "frames": [
      {
        "src": "shoulder-stage9/sugaya-iii.png",
        "caption": "Sugaya III · пример истончения после двухслойного шва; авторы описывают дефект глубокого слоя (стрелка).",
        "source": "Cha и соавт., 2016 · рис. 7 · CC BY 4.0 · оригинал",
        "url": "https://link.springer.com/article/10.1186/s13018-016-0407-9",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      },
      {
        "src": "shoulder-stage9/sugaya-all.jpg",
        "caption": "Сравнительный ряд I–V · нужный тип — панель c. Отдельные примеры, не динамика одного пациента.",
        "source": "Li и соавт., 2026 · исправленный рис. 3 · CC BY-NC-ND 4.0 · фигура целиком",
        "url": "https://link.springer.com/article/10.1186/s40001-026-05541-z",
        "method": "МРТ"
      },
      {
        "src": "shoulder-followup-mri/post-14.jpg",
        "caption": "Корональная PD FS · тонкое непрерывное сухожилие (белая стрелка); жидкость в сумке, анкеры. Иллюстрация истончения, а не авторская градация Sugaya.",
        "source": "Sahu и соавт., 2023 · рис. 14 · CC BY-NC-ND 4.0 · исходная композиция без редактирования",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "sugaya-iii",
    "sign": "Толщина существенно меньше нормы (менее половины по исходным критериям), непрерывность сохранена.",
    "trap": "III не равен сквозному повторному разрыву; оцените глубокий слой и сопоставьте с исходной операцией.",
    "description": "Восстановленное надостное сухожилие истончено более чем наполовину, сохраняет непрерывность. Сквозной дефект не определяется.",
    "conclusion": "Истончение восстановленного сухожилия, Sugaya III.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/article/10.1186/s13018-016-0407-9"
  },
  {
    "id": "sugaya-iv",
    "group": "sugaya",
    "title": "IV · небольшой сквозной дефект",
    "frames": [
      {
        "src": "shoulder-stage9/sugaya-iv.jpg",
        "caption": "Sugaya IV · небольшой дефект непрерывности (стрелка).",
        "source": "Vecchini и соавт., 2022 · рис. 2 · CC BY 4.0 · оригинал",
        "url": "https://link.springer.com/article/10.1186/s10195-022-00642-x",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      },
      {
        "src": "shoulder-stage9/sugaya-all.jpg",
        "caption": "Сравнительный ряд I–V · нужный тип — панель d. Отдельные примеры, не динамика одного пациента.",
        "source": "Li и соавт., 2026 · исправленный рис. 3 · CC BY-NC-ND 4.0 · фигура целиком",
        "url": "https://link.springer.com/article/10.1186/s40001-026-05541-z",
        "method": "МРТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "sugaya-iv",
    "sign": "Небольшая дискретная полнослойная щель, подтверждаемая на соседних кадрах и в двух плоскостях.",
    "trap": "IV отличается от III наличием прерывания. В литературе различаются правила подсчёта срезов; оценивайте весь объём.",
    "description": "В зоне восстановленного надостного сухожилия небольшой локальный сквозной дефект 6 мм, без значительной ретракции.",
    "conclusion": "Небольшой повторный полнослойный разрыв, Sugaya IV.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/article/10.1186/s10195-022-00642-x"
  },
  {
    "id": "sugaya-v",
    "group": "sugaya",
    "title": "V · большой дефект непрерывности",
    "frames": [
      {
        "src": "shoulder-stage9/sugaya-v.jpg",
        "caption": "Sugaya V · выраженная утрата непрерывности (стрелка).",
        "source": "Vecchini и соавт., 2022 · рис. 3 · CC BY 4.0 · оригинал",
        "url": "https://link.springer.com/article/10.1186/s10195-022-00642-x",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      },
      {
        "src": "shoulder-stage9/sugaya-all.jpg",
        "caption": "Сравнительный ряд I–V · нужный тип — панель e. Отдельные примеры, не динамика одного пациента.",
        "source": "Li и соавт., 2026 · исправленный рис. 3 · CC BY-NC-ND 4.0 · фигура целиком",
        "url": "https://link.springer.com/article/10.1186/s40001-026-05541-z",
        "method": "МРТ"
      },
      {
        "src": "shoulder-stage9/sugaya-i-v.png",
        "caption": "Корональная МРТ через 2 года. A — заживший шов, тип I; B — другой случай, тип V.",
        "source": "Meng и соавт., 2026 · рис. 3 · CC BY-NC-ND 4.0 · фигура целиком",
        "url": "https://link.springer.com/article/10.1186/s12891-026-09785-y",
        "method": "МРТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "sugaya-v",
    "sign": "Большая зона нарушения непрерывности на нескольких срезах. Измерить переднезаднюю ширину, медиальную ретракцию и мышечные изменения.",
    "trap": "Не определять степень только по размеру на одном срезе; уточнить, что было возможно восстановить при операции.",
    "description": "Восстановленное надостное сухожилие имеет обширный сквозной дефект с ретракцией культи медиально до уровня верхнего края гленоида.",
    "conclusion": "Обширный повторный разрыв надостного сухожилия, Sugaya V.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/article/10.1186/s10195-022-00642-x"
  },
  {
    "id": "intact",
    "group": "cuff",
    "title": "Интактный шов · динамика сигнала",
    "frames": [
      {
        "src": "shoulder381/intact-timing.jpg",
        "caption": "A/C — первое исследование; B/D — спустя 6 месяцев того же плеча. Динамика сигнала, сумки и ротаторного интервала.",
        "source": "Lee и соавт., рис. 5 · CC BY-NC 3.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4347273/#F5",
        "method": "МРТ"
      },
      {
        "src": "shoulder381/intact-signal.jpg",
        "caption": "Корональная T2 · 4 и 12 месяцев после операции, то же сухожилие.",
        "source": "Lee и соавт., рис. 4 · CC BY-NC 3.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4347273/#F4",
        "method": "МРТ"
      },
      {
        "src": "shoulder-followup-mri/post-3.jpg",
        "caption": "Корональная PD FS · непрерывное сухожилие; артефакт от анкера у большого бугорка.",
        "source": "Sahu и соавт., 2023 · рис. 3 · CC BY-NC-ND 4.0 · исходная композиция без редактирования",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "intact",
    "sign": "Проследить волокна до кости, оценить остаточный сигнал, толщину, сумку и площадку фиксации.",
    "trap": "Неоднородность может сохраняться месяцы; сравнивать со сроком операции, ранней картиной и клиникой.",
    "description": "После шва сухожилие надостной мышцы непрерывно до зоны фиксации, сигнал неоднороден. Небольшой выпот в сумке.",
    "conclusion": "Послеоперационные изменения манжеты без убедительных признаков повторного сквозного разрыва.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/"
  },
  {
    "id": "debridement",
    "group": "cuff",
    "title": "После дебридмента · гладкий остаточный дефект",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-11.jpeg",
        "caption": "Корональная PD · гладкий широкий и неглубокий дефект суставной поверхности после дебридмента.",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.11 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "debridement",
    "sign": "Оценить гладкость и глубину дефекта, сравнить с тем, что было сделано по протоколу операции.",
    "trap": "После удаления повреждённых волокон остаточная выемка ожидаема; не равна новому разрыву.",
    "description": "По суставной поверхности надостного сухожилия гладкое неглубокое истончение в зоне дебридмента, без сквозного дефекта.",
    "conclusion": "Ожидаемые изменения после дебридмента надостного сухожилия.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9"
  },
  {
    "id": "retear",
    "group": "cuff",
    "title": "Повторный разрыв · жидкость и ретракция",
    "frames": [
      {
        "src": "shoulder-followup-mri/post-18.jpg",
        "caption": "Корональная PD FS · жидкость в сквозном дефекте, ретрагированная культя и анкеры.",
        "source": "Sahu и соавт., 2023 · рис. 18 · CC BY-NC-ND 4.0 · исходная композиция без редактирования",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      },
      {
        "src": "shoulder-stage9/chapter-13.jpeg",
        "caption": "Корональная PD FS · дефект с жидкостью и ретракцией надостного.",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.13 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      },
      {
        "src": "shoulder381/retear-two-planes.jpg",
        "caption": "A — корональная, B — сагиттальная PD FS. Дефект, обнажённая площадка фиксации, культя у гленоида.",
        "source": "Sahu и соавт., 2023 · рис. 7 · CC BY-NC-ND 4.0 · исходная композиция без редактирования",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/",
        "method": "МРТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "retear",
    "sign": "Дефект с жидкостью, отсутствие мостика волокон, ретракция. Указать место: кость–сухожилие или медиальнее фиксации, число вовлечённых сухожилий.",
    "trap": "Не путать остаточный невосстановленный участок с новым дефектом; сравнить с операцией.",
    "description": "Повторный полнослойный разрыв надостного сухожилия шириной 24 мм, культя ретрагирована до гленоида. Анкеры остаются в большом бугорке.",
    "conclusion": "Повторный полнослойный разрыв надостного сухожилия.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/"
  },
  {
    "id": "scar",
    "group": "cuff",
    "title": "Рубец в зоне повторного разрыва",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-14.jpeg",
        "caption": "Корональная T2 · рубцовая ткань заполняет щель (стрелка), мышечно-сухожильный переход смещён медиально (наконечники).",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.14 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "scar",
    "sign": "Искать утрату нормальной структуры и медиальное смещение мышечно-сухожильного перехода даже без яркой жидкости в щели.",
    "trap": "Рубцовая ткань может имитировать непрерывность сухожилия. Проверить соседние срезы и динамику.",
    "description": "В зоне прежнего прикрепления неоднородная ткань промежуточного сигнала без убедительного непрерывного волокнистого пучка. Мышечно-сухожильный переход смещён медиально.",
    "conclusion": "Признаки несостоятельности шва с рубцовой тканью в области дефекта.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9"
  },
  {
    "id": "arthro-cleft",
    "group": "cuff",
    "title": "Артрография · небольшая щель не равна несостоятельности",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-12.jpeg",
        "caption": "Сагиттальная T1 · прямая МР-артрография: тонкая вертикальная щель в зоне шва.",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.12 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МР-артрография"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "arthro-cleft",
    "sign": "Оценить реальную волокнистую непрерывность, площадь дефекта и ретракцию, а не только выход контраста.",
    "trap": "Шов не всегда герметичен; попадание контраста в сумку отдельно не доказывает повторный разрыв.",
    "description": "В области шва тонкая линейная щель контрастного сигнала без выраженной ретракции. Основные сухожильные волокна прослеживаются.",
    "conclusion": "Послеоперационная щель; убедительных признаков крупного повторного разрыва нет.",
    "visibility": "Прямая МР-артрография · не нативное исследование",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9"
  },
  {
    "id": "arthro-retear",
    "group": "cuff",
    "title": "Артрография · подтверждённый сквозной дефект",
    "frames": [
      {
        "src": "shoulder-stage9/chapter2026-1.jpeg",
        "caption": "Корональная T1 · прямая МР-артрография: сквозной повторный разрыв задних отделов сухожилия (чёрная стрелка), неметаллический анкер (белая стрелка).",
        "source": "Alaia, Schäffeler, 2026 · рис. 9.1 · CC BY-NC-ND 4.0 · исходная иллюстрация",
        "url": "https://link.springer.com/chapter/10.1007/978-3-032-17040-8_9",
        "method": "МР-артрография"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "arthro-retear",
    "sign": "Искать действительное прерывание сухожильных волокон и размер дефекта, а не только распространение контраста.",
    "trap": "Учитывать сроки и хирургический протокол. Изолированная тонкая щель после шва не всегда означает несостоятельность.",
    "description": "В восстановленном надостном сухожилии в задних отделах определяется сквозной дефект, содержащий контраст. Анкер в большом бугорке.",
    "conclusion": "МР-артрографические признаки повторного полнослойного разрыва.",
    "visibility": "Прямая МР-артрография · не нативное исследование",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-032-17040-8_9"
  },
  {
    "id": "muscle",
    "group": "cuff",
    "title": "Повторный разрыв · мышцы и жировая инфильтрация",
    "frames": [
      {
        "src": "shoulder381/retear-muscles.jpg",
        "caption": "A корональная, B аксиальная PD FS, C косая сагиттальная T1. Дефект, анкеры, атрофия и жировая инфильтрация.",
        "source": "Sahu и соавт., 2023 · рис. 22 · CC BY-NC-ND 4.0 · исходная композиция без редактирования",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/",
        "method": "МРТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146201,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/56107f98f39ede47a47b876297dfa80d6a5847da9ad4f7ffa8616d0044a5ffa5.jpg",
        "caption": "T1 · Сагиттальный · срез 69",
        "series": "657-contraste_",
        "frame": 69,
        "structure": 146202,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "muscle",
    "sign": "На сагиттальной T1 оценить отдельно надостную, подостную, подлопаточную и малую круглую: объём и жировую инфильтрацию (Goutallier).",
    "trap": "Мышечный отёк и жировая атрофия не взаимозаменяемы; не выставлять Goutallier по PD FS.",
    "description": "Повторный разрыв манжеты. Умеренная атрофия надостной и подостной мышц с жировой инфильтрацией, преобладающей в надостной.",
    "conclusion": "Повторный разрыв с хроническими изменениями мышц.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/"
  },
  {
    "id": "artifact",
    "group": "complications",
    "title": "Анкеры · артефакт, PD FS против STIR",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-10.jpeg",
        "caption": "Слева корональная PD FS с неоднородным подавлением жира; справа STIR того же исследования.",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.10 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МРТ"
      },
      {
        "src": "shoulder-followup-mri/post-3.jpg",
        "caption": "Корональная PD FS · артефакт от анкера и сохранённое сухожилие.",
        "source": "Sahu и соавт., 2023 · рис. 3 · CC BY-NC-ND 4.0 · исходная композиция без редактирования",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/",
        "method": "МРТ",
        "normal": {
          "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
          "caption": "PD-SPIR · Фронтальный · срез 97",
          "series": "658-contraste_dp",
          "frame": 97,
          "structure": 9316,
          "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
        }
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "artifact",
    "sign": "Проверить позицию якорей и непрерывность волокон за пределами артефакта. STIR может дать более равномерное подавление жира.",
    "trap": "Отсутствие сигнала из-за металла не доказывает разрыв или миграцию. При выраженном артефакте — рентген/КТ и УЗИ по вопросу.",
    "description": "В большом бугорке анкеры с локальным артефактом; зона прикрепления частично не оценивается. В доступных отделах волокна непрерывны.",
    "conclusion": "Послеоперационные изменения; оценка зоны фиксации ограничена артефактом.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9"
  },
  {
    "id": "slap-intact",
    "group": "labrum",
    "title": "После шва верхней губы · ожидаемая картина",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-15.jpeg",
        "caption": "Корональная T1 · прямая МР-артрография, небольшая гладкая щель под верхней губой. Шов интактный при контрольной артроскопии.",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.15 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МР-артрография"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 146303,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "slap-intact",
    "sign": "Верхняя губа и якорь длинной головки бицепса: форма, прикрепление, небольшой гладкий зазор.",
    "trap": "Небольшая гладкая щель допустима после шва; не диагностировать рецидив по одному сигналу. SLAP — поражение верхней губы спереди назад.",
    "description": "Верхняя губа после фиксации прослеживается у гленоида; небольшая гладкая щель под её краем без полного отрыва.",
    "conclusion": "Ожидаемые изменения после пластики верхней губы.",
    "visibility": "Прямая МР-артрография · контрольный интактный шов",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9"
  },
  {
    "id": "slap-retear",
    "group": "labrum",
    "title": "Повторный разрыв верхней губы (SLAP)",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-16.jpeg",
        "caption": "Корональная T1 FS · прямая МР-артрография: контраст неправильно подсекает всю толщину губы (стрелка).",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.16 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МР-артрография"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 146303,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "slap-retear",
    "sign": "Неровная щель под всей губой, отделение/смещение, паралабральная киста; уточнить операцию и клинику.",
    "trap": "Нативная МРТ 1,5 Т ограничена рубцами и низким контрастом; при необходимости прямая артрография после согласования.",
    "description": "Верхняя губа неравномерно отделена от края гленоида, контраст подсекает её на всю толщину.",
    "conclusion": "МР-артрографические признаки повторного повреждения верхней губы.",
    "visibility": "Прямая МР-артрография · не нативная МРТ",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
    "comparison": "slap-intact"
  },
  {
    "id": "bankart-intact",
    "group": "labrum",
    "title": "После Bankart · восстановленная передненижняя губа",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-17.jpeg",
        "caption": "Аксиальная T1 FS · прямая МР-артрография: округлая восстановленная передненижняя губа, контраст не подсекает её.",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.17 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МР-артрография"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 19",
        "series": "656-contraste_dp",
        "frame": 19,
        "structure": 146301,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "bankart-intact",
    "sign": "Оценить восстановленную губу вдоль передненижнего края гленоида, капсулу и плечелопаточные связки.",
    "trap": "После шва губа может быть округлой, со сниженной чёткостью, не обязательно треугольная.",
    "description": "Передненижняя губа прилежит к краю гленоида, без убедительной контрастной щели под основанием.",
    "conclusion": "Ожидаемая картина после пластики Bankart.",
    "visibility": "Прямая МР-артрография · интактная пластика",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9"
  },
  {
    "id": "bankart-retear",
    "group": "labrum",
    "title": "Несостоятельность Bankart",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-18.jpeg",
        "caption": "Аксиальная T1 · прямая МР-артрография: передненижняя губа отсутствует, утрачено краевое возвышение; артефакт от прежней фиксации.",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.18 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МР-артрография"
      },
      {
        "src": "shoulder-stage9/chapter-19.jpeg",
        "caption": "Другой случай · косая корональная T1 FS в положении отведения и наружной ротации (ABER), повторный разрыв передненижней губы.",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.19 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МР-артрография"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 19",
        "series": "656-contraste_dp",
        "frame": 19,
        "structure": 146301,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "bankart-retear",
    "sign": "Нарушение прикрепления/отсутствие губы, дефект капсульно-лабрального комплекса и костного края.",
    "trap": "ABER — специальная укладка, не обязательная для стандартной 1,5 Т. При костном дефиците предпочтительна КТ.",
    "description": "Передненижняя губа не прослеживается как фиксированная структура вдоль края гленоида, имеется дефект капсульно-лабрального комплекса.",
    "conclusion": "Признаки несостоятельности пластики Bankart.",
    "visibility": "Прямая МР-артрография · специальная укладка отдельно",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
    "comparison": "bankart-intact",
    "comparisonFrame": 0
  },
  {
    "id": "tenodesis",
    "group": "biceps",
    "title": "Тенодез длинной головки · ожидаемая картина",
    "frames": [
      {
        "src": "shoulder-followup-mri/post-23.jpg",
        "caption": "A корональная T1; B сагиттальная T1. Стрелки — фиксаторы в дистальной борозде и сухожилие у места фиксации.",
        "source": "Sahu и соавт., 2023 · рис. 23 · CC BY-NC-ND 4.0 · исходная композиция без редактирования",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/",
        "method": "МРТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/d7b4faf13640d29e4b7c8269f76fc4959f758e0c1181935858e3060534637cff.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 16",
        "series": "656-contraste_dp",
        "frame": 16,
        "structure": 9344,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/caf052264a882ddf3e57afe30c42e61f2f2bbcc8a1a2f2d6f413cbba903b772c.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 58",
        "series": "657-contraste_dp",
        "frame": 58,
        "structure": 9344,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/c06e912653f44035f1b0256aa67b50b270b0eac3a69e0714f18d0064b6b1b4f9.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 94",
        "series": "658-contraste_dp",
        "frame": 94,
        "structure": 9344,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "tenodesis",
    "sign": "Проследить сухожилие до новой точки фиксации (над- или подгрудной уровень) по протоколу операции. Оценить положение фиксатора.",
    "trap": "Внутрисуставное сухожилие после переноса отсутствует ожидаемо; дистальная фиксация может быть вне поля обзора.",
    "description": "Внутрисуставная часть длинной головки не прослеживается после тенодеза. Сухожильные волокна видны до зоны фиксации в дистальном отделе межбугорковой борозды.",
    "conclusion": "Ожидаемые изменения после тенодеза длинной головки бицепса.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10668931/"
  },
  {
    "id": "tenotomy",
    "group": "biceps",
    "title": "Тенотомия · отсутствие внутрисуставной части",
    "frames": [],
    "normals": [
      {
        "src": "shoulder-mri-source/d7b4faf13640d29e4b7c8269f76fc4959f758e0c1181935858e3060534637cff.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 16",
        "series": "656-contraste_dp",
        "frame": 16,
        "structure": 9344,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/caf052264a882ddf3e57afe30c42e61f2f2bbcc8a1a2f2d6f413cbba903b772c.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 58",
        "series": "657-contraste_dp",
        "frame": 58,
        "structure": 9344,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/c06e912653f44035f1b0256aa67b50b270b0eac3a69e0714f18d0064b6b1b4f9.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 94",
        "series": "658-contraste_dp",
        "frame": 94,
        "structure": 9344,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "tenotomy",
    "sign": "После пересечения ожидаемы отсутствие внутрисуставного сегмента и дистальное смещение сухожилия; проверить протокол операции.",
    "trap": "Не путать с непреднамеренным разрывом или несостоятельностью тенодеза. Разграничение по операции и новой точке фиксации.",
    "description": "Внутрисуставная часть сухожилия длинной головки бицепса не прослеживается; остаток сухожилия смещён дистально, соответствует выполненной тенотомии.",
    "conclusion": "Картина после тенотомии длинной головки бицепса.",
    "visibility": "Нативная МРТ · ориентиры на 1,5 Т",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9"
  },
  {
    "id": "tenodesis-failure",
    "group": "biceps",
    "title": "Тенодез · миграция винта или потеря фиксации",
    "frames": [
      {
        "src": "shoulder-stage9/chapter-20.jpeg",
        "caption": "Косая сагиттальная T1 FS · прямая МР-артрография: смещённый интерференционный винт (стрелка).",
        "source": "Kassarjian, Rubin, 2021 · рис. 9.20 · CC BY 4.0 · исходная иллюстрация извлечена из PDF",
        "url": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9",
        "method": "МР-артрография"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/d7b4faf13640d29e4b7c8269f76fc4959f758e0c1181935858e3060534637cff.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 16",
        "series": "656-contraste_dp",
        "frame": 16,
        "structure": 9344,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/caf052264a882ddf3e57afe30c42e61f2f2bbcc8a1a2f2d6f413cbba903b772c.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 58",
        "series": "657-contraste_dp",
        "frame": 58,
        "structure": 9344,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "tenodesis-failure",
    "sign": "Оценить новую точку фиксации, смещение винта, дистальное смещение сухожилия, периимплантатные изменения.",
    "trap": "Незначительное выступание винта может быть ожидаемо; сравнить с исходным положением. Если место фиксации вне зоны — сообщить.",
    "description": "Интерференционный винт в зоне тенодеза смещён за исходные пределы костного канала. Сухожилие у зоны фиксации не прослеживается уверенно.",
    "conclusion": "Признаки осложнения фиксации после тенодеза; оценить целостность сухожилия.",
    "visibility": "Прямая МР-артрография · миграция винта",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-030-71281-5_9"
  },
  {
    "id": "latarjet",
    "group": "latarjet",
    "title": "Latarjet · положение и сращение блока",
    "frames": [
      {
        "src": "shoulder381/latarjet-3-6.jpg",
        "caption": "КТ: A–B — 3D-реконструкции гленоида; C–D — аксиальная КТ. Сравнение через 3 и 6 месяцев.",
        "source": "Wang и соавт., рис. 5 · CC BY 4.0",
        "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7670134/#os12781-fig-0005",
        "method": "КТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 19",
        "series": "656-contraste_dp",
        "frame": 19,
        "structure": 146301,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "latarjet",
    "sign": "Костный блок клювовидного отростка у передненижнего гленоида; оценить уровень, отношение к суставному краю, костный контакт, мостики и винты.",
    "trap": "КТ предпочтительна для сращения и резорбции; МРТ — мягкие ткани/хрящ, с ограничениями из-за металла.",
    "description": "Костный блок расположен у передненижнего отдела гленоида, не выступает за суставную поверхность. На КТ визуализируются костные мостики, фиксаторы без миграции.",
    "conclusion": "КТ-картина после Latarjet с признаками сращения костного блока.",
    "visibility": "КТ · не МРТ",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-032-17040-8_9"
  },
  {
    "id": "latarjet-failure",
    "group": "latarjet",
    "title": "Latarjet · несращение, остеолиз и фиксаторы",
    "frames": [
      {
        "src": "shoulder-stage9/chapter2026-4.jpeg",
        "caption": "Сагиттальная КТ: выраженный остеолиз блока (звёздочка), несращение (белая стрелка), два винта (чёрные стрелки).",
        "source": "Alaia, Schäffeler, 2026 · рис. 9.4 · CC BY-NC-ND 4.0 · исходная иллюстрация",
        "url": "https://link.springer.com/chapter/10.1007/978-3-032-17040-8_9",
        "method": "КТ"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/b6d5ed8f3ea27db561af816db27be04b12e27c8a85cacd5d8f8f87d951a39f05.jpg",
        "caption": "PD-SPIR · Аксиальный · срез 19",
        "series": "656-contraste_dp",
        "frame": 19,
        "structure": 146301,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "latarjet-failure",
    "sign": "Оценить положение блока (слишком медиально/латерально или высоко), костный контакт, остеолиз, миграцию/поломку винтов, суставной хрящ.",
    "trap": "Частичное ремоделирование не равнозначно несращению. Для костных осложнений предпочтительна КТ.",
    "description": "На КТ выраженная резорбция костного блока с сохраняющейся щелью на границе с гленоидом. Винты визуализируются.",
    "conclusion": "КТ-признаки остеолиза и несращения трансплантата после Latarjet.",
    "visibility": "КТ · не МРТ",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-032-17040-8_9"
  },
  {
    "id": "infection",
    "group": "complications",
    "title": "Подозрение на инфекцию после операции",
    "frames": [
      {
        "src": "shoulder-stage11/post-infection.jpg",
        "caption": "После артроскопии · контрастирующий выпот, синовиальное воспаление, остеомиелит головки и лопатки; две плоскости",
        "source": "Haddad и соавт., 2013 · рис. 3 · CC BY · исходная иллюстрация; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1007/s11751-013-0176-5",
        "method": "МРТ с контрастированием",
        "plane": ""
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 143201,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "infection",
    "sign": "Оценить выпот, синовиальную пролиферацию, коллекции с периферическим усилением, прилежащую кость, мышцы и свищ.",
    "trap": "Отёк и выпот возможны после операции. МРТ не подтверждает/исключает инфекцию; при подозрении срочная клиническая оценка и пункция, посевы по показаниям.",
    "description": "Выраженный выпот, утолщение синовии с усилением, периартикулярная коллекция с периферическим контрастированием и отёк прилежащих мягких тканей.",
    "conclusion": "Активные воспалительные изменения; срочно исключить инфекционное осложнение.",
    "visibility": "Послеоперационная МРТ с контрастированием · подтверждённая инфекция; не нативная серия",
    "reference": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5565492/"
  },
  {
    "id": "hardware",
    "group": "complications",
    "title": "Фиксатор · миграция, перианкерная киста",
    "frames": [
      {
        "src": "shoulder-stage11/anchor-cyst.jpg",
        "caption": "МРТ после шва манжеты: A — перианкерная жидкость степени 3 через 3 мес.; B — уменьшение до степени 1 через 6 мес. у того же пациента",
        "source": "Lee, Lee, 2020 · рис. 2 · CC BY 4.0 · исходная иллюстрация; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.3390/jcm9082545",
        "method": "МРТ",
        "plane": "",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      },
      {
        "src": "shoulder-stage11/anchor-reaction.jpg",
        "caption": "МРТ · три примера остеолиза у анкера (степени 0, 1, 2); крупной перианкерной кисты в этой серии не наблюдали",
        "source": "Vonhoegen и соавт., 2019 · рис. 2 · CC BY 4.0 · исходная иллюстрация; уменьшена до 1250 px; JPEG без улучшения сигнала",
        "url": "https://doi.org/10.1186/s13018-018-1049-x",
        "method": "МРТ",
        "plane": "",
        "licenseUrl": "https://creativecommons.org/licenses/by/4.0/"
      }
    ],
    "normals": [
      {
        "src": "shoulder-mri-source/87ead58258c1170f4c678af1b84f1dcc87f05a1764366f4bc5b5d10da94b2c56.jpg",
        "caption": "PD-SPIR · Фронтальный · срез 97",
        "series": "658-contraste_dp",
        "frame": 97,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      },
      {
        "src": "shoulder-mri-source/9ee325933bc6b346cf72f9cd942ba1a8401df6985b48a069890e22298a54c6bc.jpg",
        "caption": "PD-SPIR · Сагиттальный · срез 53",
        "series": "657-contraste_dp",
        "frame": 53,
        "structure": 9316,
        "source": "Исходный МР-атлас пользователя IMAIOS · напряжённость поля не указана"
      }
    ],
    "scheme": "hardware",
    "sign": "Оценить расположение анкеров, кортикальный канал, жидкость вокруг якоря, миграцию в сустав, хондральное повреждение.",
    "trap": "Небольшая перианкерная жидкость/реакция возможна; не путать со значимым остеолизом. КТ или рентген уточняют положение рентгеноконтрастного материала.",
    "description": "У анкера большого бугорка определяется расширенный жидкостный канал; фиксатор смещён относительно прежнего исследования.",
    "conclusion": "Подозрение на расшатывание фиксатора; уточнить положение и костный канал на КТ.",
    "visibility": "Послеоперационная МРТ · перианкерная жидкость и остеолиз; миграция анкера манжеты отдельным снимком не подтверждена",
    "reference": "https://link.springer.com/chapter/10.1007/978-3-032-17040-8_9"
  }
];
