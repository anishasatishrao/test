import React from 'react';
import { Link } from 'react-router-dom';
import { GitBranch, Bookmark, CheckCircle2 } from 'lucide-react';

export default function Navbar({ bookmarkedCount, viewedCount }) {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-3 group">
            <GitBranch className="w-8 h-8 text-blue-400 group-hover:text-blue-300 transition-colors" />
            <span className="font-bold text-xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
              GitHub Explorer
            </span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-sm font-medium text-slate-300" title="Use Cases Viewed">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{viewedCount}/25 Viewed</span>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium text-slate-300" title="Bookmarked">
              <Bookmark className="w-4 h-4 text-purple-400" />
              <span>{bookmarkedCount}</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
