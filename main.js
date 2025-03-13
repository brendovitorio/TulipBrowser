const { app, BrowserWindow, session } = require('electron');
const path = require('path');
const isDev = require('electron-is-dev');

let mainWindow;

function createWindow() {
  // Criar a janela do navegador
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    minWidth: 800,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true,
      webSecurity: isDev ? false : true,
      allowRunningInsecureContent: isDev ? true : false,
    },
    backgroundColor: '#18181b',
    show: false, // Não mostrar até que esteja pronto
    frame: true, // Manter o frame para facilitar o uso
    titleBarStyle: 'hiddenInset',
  });

  // Carregar a URL
  const startUrl = isDev
    ? 'http://localhost:5173'
    : `file://${path.join(__dirname, './dist/index.html')}`;

  console.log('Carregando URL:', startUrl);
  
  // Configurar permissões para webviews
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': ["default-src 'self' * 'unsafe-inline' 'unsafe-eval' data: blob:"]
      }
    });
  });

  mainWindow.loadURL(startUrl);

  // Mostrar a janela quando estiver pronta
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
    
    // Maximizar a janela para ocupar a tela inteira
    mainWindow.maximize();
  });

  // Abrir o DevTools em desenvolvimento
  if (isDev) {
    mainWindow.webContents.openDevTools();
  }

  // Lidar com o fechamento da janela
  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

// Criar a janela quando o Electron estiver pronto
app.whenReady().then(() => {
  createWindow();
  
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

// Sair quando todas as janelas estiverem fechadas (exceto no macOS)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Configurar o comportamento do menu
app.on('web-contents-created', (e, contents) => {
  // Permitir navegação em webviews
  if (contents.getType() === 'webview') {
    contents.on('new-window', (e, url) => {
      e.preventDefault();
      // Abrir links em uma nova aba em vez de uma nova janela
      mainWindow.webContents.send('new-tab', url);
    });
  }
});
