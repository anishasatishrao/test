import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Bookmark, CheckCircle2, HelpCircle, Lightbulb, Target } from 'lucide-react';
import { IconMap } from '../icons';
import { useCases } from '../data/useCases';

export default function UseCaseDetail({ markAsViewed, toggleBookmark, bookmarkedIds }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const useCase = useCases.find(uc => uc.id === parseInt(id));

  useEffect(() => {
    if (useCase) {
      markAsViewed(useCase.id);
      window.scrollTo(0, 0);
    }
  }, [useCase, markAsViewed]);

  if (!useCase) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold mb-4">Use Case not found</h2>
        <button onClick={() => navigate('/')} className="text-blue-400 hover:text-blue-300">
          Return Home
        </button>
      </div>
    );
  }

  const isBookmarked = bookmarkedIds.includes(useCase.id);
  const IconComponent = IconMap[useCase.icon] || HelpCircle;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12"
    >
      <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-8 group">
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
        Back to Home
      </Link>

      <div className="glass rounded-3xl p-8 md:p-12 relative overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full pointer-events-none" />
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
          <div className="flex items-center gap-4">
            <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 text-blue-400 border border-blue-500/20 shadow-inner">
              <IconComponent className="w-8 h-8" />
            </div>
            <div>
              <span className="text-sm font-semibold uppercase tracking-widest text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full">
                {useCase.category}
              </span>
              <h1 className="text-3xl md:text-4xl font-bold mt-3 text-white">
                {useCase.title}
              </h1>
            </div>
          </div>
          
          <button 
            onClick={() => toggleBookmark(useCase.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${isBookmarked ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/30' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'}`}
          >
            <Bookmark className={`w-5 h-5 ${isBookmarked ? 'fill-current' : ''}`} />
            {isBookmarked ? 'Saved' : 'Save for later'}
          </button>
        </div>

        <div className="space-y-8 text-slate-300 text-lg leading-relaxed">
          <section>
            <p className="text-xl text-slate-200 font-medium mb-4">
              {useCase.shortDescription}
            </p>
            <p>
              {useCase.fullDescription}
            </p>
          </section>

          <div className="h-px w-full bg-slate-700/50" />

          <section className="bg-slate-900/50 rounded-2xl p-6 border border-slate-700/50">
            <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
              <Lightbulb className="w-6 h-6 text-yellow-400" />
              Real-World Example
            </h3>
            <p className="italic text-slate-400">
              "{useCase.example}"
            </p>
          </section>

          <section>
            <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
              <Target className="w-6 h-6 text-red-400" />
              Why it matters
            </h3>
            <p>
              {useCase.whyItMatters}
            </p>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
