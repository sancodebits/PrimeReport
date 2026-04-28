import React from 'react';
import { useApp } from '../context/AppContext';
import NewsCard from '../components/NewsCard';
import SkeletonGrid from '../components/SkeletonGrid';
import FilterBar from '../components/FilterBar';
import { useNews } from '../hooks/useNews';

export default function Home() {
  const { state } = useApp();
  const { articles, loading, error, hasMore, searchQuery, continent, category } = state;
  const { sentinelRef, refetch } = useNews();

  const isFirstLoad = loading && articles.length === 0;

  const getEmptyMessage = () => {
    if (searchQuery) return `No results found for "${searchQuery}". Try different keywords.`;
    if (category !== 'all') return `No ${category} news found for this region. Try another category.`;
    return 'No news available for this region right now.';
  };

  return (
    <>
      <FilterBar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Results header */}
        {!isFirstLoad && articles.length > 0 && (
          <div className="flex items-center justify-between mb-6">
            <p className="text-ink-500 dark:text-ink-400 text-sm">
              Showing <span className="font-semibold text-ink-700 dark:text-ink-300">{articles.length}</span> articles
              {searchQuery && <> for <em>"{searchQuery}"</em></>}
            </p>
            <button onClick={refetch} className="btn-ghost text-sm py-1.5">
              ↻ Refresh
            </button>
          </div>
        )}

        {/* Error state */}
        {error && (
          <div className="text-center py-16">
            <div className="text-5xl mb-4">⚠️</div>
            <h3 className="font-display text-xl font-semibold mb-2 text-ink-700 dark:text-ink-300">{error}</h3>
            <button onClick={refetch} className="btn-primary mt-4">Try Again</button>
          </div>
        )}

        {/* Loading skeleton */}
        {isFirstLoad && !error && <SkeletonGrid count={9} />}

        {/* News Grid */}
        {!isFirstLoad && articles.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {articles.map((article, i) => (
              <NewsCard key={`${article.id}-${i}`} article={article} index={i % 12} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isFirstLoad && !loading && !error && articles.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">📭</div>
            <h3 className="font-display text-2xl font-semibold mb-3 text-ink-700 dark:text-ink-300">Nothing here yet</h3>
            <p className="text-ink-400 mb-6">{getEmptyMessage()}</p>
            <button onClick={refetch} className="btn-primary">Reload</button>
          </div>
        )}

        {/* Loading more */}
        {loading && articles.length > 0 && (
          <div className="flex justify-center py-8">
            <div className="flex gap-2 items-center text-ink-400">
              <div className="w-2 h-2 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
              <div className="w-2 h-2 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
              <div className="w-2 h-2 bg-brand-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              <span className="text-sm ml-2">Loading more...</span>
            </div>
          </div>
        )}

        {/* End of feed */}
        {!hasMore && articles.length > 0 && !loading && (
          <div className="text-center py-10 text-ink-400 text-sm">
            ✓ You've seen all {articles.length} articles
          </div>
        )}

        {/* Infinite scroll sentinel */}
        <div ref={sentinelRef} className="h-4" />
      </main>
    </>
  );
}
