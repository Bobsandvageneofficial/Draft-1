// Centralized color system for the BOBS application
// This file contains all color definitions and utility functions

export const COLORS = {
  // Primary brand colors (Blue)
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },

  // Secondary colors
  secondary: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    600: '#475569',
    700: '#334155',
    800: '#1e293b',
    900: '#0f172a',
  },

  // Semantic colors
  success: {
    50: '#f0fdf4',
    100: '#dcfce7',
    200: '#bbf7d0',
    300: '#86efac',
    400: '#4ade80',
    500: '#22c55e',
    600: '#16a34a',
    700: '#15803d',
    800: '#166534',
    900: '#14532d',
  },

  warning: {
    50: '#fffbeb',
    100: '#fef3c7',
    200: '#fde68a',
    300: '#fcd34d',
    400: '#fbbf24',
    500: '#f59e0b',
    600: '#d97706',
    700: '#b45309',
    800: '#92400e',
    900: '#78350f',
  },

  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    200: '#fecaca',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
    900: '#7f1d1d',
  },

  // Neutral grays
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },

  // Special colors for specific use cases
  accent: {
    yellow: '#fbbf24',
    purple: '#8b5cf6',
    green: '#10b981',
    orange: '#f59e0b',
    red: '#ef4444',
    blue: '#3b82f6',
  },

  // NFT rarity colors
  rarity: {
    common: {
      text: '#6b7280',
      bg: '#f3f4f6',
      darkText: '#9ca3af',
      darkBg: '#374151',
    },
    rare: {
      text: '#7c3aed',
      bg: '#f3e8ff',
      darkText: '#a78bfa',
      darkBg: '#581c87',
    },
    legendary: {
      text: '#d97706',
      bg: '#fef3c7',
      darkText: '#fbbf24',
      darkBg: '#92400e',
    },
  },
} as const;

// Color utility functions
export const getColorClasses = {
  // Primary brand colors
  primaryText: (shade: keyof typeof COLORS.primary = 600) => 
    `text-primary-${shade} dark:text-primary-${shade === 600 ? 400 : shade}`,
  
  primaryBg: (shade: keyof typeof COLORS.primary = 600) => 
    `bg-primary-${shade} dark:bg-primary-${shade === 600 ? 800 : shade}`,
  
  primaryBorder: (shade: keyof typeof COLORS.primary = 200) => 
    `border-primary-${shade} dark:border-primary-${shade === 200 ? 800 : shade}`,

  // Button variants
  primaryButton: () => 
    'bg-primary-600 hover:bg-primary-700 focus:bg-primary-700 text-white',
  
  secondaryButton: () => 
    'bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-600',
  
  ghostButton: () => 
    'text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-700',

  // Status colors
  successText: () => 'text-green-600 dark:text-green-400',
  warningText: () => 'text-yellow-600 dark:text-yellow-400',
  errorText: () => 'text-red-600 dark:text-red-400',
  
  successBg: () => 'bg-green-50 dark:bg-green-900/20',
  warningBg: () => 'bg-yellow-50 dark:bg-yellow-900/20',
  errorBg: () => 'bg-red-50 dark:bg-red-900/20',

  // Interactive states
  hover: (baseColor: string = 'gray') => 
    `hover:bg-${baseColor}-50 dark:hover:bg-${baseColor}-700`,
  
  focus: () => 
    'focus:ring-2 focus:ring-primary-500 focus:border-primary-500',

  // Card and surface colors
  cardBg: () => 
    'bg-white dark:bg-gray-800',
  
  cardBorder: () => 
    'border border-gray-100 dark:border-gray-700',

  // Text colors
  textPrimary: () => 
    'text-gray-900 dark:text-white',
  
  textSecondary: () => 
    'text-gray-600 dark:text-gray-400',
  
  textMuted: () => 
    'text-gray-500 dark:text-gray-500',

  // Background gradients
  primaryGradient: () => 
    'bg-gradient-to-br from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20',
  
  surfaceGradient: () => 
    'bg-gray-50 dark:bg-gray-900',
};

// NFT rarity color helper
export const getRarityColorClasses = (rarity: 'common' | 'rare' | 'legendary') => {
  const colors = COLORS.rarity[rarity];
  return `text-[${colors.text}] dark:text-[${colors.darkText}] bg-[${colors.bg}] dark:bg-[${colors.darkBg}]`;
};

// Activity type color helper
export const getActivityColorClasses = (type: 'buy' | 'sell' | 'transfer' | 'stake') => {
  switch (type) {
    case 'buy': return 'text-green-600 dark:text-green-400';
    case 'sell': return 'text-red-600 dark:text-red-400';
    case 'transfer': return 'text-blue-600 dark:text-blue-400';
    case 'stake': return 'text-purple-600 dark:text-purple-400';
    default: return 'text-gray-600 dark:text-gray-400';
  }
};

// Status color helper
export const getStatusColorClasses = (status: 'done' | 'in-progress' | 'planned' | 'confirmed' | 'pending' | 'failed') => {
  switch (status) {
    case 'done':
    case 'confirmed':
      return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
    case 'in-progress':
    case 'pending':
      return 'bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200';
    case 'planned':
      return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
    case 'failed':
      return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
    default:
      return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
  }
};

export default COLORS;