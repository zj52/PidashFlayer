# PIDash Tech Stack & Design System

## Tech Stack

| Layer | Technology |
|-------|------------|
| **Framework** | React (SPA) |
| **Build Tool** | Vite |
| **Styling** | Tailwind CSS |
| **Typography Plugin** | @tailwindcss/typography |
| **UI Components** | Radix UI Primitives |
| **Animation** | tailwindcss-animate |
| **Fonts** | Lato (self-hosted .woff files) |

## Color Palette

### Primary Colors
- **Primary (Dark Teal)**: `#083344` (cyan-950) - Headers, buttons, active states
- **Accent (Amber)**: `#fbbf24` (amber-400) - Highlights, focus rings, hover states

### Semantic Colors
- **Error/Destructive**: Red scale (`#ef4444` to `#991b1b`)
- **Success**: Green-700 (`#15803d`)
- **Info/Links**: Sky-500 (`#0ea5e9`) and Blue-600 (`#2563eb`)

### Neutral Colors
- **Backgrounds**: White, Slate-50, Slate-100
- **Text**: Slate-900 (`#0f172a`), Slate-500 (`#64748b`)
- **Borders**: Slate-200 (`#e2e8f0`)

## Typography

### Font Family
```css
font-family: 'Lato', sans-serif;
```

### Font Weights
- Light: 300
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700
- Black: 900

### Font Sizes
- xs: 12px
- sm: 14px
- base: 16px
- lg: 18px
- xl: 20px
- 2xl: 24px
- 3xl: 30px

## Layout

### Container
- Max-width: 1400px
- Horizontal padding: 32px (2rem)
- Centered

## Components (Radix UI)

Based on the CSS, PIDash uses these Radix UI primitives:
- **Select** (dropdown menus)
- **Tabs** (tabbed navigation)
- **Checkbox** (form inputs)
- **Toast** (notifications with swipe gestures)
- **Dialog/Modal** (overlays)

## Shadows
```css
/* Medium shadow */
box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);

/* Large shadow */
box-shadow: 0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
```

## Border Radius
- sm: 2px
- default: 4px
- md: 6px
- lg: 8px
- full: 9999px (pills/circles)

## Recommended NPM Packages

```bash
# Core
npm create vite@latest my-app -- --template react-ts
cd my-app

# Styling
npm install -D tailwindcss postcss autoprefixer
npm install -D @tailwindcss/typography tailwindcss-animate

# UI Components (Radix)
npm install @radix-ui/react-select
npm install @radix-ui/react-tabs
npm install @radix-ui/react-checkbox
npm install @radix-ui/react-dialog
npm install @radix-ui/react-toast
npm install @radix-ui/react-slot

# Or use shadcn/ui which wraps Radix
npx shadcn-ui@latest init
```

## File Structure (Inferred)

```
src/
├── assets/
│   └── index.css          # Tailwind output
├── components/
│   ├── ui/                # Radix-based components
│   │   ├── button.tsx
│   │   ├── select.tsx
│   │   ├── tabs.tsx
│   │   ├── checkbox.tsx
│   │   ├── dialog.tsx
│   │   └── toast.tsx
│   └── ...
├── App.tsx
└── main.tsx

public/
├── fonts/
│   └── lato/
│       ├── lato-regular.woff
│       ├── lato-light.woff
│       ├── lato-bold.woff
│       ├── lato-black.woff
│       └── lato-italic.woff
└── favicon.ico
```
