# Story Walker

Minimal Expo (SDK 57) scaffold for iOS and Android.

## Stack

- Expo Router + TypeScript
- NativeWind (Tailwind CSS)
- Firebase, Supabase, RevenueCat, push notifications, Cloudflare R2 (via Worker)
- Zustand + TanStack Query

## Brand colors

| Token | Hex |
|---|---|
| Persian orange | `#D99058` |
| Light cream | `#F5F0E8` |
| Grey | `#4A4A4A` |
| Light mint | `#C5E8D5` |

## Setup

```bash
cp .env.example .env
npm install
npm start
```

Fill in `.env` with your service keys. Services init gracefully when keys are missing.

## Dev client (required for RevenueCat + native push)

```bash
npx expo prebuild
npx expo run:ios
npx expo run:android
```

## Scripts

| Command | Description |
|---|---|
| `npm start` | Start Expo dev server |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript check |
| `npm run format` | Prettier |

## Project structure

```
app/              Expo Router screens
src/
  config/         Environment config
  providers/      React Query provider
  services/       Firebase, Supabase, RevenueCat, push, R2
  stores/         Zustand stores
  theme/          Brand colors
```

## R2 uploads

The app does not talk to R2 directly. Configure `EXPO_PUBLIC_R2_WORKER_URL` to point at a Cloudflare Worker that returns presigned upload URLs.
