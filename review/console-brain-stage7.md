# Работа у консоли · головной мозг · этапы 7.1–7.3

13 декабря 2026. Исходная версия dab927a. Пройден интерфейс 41 страницы с 609 карточками. В них 1373 позиции из 873 файлов. Повторный показ кадра в отдельном разборе, сравнении и галерее не означает нового пациента. Дуральная фистула и анатомические серии учитываются отдельно.

## Что стало доступно

Девять входов по находке и диагнозу над полным каталогом. Это учебные примеры, а не ранжирование причин по вероятности. Например, «Желудочки ↑» открывает стеноз водопровода, «НТГ и атрофия» — пример DESH и сравнение с ex vacuo. «Белое вещество» ведёт к Fazekas, демиелинизация доступна отдельно через поиск. Сохранены родные селекторы, критерии, источники и дополнительные схемы. Справочная классификация Zabramski перенесена за основной снимок, чтобы два разных примера не конкурировали на первом экране.

При смене кадра обновляется раскрываемая подсказка. В девяти сценариях использованы прицельные формулировки. В остальном каталоге берутся подписи и ограничения из материала, часть отличий общая для группы. Для сравнения сохранены профильные подборки. Там, где их нет, второй кадр можно выбрать вручную. Выбор из каталога не означает клинической эквивалентности изображений.

195 карточек имеют собственную пару описания и заключения. Ещё 115 показывают разбор всей серии с адресным переходом. Проверены 159 соответствий по источнику, файлу и границам фрагмента, исключены неоднозначные пары. При изменении исходных серий перепроверить brain-linked-studies.js. В 299 карточках нет отдельного заключения. Вместо него показаны ограничения. Копируется только незаполненный шаблон. Список карточек ниже.

## Контрольные сценарии

Верхняя граница области изображения по вертикали в CSS-пикселях. Исходные адреса страниц сопоставлены с новыми быстрыми маршрутами. Для атрофии раньше открывалась шкала MTA, теперь выбран разбор ликворных пространств. Действия до правок оценены по структуре меню до входа на страницу, дополнительные выборы серий и прокрутка не включены. После правок измерен путь от меню области до выбранного кадра. Время постановки диагноза не измерялось.

| Задача | Переходы | 320 × 640 | 393 × 820 | 852 × 393 |
|---|---|---|---|---|
| Киари | 2 → 1 | 628 → 438 | 597 → 438 | 527 → 87 |
| Расширение желудочков | 2 → 1 | 865 → 385 | 801 → 348 | 686 → 71 |
| Атрофия и НТГ | 2 → 1 | 816 → 385 | 737 → 364 | 651 → 71 |
| Кавернома, T2 | 2 → 1 | 1011 → 364 | 927 → 348 | 825 → 71 |
| Ограничение диффузии, DWI | 2 → 1 | 880 → 364 | 825 → 364 | 730 → 71 |
| Контакт и компрессия V нерва | 2 → 1 | 705 → 437 | 634 → 437 | 554 → 80 |
| Глиобластома | ≥ 2 → 1 | 820 → 407 | 717 → 407 | 595 → 71 |
| Очаги белого вещества | 2 → 1 | 701 → 364 | 684 → 348 | 622 → 71 |
| Эффект лечения и прогрессирование | ≥ 2 → 1 | 873 → 364 | 792 → 364 | 703 → 71 |

## Проверки и границы

