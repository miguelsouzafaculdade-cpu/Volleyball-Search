import React, { useState } from 'react';
import { Volleyball, MapPin, Users, Clock, X } from 'lucide-react';
import { VolleyballEvent } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface MapViewProps {
  events: VolleyballEvent[];
  onEventClick: (event: VolleyballEvent) => void;
}

export const MapView: React.FC<MapViewProps> = ({ events, onEventClick }) => {
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const selectedEvent = events.find(e => e.id === selectedEventId);

  // Mock Map Visualization since we don't have a real API key for google-map-react in this demo
  // We'll simulate a map area with markers
  return (
    <div className="relative w-full h-full bg-[var(--slate-50)] rounded-3xl overflow-hidden border border-[var(--slate-100)] shadow-inner theme-transition">
      {/* Illustrative Map Background */}
      <div 
        className="absolute inset-0 opacity-100"
        onClick={() => setSelectedEventId(null)}
      >
        <svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 400 300">
          {/* Blocks / Fields */}
          <rect x="0" y="0" width="400" height="300" fill="currentColor" className="text-[var(--slate-50)] opacity-10" />
          
          {/* Roads */}
          <path d="M0,50 L400,80 M0,200 L400,180 M100,0 L120,300 M280,0 L260,300 M50,50 L80,200 M320,80 L350,180" stroke="currentColor" strokeWidth="12" fill="none" opacity="0.1" className="text-[var(--slate-400)] transition-colors" />
          
          {/* Buildings */}
          <rect x="20" y="20" width="40" height="20" fill="#e74c3c" opacity="0.6" rx="2" />
          <rect x="150" y="20" width="30" height="40" fill="#e74c3c" opacity="0.6" rx="2" />
          <rect x="300" y="30" width="50" height="30" fill="#e74c3c" opacity="0.6" rx="2" />
          <rect x="30" y="100" width="40" height="60" fill="#e74c3c" opacity="0.6" rx="2" />
          <rect x="180" y="110" width="60" height="40" fill="#e74c3c" opacity="0.6" rx="2" />
          <rect x="310" y="220" width="60" height="50" fill="#e74c3c" opacity="0.6" rx="2" />
          <rect x="140" y="220" width="40" height="40" fill="#e74c3c" opacity="0.6" rx="2" />
          
          {/* Trees */}
          <circle cx="80" cy="30" r="12" fill="#27ae60" opacity="0.7" />
          <circle cx="95" cy="40" r="10" fill="#2ecc71" opacity="0.7" />
          <circle cx="240" cy="50" r="15" fill="#27ae60" opacity="0.7" />
          <circle cx="210" cy="240" r="18" fill="#27ae60" opacity="0.7" />
          <circle cx="235" cy="255" r="14" fill="#2ecc71" opacity="0.7" />
          <circle cx="50" cy="260" r="15" fill="#27ae60" opacity="0.7" />
        </svg>
      </div>
      
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="text-slate-400 text-6xl font-black opacity-5 select-none tracking-widest uppercase">Quadras Próximas</div>
      </div>

      {events.map((event) => {
        // Map lat/lng to some relative positions for the mock
        const left = ((event.location.lng + 46.7) * 500) % 100;
        const top = ((event.location.lat + 23.6) * 500) % 100;

        return (
          <motion.div
            key={event.id}
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.2, zIndex: 20 }}
            className={`absolute cursor-pointer group ${selectedEventId === event.id ? 'z-30' : 'z-10'}`}
            style={{ left: `${left}%`, top: `${top}%` }}
            onClick={(e) => {
              e.stopPropagation();
              setSelectedEventId(event.id);
              onEventClick(event);
            }}
          >
            <div className="relative">
              <div className={`p-2 rounded-full shadow-2xl border-2 border-white flex items-center justify-center ${event.type === 'game' ? 'bg-amber-500' : 'bg-blue-600'}`}>
                <Volleyball className={`w-5 h-5 ${event.type === 'game' ? 'text-white' : 'text-white'}`} />
              </div>
              
              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20">
                <div className="bg-[var(--slate-50)] text-[var(--text-main)] text-[10px] font-black py-1 px-3 rounded-lg whitespace-nowrap shadow-xl uppercase tracking-widest border border-[var(--slate-100)]">
                  {event.title}
                </div>
              </div>

              {/* Pulse effect for "real-time" */}
              <div className={`absolute inset-0 rounded-full animate-ping opacity-40 ${event.type === 'game' ? 'bg-amber-500' : 'bg-blue-600'}`} />
            </div>
          </motion.div>
        );
      })}

      {/* Info Block (Popup) */}
      <AnimatePresence>
        {selectedEvent && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            className="absolute bottom-4 left-4 right-4 bg-[var(--slate-50)] rounded-3xl p-5 shadow-2xl border border-[var(--slate-100)] z-50 flex items-start gap-4 theme-transition"
          >
            <div className={`p-4 rounded-2xl shadow-lg ${selectedEvent.type === 'game' ? 'bg-amber-500' : 'bg-blue-600'}`}>
              <Volleyball className="w-6 h-6 text-white" />
            </div>
            
            <div className="flex-1 min-w-0 text-left">
              <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-1">
                {selectedEvent.type === 'game' ? 'RACHA' : 'TREINO'} • {selectedEvent.playersCount}/{selectedEvent.maxPlayers} VAGAS
              </p>
              <h4 className="text-lg font-black text-[var(--text-main)] leading-tight uppercase truncate">
                {selectedEvent.title}
              </h4>
              <div className="flex items-center gap-3 mt-2 text-[10px] font-bold text-[var(--text-muted)]">
                <div className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  <span>18:30 • HOJE</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <button 
                onClick={() => setSelectedEventId(null)}
                className="p-2 bg-[var(--slate-100)] rounded-full hover:bg-[var(--slate-200)] transition-colors ml-auto"
              >
                <X className="w-4 h-4 text-[var(--slate-400)]" />
              </button>
              <button className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest ${selectedEvent.type === 'game' ? 'bg-amber-500 text-white' : 'bg-blue-600 text-white'}`}>
                Entrar
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Legend - Only show if no event is selected */}
      <AnimatePresence>
        {!selectedEvent && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute bottom-4 left-4 bg-[var(--slate-50)]/90 backdrop-blur-md p-3 rounded-2xl shadow-xl border border-[var(--slate-100)] text-[10px] font-bold space-y-2 uppercase tracking-widest text-[var(--text-main)] pointer-events-none theme-transition"
          >
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-lg shadow-amber-500/20" />
              <span>Jogos</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-blue-600 shadow-lg shadow-blue-500/20" />
              <span>Treinos</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
