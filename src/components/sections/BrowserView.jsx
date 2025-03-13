import { useState, useEffect } from 'react';
import NavigationBar from './NavigationBar';
import WebView from './WebView';
import HomePage from './HomePage';

export default function BrowserView({ activeTab, onTabUpdate, onAddTab, onCloseTab }) {
  const [url, setUrl] = useState(activeTab?.url || 'about:blank');
  const [title, setTitle] = useState(activeTab?.title || 'Nova aba');
  const [isLoading, setIsLoading] = useState(false);
  const [navigationState, setNavigationState] = useState({
    canGoBack: false,
    canGoForward: false
  });

  // Sincroniza o estado com a aba ativa
  useEffect(() => {
    if (activeTab) {
      setUrl(activeTab.url);
      setTitle(activeTab.title);
    }
  }, [activeTab]);

  // Atualiza a aba quando o título ou URL mudam
  useEffect(() => {
    if (activeTab && (activeTab.url !== url || activeTab.title !== title)) {
      onTabUpdate(activeTab.id, { url, title });
    }
  }, [url, title, activeTab]);

  // Escutar eventos de nova aba do Electron
  useEffect(() => {
    const handleNewTab = (event, newUrl) => {
      onAddTab(newUrl);
    };

    // Verificar se estamos no Electron
    if (window.process && window.process.type) {
      window.electron?.receive('new-tab', handleNewTab);
    }

    return () => {
      if (window.process && window.process.type) {
        window.electron?.removeListener('new-tab', handleNewTab);
      }
    };
  }, [onAddTab]);

  const handleNavigate = (newUrl) => {
    setUrl(newUrl);
  };

  const handleBack = () => {
    if (navigationState.canGoBack) {
      // O WebView vai lidar com isso
      const webview = document.querySelector('webview');
      if (webview) webview.goBack();
    }
  };

  const handleForward = () => {
    if (navigationState.canGoForward) {
      // O WebView vai lidar com isso
      const webview = document.querySelector('webview');
      if (webview) webview.goForward();
    }
  };

  const handleRefresh = () => {
    // O WebView vai lidar com isso
    const webview = document.querySelector('webview');
    if (webview) webview.reload();
  };

  const handleHome = () => {
    setUrl('about:blank');
  };

  const handleSearch = (query) => {
    // Verifica se é uma URL ou um termo de pesquisa
    if (/^https?:\/\//.test(query) || /^[a-zA-Z0-9][-a-zA-Z0-9]*(\.[a-zA-Z0-9][-a-zA-Z0-9]*)+$/.test(query)) {
      const formattedUrl = query.startsWith('http') ? query : `https://${query}`;
      handleNavigate(formattedUrl);
    } else {
      handleNavigate(`https://www.google.com/search?q=${encodeURIComponent(query)}`);
    }
  };

  const isHomePage = url === 'about:blank';
  const canClose = activeTab?.id !== 'home';

  return (
    <div className="flex flex-col h-full w-full overflow-hidden">
      <NavigationBar 
        url={url}
        onNavigate={handleNavigate}
        onBack={handleBack}
        onForward={handleForward}
        onRefresh={handleRefresh}
        onHome={handleHome}
        onAddTab={onAddTab}
        onCloseTab={() => onCloseTab(activeTab.id)}
        canClose={canClose}
        isLoading={isLoading}
      />
      
      <div className="flex-1 relative w-full overflow-hidden">
        {isHomePage ? (
          <HomePage onSearch={handleSearch} />
        ) : (
          <WebView 
            url={url}
            onNavigationStateChange={(state) => {
              setNavigationState(state);
              setUrl(state.url);
            }}
            onTitleChange={setTitle}
            onLoadStart={() => setIsLoading(true)}
            onLoadEnd={() => setIsLoading(false)}
            onError={(error) => {
              console.error('Erro de navegação:', error);
              setIsLoading(false);
            }}
          />
        )}
      </div>
    </div>
  );
} 