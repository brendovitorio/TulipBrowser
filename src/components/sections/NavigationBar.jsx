import { useState, useRef, useEffect } from 'react';
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { 
  ArrowLeft, 
  ArrowRight, 
  RotateCcw, 
  Home, 
  Search, 
  X, 
  Lock, 
  Star,
  Plus
} from 'lucide-react';

export default function NavigationBar({ 
  url, 
  onNavigate, 
  onBack, 
  onForward, 
  onRefresh, 
  onHome,
  onAddTab,
  onCloseTab,
  canClose = true,
  isLoading
}) {
  const [inputValue, setInputValue] = useState(url || '');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (url && url !== inputValue && !isFocused) {
      setInputValue(url);
    }
  }, [url, isFocused]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!inputValue.trim()) return;
    
    let processedUrl = inputValue;
    
    if (!processedUrl.includes('://') && !processedUrl.startsWith('about:')) {
      if (/^[a-zA-Z0-9][-a-zA-Z0-9]*(\.[a-zA-Z0-9][-a-zA-Z0-9]*)+$/.test(processedUrl)) {
        processedUrl = `https://${processedUrl}`;
      } else {
        processedUrl = `https://www.google.com/search?q=${encodeURIComponent(processedUrl)}`;
      }
    }
    
    onNavigate(processedUrl);
    inputRef.current?.blur();
  };

  return (
    <div className="flex items-center gap-2 p-2 bg-zinc-900 border-b border-zinc-800">
      <div className="flex items-center gap-1">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onBack}
          className="text-zinc-400 hover:text-white hover:bg-zinc-800"
        >
          <ArrowLeft size={18} />
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onForward}
          className="text-zinc-400 hover:text-white hover:bg-zinc-800"
        >
          <ArrowRight size={18} />
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onRefresh}
          className={`text-zinc-400 hover:text-white hover:bg-zinc-800 ${isLoading ? 'animate-spin' : ''}`}
        >
          <RotateCcw size={18} />
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onHome}
          className="text-zinc-400 hover:text-white hover:bg-zinc-800"
        >
          <Home size={18} />
        </Button>
      </div>
      
      <form onSubmit={handleSubmit} className="flex-1 relative">
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-zinc-400">
          {url && url.startsWith('https://') ? (
            <Lock size={16} />
          ) : (
            <Search size={16} />
          )}
        </div>
        
        <Input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder="Digite uma URL ou pesquise..."
          className="pl-9 pr-9 py-2 bg-zinc-800 border-zinc-700 text-white focus:ring-1 focus:ring-zinc-600"
        />
        
        {inputValue && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="absolute right-2 top-1/2 transform -translate-y-1/2 text-zinc-400 hover:text-white hover:bg-transparent"
            onClick={() => setInputValue('')}
          >
            <X size={16} />
          </Button>
        )}
      </form>
      
      <div className="flex items-center gap-1">
        <Button 
          variant="ghost" 
          size="icon" 
          className="text-zinc-400 hover:text-white hover:bg-zinc-800"
        >
          <Star size={18} />
        </Button>
        
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={onAddTab}
          className="text-zinc-400 hover:text-white hover:bg-zinc-800"
        >
          <Plus size={18} />
        </Button>
        
        {canClose && (
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onCloseTab}
            className="text-zinc-400 hover:text-white hover:bg-zinc-800"
          >
            <X size={18} />
          </Button>
        )}
      </div>
    </div>
  );
}
