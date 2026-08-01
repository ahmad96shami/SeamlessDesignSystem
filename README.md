# Seamless Design System

A React + TypeScript component library implementing the Helios design language — extracted from the SeamlessGo console so the whole Seamless suite shares one visual language.

The repo renders a single showcase page: every token and primitive, with light/dark and RTL (Arabic) / LTR (English) toggles in the header. Distribution is copy-and-own — a consumer copies the primitives it needs and owns them from then on; the shared contract is the token file.

## Highlights

- ~30 primitives, each rendered in light/dark and RTL/LTR states
- Design tokens as CSS variables in one stylesheet (`src/index.css`) — retheming is a one-file edit
- Arabic-first: RTL flows through Radix `DirectionProvider`, with bilingual labels via i18next

## Stack

Vite · React · TypeScript (strict) · Tailwind CSS v4 · Radix UI · zustand · i18next

## Run it

```bash
npm install
npm run dev   # showcase at http://localhost:5173
```

## Using it in another project

1. Copy `src/index.css` (tokens, shadcn bridge, radii, shadows) and load the Lato, Almarai and Fira Mono fonts (see `index.html`).
2. Copy `src/lib/cn.ts` and the `@/*` path alias (`vite.config.ts` + `tsconfig.app.json`).
3. Copy the primitives you need from `src/components/ui/` — `date-picker`, `sonner`, `searchable-select` and `DataTable` expect a `uiStore` and an i18n namespace (see `src/stores`, `src/i18n`).
4. Wrap the app in Radix `DirectionProvider` so RTL flows through the primitives.
