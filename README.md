# StundenBuch – учёт рабочих часов

Простое приложение для учёта рабочего времени в Германии (ArbZG, MiLoG).
Языки: Deutsch, Русский, Українська, English.

## Что в репозитории

| Папка | Что это |
|---|---|
| `web/` | Само приложение (одна страница `index.html`) |
| `android/` | Android-оболочка: показывает `web/` внутри приложения |
| `.github/workflows/build.yml` | Автосборка APK на GitHub при каждом изменении |

## Как получить APK

1. Загрузите все файлы в репозиторий (ветка `main`).
2. Откройте вкладку **Actions** — сборка запустится сама (около 5 минут).
3. Когда появится зелёная галочка ✓, откройте справа **Releases** → последняя версия → файл `StundenBuch-1.0.X.apk`.
4. Скачайте его на телефон и откройте. Android спросит разрешение «Установка из неизвестных источников» — разрешите для браузера или «Файлов».

**Обновление:** просто установите новую APK поверх старой. Данные сохраняются (подпись всегда одна и та же).

## Веб-версия (по ссылке, без установки)

Один раз: **Settings → Pages → Source: GitHub Actions**. После следующей сборки приложение будет доступно по адресу
`https://ВАШ-ЛОГИН.github.io/ИМЯ-РЕПОЗИТОРИЯ/`. На телефоне: меню браузера → «Добавить на главный экран».

## Важно

- Данные хранятся **только на устройстве**. Регулярно копируйте бэкап: вкладка «Команда» → «Копировать бэкап».
- Экспорт Excel в приложении открывает меню «Поделиться» (сохранить в Файлы, отправить в WhatsApp, Telegram, на почту).
- Ключ подписи `android/app/stundenbuch-test.keystore` — **тестовый**. Для Google Play нужно создать свой ключ и хранить пароль в GitHub Secrets. Держите репозиторий приватным.

## Tutorial credits

Russian narration was rendered with the Ksenia voice from [Silero Models](https://github.com/snakers4/silero-models), using the v5.5 Russian synthesis model ([model license](https://github.com/snakers4/silero-models/blob/master/LICENSE)). The model is not bundled. The instrumental background was composed for these videos.