- tests/brain-console.py прошёл селекторы и загрузку всех 1373 позиций в Chromium на ширине 320. При отсутствии снимков старый блок убирается. Контактные листы просмотрены, геометрия заданных фрагментов в пределах файлов. Полноразмерная врачебная проверка стороны, подписей, последовательности, соответствия разбору и индивидуального масштаба остаётся открытой для всех строк таблицы. В частности, мелкие многопанельные рисунки и тёмные карты требуют проверки на устройстве.
- tests/brain-scenarios.py проверил поиск, девять маршрутов на трёх размерах, видимость изображения, сравнение и возврат, открытие описания и заключения и содержимое шаблона через тестовую замену буфера обмена. Проверен возврат с нормы на ИКД при водораздельном инфаркте. На небольших экранах часть подсказки раскрывается нажатием.
- tests/brain-anatomy.py декодировал 353 среза 3D T1, 144 кадра других серий, восемь сосудистых ракурсов и 984 КТ-среза. На аксиальных кадрах 65 и 96 с переходом к V нерву, а также на стартовой КТ проверялась смена подписей, точек и отключения меток. На 65-м кадре число цветных отсчётов при отключении подписей осталось 33438, без меток — 0. Это проверка рендеринга. Полная сверка анатомических границ и интерактивной 3D-модели артерий не выполнена.
- tests/brain-routing.py проверил противоречивый выбор без сворачивания, закрытие фильтров при трёх условиях с результатами, повторное редактирование, восстановление после перезагрузки и сброс. Проверены ручная пара, переход от DWI эпидермоидной кисты в серию, четыре панели внутричерепной дуральной фистулы с ДСА и возврат из спинальной ветки. У фистулы отдельный конструктор, на 320 × 640 часть снимка требует прокрутки.
- Все 13 модулей tests/navigator-regression.mjs прошли, включая 20 локализаций и 299 материалов навигатора. Проверка полного комплекта относительно APK 3.80 прошла, 20635 ресурсов. Физический Android и системное копирование не проверены. APK не собирался.

## Литература для прицельной сверки

