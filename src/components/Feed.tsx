import React from 'react';
import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react';
import { Post } from '../types';
import { motion } from 'motion/react';

interface FeedProps {
  posts: Post[];
}

export const Feed: React.FC<FeedProps> = ({ posts }) => {
  return (
    <div className="space-y-6 pb-20">
      {posts.map((post) => (
        <motion.div 
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100"
        >
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-3">
              <img 
                src={post.userAvatar} 
                alt={post.userName} 
                className="w-10 h-10 rounded-full object-cover border border-slate-100"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="text-sm font-bold text-slate-800">{post.userName}</h3>
                <p className="text-[10px] text-slate-400">
                  {new Date(post.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </p>
              </div>
            </div>
            <button className="text-slate-400 hover:text-slate-600">
              <MoreHorizontal className="w-5 h-5" />
            </button>
          </div>

          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            {post.content}
          </p>

          <div className="flex items-center gap-6 pt-4 border-t border-slate-50">
            <button className="flex items-center gap-1.5 text-slate-400 hover:text-red-500 transition-colors">
              <Heart className="w-5 h-5" />
              <span className="text-xs font-medium">{post.likes}</span>
            </button>
            <button className="flex items-center gap-1.5 text-slate-400 hover:text-blue-500 transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span className="text-xs font-medium">Comentar</span>
            </button>
            <button className="flex items-center gap-1.5 text-slate-400 hover:text-green-500 transition-colors ml-auto">
              <Share2 className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};
