// 未来财商 桌面客户端 —— Electron 主进程
// ============================================================
// 本质是一个只显示 futureledger.cn 的原生窗口；需要联网。
//
// 沿用「未来暗房 / 未来乐谱」同一套客户端底座：
//   · 登录 / 支付类 window.open 弹窗留在 App 内完成，
//     否则第三方登录（Google / QQ / Apple）和支付（Stripe / 支付宝 / Waffo / 虎皮椒等）回调不回来
//   · UA 去掉 Electron 标记，否则 Cloudflare Turnstile 判定为自动化环境，
//     验证码永远过不去
//   · 放开第三方 Cookie，Turnstile 的挑战页是跨站 iframe

const { app, BrowserWindow, shell, Menu, session, dialog, ipcMain } = require('electron');
const path = require('path');

const SITE_URL = 'https://futureledger.cn';
const SITE_HOST = 'futureledger.cn';

// 需要在 App 内以子窗口打开的登录 / 支付域名（这些必须能回调）
const IN_APP_POPUP_HOSTS = [
  'futureledger.cn',
  'accounts.google.com',
  'oauth2.googleapis.com',
  'graph.qq.com',
  'ptlogin2.qq.com',
  'appleid.apple.com',
  'openauth.alipay.com',
  'excashier.alipay.com',
  'mapi.alipay.com',
  'checkout.stripe.com',
  'js.stripe.com',
  'waffo.ai',
  'creem.io',
  'zhifux.com',
  'xunhupay.com',
  'xunhuweb.com',
  'dpweixin.com',
  'challenges.cloudflare.com',
];

// 允许在 App 内直接导航的域名（含子域）
const IN_APP_NAV_HOSTS = [
  'futureledger.cn',
  'accounts.google.com',
  'graph.qq.com',
  'ptlogin2.qq.com',
  'appleid.apple.com',
  'openauth.alipay.com',
  'excashier.alipay.com',
  'checkout.stripe.com',
  'waffo.ai',
  'creem.io',
  'zhifux.com',
  'xunhupay.com',
  'xunhuweb.com',
  'challenges.cloudflare.com',
];

const hostOf = (targetUrl) => {
  try {
    return new URL(targetUrl).hostname;
  } catch (e) {
    return '';
  }
};

const matches = (host, list) => list.some((h) => host === h || host.endsWith(`.${h}`));

const shouldOpenInApp = (targetUrl) => matches(hostOf(targetUrl), IN_APP_POPUP_HOSTS);

let mainWindow = null;

// ---------------------------------------------------------------
// User-Agent
// ---------------------------------------------------------------
// Electron 默认 UA 里带 `Electron/31.x` 和产品名。Cloudflare Turnstile 会据此
// 判定「非常规浏览器 / 自动化环境」，直接返回「验证未通过」。
// 声明成当前系统对应的普通 Chrome UA，去掉 Electron 标记。
// app.userAgentFallback 也要设 —— 否则子窗口（登录 / 支付弹窗）仍用默认值。
// ---------------------------------------------------------------
function chromeUserAgent() {
  const platform = process.platform;
  if (platform === 'darwin') {
    return 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) '
      + 'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
  }
  if (platform === 'win32') {
    return 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) '
      + 'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
  }
  return 'Mozilla/5.0 (X11; Linux x86_64) '
    + 'AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36';
}

const CHROME_UA = chromeUserAgent();
app.userAgentFallback = CHROME_UA;

// ---------------------------------------------------------------
// Turnstile 兼容（必须在 app ready 之前调用）
// ---------------------------------------------------------------
// Turnstile 挑战页在 challenges.cloudflare.com，是嵌在页面里的跨站 iframe，
// 需要读写自己的 Cookie / Storage。Electron 默认隐私策略比普通 Chrome 更严，
// 会拦掉 → 点验证立刻「验证未通过」。
// 下面两个开关只影响第三方 Cookie 读写，不降低同源策略、不开放 node 能力。
// ---------------------------------------------------------------
app.commandLine.appendSwitch('disable-features', 'ThirdPartyStoragePartitioning,IsolateOrigins');
app.commandLine.appendSwitch('enable-features', 'AllowThirdPartyCookies');

