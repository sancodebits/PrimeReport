import React, { useCallback, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { CONTINENTS, CATEGORIES } from '../utils/constants';

export default function FilterBar() {
  const { state, dispatch } = useApp();
  const { continent, category, searchQuery } = state;
  const searchTimeout = useRef(null);

  const handleSearch = useCallback((e) => {
    const val = e.target.value;
    clearTimeout(searchTimeout.current);
    searchTimeout.current = setTimeout(() => {
      dispatch({ type: 'SET_SEARCH', payload: val });
    }, 400);
  }, [dispatch]);

  return (
    <div className="hero-gradient text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Title */}
        <div className="text-center mb-8">
          <h1 className="font-display font-bold text-4xl sm:text-5xl mb-2 tracking-tight">
            World News, <span className="text-brand-400">Your Way</span>
          </h1>
          <p className="text-ink-300 text-lg font-light">Real-time news from every corner of the globe</p>
        </div>

        {/* Search */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl">🔍</span>
            <input
              type="text"
              placeholder="Search for news, topics, keywords..."
              defaultValue={searchQuery}
              onChange={handleSearch}
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-white/10 backdrop-blur border border-white/20 text-white placeholder-white/50 focus:outline-none focus:border-brand-400 focus:bg-white/15 transition-all text-base"
            />
          </div>
        </div>

        {/* Continent Filter */}
        <div className="mb-4">
          <p className="text-xs text-white/50 font-mono uppercase tracking-widest mb-3 text-center">Select Region</p>
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide justify-center flex-wrap">
            {CONTINENTS.map(c => (
              <button
                key={c.id}
                onClick={() => dispatch({ type: 'SET_CONTINENT', payload: c.id })}
                className={`continent-btn !rounded-full text-sm border transition-all duration-200 ${
                  continent === c.id
                    ? '!bg-brand-500 !text-white !border-brand-500 shadow-lg shadow-brand-500/30 scale-105'
                    : '!bg-white/10 !text-white/80 !border-white/20 hover:!bg-white/20 hover:!border-white/40'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="bg-white/5 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => dispatch({ type: 'SET_CATEGORY', payload: cat.id })}
                className={`category-badge cursor-pointer whitespace-nowrap transition-all duration-200 ${
                  category === cat.id
                    ? `${cat.color} ring-2 ring-offset-1 ring-offset-transparent ring-current scale-105`
                    : `${cat.color} opacity-60 hover:opacity-100`
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
