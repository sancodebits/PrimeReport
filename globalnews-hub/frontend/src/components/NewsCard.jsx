import React, { useState, useCallback } from 'react';
import { useApp } from '../context/AppContext';
import { CATEGORY_MAP, SHARE_PLATFORMS } from '../utils/constants';
import { shareAPI } from '../utils/api';

function formatDate(iso) {
  if (!iso) return '';
  const d = new Date(iso);
  const now = new Date();
  const diff = Math.floor((now - d) / 1000);
  if (diff < 60) return 'Just now';
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export default function NewsCard({ article, index }) {
  const { state, dispatch } = useApp();
  const { user, bookmarks, shareCounts } = state;
  const [imgError, setImgError] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [bookmarkLoading, setBookmarkLoading] = useState(false);

  const catInfo = CATEGORY_MAP[article.category] || CATEGORY_MAP['Other'];
  const isBookmarked = bookmarks.some(b => b.article_url === article.url);
  const shareCount = shareCounts[article.url] || 0;

  const handleShare = useCallback(async (platform) => {
    if (sharing) return;
    setSharing(true);

    if (platform === 'copy') {
      try {
        await navigator.clipboard.writeText(article.url);
        alert('Link copied!');
      } catch {
        prompt('Copy link:', article.url);
      }
    } else {
      const p = SHARE_PLATFORMS.find(p => p.id === platform);
      if (p) window.open(p.getUrl(article.url, article.title), '_blank', 'noopener');
    }

    try {
      const res = await shareAPI.track(article.url, platform);
      dispatch({ type: 'SET_SHARE_COUNT', url: article.url, count: res.data.shareCount });
    } catch {}

    setSharing(false);
    setShareOpen(false);
  }, [article, dispatch, sharing]);

  const handleBookmark = useCallback(async () => {
    if (bookmarkLoading) return;
    setBookmarkLoading(true);

    if (!user) {
      alert('Please sign in to bookmark articles');
      setBookmarkLoading(false);
      return;
    }

    if (isBookmarked) {
      dispatch({ type: 'REMOVE_BOOKMARK', payload: article.url });
    } else {
      dispatch({
        type: 'ADD_BOOKMARK',
        payload: {
          article_url: article.url,
          article_title: article.title,
          article_source: article.source,
          article_image: article.image,
          article_category: article.category,
          article_description: article.summary,
        }
      });
    }

    setBookmarkLoading(false);
  }, [article, user, isBookmarked, dispatch, bookmarkLoading]);

  return (
    <article
      className="news-card animate-fade-in"
      style={{ animationDelay: `${Math.min(index * 60, 400)}ms`, animationFillMode: 'both', opacity: 0 }}
    >
      {/* Image */}
      {article.image && !imgError ? (
        <div className="h-44 overflow-hidden bg-ink-100 dark:bg-ink-800">
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            loading="lazy"
            onError={() => setImgError(true)}
          />
        </div>
      ) : (
        <div className="h-20 bg-gradient-to-br from-brand-500/20 to-ink-300/20 dark:from-brand-900/30 dark:to-ink-700/30 flex items-center justify-center text-3xl">
          {article.category === 'Finance' ? '📈' : article.category === 'Sports' ? '⚽' : article.category === 'Entertainment' ? '🎬' : article.category === 'Defence' ? '🛡️' : article.category === 'Polity' ? '🏛️' : article.category === 'Health' ? '🏥' : article.category === 'Environment' ? '🌿' : '📰'}
        </div>
      )}

      <div className="p-4">
        {/* Category + Source row */}
        <div className="flex items-center justify-between mb-2 gap-2">
          <span className={`category-badge ${catInfo.color}`}>{article.category}</span>
          <span className="text-xs text-ink-400 dark:text-ink-500 truncate max-w-[120px]">{article.source}</span>
        </div>

        {/* Title */}
        <h2 className="font-display font-semibold text-ink-900 dark:text-white text-base leading-snug mb-2 line-clamp-2">
          {article.title}
        </h2>

        {/* Summary */}
        <p className="text-ink-500 dark:text-ink-400 text-sm leading-relaxed line-clamp-3 mb-4">
          {article.summary}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-ink-100 dark:border-ink-700">
          <span className="text-xs text-ink-400 dark:text-ink-500 font-mono">{formatDate(article.publishedAt)}</span>

          <div className="flex items-center gap-1">
            {/* Share count */}
            {shareCount > 0 && (
              <span className="text-xs text-ink-400 mr-1">{shareCount} shares</span>
            )}

            {/* Bookmark */}
            <button
              onClick={handleBookmark}
              className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                isBookmarked
                  ? 'text-brand-500 bg-brand-50 dark:bg-brand-900/20'
                  : 'text-ink-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20'
              }`}
              title={isBookmarked ? 'Remove bookmark' : 'Bookmark'}
            >
              {isBookmarked ? '🔖' : '🤍'}
            </button>

            {/* Share */}
            <div className="relative">
              <button
                onClick={() => setShareOpen(!shareOpen)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all"
                title="Share"
              >
                📤
              </button>

              {shareOpen && (
                <div className="absolute bottom-10 right-0 w-44 card-glass rounded-xl shadow-2xl overflow-hidden z-20 animate-fade-in">
                  {SHARE_PLATFORMS.map(p => (
                    <button
                      key={p.id}
                      onClick={() => handleShare(p.id)}
                      className={`w-full flex items-center gap-2 px-3 py-2 text-sm text-ink-700 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors`}
                    >
                      <span>{p.icon}</span>
                      {p.label}
                    </button>
                  ))}
                  <button
                    onClick={() => handleShare('copy')}
                    className="w-full flex items-center gap-2 px-3 py-2 text-sm text-ink-700 dark:text-ink-300 hover:bg-ink-100 dark:hover:bg-ink-700 transition-colors border-t border-ink-100 dark:border-ink-700"
                  >
                    <span>🔗</span>
                    Copy Link
                  </button>
                </div>
              )}
            </div>

            {/* Read more */}
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg flex items-center justify-center text-ink-400 hover:text-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all text-sm"
              title="Read full article"
            >
              ↗
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
