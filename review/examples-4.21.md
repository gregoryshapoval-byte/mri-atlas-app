# MRIAtlas 4.21 · этап 7 · 20.12.2026

## Как открыть пример

На странице темы нажмите «Описание и заключение» или «Пример» в компактной панели. В окне сразу видны описание и вывод одного учебного случая. Если вариантов несколько, выберите случай из списка. Оба текста меняются вместе. Внутри ТБС и в навигаторе колена пример открывается в самом разделе.

Ввод текста, вставка, подтверждение и доступ к буферу обмена не нужны. В навигаторе колена удалён перенос учебных данных в черновик. В модуле первичного стадирования рака прямой кишки рабочие поля находятся в «Дополнительно». Калькуляторы и отдельные прежние инструменты внутри глав сохранены. Пример по теме может отличаться от снимка, сторона и размеры условны. При неполном тексте в старой карточке плеча, запястья или таза отдельно обозначены другие примеры раздела.

## Объём и ограничения проверки

- Из 263 HTML-страниц на 215 проверено открытие окна с выбором всех доступных примеров, включая 370 размещений 181 учебной пары в общей библиотеке. Одна пара может использоваться на нескольких страницах. Ещё на двух страницах ТБС проверены 12 и 16 встроенных вариантов. Остальные 46 страниц включают анатомию, модели, технические экраны, переходы и меню. В региональных меню и focus21 используются общие тематические группы.
- В навигаторе колена отдельно проверены все 132 варианта. В 113 случаях вместо полей с пропусками подготовлены связные тексты. В 19 оставлены исходные пары. Эти показатели нельзя складывать с количеством уникальных клинических сценариев.
- В 19 областях проверены все 46 групп, 152 кадра, переход «Прицельно / Весь кадр» и восстановление увеличения после возврата на примере SIFK. Пройдены 256 ссылок из каталога, региональные страницы и вход в плечо. Повторно проверены ранее скрытые входы в ротаторной манжете и нейроонкологии. В ТБС проверен путь от поиска до примера эндометриоза седалищной вырезки, в ARCO — ссылки по стадиям и повторная загрузка снимков.
- В расчётах проверены 180 сочетаний PI-RADS, условия применимости VI-RADS, отдельные сценарии O-RADS MRI, границы cT3 и MRF, EMVI, лимфоузлы и согласованность классификаций свищей. Введена проверка противоречия между глубиной инвазии и выбранной cT. При несовместимых ответах по свищу помощник указывает причину и не выдаёт спорные степени St James и Garg.
- Это технический проход страниц и выборочные клинические проверки. Он не подтверждает каждую формулировку по исходным DICOM и не заменяет экспертную рецензию всех вложенных карточек. Снимки не изменялись. На физическом устройстве проверка не проводилась, подписанный APK не выпускался.

## Воспроизведение

Для подготовки и сверки использованы tools/prepare_runtime.py и tools/verify_current.py. Получены 20 909 ресурсов, версия 4.21, код 321. Рабочая копия для браузерных тестов после генерации метаданных побайтно совпала со штатно подготовленными ресурсами.

Браузерные проверки выполнены в Chromium 92 с адаптацией тестовой оболочки для современных API. Основная ширина 360 px, региональная проверка 320 px. Для 49 исходных пар дополнительно проверены окна шириной 320, 360, 393 и 852 px. После последних правок повторены затронутые маршруты. Скрипты для воспроизведения с актуальным Chromium и Playwright приведены ниже.

```sh
python3 tools/check_reports421.py
python3 tools/check_guides419.py
python3 tools/check_console_work.py
python3 tools/check_workflow421.py
python3 tests/console18-forms.py
node tests/examples-421.mjs
node tests/clinical-421.mjs
node tools/check_calculators419.mjs
node tests/finding-search.mjs
node tests/current345.mjs
node tests/navigator-regression.mjs
```

## Выборочные источники

