import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Navbar({ onAuthClick }) {
  const { state, dispatch } = useApp();
  const { darkMode, user } = state;
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  return (
    <nav className="sticky top-0 z-50 card-glass border-b border-ink-200/60 dark:border-ink-700/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-brand-500 rounded-xl flex items-center justify-center text-white font-display font-bold text-xl shadow-lg shadow-brand-500/30 group-hover:scale-105 transition-transform">
              G
            </div>
            <div className="hidden sm:block">
              <span className="font-display font-bold text-xl text-ink-900 dark:text-white">GlobalNews</span>
              <span className="font-display font-bold text-xl text-brand-500"> Hub</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <Link to="/" className="nav-link text-sm">Home</Link>
            {user && <Link to="/bookmarks" className="nav-link text-sm">Bookmarks</Link>}
            <Link to="/about" className="nav-link text-sm">About</Link>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <button
              onClick={() => dispatch({ type: 'TOGGLE_DARK' })}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-lg hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
              aria-label="Toggle dark mode"
            >
              {darkMode ? '☀️' : '🌙'}
            </button>

            {/* Auth */}
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
                >
                  <div className="w-7 h-7 bg-brand-500 rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {user.name?.[0]?.toUpperCase()}
                  </div>
                  <span className="hidden sm:block text-sm font-medium text-ink-700 dark:text-ink-300">
                    {user.name?.split(' ')[0]}
                  </span>
                </button>
                {menuOpen && (
                  <div className="absolute right-0 mt-2 w-48 card-glass rounded-xl shadow-xl overflow-hidden">
                    <div className="px-4 py-2 border-b border-ink-200 dark:border-ink-700">
                      <p className="text-xs text-ink-500">{user.email}</p>
                    </div>
                    <Link to="/bookmarks" className="block px-4 py-2 text-sm hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors" onClick={() => setMenuOpen(false)}>
                      🔖 Bookmarks
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onAuthClick}
                className="btn-primary text-sm"
              >
                Sign In
              </button>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden w-10 h-10 rounded-xl flex items-center justify-center hover:bg-ink-100 dark:hover:bg-ink-800 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              <span className="text-ink-600 dark:text-ink-400 text-xl">{menuOpen ? '✕' : '☰'}</span>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-ink-200 dark:border-ink-700 py-3 space-y-1">
            <Link to="/" className="block px-3 py-2 rounded-lg nav-link" onClick={() => setMenuOpen(false)}>Home</Link>
            {user && <Link to="/bookmarks" className="block px-3 py-2 rounded-lg nav-link" onClick={() => setMenuOpen(false)}>Bookmarks</Link>}
            <Link to="/about" className="block px-3 py-2 rounded-lg nav-link" onClick={() => setMenuOpen(false)}>About</Link>
          </div>
        )}
      </div>
    </nav>
  );
}
