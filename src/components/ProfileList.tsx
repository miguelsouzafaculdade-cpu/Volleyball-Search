import React from 'react';
import { UserPlus, UserCheck } from 'lucide-react';
import { User } from '../types';
import { motion } from 'motion/react';

interface ProfileListProps {
  users: User[];
  onToggleFollow: (id: string) => void;
}

export const ProfileList: React.FC<ProfileListProps> = ({ users, onToggleFollow }) => {
  return (
    <div className="space-y-4">
      <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Pessoas para seguir</h2>
      {users.map((user) => (
        <motion.div 
          key={user.id}
          whileHover={{ x: 5 }}
          className="flex items-center justify-between p-3 bg-white rounded-2xl border border-slate-50 shadow-sm"
        >
          <div className="flex items-center gap-3">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-10 h-10 rounded-full object-cover"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-semibold text-slate-700">{user.name}</span>
          </div>
          <button 
            onClick={() => onToggleFollow(user.id)}
            className={`p-2 rounded-xl transition-all ${
              user.isFollowing 
                ? 'bg-slate-100 text-slate-400' 
                : 'bg-blue-50 text-blue-600 hover:bg-blue-100'
            }`}
          >
            {user.isFollowing ? <UserCheck className="w-5 h-5" /> : <UserPlus className="w-5 h-5" />}
          </button>
        </motion.div>
      ))}
    </div>
  );
};