[Киари и гипотензия](https://pmc.ncbi.nlm.nih.gov/articles/PMC7658881/) · [НТГ](https://pmc.ncbi.nlm.nih.gov/articles/PMC7905302/) · [Диффузия](https://pmc.ncbi.nlm.nih.gov/articles/PMC12963196/) · [Кавернозные мальформации](https://pmc.ncbi.nlm.nih.gov/articles/PMC12680281/) · [Нейроваскулярная компрессия](https://pmc.ncbi.nlm.nih.gov/articles/PMC13297357/) · [Дуральные фистулы](https://pmc.ncbi.nlm.nih.gov/articles/PMC8013238/) · [RANO 2.0](https://pmc.ncbi.nlm.nih.gov/articles/PMC10860967/)

## Реестр

«Без кадра» относится к пунктам селектора без собственного случая. Остальные три последние графы относятся к карточкам.

| Страница | Паттерны | Карточки | Позиции | Без кадра | Свой пример | Из серии | Нет заключения |
|---|---:|---:|---:|---:|---:|---:|---:|
| atrophy | 7 | 17 | 19 | 3 | 17 | 0 | 0 |
| csf-disorders | 8 | 16 | 20 | 0 | 10 | 0 | 6 |
| brain-cysts | 12 | 23 | 38 | 2 | 10 | 9 | 4 |
| chiari | 4 | 8 | 15 | 0 | 6 | 0 | 2 |
| **7.1 · Анатомия и ликвор** | 31 | 64 | 92 | 5 | 43 | 9 | 12 |
| stroke | 8 | 56 | 71 | 0 | 5 | 8 | 43 |
| small-vessel | 5 | 12 | 12 | 1 | 12 | 0 | 0 |
| vascular-malformations | 6 | 31 | 41 | 0 | 5 | 7 | 19 |
| venous-aneurysm-sah | 9 | 37 | 59 | 2 | 8 | 7 | 22 |
| vascular-mimics306 | 3 | 3 | 10 | 0 | 1 | 0 | 2 |
| nvc310 | 8 | 10 | 18 | 1 | 7 | 0 | 3 |
| rcvs306 | 2 | 2 | 4 | 0 | 1 | 0 | 1 |
| pacns306 | 2 | 2 | 6 | 0 | 1 | 0 | 1 |
| moyamoya306 | 1 | 1 | 6 | 0 | 0 | 0 | 1 |
| **7.2 · Сосуды и нервы** | 44 | 154 | 227 | 4 | 40 | 22 | 92 |
| glioblastoma | 4 | 6 | 24 | 0 | 6 | 0 | 0 |
| diffuse-gliomas | 4 | 5 | 16 | 0 | 0 | 0 | 5 |
| brain-metastases | 6 | 25 | 39 | 0 | 6 | 12 | 7 |
| brain-metastases-followup | 3 | 20 | 34 | 0 | 6 | 14 | 0 |
| glioma-followup | 6 | 10 | 45 | 0 | 10 | 0 | 0 |
| brain-tumor-cases | 13 | 50 | 167 | 0 | 0 | 5 | 45 |
| brain-mimics331 | 12 | 38 | 56 | 0 | 0 | 18 | 20 |
| brain-cortical330 | 7 | 11 | 47 | 0 | 0 | 2 | 9 |
| brain-midline329 | 14 | 25 | 66 | 0 | 0 | 7 | 18 |
| brain-ventricular328 | 5 | 10 | 34 | 0 | 0 | 2 | 8 |
| brain-oncology-reference327 | 11 | 12 | 42 | 1 | 0 | 0 | 12 |
| cns-lymphoma | 3 | 3 | 12 | 0 | 0 | 0 | 3 |
| craniopharyngioma | 3 | 5 | 19 | 0 | 0 | 0 | 5 |
| ependymal | 3 | 4 | 17 | 0 | 0 | 0 | 4 |
| glioneuronal | 7 | 11 | 47 | 1 | 0 | 0 | 11 |
| hemangioblastoma | 1 | 1 | 4 | 0 | 0 | 0 | 1 |
| meningioma | 9 | 9 | 11 | 0 | 0 | 0 | 9 |
| neurocytoma | 1 | 1 | 7 | 0 | 0 | 0 | 1 |
| pilocytic | 4 | 5 | 22 | 0 | 0 | 0 | 5 |
| sellar | 5 | 16 | 47 | 0 | 0 | 0 | 16 |
| vestibular | 2 | 2 | 8 | 1 | 0 | 0 | 2 |
| **7.3 · Онкология и имитаторы** | 123 | 269 | 764 | 3 | 28 | 60 | 181 |
| brain-clinical299 | 11 | 10 | 48 | 6 | 9 | 0 | 1 |
| brain-infections | 14 | 46 | 86 | 1 | 17 | 24 | 5 |
| brain-trauma | 12 | 17 | 45 | 2 | 10 | 0 | 7 |
| demyelination | 8 | 23 | 31 | 0 | 23 | 0 | 0 |
| epilepsy | 12 | 11 | 22 | 2 | 10 | 0 | 1 |
| neurofibromatosis | 7 | 7 | 27 | 1 | 7 | 0 | 0 |
| toxic-hypoxic | 14 | 8 | 31 | 7 | 8 | 0 | 0 |
| **7.3 · Другие патологии** | 78 | 122 | 290 | 19 | 84 | 24 | 14 |
| **Всего** | 276 | 609 | 1373 | 31 | 195 | 115 | 299 |

## Карточки без индивидуального учебного заключения

Идентификаторы case306 по страницам. Для этих карточек сохранены исходные подписи и доступен отдельный шаблон.

- **csf-disorders** — `evans`, `angle`, `vertex`, `sylvian`, `aqueduct0`, `desh-trufisp`.
- **brain-cysts** — `pineal`, `neuroglial`, `dermoid`, `pvs`.
- **chiari** — `chiari-measure-a`, `chiari-measure-b`.
- **stroke** — `oa-medulla-12552016`, `extra-0-0`, `extra-0-1`, `extra-1-0`, `extra-1-1`, `acute-0`, `acute-1`, `acute-2`, `acute-3`, `acute-4`, `extra-2-0`, `extra-2-1`, `early-0`, `early-1`, `early-2`, `early-3`, `early-4`, `extra-3-0`, `extra-3-1`, `late-0`, `late-1`, `late-2`, `late-3`, `late-4`, `extra-4-0`, `extra-4-1`, `chronic-0`, `chronic-1`, `chronic-2`, `chronic-3`, `chronic-4`, `avm-pre`, `avm-post`, `cav-flair`, `cav-gre`, `met-flair`, `met-gre`, `met-t1`, `ischemia-1`, `ischemia-3`, `exp34-subacute-infarct`, `ischemia-lu-fig1`, `subacute-infarct-cai-fig1`.
- **vascular-malformations** — `dva-gre`, `dva-cerebellum-0`, `dva-cerebellum-1`, `dva-ccm-00`, `dva-ccm-01`, `dva-ccm-10`, `dva-ccm-11`, `ccm4-00`, `ccm4-01`, `ccm4-10`, `ccm4-11`, `tel-dva-0`, `tel-dva-1`, `tel-dva-2`, `avm-native`, `avm-contrast`, `davf-0`, `davf-1`, `exp34-cortical-cavernoma`.
- **venous-aneurysm-sah** — `cvt-sah`, `direct-0`, `direct-1`, `delta-0`, `delta-1`, `deep-0`, `deep-1`, `deep-2`, `deep-3`, `granulation-1`, `pattern-4-0`, `pattern-4-1`, `pattern-5-0`, `pattern-5-1`, `pattern-6-0`, `pattern-6-1`, `pattern-7-0`, `pattern-8-0`, `pattern-8-1`, `pattern-12-0`, `pattern-12-1`, `sentinel`.
- **vascular-mimics306** — `rcvs10`, `rcvs14`.
- **nvc310** — `v-penetrating`, `vii-recon`, `vii-segments`.
- **rcvs306** — `rcvs9`.
- **pacns306** — `pacns5`.
- **moyamoya306** — `moya1`.
- **diffuse-gliomas** — `PMC10411771-f1`, `PMC10411771-f2`, `PMC10411771-f3`, `pediatric-dmg`, `pediatric-g34`.
- **brain-metastases** — `met-4-20`, `met-4-21`, `met-6-10`, `met-7-10`, `met-8-00`, `met-8-01`, `exp34-iv-met`.
- **brain-tumor-cases** — `meningioma-PMC3948902-Fig6`, `meningioma-PMC3948902-Fig9`, `meningioma-PMC3948902-Fig10`, `meningioma-PMC3948902-Fig11`, `meningioma-PMC3948902-Fig12`, `meningioma-PMC3948902-Fig14`, `meningioma-PMC3948902-Fig16`, `meningioma-PMC3948902-Fig20`, `diffuse-gliomas-PMC10411771-f1`, `diffuse-gliomas-PMC10411771-f2`, `diffuse-gliomas-PMC10411771-f3`, `sellar-pitnet-0`, `sellar-pitnet-1`, `sellar-pitnet-2`, `sellar-pitnet-3`, `vestibular-koos`, `cns-lymphoma-pcnsl`, `cns-lymphoma-pcnsl-atypical`, `ependymal-ep-supra`, `ependymal-ep-pfb`, `pilocytic-pa-cerebellum`, `hemangioblastoma-hb`, `glioneuronal-ganglio`, `glioneuronal-dnet`, `craniopharyngioma-acp`, `craniopharyngioma-pcp`, `craniopharyngioma-rathke`, `neurocytoma-cn`, `pilocytic-pa-solid`, `pilocytic-pa-midbrain`, `pilocytic-pa-optic`, `ependymal-subependymoma`, `sellar-knosp2`, `sellar-knosp3a`, `sellar-knosp3b`, `sellar-knosp4`, `brain-oncology247-pediatric-medullo`, `brain-oncology247-pediatric-medullo-spread`, `brain-oncology247-pediatric-atrt`, `diffuse-gliomas-pediatric-dmg`, `diffuse-gliomas-pediatric-g34`, `pilocytic-pediatric-pilocytic`, `ependymal-pediatric-ependymoma`, `glioneuronal-pediatric-ganglioglioma`, `brain-oncology247-pediatric-bifocal`.
- **brain-mimics331** — `demyelination--completion-tdl`, `brain-infections--toxo-solitary`, `stroke--exp34-subacute-infarct`, `venous-aneurysm-sah--pattern-4-0`, `venous-aneurysm-sah--pattern-4-1`, `venous-aneurysm-sah--pattern-7-0`, `stroke--extra-2-0`, `stroke--extra-2-1`, `stroke--early-0`, `stroke--early-1`, `stroke--early-2`, `stroke--early-3`, `stroke--early-4`, `vascular-malformations--avm-native`, `vascular-malformations--ccm2-1`, `vascular-malformations--ccm4-00`, `vascular-malformations--ccm4-01`, `vascular-malformations--ccm4-10`, `vascular-malformations--ccm4-11`, `vascular-malformations--exp34-cortical-cavernoma`.
- **brain-cortical330** — `glioneuronal--dnet`, `glioneuronal--exp34-mvnt`, `glioneuronal--exp34-mvnt-complete`, `glioneuronal--exp34-mvnt-atypical`, `glioneuronal--exp34-angiocentric-typical`, `glioneuronal--exp34-angiocentric-enhancing`, `glioneuronal--exp34-plnty`, `brain-cysts--pvs`, `vascular-malformations--exp34-cortical-cavernoma`.
- **brain-midline329** — `exp34-hypothalamic-glioma`, `sellar--exp34-pitnet-macro`, `sellar--exp34-pitnet-micro`, `craniopharyngioma--acp`, `craniopharyngioma--exp34-import-acp`, `craniopharyngioma--pcp`, `craniopharyngioma--exp34-pcp`, `sellar--exp34-hypophysitis-tissue`, `sellar--exp34-hypophysitis-pattern`, `sellar--exp34-stalk-sarcoid`, `sellar--exp34-stalk-met`, `brain-cysts--pineal`, `brain-oncology247--exp34-pptid`, `brain-oncology247--exp34-import-pineal-parenchymal`, `brain-oncology247--exp34-pineoblastoma`, `brain-oncology247--pediatric-bifocal`, `brain-cysts--dermoid`, `brain-oncology247--exp34-teratoma`.
- **brain-ventricular328** — `oa-chordoid-6913282`, `exp34-chordoid`, `exp34-import-sega`, `meningioma--exp34-iv-meningioma`, `brain-metastases--met-8-00`, `brain-metastases--met-8-01`, `brain-metastases--exp34-iv-met`, `glioneuronal--exp34-rgnt`.
- **brain-oncology-reference327** — `pediatric-medullo`, `pediatric-medullo-spread`, `pediatric-atrt`, `pediatric-bifocal`, `exp34-pineoblastoma`, `exp34-teratoma`, `exp34-pptid`, `exp34-import-plexus`, `exp34-import-pineal-parenchymal`, `exp34-import-sft`, `exp34-import-stem-glioma`, `exp34-import-pxa`.
- **cns-lymphoma** — `pcnsl`, `pcnsl-atypical`, `exp34-import-dural-lymphoma`.
- **craniopharyngioma** — `acp`, `pcp`, `rathke`, `exp34-pcp`, `exp34-import-acp`.
- **ependymal** — `ep-supra`, `ep-pfb`, `subependymoma`, `pediatric-ependymoma`.
- **glioneuronal** — `oa-rgnt-8369514`, `ganglio`, `dnet`, `pediatric-ganglioglioma`, `exp34-mvnt`, `exp34-mvnt-complete`, `exp34-mvnt-atypical`, `exp34-angiocentric-typical`, `exp34-angiocentric-enhancing`, `exp34-plnty`, `exp34-rgnt`.
- **hemangioblastoma** — `hb`.
- **meningioma** — `PMC3948902-Fig6`, `PMC3948902-Fig9`, `PMC3948902-Fig10`, `PMC3948902-Fig11`, `PMC3948902-Fig12`, `PMC3948902-Fig14`, `PMC3948902-Fig16`, `PMC3948902-Fig20`, `exp34-iv-meningioma`.
- **neurocytoma** — `cn`.
- **pilocytic** — `pa-cerebellum`, `pa-solid`, `pa-midbrain`, `pa-optic`, `pediatric-pilocytic`.
- **sellar** — `pitnet-0`, `pitnet-1`, `pitnet-2`, `pitnet-3`, `knosp2`, `knosp3a`, `knosp3b`, `knosp4`, `completion-apoplexy-acute`, `completion-apoplexy-subacute`, `exp34-pitnet-macro`, `exp34-pitnet-micro`, `exp34-hypophysitis-tissue`, `exp34-hypophysitis-pattern`, `exp34-stalk-sarcoid`, `exp34-stalk-met`.
- **vestibular** — `oa-vs-10669422`, `koos`.
- **brain-clinical299** — `nvc`.
- **brain-infections** — `toxo-solitary`, `gbm-gd`, `tdl-dwi`, `tdl-adc`, `tdl-gd`.
- **brain-trauma** — `contusion-growth312`, `contrecoup312`, `subdural-ct312`, `epidural-ct312`, `traumatic-swelling312`, `duret312`, `herniation-infarcts312`.
- **epilepsy** — `stage8-ganglio`.
