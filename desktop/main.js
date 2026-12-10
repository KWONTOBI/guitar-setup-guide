// 맥·윈도우용 프로그램: 웹 버전(web 폴더)을 창 하나에 띄웁니다.
const { app, BrowserWindow, Menu, net, protocol, session, shell } = require('electron');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');

const WEB_DIR = path.join(__dirname, 'web');
const ORIGIN = 'app://bundle';

// app://bundle/... 주소를 일반 웹사이트처럼 다루게 합니다 (저장소·마이크 사용에 필요).
protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: { standard: true, secure: true, supportFetchAPI: true, corsEnabled: true, stream: true },
  },
]);

if (!app.requestSingleInstanceLock()) app.quit();

function serve(req) {
  const { pathname } = new URL(req.url);
  const file = path.resolve(WEB_DIR, '.' + decodeURIComponent(pathname));
  const rel = path.relative(WEB_DIR, file);
  if (rel.startsWith('..') || path.isAbsolute(rel)) {
    return new Response('not found', { status: 404 });
  }
  // 파일이 없으면 앱 화면 주소(/tuner 등)이므로 index.html을 돌려줍니다.
  const target = rel && fs.existsSync(file) && fs.statSync(file).isFile() ? file : path.join(WEB_DIR, 'index.html');
  return net.fetch(pathToFileURL(target).toString());
}

function openOutside(url) {
  if (/^https?:\/\//.test(url)) shell.openExternal(url);
}

function buildMenu() {
  if (process.platform !== 'darwin') {
    Menu.setApplicationMenu(null);
    return;
  }
  Menu.setApplicationMenu(
    Menu.buildFromTemplate([
      {
        label: app.name,
        submenu: [
          { role: 'about', label: 'Set It Yourself 정보' },
          { type: 'separator' },
          { role: 'hide', label: 'Set It Yourself 가리기' },
          { role: 'hideOthers', label: '기타 가리기' },
          { role: 'unhide', label: '모두 보기' },
          { type: 'separator' },
          { role: 'quit', label: 'Set It Yourself 종료' },
        ],
      },
      {
        label: '편집',
        submenu: [
          { role: 'undo', label: '실행 취소' },
          { role: 'redo', label: '다시 실행' },
          { type: 'separator' },
          { role: 'cut', label: '오려두기' },
          { role: 'copy', label: '복사하기' },
          { role: 'paste', label: '붙여넣기' },
          { role: 'selectAll', label: '모두 선택' },
        ],
      },
      {
        label: '보기',
        submenu: [
          { role: 'resetZoom', label: '실제 크기' },
          { role: 'zoomIn', label: '크게 보기' },
          { role: 'zoomOut', label: '작게 보기' },
          { type: 'separator' },
          { role: 'togglefullscreen', label: '전체 화면' },
        ],
      },
      {
        label: '윈도우',
        submenu: [
          { role: 'minimize', label: '최소화' },
          { role: 'close', label: '닫기' },
        ],
      },
    ]),
  );
}

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 380,
    minHeight: 560,
    title: 'Set It Yourself',
    backgroundColor: '#FAF6F1',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, sandbox: true, nodeIntegration: false },
  });

  // 영상·출처 링크는 기본 브라우저로 엽니다.
  win.webContents.setWindowOpenHandler(({ url }) => {
    openOutside(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (event, url) => {
    if (!url.startsWith(ORIGIN)) {
      event.preventDefault();
      openOutside(url);
    }
  });

  win.loadURL(ORIGIN + '/');
}

app.on('second-instance', () => {
  if (win) {
    if (win.isMinimized()) win.restore();
    win.focus();
  }
});

app.whenReady().then(() => {
  protocol.handle('app', serve);

  // 튜너 마이크만 허용하고 나머지 권한 요청은 거절합니다.
  session.defaultSession.setPermissionRequestHandler((_wc, permission, callback, details) => {
    const fromApp = (details.requestingUrl || '').startsWith(ORIGIN);
    if (permission === 'media' && fromApp) {
      const types = details.mediaTypes || [];
      return callback(types.every((t) => t === 'audio'));
    }
    callback(false);
  });
  session.defaultSession.setPermissionCheckHandler((_wc, permission, requestingOrigin) => {
    return permission === 'media' && (requestingOrigin || '').startsWith(ORIGIN);
  });

  buildMenu();
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