// 单实例：再次点击图标时聚焦已有窗口，而不是开第二个
const gotTheLock = app.requestSingleInstanceLock();
if (!gotTheLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

function createMainWindow() {
  mainWindow = new BrowserWindow({
    width: 1440,
    height: 900,
    minWidth: 1024,
    minHeight: 680,
    title: '未来财商',
    backgroundColor: '#f5f5f7',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      nativeWindowOpen: true,
      userAgent: CHROME_UA,
      webSecurity: true,
      allowRunningInsecureContent: false,
      preload: path.join(__dirname, 'preload.js'),
    },
  });

  mainWindow.loadURL(SITE_URL);

  // window.open / target=_blank
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    if (shouldOpenInApp(url)) {
      return {
        action: 'allow',
        overrideBrowserWindowOptions: {
          width: 520,
          height: 700,
          modal: false,
          parent: mainWindow,
          title: '未来财商',
          backgroundColor: '#ffffff',
          webPreferences: {
            contextIsolation: true,
            nodeIntegration: false,
          },
        },
      };
    }
    // 其他外链交给系统默认浏览器
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // 站内导航：本站与登录 / 支付域名留在 App 内，其余外链走系统浏览器
  mainWindow.webContents.on('will-navigate', (event, url) => {
    const host = hostOf(url);
    if (matches(host, IN_APP_NAV_HOSTS)) return;
    event.preventDefault();
    shell.openExternal(url);
  });

  // 文件下载：完成后提示保存路径并支持打开所在文件夹
  session.defaultSession.on('will-download', (event, item) => {
    item.once('done', (e, state) => {
      if (state === 'completed') {
        const p = item.getSavePath();
        if (mainWindow && !mainWindow.isDestroyed()) {
          dialog.showMessageBox(mainWindow, {
            type: 'info',
            title: '下载完成',
            message: `已保存：${item.getFilename()}`,
            detail: p,
            buttons: ['好', '打开所在文件夹'],
            defaultId: 0,
            cancelId: 0,
          }).then(({ response }) => {
            if (response === 1) shell.showItemInFolder(p);
          });
        }
      }
    });
  });

  // 渲染进程崩溃 / 页面无响应时给出明确提示，而不是白屏
  mainWindow.webContents.on('render-process-gone', (event, details) => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    dialog.showMessageBox(mainWindow, {
      type: 'error',
      title: '页面异常',
      message: '页面渲染进程已退出',
      detail: `原因：${details.reason}\n\n点击「重新加载」可恢复。`,
      buttons: ['重新加载', '退出'],
      defaultId: 0,
      cancelId: 1,
    }).then(({ response }) => {
      if (response === 0) mainWindow.reload();
      else app.quit();
    });
  });

  // 离线时给一个可读的错误页，而不是 Chromium 默认的白页
  mainWindow.webContents.on('did-fail-load', (event, errorCode, errorDesc, validatedURL, isMainFrame) => {
    if (!isMainFrame) return;
    if (errorCode === -3) return; // ERR_ABORTED：用户主动取消，不算错误
    const html = `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">
<title>无法连接</title>
<style>
  html,body{height:100%;margin:0}
  body{display:flex;flex-direction:column;align-items:center;justify-content:center;
       background:#f5f5f7;color:#2b2b2b;
       font-family:-apple-system,"PingFang SC","Microsoft YaHei",sans-serif;text-align:center;padding:24px}
  h1{font-family:Georgia,"Songti SC",serif;font-size:1.6rem;font-weight:600;margin:0 0 12px}
  p{margin:0 0 8px;font-size:.92rem;line-height:1.8;color:#666;max-width:420px}
  code{font-family:ui-monospace,monospace;font-size:.8rem;color:#999}
  button{margin-top:24px;padding:9px 22px;border:1px solid #d5d5d8;border-radius:999px;
         background:#fff;color:#2b2b2b;font:inherit;font-size:.9rem;cursor:pointer}
  button:hover{background:#f0f0f2}
</style></head><body>
<h1>连不上未来财商</h1>
<p>请检查网络连接后重试。如果网络正常但仍然打不开，可能是站点正在维护。</p>
<code>${errorDesc} (${errorCode})</code>
<button onclick="location.href='${SITE_URL}'">重新加载</button>
</body></html>`;
    mainWindow.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(html)}`);
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function buildMenu() {
  const isMac = process.platform === 'darwin';
  const template = [
    ...(isMac
      ? [{
        label: '未来财商',
        submenu: [
          { role: 'about', label: '关于 未来财商' },
          { type: 'separator' },
          { role: 'hide', label: '隐藏' },
          { role: 'hideOthers', label: '隐藏其他' },
          { role: 'unhide', label: '全部显示' },
          { type: 'separator' },
          { role: 'quit', label: '退出' },
        ],
      }]
      : []),
    {
      label: '编辑',
      submenu: [
        { role: 'undo', label: '撤销' },
        { role: 'redo', label: '重做' },
        { type: 'separator' },
        { role: 'cut', label: '剪切' },
        { role: 'copy', label: '复制' },
        { role: 'paste', label: '粘贴' },
        { role: 'selectAll', label: '全选' },
      ],
    },
    {
      label: '视图',
      submenu: [
        { role: 'reload', label: '刷新' },
        { role: 'forceReload', label: '强制刷新' },
        { type: 'separator' },
        { role: 'resetZoom', label: '实际大小' },
        { role: 'zoomIn', label: '放大' },
        { role: 'zoomOut', label: '缩小' },
        { type: 'separator' },
        { role: 'togglefullscreen', label: '全屏' },
        { role: 'toggleDevTools', label: '开发者工具' },
      ],
    },
    {
      label: '窗口',
      submenu: [
        { role: 'minimize', label: '最小化' },
        { role: 'zoom', label: '缩放' },
        { role: 'close', label: '关闭窗口' },
      ],
    },
  ];
  Menu.setApplicationMenu(Menu.buildFromTemplate(template));
}

app.whenReady().then(() => {
  // preload 暴露的打印接口：Electron 里 window.print() 不走原生打印对话框，
  // 必须由主进程调 webContents.print()
  ipcMain.on('app:print', () => {
    if (!mainWindow || mainWindow.isDestroyed()) return;
    mainWindow.webContents.print({}, (success, reason) => {
      if (!success && reason) console.warn('[print]', reason);
    });
  });

  buildMenu();
  createMainWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createMainWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
