import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Home from './pages/Home';
import Bookmarks from './pages/Bookmarks';
import About from './pages/About';

function AppContent() {
  const [showAuth, setShowAuth] = useState(false);

  return (
    <div className="min-h-screen transition-colors duration-300">
      <Navbar onAuthClick={() => setShowAuth(true)} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bookmarks" element={<Bookmarks />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🗺️</div>
            <h2 className="font-display text-3xl font-bold mb-3">Page Not Found</h2>
            <a href="/" className="btn-primary inline-block mt-4">Go Home</a>
          </div>
        } />
      </Routes>

      {/* Footer */}
      <footer className="mt-16 border-t border-ink-200 dark:border-ink-800 py-8 text-center text-ink-400 text-sm">
        <p className="font-display text-base font-semibold text-ink-600 dark:text-ink-400 mb-1">
          🌍 GlobalNews Hub
        </p>
        <p>Built with React, Node.js & NewsAPI · © {new Date().getFullYear()}</p>
      </footer>

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} />}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </AppProvider>
  );
}
