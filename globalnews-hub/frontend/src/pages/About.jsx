import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="text-center mb-12">
        <div className="w-20 h-20 bg-brand-500 rounded-3xl flex items-center justify-center text-white font-display font-bold text-4xl mx-auto mb-6 shadow-xl shadow-brand-500/30">
          G
        </div>
        <h1 className="font-display text-4xl font-bold text-ink-900 dark:text-white mb-3">About GlobalNews Hub</h1>
        <p className="text-xl text-ink-400">Your window to world events, organized intelligently</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 mb-12">
        {[
          { icon: '🌍', title: 'Global Coverage', desc: 'News from every continent, filtered by region and category for relevance.' },
          { icon: '🤖', title: 'AI Summarization', desc: 'Long articles condensed into 2-3 readable sentences using Claude AI.' },
          { icon: '📤', title: 'Easy Sharing', desc: 'Share articles instantly to WhatsApp, Twitter/X, or copy the link.' },
          { icon: '🔖', title: 'Smart Bookmarks', desc: 'Save articles and access your reading list anytime after signing in.' },
          { icon: '🌙', title: 'Dark Mode', desc: 'Comfortable reading in any lighting condition with a smooth theme toggle.' },
          { icon: '⚡', title: 'Real-time News', desc: 'Live news from NewsAPI with infinite scroll and lazy-loaded images.' },
        ].map(f => (
          <div key={f.title} className="card-glass rounded-2xl p-6">
            <div className="text-3xl mb-3">{f.icon}</div>
            <h3 className="font-display font-semibold text-lg text-ink-800 dark:text-ink-200 mb-2">{f.title}</h3>
            <p className="text-ink-500 dark:text-ink-400 text-sm">{f.desc}</p>
          </div>
        ))}
      </div>

      <div className="card-glass rounded-2xl p-8 text-center">
        <h2 className="font-display text-2xl font-bold mb-3 text-ink-900 dark:text-white">Open Source</h2>
        <p className="text-ink-400 mb-6">
          GlobalNews Hub is open source. Star it on GitHub, report issues, or contribute.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          <a
            href="https://github.com/YOUR_USERNAME/globalnews-hub"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            ⭐ View on GitHub
          </a>
          <Link to="/" className="btn-ghost">← Back to News</Link>
        </div>
      </div>
    </main>
  );
}
