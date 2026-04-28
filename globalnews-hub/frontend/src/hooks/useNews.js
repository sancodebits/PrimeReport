import { useCallback, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { newsAPI } from '../utils/api';

export function useNews() {
  const { state, dispatch } = useApp();
  const { continent, category, searchQuery, page, loading, hasMore } = state;
  const abortRef = useRef(null);

  const fetchArticles = useCallback(async (pageNum = 1) => {
    if (loading && pageNum > 1) return;

    // Abort previous request
    if (abortRef.current) abortRef.current.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });

    try {
      const params = {
        continent,
        page: pageNum,
        pageSize: 12,
      };
      if (category && category !== 'all') params.category = category;
      if (searchQuery) params.q = searchQuery;

      const res = await newsAPI.fetch(params);
      const data = res.data;

      dispatch({
        type: 'APPEND_ARTICLES',
        payload: data.articles,
        total: data.totalResults,
        page: pageNum,
      });
    } catch (err) {
      if (err.name === 'CanceledError' || err.name === 'AbortError') return;
      dispatch({ type: 'SET_ERROR', payload: err.response?.data?.error || 'Failed to load news. Please try again.' });
    }
  }, [continent, category, searchQuery, dispatch]);

  // Fetch on filter change
  useEffect(() => {
    fetchArticles(1);
  }, [continent, category, searchQuery]);

  // Infinite scroll
  const observerRef = useRef(null);
  const sentinelRef = useRef(null);

  useEffect(() => {
    if (observerRef.current) observerRef.current.disconnect();
    observerRef.current = new IntersectionObserver(
      entries => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          fetchArticles(page + 1);
        }
      },
      { threshold: 0.1 }
    );
    if (sentinelRef.current) observerRef.current.observe(sentinelRef.current);
    return () => observerRef.current?.disconnect();
  }, [hasMore, loading, page, fetchArticles]);

  return { sentinelRef, refetch: () => fetchArticles(1) };
}
