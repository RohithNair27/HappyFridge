export const APP_NAME = 'HappyFridge';

export const CATEGORIES = [
  { label: 'Cooked Food', icon: '🍲' },
  { label: 'Fruits', icon: '🍎' },
  { label: 'Vegetables', icon: '🥦' },
  { label: 'Snacks', icon: '🍿' },
  { label: 'Other', icon: '📦' },
];

export const FILTER_CATEGORIES = ['All', ...CATEGORIES.map(c => c.label)];

export const FALLBACK_EMOJIS = [
  '🥛',
  '🧃',
  '🍎',
  '🥦',
  '🧀',
  '🍞',
  '🥚',
  '🫙',
  '🥩',
  '🍋',
];

export const STORAGE_KEY = 'products';
