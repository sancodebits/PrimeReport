import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { CATEGORY_MAP } from '../utils/constants';

function BookmarkCard({ bookmark, onRemove }) {
  const catInfo = CATEGORY_MAP[bookmark.article_category] || CATEGORY_MAP['Other'];

  return (
    <div className="news-card animate-fade-in">
      {bookmark.article_image && (
        <div className="h-36 overflow-hidden">
          <img
            src={bookmark.article_image}
            alt={bookmark.article_title}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={e => e.target.parentElement.remove()}
          />
        </div>
      )}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span className={`category-badge ${catInfo.color}`}>{bookmark.article_category}</span>
          <span className="text-xs text-ink-400">{bookmark.article_source}</span>
        </div>
        <h3 className="font-display font-semibold text-ink-900 dark:text-white text-base leading-snug mb-2 line-clamp-2">
          {bookmark.article_title}
        </h3>
        {bookmark.article_description && (
          <p className="text-sm text-ink-500 dark:text-ink-400 line-clamp-2 mb-3">{bookmark.article_description}</p>
        )}
        <div className="flex items-center justify-between pt-3 border-t border-ink-100 dark:border-ink-700">
          <a
            href={bookmark.article_url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-brand-500 hover:underline font-medium"
          >
            Read article ↗
          </a>
          <button
            onClick={() => onRemove(bookmark.article_url)}
            className="text-sm text-red-400 hover:text-red-600 transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Bookmarks() {
  const { state, dispatch } = useApp();
  const { user, bookmarks } = state;

  if (!user) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <div className="text-6xl mb-4">🔒</div>
        <h2 className="font-display text-3xl font-bold mb-3 text-ink-800 dark:text-ink-200">Sign in to view bookmarks</h2>
        <p className="text-ink-400 mb-6">Save articles and access them anytime.</p>
        <Link to="/" className="btn-primary">Go to Home</Link>
      </div>
    );
  }

  const handleRemove = (url) => {
    dispatch({ type: 'REMOVE_BOOKMARK', payload: url });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="font-display text-3xl font-bold text-ink-900 dark:text-white">My Bookmarks</h1>
          <p className="text-ink-400 mt-1">{bookmarks.length} saved article{bookmarks.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/" className="btn-ghost text-sm">← Back to News</Link>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🤍</div>
          <h3 className="font-display text-2xl font-semibold mb-3 text-ink-700 dark:text-ink-300">No bookmarks yet</h3>
          <p className="text-ink-400 mb-6">Hit the bookmark icon on any article to save it here.</p>
          <Link to="/" className="btn-primary">Browse News</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {bookmarks.map((b, i) => (
            <BookmarkCard key={b.article_url} bookmark={b} onRemove={handleRemove} />
          ))}
        </div>
      )}
    </main>
  );
}