- [ACR · PI-RADS v2.1](https://cs.acr.org/-/media/ACR/Files/RADS/PI-RADS/ACR-PIRADS-V21Final-Slides.pdf) и [O-RADS MRI](https://cs.acr.org/-/media/ACR/Files/RADS/O-RADS/O-RADS-MRI-Risk-Score-Assessment_2020_May-2024.pdf)
- [VI-RADS](https://pmc.ncbi.nlm.nih.gov/articles/PMC6690492/) и [EAU · диагностика рака простаты](https://uroweb.org/guidelines/prostate-cancer/chapter/diagnostic-evaluation)
- [ESGAR · первичное стадирование рака прямой кишки](https://link.springer.com/article/10.1007/s00330-025-12274-w) и [SMART · анальные свищи](https://www.wjgnet.com/1948-9366/full/v16/i10/3288.htm)
- [ESSR · МРТ колена](https://pmc.ncbi.nlm.nih.gov/articles/PMC11399221/) и [МРТ вариантов ramp-повреждения](https://pubmed.ncbi.nlm.nih.gov/31982971/)

## Результаты по страницам

Число в таблице отражает количество вариантов в проверенном окне или во встроенной паре ТБС. Прочерк означает отсутствие отдельного окна для этой страницы. Внутренние подборки, включая 132 случая в колене, учитываются отдельно.

| Страница | Доступ | Вариантов |
|---|---|---:|
| abdomen-ct.html | Без отдельного окна | — |
| abdomen-mri.html | Без отдельного окна | — |
| abdomen-pelvis-ct.html | Без отдельного окна | — |
| acl-postop.html | Окно примеров | 1 |
| adenomyosis.html | Окно примеров | 1 |
| adrenal-masses.html | Окно примеров | 1 |
| adrenals.html | Окно примеров | 1 |
| after-treatment.html | Окно примеров | 2 |
| ankle-impingement.html | Окно примеров | 5 |
| ankle-ligaments.html | Окно примеров | 5 |
| ankle-tendons.html | Окно примеров | 4 |
| atrophy.html | Окно примеров | 1 |
| biceps-elbow.html | Окно примеров | 1 |
| biceps-tendon.html | Окно примеров | 1 |
| biliary-mrcp.html | Окно примеров | 2 |
| bladder-urethra.html | Окно примеров | 2 |
| bone-cartilage.html | Окно примеров | 1 |
| bone-cysts.html | Окно примеров | 1 |
| bone-description.html | Окно примеров | 1 |
| bone-diffuse.html | Окно примеров | 2 |
| bone-edema.html | Окно примеров | 2 |
| bone-fractures.html | Окно примеров | 2 |
| bone-guide.html | Окно примеров | 3 |
| bone-infection.html | Окно примеров | 1 |
| bone-lesions.html | Окно примеров | 2 |
| bone-marrow.html | Окно примеров | 2 |
| bone-mimics.html | Окно примеров | 1 |
| bone-multiple.html | Окно примеров | 1 |
| bone-normal.html | Окно примеров | 1 |
| bone-patterns.html | Окно примеров | 1 |
| bone-primary.html | Окно примеров | 1 |
| bone-protocol.html | Без отдельного окна | — |
| bone-red.html | Окно примеров | 1 |
| bone-spread.html | Окно примеров | 1 |
| bone-ssr.html | Окно примеров | 1 |
| bone-subchondral.html | Окно примеров | 1 |
| bowel79.html | Окно примеров | 1 |
| brachial-plexus-mri.html | Без отдельного окна | — |
| brain-3d.html | Без отдельного окна | — |
| brain-clinical299.html | Окно примеров | 2 |
| brain-cortical330.html | Окно примеров | 2 |
| brain-cysts.html | Окно примеров | 1 |
| brain-infections.html | Окно примеров | 1 |
| brain-metastases-followup.html | Окно примеров | 1 |
| brain-metastases-module.html | Окно примеров | 1 |
| brain-metastases.html | Окно примеров | 1 |
| brain-midline329.html | Окно примеров | 3 |
| brain-mimics331.html | Окно примеров | 2 |
| brain-nav-anatomy.html | Окно примеров | 2 |
| brain-oncology-reference327.html | Окно примеров | 1 |
| brain-oncology247.html | Окно примеров | 6 |
| brain-trauma.html | Окно примеров | 1 |
| brain-tumor-cases.html | Окно примеров | 4 |
| brain-tumors.html | Окно примеров | 2 |
| brain-ventricular328.html | Окно примеров | 2 |
| brain.html | Без отдельного окна | — |
| breast-birads.html | Окно примеров | 3 |
| breast-bpe.html | Окно примеров | 1 |
| breast-implants.html | Окно примеров | 1 |
| breast-mimics.html | Окно примеров | 3 |
| breast-mri.html | Окно примеров | 3 |
| breast-postop.html | Окно примеров | 1 |
| breast-real.html | Окно примеров | 2 |
| breast-response.html | Окно примеров | 2 |
| breast-staging.html | Окно примеров | 1 |
| breast-station.html | Без отдельного окна | — |
| cartilage-legacy.html | Окно примеров | 2 |
| cartilage-model.html | Без отдельного окна | — |
| cartilage.html | Окно примеров | 2 |
| castellvi.html | Окно примеров | 1 |
| cerebral-arteries.html | Окно примеров | 1 |
| cervical-cancer.html | Окно примеров | 1 |
| chiari.html | Окно примеров | 1 |
| cns-lymphoma.html | Окно примеров | 1 |
| collateral-ligaments.html | Окно примеров | 1 |
| craniopharyngioma.html | Окно примеров | 1 |
| cruciate-ligaments.html | Окно примеров | 2 |
| csf-disorders.html | Окно примеров | 1 |
| cuff-model.html | Без отдельного окна | — |
| cuff-supraspinatus.html | Окно примеров | 3 |
| cuff.html | Окно примеров | 3 |
| demyelination.html | Окно примеров | 1 |
| diffuse-gliomas.html | Окно примеров | 1 |
| diffuse-liver.html | Окно примеров | 1 |
| disc-nerve.html | Окно примеров | 1 |
| dural-av-fistula.html | Окно примеров | 2 |
| elbow-arthritis.html | Окно примеров | 1 |
| elbow-clinical.html | Окно примеров | 3 |
| elbow-mri.html | Без отдельного окна | — |
| elbow-nerves.html | Окно примеров | 2 |
| endolymphatic-sac-tumor.html | Окно примеров | 1 |
| endometrial-cancer.html | Окно примеров | 1 |
| endometriosis.html | Окно примеров | 2 |
| ependymal.html | Окно примеров | 1 |
| epilepsy.html | Окно примеров | 2 |
| face-neck-mri.html | Без отдельного окна | — |
| facial-nerve-temporal.html | Окно примеров | 1 |
| female-pelvis-clinical.html | Окно примеров | 6 |
| female-pelvis-mri.html | Без отдельного окна | — |
| female-pelvis-navigator.html | Окно примеров | 6 |
| female-post-treatment.html | Окно примеров | 1 |
| fibroids-model.html | Окно примеров | 2 |
| fibroids.html | Окно примеров | 2 |
| focus21.html | Общие группы | — |
| foot-arthritis.html | Окно примеров | 1 |
| foot-mri.html | Без отдельного окна | — |
| foot-nerves.html | Окно примеров | 2 |
| foot-stress.html | Окно примеров | 1 |
| glioblastoma.html | Окно примеров | 1 |
| glioma-followup.html | Окно примеров | 1 |
| glioneuronal.html | Окно примеров | 1 |
| hand-mri.html | Без отдельного окна | — |
| head-ct.html | Без отдельного окна | — |
| heel-pain.html | Окно примеров | 5 |
| hemangioblastoma.html | Окно примеров | 1 |
| hip-arthritis.html | Окно примеров | 1 |
| hip-findings.html | Внутри темы | 16 |
| hip-impingement.html | Окно примеров | 1 |
| hip-mri.html | Без отдельного окна | — |
| hip-nerves.html | Окно примеров | 2 |
| hip-soft.html | Внутри темы | 12 |
| hip-stress.html | Окно примеров | 1 |
| hip-tendons.html | Окно примеров | 2 |
| index.html | Без отдельного окна | — |
| inflammatory-arthritis.html | Окно примеров | 1 |
| kidneys.html | Окно примеров | 2 |
| knee-3d.html | Без отдельного окна | — |
| knee-arthritis.html | Окно примеров | 1 |
| knee-bursae.html | Окно примеров | 1 |
| knee-model.html | Без отдельного окна | — |
| knee-mri.html | Без отдельного окна | — |
| knee-navigator.html | Окно примеров | 11 |
| knee-nerves.html | Окно примеров | 1 |
| knee-sif.html | Окно примеров | 1 |
| knee-tissues.html | Окно примеров | 1 |
| knee.html | Окно примеров | 3 |
| ligaments-model.html | Без отдельного окна | — |
| ligaments.html | Окно примеров | 3 |
| liver-lesions.html | Окно примеров | 2 |
| liver.html | Окно примеров | 3 |
| lower-limb-mri.html | Без отдельного окна | — |
| male-pelvis-mri.html | Без отдельного окна | — |
| male-pelvis-navigator.html | Окно примеров | 6 |
| male-urethra.html | Окно примеров | 1 |
| meningioma.html | Окно примеров | 1 |
| middle-ear-cholesteatoma.html | Окно примеров | 1 |
| morton-neuroma.html | Окно примеров | 1 |
| moyamoya306.html | Окно примеров | 1 |
| mullerian-anomalies.html | Окно примеров | 1 |
| multiple-sclerosis.html | Окно примеров | 1 |
| neck-nodes.html | Окно примеров | 2 |
| neck-spaces.html | Окно примеров | 3 |
| neuro-glossary299.html | Без отдельного окна | — |
| neurocytoma.html | Окно примеров | 1 |
| neurofibromatosis.html | Окно примеров | 1 |
| nvc310.html | Окно примеров | 1 |
| optic-pathway.html | Окно примеров | 1 |
| orads-mri.html | Окно примеров | 1 |
| orbit-apex.html | Окно примеров | 2 |
| orbit-globe.html | Окно примеров | 1 |
| orbit-inflammation.html | Окно примеров | 2 |
| orbit-lacrimal.html | Окно примеров | 1 |
| orbit-muscles.html | Окно примеров | 1 |
| orbit-navigator.html | Окно примеров | 3 |
| orbit-protocol.html | Без отдельного окна | — |
| orbit-tumors.html | Окно примеров | 1 |
| orbit-vascular.html | Окно примеров | 1 |
| orbits-anatomy.html | Без отдельного окна | — |
| orbits-optic.html | Окно примеров | 3 |
| osteonecrosis.html | Окно примеров | 2 |
| pacns306.html | Окно примеров | 1 |
| pancreas.html | Окно примеров | 2 |
| pancreatic-cysts.html | Окно примеров | 1 |
| pancreatic-solid.html | Окно примеров | 1 |
| patella-atlas.html | Окно примеров | 1 |
| patellofemoral-model.html | Без отдельного окна | — |
| patellofemoral.html | Окно примеров | 1 |
| pelvic-prolapse.html | Окно примеров | 1 |
| pelvis-stress.html | Окно примеров | 1 |
| perianal-cases.html | Окно примеров | 2 |
| perianal-mri.html | Окно примеров | 2 |
| peritoneum-spaces.html | Окно примеров | 1 |
| pilocytic.html | Окно примеров | 1 |
| pilonidal-sinus.html | Окно примеров | 1 |
| presacral-masses.html | Окно примеров | 1 |
| prostate-adt.html | Окно примеров | 1 |
| prostate-cancer.html | Окно примеров | 2 |
| prostate-comparisons.html | Окно примеров | 2 |
| prostate-recurrence.html | Окно примеров | 1 |
| prostate-station.html | Без отдельного окна | — |
| rcvs306.html | Окно примеров | 1 |
| rectal-cancer.html | Окно примеров | 2 |
| rectal-post-treatment.html | Окно примеров | 1 |
| region.html | Общие группы | — |
| renal-bosniak.html | Окно примеров | 1 |
| retroperitoneum.html | Окно примеров | 1 |
| sacroiliitis.html | Окно примеров | 1 |
| salivary-glands.html | Окно примеров | 1 |
| schizas.html | Окно примеров | 1 |
| sellar.html | Окно примеров | 2 |
| sequence-tuning.html | Без отдельного окна | — |
| shoulder-ac-joint.html | Окно примеров | 1 |
| shoulder-arthritis.html | Окно примеров | 1 |
| shoulder-capsulitis.html | Окно примеров | 1 |
| shoulder-hill-sachs.html | Окно примеров | 1 |
| shoulder-instability.html | Окно примеров | 1 |
| shoulder-labrum-model.html | Без отдельного окна | — |
| shoulder-labrum.html | Окно примеров | 2 |
| shoulder-mri.html | Без отдельного окна | — |
| shoulder-navigator.html | Окно примеров | 5 |
| shoulder-nerves.html | Окно примеров | 1 |
| shoulder-postop.html | Окно примеров | 1 |
| shoulder-stage7.html | Окно примеров | 2 |
| shoulder-stage8.html | Окно примеров | 1 |
| shoulder-stage9.html | Окно примеров | 1 |
| shoulder-visibility.html | Без отдельного окна | — |
| shoulder.html | Без отдельного окна | — |
| small-vessel.html | Окно примеров | 1 |
| soft-tissue-tumors.html | Окно примеров | 3 |
| spinal-cord.html | Окно примеров | 2 |
| spinal-infection.html | Окно примеров | 2 |
| spine-guide.html | Окно примеров | 6 |
| spine-mri.html | Без отдельного окна | — |
| spine-stress.html | Окно примеров | 1 |
| spleen.html | Окно примеров | 1 |
| stress-fractures.html | Окно примеров | 2 |
| stroke.html | Окно примеров | 1 |
| talar-olt.html | Окно примеров | 5 |
| temporal-bone-ciss.html | Без отдельного окна | — |
| temporal-bone-conflicts.html | Окно примеров | 1 |
| temporal-bone-ct.html | Без отдельного окна | — |
| temporal-bone-fiesta.html | Без отдельного окна | — |
| temporal-bone-index.html | Без отдельного окна | — |
| temporal-bone-infection.html | Окно примеров | 1 |
| temporal-bone-t1.html | Без отдельного окна | — |
| temporal-bone.html | Окно примеров | 1 |
| testis-benign.html | Окно примеров | 1 |
| tethered-cord.html | Окно примеров | 1 |
| toxic-hypoxic.html | Окно примеров | 1 |
| tunnel-neuropathies.html | Окно примеров | 6 |
| upper-limb-mri.html | Без отдельного окна | — |
| vascular-malformations.html | Окно примеров | 1 |
| vascular-mimics306.html | Окно примеров | 2 |
| venous-aneurysm-sah.html | Окно примеров | 1 |
| vestibular.html | Окно примеров | 1 |
| virads.html | Окно примеров | 1 |
| wrist-arthritis-atlas.html | Окно примеров | 1 |
| wrist-arthritis.html | Окно примеров | 1 |
| wrist-bone-atlas.html | Окно примеров | 2 |
| wrist-cartilage-atlas.html | Окно примеров | 1 |
| wrist-clinical.html | Окно примеров | 5 |
| wrist-druj.html | Окно примеров | 2 |
| wrist-instability.html | Окно примеров | 2 |
| wrist-interosseous.html | Окно примеров | 2 |
| wrist-ligament-injuries.html | Без отдельного окна | — |
| wrist-mass-atlas.html | Окно примеров | 1 |
| wrist-mri.html | Без отдельного окна | — |
| wrist-navigator.html | Окно примеров | 5 |
| wrist-nerve-atlas.html | Окно примеров | 1 |
| wrist-nerves.html | Окно примеров | 1 |
| wrist-tendon-atlas.html | Окно примеров | 1 |
| wrist-tfcc-normal.html | Без отдельного окна | — |
| wrist.html | Окно примеров | 1 |
