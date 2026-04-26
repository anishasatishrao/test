import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import UseCaseDetail from './pages/UseCaseDetail';
import ChatbotWidget from './components/ChatbotWidget';

function App() {
  // Bonus feature: LocalState persistence
  const [viewedIds, setViewedIds] = useState(() => {
    const saved = localStorage.getItem('github_viewed');
    return saved ? JSON.parse(saved) : [];
  });

  const [bookmarkedIds, setBookmarkedIds] = useState(() => {
    const saved = localStorage.getItem('github_bookmarked');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('github_viewed', JSON.stringify(viewedIds));
  }, [viewedIds]);

  useEffect(() => {
    localStorage.setItem('github_bookmarked', JSON.stringify(bookmarkedIds));
  }, [bookmarkedIds]);

  const markAsViewed = (id) => {
    if (!viewedIds.includes(id)) {
      setViewedIds(prev => [...prev, id]);
    }
  };

  const toggleBookmark = (id) => {
    setBookmarkedIds(prev => 
      prev.includes(id) 
        ? prev.filter(bId => bId !== id)
        : [...prev, id]
    );
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col selection:bg-blue-500/30">
        <Navbar 
          bookmarkedCount={bookmarkedIds.length} 
          viewedCount={viewedIds.length} 
        />
        <main className="flex-1">
          <Routes>
            <Route 
              path="/" 
              element={
                <Home 
                  viewedIds={viewedIds} 
                  bookmarkedIds={bookmarkedIds} 
                />
              } 
            />
            <Route 
              path="/usecase/:id" 
              element={
                <UseCaseDetail 
                  markAsViewed={markAsViewed}
                  toggleBookmark={toggleBookmark}
                  bookmarkedIds={bookmarkedIds}
                />
              } 
            />
          </Routes>
        </main>
        <footer className="py-6 text-center text-slate-500 text-sm border-t border-slate-800">
          Built with React, Tailwind CSS, and Framer Motion.
        </footer>
        <ChatbotWidget />
      </div>
    </Router>
  );
}

export default App;
