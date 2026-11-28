# MRIAtlas 3.79 / 279

Основа — [опубликованный APK 3.78](https://github.com/gregoryshapoval-byte/mri-atlas-app/releases/tag/atlas-3.78). Размер 620 224 421 байт. SHA‑256 `e11c623cee3eee04240dc3d2de10acfd100ca0ac20750a0477253dcbbfabfc2d`. Пакет `ru.grigory.shoulderatlas.restored`.

## Подготовка и сборка

```sh
python3 tools/prepare_runtime.py
node tests/current345.mjs
python3 tests/runtime-integrity345.py
python3 tools/restore_signing_key.py
APKSIGNER_JAR=/path/to/apksigner.jar bash build-apk.sh --prepared
```

Подготовка сверяет APK с закреплённым размером и SHA‑256, извлекает ресурсы и накладывает правки. Готовые ресурсы находятся в `build/runtime-assets/`. Для локального APK задайте `ATLAS_BASE_APK`. Сборка проверяет нативный код, Android-ресурсы, версию, сертификат и подписи v1/v2/v3.

## Следующая правка

Возьмите файл из `build/runtime-assets/` и сохраните изменения в `runtime-overrides/378/`. Зарегистрируйте путь в `overrides` или `additions` в `release-inputs/current.json`. Изменения поискового индекса описываются в `release-inputs/search-routes.json`. Для нового выпуска синхронизируйте версию в `app/build.gradle` и `release-inputs/current.json`.

[Состав базы и обновления](CURRENT-SNAPSHOT.md) · [Подпись](SIGNING.md) · [Публикация](GITHUB-UPLOAD.md)
