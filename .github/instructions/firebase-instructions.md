# Firebase Instructions

## Overview
- Firebase Auth (Email/Password) and Firestore are initialized via `utils/firebase.ts`.
- Auth flows are encapsulated in `features/auth/context/index.tsx` with `AuthProvider` and `useAuth()`.
- Auth state drives routing in `app/_layout.tsx` (Splash → AuthLayout/MainLayout).

## Configuration
- `utils/firebase.ts` initializes Firebase using a config object. Current config is hardcoded for development.
- Expected env keys (for production/multi-env):
	- `EXPO_FIREBASE_API_KEY`
	- `EXPO_FIREBASE_AUTH_DOMAIN`
	- `EXPO_FIREBASE_PROJECT_ID`
	- `EXPO_FIREBASE_STORAGE_BUCKET`
	- `EXPO_FIREBASE_MESSAGING_SENDER_ID`
	- `EXPO_FIREBASE_APP_ID`
	- `EXPO_FIREBASE_MEASUREMENT_ID`

Note: The initializer validates `apiKey`, `projectId`, and `appId` and throws if missing.

## Initialization Helpers
- `initFirebase()`: Singleton initializer; returns `{ app, auth, db }`.
- `getFirebaseAuth()`: Returns the `Auth` instance.
- `getFirestoreDb()`: Returns the `Firestore` instance.

## Auth Context
- File: `features/auth/context/index.tsx`.
- Provides `useAuth()` hook and `AuthProvider`.
- API:
	- `isAuthenticated: boolean`
	- `isLoading: boolean`
	- `user: firebase.auth.User | null`
	- `login(email, password)` → stores ID token in `storage` under `authToken`.
	- `signup(email, password)` → stores ID token.
	- `logout()` → signs out and removes `authToken`.
- Listener: `onAuthStateChanged` updates Redux profile slice (`setProfile`) and context state.

## Routing Integration
- File: `app/_layout.tsx`.
- Uses `useAuth()` to determine route:
	- Authenticated users visiting auth routes are redirected to `/(tabs)/home`.
	- Unauthenticated users visiting protected routes are redirected to `/onboarding`.
- Splash screen shown first; then `AuthLayout` or `MainLayout` renders with fade animation.

## Storage
- `utils/storage.ts` wraps SecureStore (native) or localStorage (web).
- Keys used:
	- `authToken`: bearer token stored after login/signup; removed on logout.
	- Theme preference key `user_theme_preference` (Theme instructions).

## Setup Steps
1. Enable Email/Password in Firebase Console → Authentication → Sign-in method.
2. Provide Firebase config via environment variables or wire them in `app.config.js` `extra` field.
3. Install dependencies and run the app.

Commands (PowerShell):
```powershell
pnpm install
pnpm start
```

## Usage Examples
Login:
```ts
import { useAuth } from '@/features/auth/context';
const { login } = useAuth();
await login(email, password);
```

Signup:
```ts
import { useAuth } from '@/features/auth/context';
const { signup } = useAuth();
await signup(email, password);
```

Logout:
```ts
import { useAuth } from '@/features/auth/context';
const { logout } = useAuth();
await logout();
```

Access Firestore:
```ts
import { getFirestoreDb } from '@/utils/firebase';
const db = getFirestoreDb();
```

## Notes
- For production, avoid hardcoding Firebase config; prefer env-based dynamic config.
- Auth tokens are used by the Axios client (`utils/api.ts`) via an interceptor to inject Bearer headers.
- If you see missing config errors, ensure envs are loaded and accessible at runtime.

