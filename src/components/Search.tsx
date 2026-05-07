import React, { useState, useEffect } from 'react';
import { Search, History, X, User as UserIcon, MapPin } from 'lucide-react';
import { SearchHistoryItem, User } from '../types';
import { MOCK_USERS } from '../mockData';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<SearchHistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [results, setResults] = useState<User[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('search_history');
    if (saved) setHistory(JSON.parse(saved));
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    const newItem: SearchHistoryItem = {
      id: Date.now().toString(),
      query: query.trim(),
      timestamp: new Date().toISOString(),
    };

    const updatedHistory = [newItem, ...history.filter(h => h.query !== query.trim())].slice(0, 5);
    setHistory(updatedHistory);
    localStorage.setItem('search_history', JSON.stringify(updatedHistory));
    
    onSearch(query);
    setShowHistory(false);
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('search_history');
  };

  useEffect(() => {
    if (query.length > 1) {
      const filtered = MOCK_USERS.filter(u => 
        u.name.toLowerCase().includes(query.toLowerCase())
      );
      setResults(filtered);
    } else {
      setResults([]);
    }
  }, [query]);

  return (
    <div className="relative w-full max-w-md">
      <form onSubmit={handleSearch} className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setShowHistory(true)}
          placeholder="Buscar locais ou perfis..."
          className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-full shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
        />
        <Search className="absolute left-3 top-2.5 text-slate-400 w-5 h-5" />
        {query && (
          <button 
            type="button"
            onClick={() => setQuery('')}
            className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-600"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </form>

      {showHistory && (history.length > 0 || results.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-50">
          {results.length > 0 && (
            <div className="p-2 border-bottom border-slate-50">
              <p className="text-xs font-semibold text-slate-400 px-3 py-1 uppercase tracking-wider">Perfis</p>
              {results.map(user => (
                <div key={user.id} className="flex items-center gap-3 p-3 hover:bg-slate-50 cursor-pointer rounded-xl transition-colors">
                  <img src={user.avatar} className="w-8 h-8 rounded-full object-cover" referrerPolicy="no-referrer" />
                  <span className="text-sm font-medium text-slate-700">{user.name}</span>
                </div>
              ))}
            </div>
          )}
          
          {history.length > 0 && (
            <div className="p-2">
              <div className="flex justify-between items-center px-3 py-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Histórico</p>
                <button onClick={clearHistory} className="text-[10px] text-blue-500 hover:underline">Limpar</button>
              </div>
              {history.map(item => (
                <div 
                  key={item.id} 
                  onClick={() => { setQuery(item.query); onSearch(item.query); setShowHistory(false); }}
                  className="flex items-center gap-3 p-3 hover:bg-slate-50 cursor-pointer rounded-xl transition-colors"
                >
                  <History className="w-4 h-4 text-slate-400" />
                  <span className="text-sm text-slate-600">{item.query}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      
      {showHistory && (
        <div 
          className="fixed inset-0 z-40" 
          onClick={() => setShowHistory(false)}
        />
      )}
    </div>
  );
};
