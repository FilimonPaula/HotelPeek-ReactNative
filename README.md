# HotelPeek-ReactNative
HotelPeek is a mobile application built with React Native and Expo that allows users to search for hotels based on location and dates, view detailed information, save favorites, and manage their account. The app is designed to work offline as well, storing relevant data locally using AsyncStorage.
# React Native Smart Reporter (Expo)

A React Native (Expo) app that combines:
- **Firebase** (Authentication, Firestore, Storage)
- **Amadeus API** (hotel search / offers)
- Image capture / selection (camera + gallery) and image handling

> **Security note:** This repository does **not** include any secret keys or credential files.  
> You must create your own local config files (ignored by Git) to run the app.

---

## Features

- User authentication (Firebase Auth)
- Store user data in Firestore
- Upload images to Firebase Storage
- Search hotels using Amadeus API
- Favorite hotels stored locally (AsyncStorage)
- Light/Dark theme toggle
- Offline behavior: cached input/results (where implemented)

---

## Tech Stack

- Expo / React Native
- TypeScript
- Firebase (Auth, Firestore, Storage)
- Amadeus Travel APIs
- expo-camera, expo-image-picker, expo-location
- AsyncStorage

---

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run the app

```bash
npm run start
```

Then press:
- `a` for Android
- `i` for iOS (macOS required)

---

## Required Local Setup (Firebase + Amadeus)

This project expects local configuration files that are **NOT committed to GitHub**.

### Folder structure to create

Create the following folder (if it does not exist):

```
app/services/
```

Then create these files:

- `FirebaseConfig.ts` (in the **project root**, next to `App.tsx`)
- `app/services/amadeus-api.ts`

> Your `.gitignore` should include these files (recommended), or you must ensure they are not committed.

---

# Firebase Setup

## 1) Create a Firebase project
Go to Firebase Console and create a project.

## 2) Enable services
Enable:
- **Authentication** (Email/Password)
- **Firestore Database**
- **Storage**

## 3) Add Firebase config file (local)

Create a file in the project root:

**`FirebaseConfig.ts`**
```ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID",
};

export const FIREBASE_APP = initializeApp(firebaseConfig);
export const FIRESTORE_DB = getFirestore(FIREBASE_APP);
export const FIREBASE_AUTH = getAuth(FIREBASE_APP);
export const FIREBASE_STORAGE = getStorage(FIREBASE_APP);
```

## 4) Firestore rules / Storage rules
Make sure your rules allow the operations your app needs (especially during development).

---

# Amadeus API Setup

## 1) Create an Amadeus developer account
Create an account and an app in the Amadeus developer portal.

You will get:
- `clientId`
- `clientSecret`

## 2) Add Amadeus API file (local)

Create:

**`app/services/amadeus-api.ts`**
```ts
type SearchHotelsParams = {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  price?: string;
};

export const getAccessToken = async (): Promise<string> => {
  const clientId = "YOUR_AMADEUS_CLIENT_ID";
  const clientSecret = "YOUR_AMADEUS_CLIENT_SECRET";

  const response = await fetch(
    "https://test.api.amadeus.com/v1/security/oauth2/token",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: `grant_type=client_credentials&client_id=${clientId}&client_secret=${clientSecret}`,
    }
  );

  const data = await response.json();
  if (!data.access_token) throw new Error("Failed to get access token");
  return data.access_token;
};

// You can implement the rest of your hotel search logic here...
```

> Tip: Start with the **test environment** first (`test.api.amadeus.com`).  
> When you go production, endpoints and approvals may differ.

---

# Images (Photos) Setup



## 1) Local app assets 
Examples:
- `assets/icon.png`
- `assets/adaptive-icon.png`
- `assets/splash-icon.png`

In case of getting the free version of Amadeus.As an image holders for demo use this path:`app\image`



---

## License

MIT License. See `LICENSE`.
