import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { IconMap } from '../icons';
import { HelpCircle, CheckCircle2, Bookmark } from 'lucide-react';

export default function UseCaseCard({ useCase, isViewed, isBookmarked }) {
  const IconComponent = IconMap[useCase.icon] || HelpCircle;

  return (
    <Link to={`/usecase/${useCase.id}`} className="block h-full group outline-none">
      <motion.div
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.98 }}
        className="h-full glass rounded-2xl p-6 flex flex-col relative overflow-hidden transition-colors group-hover:border-blue-500/50 ring-0 focus-within:ring-2 ring-blue-500"
      >
        {/* Glow effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-transparent to-purple-500/0 group-hover:from-blue-500/10 group-hover:to-purple-500/10 transition-all duration-500 ease-out" />
        
        {/* Status Indicators overlay */}
        <div className="absolute top-4 right-4 flex gap-2">
          {isViewed && (
             <div className="bg-emerald-500/20 text-emerald-300 p-1 rounded-full" title="Viewed">
               <CheckCircle2 className="w-4 h-4" />
             </div>
          )}
          {isBookmarked && (
             <div className="bg-purple-500/20 text-purple-300 p-1 rounded-full" title="Bookmarked">
               <Bookmark className="w-4 h-4 fill-current" />
             </div>
          )}
        </div>

        <div className="mb-4 inline-flex items-center justify-center w-14 h-14 rounded-xl bg-blue-500/20 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors">
          <IconComponent className="w-7 h-7" />
        </div>
        
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400 mb-2">
          {useCase.category}
        </span>
        
        <h3 className="text-xl font-bold text-white mb-3">
          {useCase.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mt-auto">
          {useCase.shortDescription}
        </p>

      </motion.div>
    </Link>
  );
}
