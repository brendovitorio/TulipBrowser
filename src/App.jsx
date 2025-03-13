import { useState, useEffect } from 'react';
import Sidebar from './components/sections/Sidebar';
import BrowserView from './components/sections/BrowserView';

export default function App() {
  const [tabs, setTabs] = useState([
    { id: 'home', title: 'Início', url: 'about:blank' }
  ]);
  const [activeTabId, setActiveTabId] = useState('home');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Definir o título da janela
    document.title = 'TulipBrowser';
    
    // Adicionar classe dark ao body para garantir o tema escuro
    document.documentElement.classList.add('dark');
  }, []);

  if (!mounted) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-zinc-950 text-white">
        <div className="animate-pulse">Carregando TulipBrowser...</div>
      </div>
    );
  }

  const handleAddTab = (initialUrl) => {
    const newTabId = `tab-${Date.now()}`;
    setTabs(prevTabs => [...prevTabs, { 
      id: newTabId, 
      title: 'Nova aba', 
      url: initialUrl || 'about:blank' 
    }]);
    setActiveTabId(newTabId);
  };

  const handleSelectTab = (tabId) => {
    setActiveTabId(tabId);
  };

  const handleCloseTab = (tabId) => {
    // Não permite fechar a aba inicial (home)
    if (tabId === 'home') return;
    
    // Não permite fechar a última aba
    if (tabs.length <= 1) return;
    
    setTabs(prevTabs => {
      const filteredTabs = prevTabs.filter(tab => tab.id !== tabId);
      
      // Se a aba fechada era a ativa, seleciona a primeira aba
      if (activeTabId === tabId) {
        setActiveTabId(filteredTabs[0].id);
      }
      
      return filteredTabs;
    });
  };

  const handleTabUpdate = (tabId, updates) => {
    setTabs(prevTabs => 
      prevTabs.map(tab => 
        tab.id === tabId ? { ...tab, ...updates } : tab
      )
    );
  };

  const activeTab = tabs.find(tab => tab.id === activeTabId);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-zinc-950 text-white">
      <Sidebar 
        tabs={tabs}
        activeTabId={activeTabId}
        onAddTab={() => handleAddTab()}
        onSelectTab={handleSelectTab}
        onCloseTab={handleCloseTab}
      />
      
      <BrowserView 
        activeTab={activeTab}
        onTabUpdate={handleTabUpdate}
        onAddTab={() => handleAddTab()}
        onCloseTab={handleCloseTab}
      />
    </div>
  );
}
