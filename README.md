# PWA Template

A starting point for local-first progressive web apps, deployed on Firebase Hosting. Built from the workout-tracker app with the app-specific code stripped out.

## Stack

- **Vue 3** + **TypeScript** + **Vite**
- **Ionic** for mobile-feel UI components (iOS look on every platform)
- **Dexie** (IndexedDB) for on-device storage — no backend, data lives on the device
- **vite-plugin-pwa** for the service worker + install manifest (auto-updates on deploy)
- **Pinia** installed for state (the settings store uses a plain reactive module; use whichever fits)
- **Firebase Hosting** for deployment

## What's included

- Tab shell with a placeholder Home page and a working Settings page (`src/views/`)
- Theme setting (system/light/dark) persisted to the DB, dark by default with no light-flash on boot (`src/stores/settings.ts`, `src/main.ts`)
- Dexie database with a `settings` table, ready to grow (`src/db/db.ts` — see comments there for adding tables and versioning)
- Backup export/import/clear on the Settings page — automatically covers any tables you add (`src/db/backup.ts`)
- `useObservable` composable to bind Dexie `liveQuery` results to Vue refs (`src/composables/useObservable.ts`)
- Linting (oxlint + eslint), formatting (prettier), type-checked builds

## Starting a new app from this template

1. Copy the repo (or use GitHub's template feature), then `npm install`.
2. Rename things:
   - `package.json` → `name`
   - `vite.config.ts` → PWA manifest `name` / `short_name` / `description`
   - `index.html` → `<title>`
   - `src/db/db.ts` → the IndexedDB database name
3. Replace `public/icon.png` (also update the manifest icon entry in `vite.config.ts` if the size changes).
4. Create a Firebase project, then link it: `firebase use --add` (the `.firebaserc` here is intentionally blank so you can't accidentally deploy over another app).
5. Build your app: routes in `src/router/`, pages in `src/views/`, tables in `src/db/`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Type-check + production build to `dist/` |
| `npm run deploy` | Build and deploy to Firebase Hosting |
| `npm run lint` | oxlint + eslint, auto-fixing |
| `npm run format` | Prettier over `src/` |

## Notes

- The router uses hash history — keeps deep links working without server config beyond the SPA rewrite already in `firebase.json`.
- `firebase.json` serves `sw.js` with `no-cache` so deployed updates are picked up promptly.
- The app requests persistent storage (`navigator.storage.persist()`) so the browser is less likely to evict IndexedDB data.
- Play Store path: PWAs can be wrapped as a Trusted Web Activity with [Bubblewrap](https://github.com/GoogleChromeLabs/bubblewrap) once the app is deployed on HTTPS with a valid manifest.
