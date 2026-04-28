export const CONTINENTS = [
  { id: 'asia', label: '🌏 Asia', flag: '🌏' },
  { id: 'europe', label: '🌍 Europe', flag: '🌍' },
  { id: 'north-america', label: '🌎 N. America', flag: '🌎' },
  { id: 'south-america', label: '🌎 S. America', flag: '🌎' },
  { id: 'africa', label: '🌍 Africa', flag: '🌍' },
  { id: 'australia', label: '🦘 Australia', flag: '🦘' },
];

export const CATEGORIES = [
  { id: 'all', label: 'All', color: 'bg-ink-200 text-ink-700 dark:bg-ink-700 dark:text-ink-300' },
  { id: 'Finance', label: 'Finance', color: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400' },
  { id: 'Sports', label: 'Sports', color: 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-400' },
  { id: 'Entertainment', label: 'Entertainment', color: 'bg-purple-100 text-purple-700 dark:bg-purple-900/40 dark:text-purple-400' },
  { id: 'Defence', label: 'Defence', color: 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-400' },
  { id: 'Polity', label: 'Polity', color: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-400' },
  { id: 'Health', label: 'Health', color: 'bg-pink-100 text-pink-700 dark:bg-pink-900/40 dark:text-pink-400' },
  { id: 'Environment', label: 'Environment', color: 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-400' },
  { id: 'Other', label: 'Other', color: 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400' },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]));

export const SHARE_PLATFORMS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    icon: '💬',
    color: 'hover:bg-green-500',
    getUrl: (url, title) => `https://wa.me/?text=${encodeURIComponent(`${title} - ${url}`)}`,
  },
  {
    id: 'twitter',
    label: 'Twitter/X',
    icon: '𝕏',
    color: 'hover:bg-ink-900 dark:hover:bg-white dark:hover:text-ink-900',
    getUrl: (url, title) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    icon: '📸',
    color: 'hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500',
    getUrl: (url, title) => `https://www.instagram.com/`,
  },
];
