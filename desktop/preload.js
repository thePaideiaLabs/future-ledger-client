// 未来财商 桌面客户端 —— preload
// ============================================================
// 只暴露最小接口给页面。默认 contextIsolation: true、nodeIntegration: false，
// 所以页面拿不到 node，也改不了主进程。
//
// 这里只做两件事：
//   1. 报告「当前在 App 内运行」—— 网页可以据此把「添加到桌面 / 下载 App」
//      之类的入口隐藏掉，避免 App 内再让用户装 App
//   2. 提供原生打印桥（Chromium 默认打印对话框在 Electron 里不可用，需走主进程）
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('futureLedgerDesktop', {
  isDesktop: true,
  platform: process.platform,
  version: process.env.npm_package_version || '1.0.0',
  print: () => ipcRenderer.send('app:print'),
});
