/**
 * PIDash Design System Tokens
 * Extracted from pidash.cornell.edu
 *
 * Tech Stack: React + Vite + Tailwind CSS + Radix UI
 */

export const colors = {
  // Primary brand colors
  primary: {
    DEFAULT: '#083344', // cyan-950 - main dark brand color
    light: '#0e7490',   // cyan-700
    dark: '#083344',    // cyan-950
  },

  // Accent color (golden/amber)
  accent: {
    DEFAULT: '#fbbf24', // amber-400
    light: '#fcd34d',   // amber-300
    dark: '#f59e0b',    // amber-500
  },

  // Semantic colors
  error: {
    50: '#fef2f2',
    100: '#fee2e2',
    300: '#fca5a5',
    400: '#f87171',
    500: '#ef4444',
    600: '#dc2626',
    700: '#b91c1c',
    800: '#991b1b',
  },

  success: {
    700: '#15803d', // green-700
  },

  info: {
    400: '#38bdf8', // sky-400
    500: '#0ea5e9', // sky-500
  },

  link: {
    DEFAULT: '#2563eb', // blue-600
  },

  // Neutral scales
  slate: {
    50: '#f8fafc',
    100: '#f1f5f9',
    200: '#e2e8f0',
    300: '#cbd5e1',
    400: '#94a3b8',
    500: '#64748b',
    800: '#1e293b',
    900: '#0f172a',
    950: '#020617',
  },

  neutral: {
    100: '#f5f5f5',
    200: '#e5e5e5',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    900: '#171717',
  },

  stone: {
    50: '#fafaf9',
    300: '#d6d3d1',
    400: '#a8a29e',
  },

  zinc: {
    100: '#f4f4f5',
    300: '#d4d4d8',
    500: '#71717a',
    600: '#52525b',
  },

  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    500: '#6b7280',
    600: '#4b5563',
  },

  // Base colors
  white: '#ffffff',
  black: '#000000',
  transparent: 'transparent',

  // Special colors found in app
  special: {
    cornell: '#915653', // Cornell-ish maroon/brown
  },
};

export const typography = {
  fontFamily: {
    sans: ['Lato', 'sans-serif'],
    serif: ['Lato', 'serif'], // They use Lato for serif too
    mono: [
      'ui-monospace',
      'SFMono-Regular',
      'Menlo',
      'Monaco',
      'Consolas',
      'Liberation Mono',
      'Courier New',
      'monospace'
    ],
  },

  fontWeight: {
    light: 300,
    normal: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    black: 900,
  },

  fontSize: {
    xs: ['0.75rem', { lineHeight: '1rem' }],       // 12px
    sm: ['0.875rem', { lineHeight: '1.25rem' }],   // 14px
    base: ['1rem', { lineHeight: '1.5rem' }],      // 16px
    lg: ['1.125rem', { lineHeight: '1.75rem' }],   // 18px
    xl: ['1.25rem', { lineHeight: '1.75rem' }],    // 20px
    '2xl': ['1.5rem', { lineHeight: '2rem' }],     // 24px
    '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
  },

  letterSpacing: {
    tight: '-0.025em',
    normal: '0',
    widest: '0.1em',
  },
};

export const spacing = {
  px: '1px',
  0: '0',
  0.5: '0.125rem',  // 2px
  1: '0.25rem',     // 4px
  1.5: '0.375rem',  // 6px
  2: '0.5rem',      // 8px
  2.5: '0.625rem',  // 10px
  3: '0.75rem',     // 12px
  3.5: '0.875rem',  // 14px
  4: '1rem',        // 16px
  5: '1.25rem',     // 20px
  6: '1.5rem',      // 24px
  8: '2rem',        // 32px
  10: '2.5rem',     // 40px
  12: '3rem',       // 48px
  16: '4rem',       // 64px
  24: '6rem',       // 96px
  32: '8rem',       // 128px
};

export const borderRadius = {
  none: '0',
  sm: '0.125rem',   // 2px
  DEFAULT: '0.25rem', // 4px
  md: '0.375rem',   // 6px
  lg: '0.5rem',     // 8px
  full: '9999px',
};

export const shadows = {
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
};

export const container = {
  center: true,
  padding: '2rem', // 32px
  screens: {
    '2xl': '1400px',
  },
};

export const animation = {
  'fade-in': 'fade-in 0.2s ease-in-out forwards',
  'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  'spin': 'spin 1s linear infinite',
};

export const keyframes = {
  'fade-in': {
    '0%': { opacity: '0' },
    '100%': { opacity: '1' },
  },
  'pulse': {
    '50%': { opacity: '0.5' },
  },
  'spin': {
    '100%': { transform: 'rotate(360deg)' },
  },
};

// Z-index scale used in the app
export const zIndex = {
  negative: -1,
  base: 0,
  dropdown: 10,
  modal: 50,
  tooltip: 100,
};
