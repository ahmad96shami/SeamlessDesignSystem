# Seamless Design System

A portable React + TypeScript component library implementing the **Seamless POS / Lightspeed Helios** design language. Extracted from the SeamlessGo admin dashboard so the same tokens, primitives, and fonts can be dropped into any new React project.

The app renders a single **design-system showcase page** — the living reference for every token and primitive. Use the header controls to preview **light/dark** and **RTL (Arabic) / LTR (English)**.

## Tech stack

- **Vite 6** + **React 19** + **TypeScript** (strict, bundler resolution, `@/*` path alias)
- **Tailwind CSS v4** via `@tailwindcss/vite` (no JS config — tokens live in `src/index.css`)
- **Radix UI** primitives, **lucide-react** icons, **sonner** toasts
- **react-day-picker** + **date-fns** (date picker), **@tanstack/react-table** (data table)
- **react-router-dom** (the App Side Nav: NavLink active states + group navigation)
- **zustand** (theme + language + role store), **i18next** / **react-i18next** (RTL + bilingual labels)

## Scripts

```bash
npm install
npm run dev        # start the showcase at http://localhost:5173
npm run build      # tsc -b && vite build
npm run typecheck  # tsc -b
```

## What's inside

```
src/
├── index.css                 # Helios design tokens (--ls-color-*), shadcn bridge, fonts, radii, shadows
├── lib/cn.ts                 # className merge helper (clsx + tailwind-merge)
├── stores/uiStore.ts         # theme (light/dark) + language (ar/en → rtl/ltr), persisted
├── i18n/                     # minimal bilingual strings the primitives render
├── components/
│   ├── ui/                   # the design-system primitives (button, card, dialog, select, …)
│   ├── data-table/           # server-driven DataTable (tanstack)
│   └── layout/               # AppSidebar (product nav rail), showcase header, side-nav showcase
├── config/nav.ts             # the nav tree (role-gated, icon-driven)
└── pages/DesignSystemPage.tsx  # the single showcase page
```

## Porting into another project

1. Copy `src/index.css` and wire it into your entry (`import './index.css'`) — it carries the full token palette, the shadcn semantic bridge, radii, shadows, and the Sonner restyle. Load **Lato**, **Almarai**, and **Fira Mono** (see `index.html`).
2. Copy `src/lib/cn.ts` and the `@/*` path alias (`vite.config.ts` + `tsconfig.app.json`).
3. Copy the `src/components/ui/*` primitives you need. Two depend on app context:
   - `date-picker.tsx` + `sonner.tsx` read `@/stores/uiStore` (theme + language).
   - `date-picker.tsx`, `searchable-select.tsx`, and `DataTable.tsx` use `react-i18next`.
   Provide an equivalent `uiStore` + i18n namespace (see `src/stores` and `src/i18n`), or inline those few values.
4. Wrap your app in Radix `DirectionProvider` (see `src/app/App.tsx`) so RTL flows through the primitives.

The colors, type, radii, and elevation are all driven by CSS variables, so re-theming is a token edit — no component changes.
