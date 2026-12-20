[English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [Français](README.fr.md) | [日本語](README.ja.md) | [Español](README.es.md) | [Русский](README.ru.md) | **العربية**

# Future Ledger — التطبيقات الرسمية لسطح المكتب وأندرويد

التطبيقات الرسمية لسطح المكتب وأندرويد لمنصة Future Ledger — منصة الثقافة المالية والمحاكاة التفاعلية وأشجار القرار.

**الموقع الرسمي**: [https://futureledger.cn](https://futureledger.cn)

## التحميل (`v1.0.0`)

| المنصة | الملف | الحجم | ملاحظات |
| --- | --- | --- | --- |
| Android | [`FutureLedger-1.0.0-Android.apk`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-Android.apk) | 2.0 MB | حزمة APK موقّعة (Android 9+) |
| Windows x64 | [`FutureLedger-1.0.0-Windows-x64.exe`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-Windows-x64.exe) | 74.9 MB | مثبّت NSIS (غير موقّع) |
| macOS (Apple Silicon) | [`FutureLedger-1.0.0-macOS-arm64.dmg`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-macOS-arm64.dmg) | 91.6 MB | معالجات Apple Silicon (توقيع محلي) |
| macOS (Intel) | [`FutureLedger-1.0.0-macOS-x64.dmg`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-macOS-x64.dmg) | 98.6 MB | معالجات Intel x86_64 (توقيع محلي) |
| Linux x64 (AppImage) | [`future-ledger-1.0.0-Linux-x86_64.AppImage`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-x86_64.AppImage) | 102.2 MB | ملف AppImage محمول (أضف صلاحية التنفيذ chmod +x) |
| Linux x64 (deb) | [`future-ledger-1.0.0-Linux-amd64.deb`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-amd64.deb) | 71.0 MB | حزمة Debian / Ubuntu |
| Linux ARM64 (AppImage) | [`future-ledger-1.0.0-Linux-arm64.AppImage`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-arm64.AppImage) | 102.5 MB | ملف AppImage محمول (أضف صلاحية التنفيذ chmod +x) |
| Linux ARM64 (deb) | [`future-ledger-1.0.0-Linux-arm64.deb`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-arm64.deb) | 66.6 MB | حزمة Debian / Ubuntu |

**iOS و iPadOS**: افتح الموقع في Safari، ثم اضغط **مشاركة** واختر **إضافة إلى الشاشة الرئيسية** للاستخدام كتطبيق ويب متكامل.

## تعليمات التثبيت

### Android

يتطلب Android 9 (API 28) أو أحدث. فعّل خيار التثبيت من مصادر غير معروفة ثم افتح ملف `.apk`.

### Windows

المثبّت غير موقّع رقمياً، لذا قد يظهر تنبيه SmartScreen. انقر **معلومات إضافية** ثم **التشغيل على أي حال**.

### macOS

التطبيق موقّع محلياً بدون توثيق Apple. عند التشغيل الأول: **انقر بزر الفأرة الأيمن على التطبيق ← فتح ← فتح**، أو اسمح به من **إعدادات النظام ← الخصوصية والأمان ← الفتح على أي حال**.

### Linux

تشغيل AppImage مباشرة:

```bash
chmod +x future-ledger-1.0.0-Linux-x86_64.AppImage
./future-ledger-1.0.0-Linux-x86_64.AppImage
```

تثبيت حزمة Debian / Ubuntu:

```bash
sudo dpkg -i future-ledger-1.0.0-Linux-amd64.deb
```

## البنية والخصوصية

- نافذة تطبيق مستقلة متزامنة مباشرة مع منصة الويب دون الحاجة لتحديثات يدوية للمحتوى.
- تتم عمليات تسجيل الدخول والدفع والتنزيل داخل التطبيق مباشرة.
- أذونات دنيا: يطلب تطبيق أندرويد أذونات الشبكة فقط.

## البناء من المصدر

تطبيقات سطح المكتب مبنية على Electron (`desktop/`) وتطبيق أندرويد مبني على WebView (`android/`). مفاتيح التوقيع مستبعدة من المستودع.

## الترخيص

الشيفرة المصدرية لغلاف التطبيق منشورة للشفافية، وتبقى العلامة التجارية والمحتوى التعليمي ملكاً لـ Paideia Labs و Future Ledger.
