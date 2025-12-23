# Apartments Management (Mobile)

This folder contains a **React Native (Expo)** mobile app for an apartments management system.

## Features (starter)
- Authentication flow (mocked) with persisted session (AsyncStorage)
- Tabs: Dashboard, Apartments, Maintenance, Messages, Profile
- Apartments: list, add, detail
- Maintenance: list, create, detail, mark in-progress/resolved
- Messages: conversation list + simple chat UI

## Run
```bash
cd mobile
npm install
npm run android
```

Other options:
```bash
npm run web
npm run ios
```

## Backend (optional)
The starter app runs with **mock data** by default.

If you want to connect to a real backend API, set:
- `EXPO_PUBLIC_API_URL` (e.g. `https://api.example.com`)

Then update `src/api/auth.js` and/or use `src/api/client.js` for real requests.

