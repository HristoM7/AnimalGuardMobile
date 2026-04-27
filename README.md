# AnimalGuard Mobile

Mobile application for the AnimalGuard diploma project.

The app is built with React Native, Expo Router, and Supabase. It provides three main screens:

- Events: loads detections from Supabase and displays signed image URLs.
- Live: controls and displays the MJPEG livestream.
- Settings: manages Guard Mode and the notification email for the device.

## Requirements

- Node.js
- npm
- Expo CLI through `npx expo`

## Setup

```bash
npm install
```

Create a local `.env` file with the required Expo public variables:

```env
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
EXPO_PUBLIC_SUPABASE_BUCKET=photos
EXPO_PUBLIC_DEVICE_ID=icopi-001
EXPO_PUBLIC_STREAM_URL=
```

## Start

Run commands from the project root:

```bash
npx expo start
```
