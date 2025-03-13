import { useRef, useEffect, useState } from 'react';

export default function WebView({ 
  url, 
  onNavigationStateChange,
  onTitleChange,
  onLoadStart,
  onLoadEnd,
  onError
}) {
  const webviewRef = useRef(null);
  const [isElectron, setIsElectron] = useState(false);
  
  // Verificar se estamos no Electron
  useEffect(() => {
    // Verificação segura para o ambiente Electron
    const checkElectron = () => {
      try {
        return window && window.process && window.process.type;
      } catch (e) {
        return false;
      }
    };
    
    setIsElectron(checkElectron());
  }, []);

  useEffect(() => {
    if (!isElectron || !webviewRef.current) return;
    
    const webview = webviewRef.current;
    
    // Garantir que o webview está pronto antes de adicionar eventos
    const handleWebviewReady = () => {
      console.log('Webview está pronto');
      
      const handleDidStartLoading = () => {
        console.log('Começou a carregar:', url);
        onLoadStart && onLoadStart();
      };
      
      const handleDidStopLoading = () => {
        console.log('Terminou de carregar');
        onLoadEnd && onLoadEnd();
      };
      
      const handleDidNavigate = (e) => {
        console.log('Navegou para:', e.url);
        onNavigationStateChange && onNavigationStateChange({
          url: e.url,
          canGoBack: webview.canGoBack(),
          canGoForward: webview.canGoForward()
        });
      };
      
      const handlePageTitleUpdated = (e) => {
        console.log('Título atualizado:', e.title);
        onTitleChange && onTitleChange(e.title);
      };
      
      const handleDidFailLoad = (e) => {
        console.error('Falha ao carregar:', e.errorDescription);
        onError && onError({
          errorCode: e.errorCode,
          errorDescription: e.errorDescription
        });
      };
      
      webview.addEventListener('did-start-loading', handleDidStartLoading);
      webview.addEventListener('did-stop-loading', handleDidStopLoading);
      webview.addEventListener('did-navigate', handleDidNavigate);
      webview.addEventListener('page-title-updated', handlePageTitleUpdated);
      webview.addEventListener('did-fail-load', handleDidFailLoad);
      
      // Limpar eventos quando o componente for desmontado
      return () => {
        webview.removeEventListener('did-start-loading', handleDidStartLoading);
        webview.removeEventListener('did-stop-loading', handleDidStopLoading);
        webview.removeEventListener('did-navigate', handleDidNavigate);
        webview.removeEventListener('page-title-updated', handlePageTitleUpdated);
        webview.removeEventListener('did-fail-load', handleDidFailLoad);
      };
    };
    
    // Adicionar evento para quando o webview estiver pronto
    webview.addEventListener('dom-ready', handleWebviewReady);
    
    return () => {
      webview.removeEventListener('dom-ready', handleWebviewReady);
    };
  }, [isElectron, webviewRef.current]);

  // Navegar para a URL quando ela mudar
  useEffect(() => {
    if (isElectron && webviewRef.current && url) {
      const webview = webviewRef.current;
      
      try {
        const currentUrl = webview.getURL();
        if (currentUrl !== url && url !== 'about:blank') {
          console.log('Carregando URL:', url);
          webview.loadURL(url);
        }
      } catch (error) {
        console.error('Erro ao navegar:', error);
      }
    }
  }, [url, isElectron]);

  if (!isElectron) {
    return (
      <div className="flex-1 flex items-center justify-center bg-zinc-900 text-zinc-400">
        <p>Visualização web disponível apenas no Electron</p>
      </div>
    );
  }

  return (
    <div className="flex-1 relative w-full h-full">
      <webview
        ref={webviewRef}
        src={url || 'about:blank'}
        className="absolute inset-0 w-full h-full"
        webpreferences="contextIsolation=no, nodeIntegration=no"
        allowpopups="true"
      />
    </div>
  );
}
