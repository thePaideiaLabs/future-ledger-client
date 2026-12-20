[English](README.md) | [简体中文](README.zh-CN.md) | [繁體中文](README.zh-Hant.md) | [Français](README.fr.md) | **日本語** | [Español](README.es.md) | [Русский](README.ru.md) | [العربية](README.ar.md)

# Future Ledger（未来財商） — 公式デスクトップ・Android クライアント

Future Ledger（未来財商）公式デスクトップ・Android クライアント — インタラクティブ金融リテラシー・数理サンドボックス学習プラットフォーム。

**公式サイト**: [https://futureledger.cn](https://futureledger.cn)

## ダウンロード (`v1.0.0`)

| プラットフォーム | ファイル | サイズ | 備考 |
| --- | --- | --- | --- |
| Android | [`FutureLedger-1.0.0-Android.apk`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-Android.apk) | 2.0 MB | 署名済み APK（Android 9+ / API 28+） |
| Windows x64 | [`FutureLedger-1.0.0-Windows-x64.exe`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-Windows-x64.exe) | 74.9 MB | NSIS インストーラー（未署名） |
| macOS (Apple Silicon) | [`FutureLedger-1.0.0-macOS-arm64.dmg`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-macOS-arm64.dmg) | 91.6 MB | M1 / M2 / M3 / M4 対応（アドホック署名） |
| macOS (Intel) | [`FutureLedger-1.0.0-macOS-x64.dmg`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/FutureLedger-1.0.0-macOS-x64.dmg) | 98.6 MB | Intel x86_64 対応（アドホック署名） |
| Linux x64 (AppImage) | [`future-ledger-1.0.0-Linux-x86_64.AppImage`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-x86_64.AppImage) | 102.2 MB | ポータブル AppImage（chmod +x で実行） |
| Linux x64 (deb) | [`future-ledger-1.0.0-Linux-amd64.deb`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-amd64.deb) | 71.0 MB | Debian / Ubuntu パッケージ |
| Linux ARM64 (AppImage) | [`future-ledger-1.0.0-Linux-arm64.AppImage`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-arm64.AppImage) | 102.5 MB | ポータブル AppImage（chmod +x で実行） |
| Linux ARM64 (deb) | [`future-ledger-1.0.0-Linux-arm64.deb`](https://github.com/thePaideiaLabs/future-ledger-client/releases/download/v1.0.0/future-ledger-1.0.0-Linux-arm64.deb) | 66.6 MB | Debian / Ubuntu パッケージ |

**iOS / iPadOS**：Safari で公式サイトを開き、**共有** → **ホーム画面に追加** をタップすると、フルスクリーンの PWA としてご利用いただけます。

## インストール方法

### Android

Android 9（API 28）以降が必要です。設定で「不明なアプリのインストール」を許可した上で `.apk` を開いてください。

### Windows

コード署名がないため SmartScreen 警告が表示される場合があります。**詳細情報** → **実行** をクリックしてください。

### macOS

アドホック署名（未公証）のため、初回起動時は **アプリを右クリック → 開く → 開く**、または **システム設定 → プライバシーとセキュリティ → このまま開く** から起動してください。

### Linux

AppImage（インストール不要）：

```bash
chmod +x future-ledger-1.0.0-Linux-x86_64.AppImage
./future-ledger-1.0.0-Linux-x86_64.AppImage
```

Debian / Ubuntu パッケージ：

```bash
sudo dpkg -i future-ledger-1.0.0-Linux-amd64.deb
```

## 設計とプライバシー

- Web アプリとリアルタイム同期する軽量ネイティブウィンドウです。
- ログイン認証・決済・ダウンロードをすべてアプリ内で完結できます。
- 最小権限設計：Android はネットワーク関連の権限のみを要求します。

## ソースからのビルド

デスクトップ版は Electron（`desktop/`）、Android 版はネイティブ WebView（`android/`）で構築されています。署名鍵はリポジトリに含まれません。

## ライセンス

クライアントのラッパーソースコードは公開されていますが、ブランド資産および学習コンテンツの権利は Paideia Labs および Future Ledger（未来財商） に帰属します。
