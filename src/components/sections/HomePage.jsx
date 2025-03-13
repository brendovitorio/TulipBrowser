import { useState } from 'react';
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, ArrowRight } from 'lucide-react';

export default function HomePage({ onSearch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  
  const popularSites = [
    { name: 'Google', url: 'https://google.com', color: 'from-blue-700 to-blue-900' },
    { name: 'YouTube', url: 'https://youtube.com', color: 'from-red-700 to-red-900' },
    { name: 'GitHub', url: 'https://github.com', color: 'from-gray-700 to-gray-900' },
    { name: 'Twitter', url: 'https://twitter.com', color: 'from-blue-500 to-blue-700' },
    { name: 'Netflix', url: 'https://netflix.com', color: 'from-red-800 to-red-950' },
    { name: 'Spotify', url: 'https://spotify.com', color: 'from-green-700 to-green-900' },
    { name: 'Amazon', url: 'https://amazon.com', color: 'from-orange-700 to-orange-900' },
    { name: 'Reddit', url: 'https://reddit.com', color: 'from-orange-600 to-orange-800' },
  ];

  const quickLinks = [
    { name: 'Email', url: 'https://gmail.com' },
    { name: 'Notícias', url: 'https://news.google.com' },
    { name: 'Mapas', url: 'https://maps.google.com' },
    { name: 'Tradutor', url: 'https://translate.google.com' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery);
    }
  };

  const handleSiteClick = (url) => {
    onSearch(url);
  };

  return (
    <div className="flex items-center justify-center w-full h-full bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950">
      <div className="w-full max-w-3xl px-4 py-8 flex flex-col items-center">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">TulipBrowser</h1>
          <p className="text-zinc-400">Navegue com simplicidade e elegância</p>
        </div>
        
        <Card className="w-full bg-gradient-to-br from-zinc-900 via-zinc-800 to-zinc-900 border-zinc-700 shadow-2xl overflow-hidden mb-8">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="mb-6">
              <div className="relative group">
                <div className={`absolute inset-0 bg-gradient-to-r from-zinc-700 to-zinc-800 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${isFocused ? 'opacity-100' : ''} blur-md -z-10`}></div>
                <div className="relative flex items-center">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-zinc-400" />
                  <Input 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    placeholder="Pesquise ou digite um endereço..." 
                    className="pl-12 pr-12 py-7 text-lg bg-zinc-800/70 border-zinc-700 text-white focus:ring-2 focus:ring-zinc-600 transition-all rounded-lg"
                  />
                  <button 
                    type="submit" 
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-zinc-400 hover:text-white transition-colors"
                  >
                    <ArrowRight size={20} />
                  </button>
                </div>
              </div>
            </form>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
              {popularSites.map((site) => (
                <button
                  key={site.name}
                  onClick={() => handleSiteClick(site.url)}
                  className="flex flex-col items-center p-4 rounded-lg bg-zinc-800/50 hover:bg-zinc-700/50 transition-all hover:scale-105 active:scale-95"
                >
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${site.color} flex items-center justify-center mb-3 shadow-lg`}>
                    <span className="text-xl font-bold text-white">{site.name.charAt(0)}</span>
                  </div>
                  <span className="text-sm text-zinc-300">{site.name}</span>
                </button>
              ))}
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-center border-t border-zinc-700 pt-4">
              <span className="text-xs text-zinc-500 mb-2 sm:mb-0">Links rápidos:</span>
              <div className="flex flex-wrap justify-center sm:justify-end gap-4">
                {quickLinks.map((link) => (
                  <button
                    key={link.name}
                    onClick={() => handleSiteClick(link.url)}
                    className="text-sm text-zinc-400 hover:text-white transition-colors"
                  >
                    {link.name}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="text-center text-xs text-zinc-500">
          <p>TulipBrowser © {new Date().getFullYear()} - Um navegador minimalista e elegante</p>
        </div>
      </div>
    </div>
  );
}
