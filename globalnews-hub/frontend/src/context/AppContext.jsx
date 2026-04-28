import React, { createContext, useContext, useReducer, useEffect } from 'react';

const AppContext = createContext(null);

const initialState = {
  // Theme
  darkMode: localStorage.getItem('darkMode') === 'true',
  // Auth
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token') || null,
  // Filters
  continent: localStorage.getItem('continent') || 'asia',
  category: 'all',
  searchQuery: '',
  // News
  articles: [],
  loading: false,
  error: null,
  page: 1,
  hasMore: true,
  totalResults: 0,
  // Bookmarks (local cache)
  bookmarks: JSON.parse(localStorage.getItem('bookmarks') || '[]'),
  // Share counts cache
  shareCounts: {},
};

function reducer(state, action) {
  switch (action.type) {
    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode };
    case 'SET_USER':
      return { ...state, user: action.payload.user, token: action.payload.token };
    case 'LOGOUT':
      return { ...state, user: null, token: null, bookmarks: [] };
    case 'SET_CONTINENT':
      return { ...state, continent: action.payload, articles: [], page: 1, hasMore: true };
    case 'SET_CATEGORY':
      return { ...state, category: action.payload, articles: [], page: 1, hasMore: true };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload, articles: [], page: 1, hasMore: true };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false };
    case 'APPEND_ARTICLES':
      return {
        ...state,
        articles: action.page === 1 ? action.payload : [...state.articles, ...action.payload],
        totalResults: action.total,
        page: action.page,
        hasMore: action.payload.length > 0 && (state.articles.length + action.payload.length) < action.total,
        loading: false,
        error: null,
      };
    case 'INCREMENT_PAGE':
      return { ...state, page: state.page + 1 };
    case 'ADD_BOOKMARK':
      return { ...state, bookmarks: [action.payload, ...state.bookmarks] };
    case 'REMOVE_BOOKMARK':
      return { ...state, bookmarks: state.bookmarks.filter(b => b.article_url !== action.payload) };
    case 'SET_BOOKMARKS':
      return { ...state, bookmarks: action.payload };
    case 'SET_SHARE_COUNT':
      return { ...state, shareCounts: { ...state.shareCounts, [action.url]: action.count } };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Persist dark mode
  useEffect(() => {
    localStorage.setItem('darkMode', state.darkMode);
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  // Persist auth
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('user', JSON.stringify(state.user));
      localStorage.setItem('token', state.token);
    } else {
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    }
  }, [state.user, state.token]);

  // Persist continent
  useEffect(() => {
    localStorage.setItem('continent', state.continent);
  }, [state.continent]);

  // Persist bookmarks
  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(state.bookmarks));
  }, [state.bookmarks]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
