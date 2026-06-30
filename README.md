# Tanga - Book Summaries App

A cross-platform React Native (Expo) app for discovering and consuming book summaries. Unified codebase replacing the separate [Tanga Android](https://github.com/Aruntejavemula/Tanga) and [Tanga iOS](https://github.com/Aruntejavemula/Tanga-iOS) apps.

## Features

- **Home Feed** - Weekly summary highlight + categorized book summary sections
- **Search & Categories** - Filter by category, search by title/author
- **Library** - Save favorites for quick access
- **Summary Details** - Key learnings, synopsis, recommendations
- **Audio Player** - Podcast and audiobook formats with background playback
- **Rich Insights** - Swipeable insight cards with illustrations
- **AI Prompts** - Ask Tanga AI questions about books
- **Subscriptions** - RevenueCat-powered premium access
- **Authentication** - Google Sign-In, Apple Sign-In, anonymous access
- **Push Notifications** - Firebase Cloud Messaging

## Tech Stack

- **Framework**: React Native + Expo (SDK 57)
- **Language**: TypeScript
- **Navigation**: React Navigation (native stack + bottom tabs)
- **Backend**: Firebase (Firestore, Auth, Storage, Analytics, Crashlytics, Messaging)
- **Payments**: RevenueCat
- **Audio**: expo-av
- **State**: React hooks

## Setup

```bash
# Install dependencies
npm install

# Start development server
npx expo start
```

### Firebase Configuration

1. Create a Firebase project at https://console.firebase.google.com
2. Add iOS and Android apps
3. Download `google-services.json` (Android) and `GoogleService-Info.plist` (iOS) to the project root
4. Enable Authentication (Google, Apple, Anonymous)
5. Set up Firestore with the collections: `summaries`, `categories`, `favorites`, `users`, `weeklySummary`, `prompts`, `richInsights`

### RevenueCat Configuration

1. Create a RevenueCat project at https://app.revenuecat.com
2. Update the API keys in `src/App.tsx`

### Google Sign-In

Update `webClientId` in `src/services/authService.ts` with your Firebase web client ID.

## Project Structure

```
src/
  constants/     # Colors, Firestore schema, categories
  models/        # TypeScript type definitions
  services/      # Firebase repositories (summary, favorite, auth, etc.)
  hooks/         # React hooks for data fetching and state
  components/    # Reusable UI components
  screens/       # Feature screens
  navigation/    # React Navigation setup
assets/          # Images, icons, summaries.json
```

## Building

```bash
# Create development build
npx expo prebuild
npx expo run:ios
npx expo run:android

# Production build with EAS
npx eas build --platform all
```
