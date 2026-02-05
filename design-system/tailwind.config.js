/** @type {import('tailwindcss').Config} */

/**
 * PIDash-style Tailwind Configuration
 * Use this config to create apps that match PIDash's look and feel
 */
export default {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['Lato', 'sans-serif'],
        serif: ['Lato', 'serif'],
      },
      colors: {
        // Primary brand - dark teal/cyan
        primary: {
          DEFAULT: '#083344',
          foreground: '#ffffff',
        },
        // Accent - golden amber
        accent: {
          DEFAULT: '#fbbf24',
          foreground: '#083344',
        },
        // Semantic
        destructive: {
          DEFAULT: '#dc2626',
          foreground: '#ffffff',
        },
        // Background and foreground
        background: '#ffffff',
        foreground: '#0f172a',
        // Card
        card: {
          DEFAULT: '#ffffff',
          foreground: '#0f172a',
        },
        // Popover
        popover: {
          DEFAULT: '#ffffff',
          foreground: '#0f172a',
        },
        // Muted
        muted: {
          DEFAULT: '#f1f5f9',
          foreground: '#64748b',
        },
        // Border
        border: '#e2e8f0',
        // Input
        input: '#e2e8f0',
        // Ring (focus)
        ring: '#083344',
      },
      borderRadius: {
        lg: '0.5rem',
        md: '0.375rem',
        sm: '0.125rem',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.2s ease-in-out forwards',
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
    require('tailwindcss-animate'),
  ],
};
