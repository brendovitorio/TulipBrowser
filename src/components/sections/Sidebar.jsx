import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { PlusCircle, Home, Bookmark, Clock, Settings, X } from 'lucide-react';

export default function Sidebar({ onAddTab, onSelectTab, onCloseTab, activeTabId, tabs }) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const navItems = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'favorites', icon: Bookmark, label: 'Favoritos' },
    { id: 'history', icon: Clock, label: 'Histórico' },
    { id: 'settings', icon: Settings, label: 'Configurações' },
  ];

  return (
    <div 
      className={`h-screen bg-zinc-900 text-white flex flex-col transition-all duration-300 ease-in-out ${isExpanded ? 'w-60' : 'w-20'}`}
    >
      <div className="p-4 flex flex-col items-center">
        <div 
          className="w-12 h-12 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-center justify-center mb-6 hover:scale-105 active:scale-95 transition-transform"
        >
          <span className="text-xl font-bold">T</span>
        </div>
        
        <Button
          variant="ghost"
          className="w-full flex items-center justify-center p-2 rounded-md bg-zinc-800 hover:bg-zinc-700 transition-colors mb-6"
          onClick={onAddTab}
        >
          <PlusCircle className="h-5 w-5 mr-2" />
          {isExpanded && <span>Nova aba</span>}
        </Button>
      </div>
      
      <div className="flex-1 overflow-y-auto px-2">
        {tabs && tabs.map((tab) => (
          <div 
            key={tab.id}
            className={`flex items-center p-2 mb-2 rounded-md transition-colors ${
              tab.id === activeTabId ? 'bg-zinc-800' : 'hover:bg-zinc-800/50'
            }`}
          >
            <button
              className="flex-1 flex items-center overflow-hidden"
              onClick={() => onSelectTab(tab.id)}
            >
              <div className="w-8 h-8 rounded-full bg-zinc-700 flex items-center justify-center flex-shrink-0">
                <span>{tab.title?.charAt(0) || 'T'}</span>
              </div>
              
              {isExpanded && (
                <span className="ml-2 truncate text-sm">
                  {tab.title || 'Nova aba'}
                </span>
              )}
            </button>
            
            {isExpanded && tab.id !== 'home' && (
              <button
                className="ml-1 p-1 rounded-full hover:bg-zinc-700 text-zinc-400 hover:text-white"
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTab(tab.id);
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>
        ))}
      </div>
      
      <div className="p-4">
        <Button
          variant="ghost"
          className="w-full flex items-center justify-center p-2 rounded-md bg-zinc-800 hover:bg-zinc-700 transition-colors"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? '◀' : '▶'}
        </Button>
      </div>
    </div>
  );
}
