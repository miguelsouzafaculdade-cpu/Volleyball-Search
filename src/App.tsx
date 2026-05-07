/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Volleyball, Search, User as UserIcon, Plus, Map as MapIcon, Settings, History, X, MapPin, Clock, Users, Pencil, ChevronRight, LogOut, BarChart3, Grid } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { VolleyballEvent, Post, User, SearchHistoryItem } from './types';
import { MOCK_EVENTS, MOCK_POSTS, MOCK_USERS } from './mockData';
import { MapView } from './components/Map';

type AppState = 'splash' | 'login' | 'main';
type MainTab = 'home' | 'search' | 'create' | 'profile';

export default function App() {
  const [appState, setAppState] = useState<AppState>('splash');
  const [activeTab, setActiveTab] = useState<MainTab>('home');
  const [events] = useState<VolleyballEvent[]>(MOCK_EVENTS);
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchHistory, setSearchHistory] = useState<SearchHistoryItem[]>([
    { id: '1', query: 'Vôlei SP', timestamp: '' },
    { id: '2', query: 'Maria G.', timestamp: '' }
  ]);
  const [isCreating, setIsCreating] = useState<null | 'game' | 'post' | 'training'>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (appState === 'splash') {
      const timer = setTimeout(() => setAppState('login'), 2000);
      return () => clearTimeout(timer);
    }
  }, [appState]);

  const toggleFollow = (userId: string) => {
    setUsers(prev => prev.map(u => 
      u.id === userId ? { ...u, isFollowing: !u.isFollowing, friendsCount: (u.friendsCount || 0) + (u.isFollowing ? -1 : 1) } : u
    ));
  };

  const removeHistoryItem = (id: string) => {
    setSearchHistory(prev => prev.filter(item => item.id !== id));
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query && !searchHistory.find(h => h.query === query)) {
      setSearchHistory(prev => [{ id: Date.now().toString(), query, timestamp: '' }, ...prev.slice(0, 4)]);
    }
  };

  const renderSplash = () => (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-screen bg-[var(--bg)] theme-transition"
    >
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="mb-8 bg-blue-600/10 p-6 rounded-[3rem] backdrop-blur-sm border border-blue-500/20 shadow-xl shadow-blue-500/10"
      >
        <Volleyball className="w-24 h-24 text-amber-400" />
      </motion.div>
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-1">
          <span className="text-4xl font-black text-[var(--text-main)] tracking-tighter">V</span>
          <Volleyball className="w-8 h-8 text-amber-400 animate-bounce" />
          <span className="text-4xl font-black text-[var(--text-main)] tracking-tighter">LLEYBALL</span>
        </div>
        <span className="text-4xl font-black text-[var(--text-main)] tracking-tighter">SEARCH</span>
      </div>
    </motion.div>
  );

  const renderLogin = () => (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col items-center justify-center h-screen px-10 bg-[var(--bg)] theme-transition"
    >
      <div className="bg-blue-600 p-5 rounded-3xl mb-8 shadow-2xl shadow-blue-500/20">
        <Volleyball className="w-12 h-12 text-amber-400" />
      </div>
      
      <div className="flex flex-col items-center mb-12">
        <div className="flex items-center gap-1">
          <span className="text-3xl font-black text-[var(--text-main)] tracking-tighter">V</span>
          <Volleyball className="w-6 h-6 text-amber-400" />
          <span className="text-3xl font-black text-[var(--text-main)] tracking-tighter">LLEYBALL</span>
        </div>
        <span className="text-3xl font-black text-[var(--text-main)] tracking-tighter">SEARCH</span>
      </div>
      
      <p className="text-slate-400 font-medium mb-12 text-center text-sm">Encontre partidas e treinos de vôlei perto de você</p>
      
      <div className="w-full space-y-4">
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Login</label>
          <input 
            type="text" 
            placeholder="Seu e-mail ou usuário" 
            className="w-full px-6 py-4 bg-[var(--slate-50)] text-[var(--text-main)] rounded-2xl border border-[var(--slate-100)] focus:ring-2 focus:ring-amber-500 transition-all font-medium placeholder:text-slate-500"
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Senha</label>
          <input 
            type="password" 
            placeholder="••••••••" 
            className="w-full px-6 py-4 bg-[var(--slate-50)] text-[var(--text-main)] rounded-2xl border border-[var(--slate-100)] focus:ring-2 focus:ring-amber-500 transition-all font-medium placeholder:text-slate-500"
          />
        </div>
        <button 
          onClick={() => setAppState('main')}
          className="w-full py-4 bg-amber-500 text-slate-950 font-black uppercase tracking-widest rounded-2xl shadow-lg shadow-amber-900/40 active:scale-95 transition-all mt-4"
        >
          Entrar
        </button>
        
        <div className="flex justify-between items-center pt-4">
          <button className="text-sm text-slate-500 font-bold">Esqueci a senha</button>
          <button className="text-sm text-yellow-400 font-black uppercase tracking-wider">Cadastre-se</button>
        </div>
      </div>
    </motion.div>
  );

  const renderHome = () => (
    <div className="flex flex-col h-full overflow-y-auto no-scrollbar pb-24 theme-transition">
      <header className="px-6 pt-10 pb-4 flex justify-between items-end">
        <div>
          <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em] mb-1 opacity-80">São Paulo, SP</p>
          <h2 className="text-3xl font-black text-[var(--text-main)] tracking-tight uppercase">Acontecendo <br />Agora</h2>
        </div>
        <button onClick={() => setActiveTab('search')} className="p-4 bg-[var(--slate-100)] rounded-[1.5rem] border border-[var(--slate-200)] shadow-xl shadow-black/10">
          <Search className="w-6 h-6 text-amber-500" />
        </button>
      </header>

      <div className="px-4 h-[320px] mb-8 mt-4 shrink-0">
        <MapView events={events} onEventClick={() => {}} />
      </div>

      <div className="px-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Partidas próximas</h3>
          <button className="text-[10px] font-black text-amber-500 uppercase tracking-widest border-b-2 border-amber-500/20 pb-0.5">Ver todas</button>
        </div>
        <div className="space-y-4 mb-12">
          {events.map(event => (
            <motion.div 
              key={event.id} 
              whileTap={{ scale: 0.98 }}
              className="bg-[var(--slate-50)] p-6 rounded-[2.5rem] border border-[var(--slate-100)] shadow-xl shadow-black/5 backdrop-blur-sm"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-xl font-black text-[var(--text-main)] leading-tight uppercase tracking-tight">
                    {event.type === 'game' ? 'Racha no' : 'Treino'} <br />
                    <span className="text-amber-500">{event.location.address.split(',')[0]}</span>
                  </h3>
                </div>
                <div className={`p-4 rounded-2xl shadow-lg ${event.type === 'game' ? 'bg-amber-500 text-slate-950' : 'bg-blue-600 text-white'}`}>
                  <Volleyball className="w-6 h-6" />
                </div>
              </div>
              <div className="flex items-center justify-between text-slate-400 text-[10px] font-black uppercase tracking-widest">
                <div className="flex items-center gap-2 bg-[var(--slate-100)] px-3 py-2 rounded-full">
                  <Users className="w-3 h-3 text-blue-500" />
                  <span>{event.playersCount}/{event.maxPlayers} vagas</span>
                </div>
                <div className="flex items-center gap-2 bg-[var(--slate-100)] px-3 py-2 rounded-full">
                  <Clock className="w-3 h-3 text-blue-500" />
                  <span>18:30 • Hoje</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex justify-between items-center mb-6">
          <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Feed da Comunidade</h3>
          <button className="text-[10px] font-black text-amber-500 uppercase tracking-widest border-b-2 border-amber-500/20 pb-0.5">Ver mais</button>
        </div>
        <div className="space-y-4">
          {MOCK_POSTS.map(post => (
            <div key={post.id} className="bg-[var(--slate-50)] p-6 rounded-[2.5rem] border border-[var(--slate-100)] shadow-xl shadow-black/5">
              <div className="flex items-center gap-3 mb-5">
                <div className="p-0.5 bg-gradient-to-tr from-amber-500 to-blue-600 rounded-full">
                  <img src={post.userAvatar} className="w-10 h-10 rounded-full border-2 border-[var(--slate-100)]" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <p className="text-sm font-black text-[var(--text-main)]">{post.userName}</p>
                  <p className="text-[9px] font-black text-[var(--text-muted)] uppercase tracking-widest">1 hora atrás</p>
                </div>
              </div>
              <p className="text-[var(--text-main)] font-medium text-sm leading-relaxed mb-6 opacity-80">{post.content}</p>
              <div className="flex items-center gap-4 pt-4 border-t border-[var(--slate-100)]">
                <button className="flex items-center gap-2 px-4 py-2 bg-[var(--slate-100)] rounded-full border border-[var(--slate-200)] text-amber-500 hover:bg-amber-500 hover:text-slate-950 transition-all group">
                  <Plus className="w-4 h-4" />
                  <span className="text-xs font-black">{post.likes}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSearch = () => {
    const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()));
    
    return (
      <div className="flex flex-col h-full px-6 pt-10 overflow-y-auto no-scrollbar pb-24 theme-transition">
        <h2 className="text-3xl font-black text-[var(--text-main)] mb-8 tracking-tight uppercase">Buscar</h2>
        
        <div className="relative mb-10 text-[var(--text-main)]">
          <Search className="absolute left-5 top-5 w-5 h-5 text-amber-500" />
          <input 
            autoFocus
            type="text"
            placeholder="Usuários, locais, partidas..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
            className="w-full pl-14 pr-6 py-5 bg-[var(--slate-50)] border border-[var(--slate-200)] rounded-3xl focus:ring-2 focus:ring-amber-500 transition-all font-bold placeholder:text-slate-500 text-[var(--text-main)] shadow-xl shadow-black/5"
          />
        </div>

        {searchQuery === '' ? (
          <>
            <div className="mb-12">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Buscas recentes</h3>
                <button onClick={() => setSearchHistory([])} className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Limpar</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {searchHistory.map(item => (
                  <button 
                    key={item.id}
                    onClick={() => setSearchQuery(item.query)}
                    className="px-6 py-3 bg-[var(--slate-50)] rounded-full text-xs font-bold text-[var(--text-muted)] flex items-center gap-3 active:bg-amber-500 active:text-slate-950 transition-all border border-[var(--slate-100)] shadow-lg"
                  >
                    {item.query}
                    <X className="w-4 h-4 text-[var(--slate-400)]" onClick={(e) => { e.stopPropagation(); removeHistoryItem(item.id); }} />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6">Sugestões de locais</h3>
              <div className="space-y-4">
                {['Parque Ibirapuera', 'Quadra da Vila', 'Arena de Areia'].map((local, i) => (
                  <div key={i} className="flex items-center gap-5 p-6 bg-[var(--slate-50)] rounded-[2rem] border border-[var(--slate-100)] shadow-xl active:scale-[0.98] transition-all">
                    <div className="bg-blue-600/10 p-4 rounded-2xl border border-blue-900/20">
                      <MapPin className="w-6 h-6 text-blue-500" />
                    </div>
                    <div>
                      <p className="font-black text-[var(--text-main)] uppercase text-sm tracking-tight">{local}</p>
                      <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">São Paulo, SP</p>
                    </div>
                    <ChevronRight className="w-6 h-6 text-[var(--slate-200)] ml-auto" />
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="space-y-8">
            <div>
              <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-6">Pessoas</h3>
              <div className="space-y-4">
                {filteredUsers.length > 0 ? filteredUsers.map(user => (
                  <div key={user.id} className="flex items-center gap-5 p-5 bg-[var(--slate-50)] rounded-[2.5rem] border border-[var(--slate-100)] shadow-xl">
                    <img src={user.avatar} className="w-16 h-16 rounded-full border-2 border-[var(--slate-200)] object-cover" referrerPolicy="no-referrer" />
                    <div className="flex-1">
                      <p className="font-black text-[var(--text-main)] uppercase text-sm tracking-tight">{user.name}</p>
                      <p className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-widest">{user.position} • {user.friendsCount} amigos</p>
                    </div>
                    <button 
                      onClick={() => toggleFollow(user.id)}
                      className={`px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${user.isFollowing ? 'bg-[var(--slate-100)] text-[var(--text-muted)] border border-[var(--slate-200)]' : 'bg-amber-500 text-slate-950 shadow-lg shadow-amber-900/40 active:scale-95'}`}
                    >
                      {user.isFollowing ? 'Seguindo' : 'Seguir'}
                    </button>
                  </div>
                )) : (
                  <p className="text-center text-[var(--text-muted)] font-bold py-14 uppercase tracking-[0.2em] text-xs">Ninguém encontrado</p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const renderCreate = () => (
    <div className="flex flex-col h-full px-6 pt-10 overflow-y-auto no-scrollbar pb-24 theme-transition">
      <h2 className="text-3xl font-black text-[var(--text-main)] mb-12 tracking-tight uppercase">Criar</h2>

      <div className="grid grid-cols-2 gap-8">
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCreating('game')}
          className="aspect-square bg-[var(--slate-50)] rounded-[3.5rem] flex flex-col items-center justify-center gap-5 border border-[var(--slate-100)] shadow-xl shadow-black/5 hover:border-amber-500/50 transition-all group"
        >
          <div className="bg-[var(--slate-100)] p-6 rounded-3xl shadow-lg shadow-black/5 group-hover:scale-110 transition-all border border-[var(--slate-200)]">
            <MapIcon className="w-10 h-10 text-amber-500" />
          </div>
          <span className="font-black text-[var(--text-muted)] uppercase text-[10px] tracking-[0.2em] group-hover:text-amber-500 transition-colors">nova partida</span>
        </motion.button>
        
        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCreating('post')}
          className="aspect-square bg-[var(--slate-50)] rounded-[3.5rem] flex flex-col items-center justify-center gap-5 border border-[var(--slate-100)] shadow-xl shadow-black/5 hover:border-amber-500/50 transition-all group"
        >
          <div className="bg-[var(--slate-100)] p-6 rounded-3xl shadow-lg border border-[var(--slate-200)] group-hover:scale-110 transition-all">
            <Pencil className="w-10 h-10 text-amber-500" />
          </div>
          <span className="font-black text-[var(--text-muted)] uppercase text-[10px] tracking-[0.2em] group-hover:text-amber-500 transition-colors">novo post</span>
        </motion.button>

        <motion.button 
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsCreating('training')}
          className="aspect-square bg-[var(--slate-50)] rounded-[3.5rem] flex flex-col items-center justify-center gap-5 border border-[var(--slate-100)] shadow-xl shadow-black/5 hover:border-amber-500/50 transition-all group col-span-2"
        >
          <div className="bg-[var(--slate-100)] p-6 rounded-3xl shadow-lg border border-[var(--slate-200)] group-hover:scale-110 transition-all">
            <Volleyball className="w-10 h-10 text-amber-500" />
          </div>
          <span className="font-black text-[var(--text-muted)] uppercase text-[10px] tracking-[0.2em] group-hover:text-amber-500 transition-colors">novo treino ou anúncio</span>
        </motion.button>
      </div>

      <AnimatePresence>
        {isCreating && (
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="fixed inset-0 bg-[var(--bg)] z-50 p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <h3 className="text-2xl font-black text-[var(--text-main)] uppercase tracking-tight">
                {isCreating === 'game' ? 'Nova Partida' : isCreating === 'post' ? 'Novo Post' : 'Novo Treino'}
              </h3>
              <button onClick={() => setIsCreating(null)} className="p-4 bg-[var(--slate-100)] rounded-2xl border border-[var(--slate-200)] shadow-xl">
                <X className="w-6 h-6 text-amber-500" />
              </button>
            </div>

            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-widest ml-1">Título</label>
                <input type="text" placeholder="Ex: Rachão de Sábado" className="w-full px-6 py-5 bg-[var(--slate-50)] text-[var(--text-main)] rounded-[1.5rem] border border-[var(--slate-100)] focus:ring-2 focus:ring-amber-500 placeholder:text-[var(--slate-400)] font-bold transition-all" />
              </div>
              <div className="space-y-3">
                <label className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-widest ml-1">Localização</label>
                <div className="relative">
                  <MapPin className="absolute left-5 top-5 w-5 h-5 text-[var(--slate-400)]" />
                  <input type="text" placeholder="Buscar local..." className="w-full pl-14 pr-6 py-5 bg-[var(--slate-50)] text-[var(--text-main)] rounded-[1.5rem] border border-[var(--slate-100)] focus:ring-2 focus:ring-amber-500 placeholder:text-[var(--slate-400)] font-bold transition-all" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-widest ml-1">Data</label>
                  <input type="date" className="w-full px-6 py-5 bg-[var(--slate-50)] text-[var(--text-main)] rounded-[1.5rem] border border-[var(--slate-100)] focus:ring-2 focus:ring-amber-500 font-bold transition-all" />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-widest ml-1">Hora</label>
                  <input type="time" className="w-full px-6 py-5 bg-[var(--slate-50)] text-[var(--text-main)] rounded-[1.5rem] border border-[var(--slate-100)] focus:ring-2 focus:ring-amber-500 font-bold transition-all" />
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsCreating(null)}
              className="mt-auto mb-10 w-full py-6 bg-yellow-400 text-slate-950 font-black uppercase tracking-[0.2em] rounded-[2rem] shadow-2xl shadow-yellow-900/40 active:scale-95 transition-all text-sm"
            >
              Publicar
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );

  const renderProfile = () => {
    const user = users[0]; // Jonas G.
    return (
      <div className="flex flex-col h-full px-6 pt-10 overflow-y-auto no-scrollbar pb-24 text-[var(--text-main)]">
        <header className="flex justify-between items-center mb-12">
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-4 bg-[var(--slate-50)] rounded-2xl border border-[var(--slate-100)] shadow-lg shadow-black/5"
          >
            <Settings className="w-6 h-6 text-amber-500" />
          </button>
          <h2 className="text-xl font-black uppercase tracking-widest text-[var(--text-main)]">Meu Perfil</h2>
          <button className="p-4 bg-[var(--slate-50)] rounded-2xl border border-[var(--slate-100)] shadow-lg shadow-black/5" onClick={() => setAppState('login')}>
            <LogOut className="w-6 h-6 text-red-500" />
          </button>
        </header>

        <AnimatePresence>
          {isSettingsOpen && (
            <motion.div 
              initial={{ opacity: 0, x: '100%' }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: '100%' }}
              className="fixed inset-0 bg-[var(--bg)] z-[100] p-8 flex flex-col"
            >
              <div className="flex justify-between items-center mb-12">
                <h3 className="text-2xl font-black uppercase tracking-tight text-[var(--text-main)]">Configurações</h3>
                <button onClick={() => setIsSettingsOpen(false)} className="p-4 bg-[var(--slate-100)] rounded-2xl border border-[var(--slate-200)] shadow-xl">
                  <X className="w-6 h-6 text-amber-500" />
                </button>
              </div>

              <div className="flex-1 space-y-4">
                <div className="p-6 bg-[var(--slate-50)] rounded-[2rem] border border-[var(--slate-100)]">
                  <h4 className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-widest mb-6">Tema do Aplicativo</h4>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-[var(--text-main)]">Modo Escuro</span>
                    <button 
                      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                      className={`w-14 h-8 rounded-full relative transition-all ${theme === 'dark' ? 'bg-amber-500' : 'bg-[var(--slate-200)]'}`}
                    >
                      <motion.div 
                        animate={{ x: theme === 'dark' ? 24 : 4 }}
                        className="w-6 h-6 bg-white rounded-full absolute top-1"
                      />
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-widest ml-4">Conta e Privacidade</h4>
                  <button className="w-full p-6 bg-[var(--slate-50)] rounded-[2rem] border border-[var(--slate-100)] flex items-center justify-between group">
                    <span className="font-bold text-sm text-[var(--text-main)]">Editar Perfil</span>
                    <ChevronRight className="w-5 h-5 text-[var(--slate-200)] group-hover:text-amber-500 transition-colors" />
                  </button>
                  <button className="w-full p-6 bg-[var(--slate-50)] rounded-[2rem] border border-[var(--slate-100)] flex items-center justify-between group">
                    <span className="font-bold text-sm text-[var(--text-main)]">Notificações</span>
                    <ChevronRight className="w-5 h-5 text-[var(--slate-200)] group-hover:text-amber-500 transition-colors" />
                  </button>
                  <button className="w-full p-6 bg-red-600/10 rounded-[2rem] border border-red-900/20 flex items-center justify-between group active:bg-red-600/20 transition-all text-[var(--text-main)]">
                    <span className="font-bold text-sm text-red-500">Deletar Conta</span>
                    <X className="w-5 h-5 text-red-500 opacity-40" />
                  </button>
                </div>
              </div>

              <p className="text-center text-[10px] font-black text-[var(--text-muted)] uppercase tracking-[0.4em] mt-auto">
                Volleyball Search v1.0
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex flex-col items-center mb-14">
            <div className="relative mb-8">
              <div className="w-36 h-36 rounded-[4rem] overflow-hidden border-4 border-slate-900 shadow-2xl relative z-10">
                <img 
                  src={user.avatar} 
                  className="w-full h-full object-cover" 
                  referrerPolicy="no-referrer" 
                />
              </div>
              <div className="absolute inset-0 bg-blue-600 blur-3xl opacity-20 -z-0" />
              <motion.button 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute -bottom-2 -right-2 bg-amber-400 p-3.5 rounded-2xl border-4 border-[var(--bg)] shadow-xl z-20"
              >
                <Pencil className="w-4 h-4 text-slate-950" />
              </motion.button>
            </div>
          <h3 className="text-3xl font-black text-[var(--text-main)] tracking-tight uppercase">{user.name}</h3>
          <p className="text-amber-400 font-black text-xs mt-2 uppercase tracking-[0.2em] opacity-80">{user.position}</p>
          
          <div className="flex gap-10 mt-10 w-full justify-center">
            <div className="text-center px-4">
              <p className="text-2xl font-black text-[var(--text-main)]">{user.friendsCount}</p>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">amigos</p>
            </div>
            <div className="w-px h-8 bg-[var(--slate-100)] self-center" />
            <div className="text-center px-4">
              <p className="text-2xl font-black text-[var(--text-main)]">12</p>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">partidas</p>
            </div>
            <div className="w-px h-8 bg-[var(--slate-100)] self-center" />
            <div className="text-center px-4">
              <p className="text-2xl font-black text-[var(--text-main)]">4.8</p>
              <p className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">rating</p>
            </div>
          </div>
        </div>

        <div className="bg-[var(--slate-50)] border border-[var(--slate-100)] rounded-[3rem] p-9 mb-10 shadow-2xl shadow-black/5">
          <div className="flex justify-between items-center mb-10">
            <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">Desempenho Semanal</h4>
            <div className="p-2 bg-blue-600/10 rounded-xl border border-blue-900/20">
              <BarChart3 className="w-5 h-5 text-blue-500" />
            </div>
          </div>
          
          <div className="flex items-end justify-between h-36 gap-3.5 px-2">
            {[40, 70, 45, 90, 60, 85, 50].map((h, i) => (
              <div key={i} className="flex-1 bg-[var(--slate-100)] rounded-2xl h-full relative overflow-hidden group">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${h}%` }}
                    transition={{ delay: i * 0.1, duration: 1.2, ease: "circOut" }}
                    className={`absolute bottom-0 w-full ${i === 3 ? 'bg-amber-500' : 'bg-blue-600'} rounded-t-2xl shadow-lg transition-all group-hover:opacity-80`}
                  />
                  {i === 3 && <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-amber-500 rounded-full animate-pulse" />}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-6 text-[9px] font-black text-slate-600 uppercase tracking-[0.3em] px-2">
            <span>S</span>
            <span>T</span>
            <span>Q</span>
            <span>Q</span>
            <span>S</span>
            <span>S</span>
            <span>D</span>
          </div>
        </div>

        <div className="mb-20">
          <h4 className="text-[10px] font-black text-[var(--text-muted)] uppercase tracking-[0.2em] mb-8">Meus Posts</h4>
          <div className="space-y-4">
            {MOCK_POSTS.filter(p => p.userId === user.id).map(post => (
              <div key={post.id} className="bg-[var(--slate-50)] p-7 rounded-[2.5rem] border border-[var(--slate-100)] shadow-xl shadow-black/5">
                <p className="text-[var(--text-main)] font-medium leading-relaxed text-sm mb-6 opacity-80">{post.content}</p>
                <div className="flex justify-between items-center pt-5 border-t border-[var(--slate-100)]">
                  <span className="text-[9px] font-black text-[var(--text-muted)] uppercase tracking-widest">Postado ontem</span>
                  <div className="flex items-center gap-2 px-4 py-2 bg-[var(--slate-100)] rounded-full border border-[var(--slate-200)] text-amber-500">
                    <span className="text-xs font-black">{post.likes}</span>
                    <Plus className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="mobile-container shadow-2xl overflow-hidden">
      <AnimatePresence mode="wait">
        {appState === 'splash' && renderSplash()}
        {appState === 'login' && renderLogin()}
        {appState === 'main' && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="h-screen flex flex-col"
          >
            <div className="flex-1 overflow-hidden">
              {activeTab === 'home' && renderHome()}
              {activeTab === 'search' && renderSearch()}
              {activeTab === 'create' && renderCreate()}
              {activeTab === 'profile' && renderProfile()}
            </div>

            {/* Bottom Nav */}
            <nav className="h-20 bg-[var(--slate-50)] border-t border-[var(--slate-100)] flex justify-around items-center px-6 safe-bottom theme-transition">
              <button 
                onClick={() => setActiveTab('home')}
                className={`p-3 rounded-2xl transition-all ${activeTab === 'home' ? 'bg-blue-600/10 text-amber-500 shadow-sm shadow-blue-900/20' : 'text-slate-500'}`}
              >
                <div className="flex items-center justify-center gap-0.5 w-7 h-7">
                  <div className={`w-0.5 h-6 rounded-full ${activeTab === 'home' ? 'bg-amber-500' : 'bg-slate-400'}`} />
                  <div className={`flex-1 h-3.5 rounded-[1px] border-y-[1.5px] border-current opacity-60 overflow-hidden flex items-center justify-center`}>
                    <Grid className="w-full h-full scale-[2]" strokeWidth={1.5} />
                  </div>
                  <div className={`w-0.5 h-6 rounded-full ${activeTab === 'home' ? 'bg-amber-500' : 'bg-slate-400'}`} />
                </div>
              </button>
              <button 
                onClick={() => setActiveTab('search')}
                className={`p-3 rounded-2xl transition-all ${activeTab === 'search' ? 'bg-blue-600/10 text-amber-500 shadow-sm shadow-blue-900/20' : 'text-slate-600'}`}
              >
                <Search className={`w-7 h-7 ${activeTab === 'search' ? 'stroke-[3px]' : ''}`} />
              </button>
              <button 
                onClick={() => setActiveTab('create')}
                className={`p-3 rounded-2xl transition-all ${activeTab === 'create' ? 'bg-blue-600/10 text-amber-500 shadow-sm shadow-blue-900/20' : 'text-slate-600'}`}
              >
                <Plus className={`w-7 h-7 ${activeTab === 'create' ? 'stroke-[3px]' : ''}`} />
              </button>
              <button 
                onClick={() => setActiveTab('profile')}
                className={`p-3 rounded-2xl transition-all ${activeTab === 'profile' ? 'bg-blue-600/10 text-amber-500 shadow-sm shadow-blue-900/20' : 'text-slate-600'}`}
              >
                <UserIcon className={`w-7 h-7 ${activeTab === 'profile' ? 'stroke-[3px]' : ''}`} />
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
