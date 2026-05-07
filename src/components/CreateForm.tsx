import React, { useState } from 'react';
import { X, Volleyball, Type, MapPin, Users, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CreateModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: any) => void;
}

export const CreateModal: React.FC<CreateModalProps> = ({ isOpen, onClose, onSave }) => {
  const [tab, setTab] = useState<'event' | 'post'>('event');
  const [formData, setFormData] = useState({
    title: '',
    type: 'game',
    address: '',
    maxPlayers: 12,
    content: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...formData, tab });
    onClose();
    setFormData({ title: '', type: 'game', address: '', maxPlayers: 12, content: '' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl z-[101] overflow-hidden"
          >
            <div className="p-8">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-2xl font-bold text-slate-800">Criar Novo</h2>
                <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <div className="flex p-1 bg-slate-100 rounded-2xl mb-8">
                <button 
                  onClick={() => setTab('event')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${tab === 'event' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
                >
                  Jogo/Treino
                </button>
                <button 
                  onClick={() => setTab('post')}
                  className={`flex-1 py-2 rounded-xl text-sm font-semibold transition-all ${tab === 'post' ? 'bg-white shadow-sm text-blue-600' : 'text-slate-500'}`}
                >
                  Postagem
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {tab === 'event' ? (
                  <>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase ml-1">Título</label>
                      <div className="relative">
                        <Type className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                        <input 
                          required
                          value={formData.title}
                          onChange={e => setFormData({...formData, title: e.target.value})}
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                          placeholder="Ex: Rachão de Sábado"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase ml-1">Tipo</label>
                        <select 
                          value={formData.type}
                          onChange={e => setFormData({...formData, type: e.target.value})}
                          className="w-full px-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 appearance-none"
                        >
                          <option value="game">Jogo</option>
                          <option value="training">Treino</option>
                        </select>
                      </div>
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-400 uppercase ml-1">Jogadores</label>
                        <div className="relative">
                          <Users className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                          <input 
                            type="number"
                            value={formData.maxPlayers}
                            onChange={e => setFormData({...formData, maxPlayers: parseInt(e.target.value)})}
                            className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-400 uppercase ml-1">Localização</label>
                      <div className="relative">
                        <MapPin className="absolute left-4 top-3.5 w-5 h-5 text-slate-300" />
                        <input 
                          required
                          value={formData.address}
                          onChange={e => setFormData({...formData, address: e.target.value})}
                          className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500"
                          placeholder="Endereço ou nome do parque"
                        />
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-400 uppercase ml-1">O que está acontecendo?</label>
                    <textarea 
                      required
                      value={formData.content}
                      onChange={e => setFormData({...formData, content: e.target.value})}
                      rows={4}
                      className="w-full p-4 bg-slate-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 resize-none"
                      placeholder="Compartilhe sua evolução ou chame a galera..."
                    />
                  </div>
                )}

                <button 
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg shadow-blue-200 hover:bg-blue-700 transition-all active:scale-[0.98] mt-4"
                >
                  Confirmar
                </button>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
