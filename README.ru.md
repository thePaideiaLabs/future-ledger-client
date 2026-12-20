[English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Español](README.es.md) | **Русский** | [العربية](README.ar.md)

# Future Ledger — Официальные клиенты для ПК и Android

Официальные клиенты Future Ledger для ПК и Android — платформа финансовой грамотности, интерактивных моделей и деревьев решений.

**Официальный сайт**: [https://futureledger.cn](https://futureledger.cn)

## Скачать (`v1.0.0`)

| Платформа | Файл | Размер | Примечания |
| --- | --- | --- | --- |
| Android | [`FutureLedger-1.0.0-Android.apk`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-Android.apk) | 2.0 MB | Подписанный APK (Android 9+ / API 28+) |
| Windows x64 | [`FutureLedger-1.0.0-Windows-x64.exe`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-Windows-x64.exe) | 74.9 MB | Установщик NSIS (без подписи) |
| macOS (Apple Silicon) | [`FutureLedger-1.0.0-macOS-arm64.dmg`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-macOS-arm64.dmg) | 91.6 MB | Apple Silicon M1–M4 (ad-hoc подпись) |
| macOS (Intel) | [`FutureLedger-1.0.0-macOS-x64.dmg`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-macOS-x64.dmg) | 98.6 MB | Intel x86_64 (ad-hoc подпись) |
| Linux x64 (AppImage) | [`future-ledger-1.0.0-Linux-x86_64.AppImage`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-x86_64.AppImage) | 102.2 MB | Портативный AppImage (chmod +x для запуска) |
| Linux x64 (deb) | [`future-ledger-1.0.0-Linux-amd64.deb`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-amd64.deb) | 71.0 MB | Пакет Debian / Ubuntu |
| Linux ARM64 (AppImage) | [`future-ledger-1.0.0-Linux-arm64.AppImage`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-arm64.AppImage) | 102.5 MB | Портативный AppImage (chmod +x для запуска) |
| Linux ARM64 (deb) | [`future-ledger-1.0.0-Linux-arm64.deb`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-arm64.deb) | 66.6 MB | Пакет Debian / Ubuntu |

**iOS и iPadOS**: откройте сайт в Safari, нажмите **Поделиться** и выберите **На экран «Домой»** для полноэкранного режима PWA.

## Инструкция по установке

### Android

Требуется Android 9 (API 28) или новее. Разрешите установку из неизвестных источников и откройте загруженный `.apk`.

### Windows

Установщик не подписан сертификатом, поэтому SmartScreen может показать предупреждение. Нажмите **Подробнее** → **Выполнить в любом случае**.

### macOS

Приложение имеет ad-hoc подпись без нотаризации Apple. При первом запуске **нажмите правой кнопкой мыши → Открыть → Открыть** или разрешите запуск в **Системные настройки → Конфиденциальность и безопасность → Подтвердить вход**.

### Linux

Запуск AppImage без установки:

```bash
chmod +x future-ledger-1.0.0-Linux-x86_64.AppImage
./future-ledger-1.0.0-Linux-x86_64.AppImage
```

Установка Debian / Ubuntu:

```bash
sudo dpkg -i future-ledger-1.0.0-Linux-amd64.deb
```

## Архитектура и конфиденциальность

- Отдельное нативное окно, работающее напрямую с актуальной веб-платформой.
- Авторизация, оплата и загрузка файлов выполняются прямо внутри приложения.
- Минимальные разрешения: на Android запрашивается только доступ к сети.

## Сборка из исходников

Клиенты для ПК основаны на Electron (`desktop/`), клиент Android — на нативном WebView (`android/`). Ключи подписи исключены из репозитория.

## Лицензия

Исходный код клиентской оболочки открыт для проверки. Брендовые материалы и учебный контент принадлежат Paideia Labs и Future Ledger.
