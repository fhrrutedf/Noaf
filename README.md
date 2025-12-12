# Noaf (Next.js medical shell)

RTL-first medical admin shell scaffolded with **Next.js (App Router) + TypeScript**, Arabic default locale with English toggle, MUI-based responsive layout, and a persisted client-side state store.

## Tech

- Next.js (App Router) + TypeScript
- i18n: `next-intl` (locales: `ar` default, `en`)
- UI: MUI (light/dark modes, RTL via `stylis-plugin-rtl`)
- State: Zustand
- Persistence: IndexedDB (Dexie) with `localStorage` fallback
- Lightweight encryption helper: Web Crypto (AES-GCM)
- Tooling: ESLint, Prettier, Jest + React Testing Library

## Getting started

```bash
npm install
npm run dev
```

Open:

- Arabic (default): http://localhost:3000/ar
- English: http://localhost:3000/en

## Scripts

- `npm run dev` – local dev server
- `npm run build` – production build
- `npm run start` – run production server
- `npm run lint` – ESLint (Next.js config)
- `npm run typecheck` – TypeScript check
- `npm run test` – Jest/RTL
- `npm run format` – Prettier check

## i18n / RTL

- Locale routing is handled by `middleware.ts` using `next-intl`.
- Translations live in `src/messages/{ar,en}.json`.
- The `<html dir>` attribute is set per locale (`ar` => `rtl`, `en` => `ltr`).

Use the language toggle in the top bar to switch locales.

## Layout

A responsive **sidebar + top bar** shell is implemented in `src/components/layout/AppShell.tsx`.

- Permanent drawer on desktop
- Temporary drawer on mobile
- Accessible controls (aria labels) for menu/theme/language actions

## Persisted state (Zustand + Dexie)

The app store (`src/store/useAppStore.ts`) is persisted under the key `noaf_app_store`:

- Primary backend: IndexedDB via Dexie (`src/lib/storage/kv.ts`)
- Fallback: `localStorage`

### Encryption

Persistence is wrapped with a small Web Crypto helper (`src/lib/crypto/encryption.ts`) using AES-GCM.

Configure the passphrase via:

```bash
NEXT_PUBLIC_STORE_PASSPHRASE=change-me
```

If Web Crypto is unavailable, values are stored as plain JSON.

## Routes / Modules

Scaffolded sections:

- Dashboard (`/ar`, `/en`)
- Patients
- Appointments
- Staff
- Billing
- Pharmacy
- Lab
- 3D Diagnostics
- Reports
- Messages (stub internal messaging center)
- Settings

## Notes

This repository is a **bootstrap shell**: pages contain placeholders that can be incrementally replaced with real module implementations.
