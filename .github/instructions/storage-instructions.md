# Storage Instructions

This project provides a unified storage utility in `utils/storage.ts` built on Expo SecureStore with a web fallback. Use it for both sensitive and regular app data.

## Implementation Overview
- Native (iOS/Android): `expo-secure-store` (`getItemAsync`, `setItemAsync`, `deleteItemAsync`) — encrypted keychain/keystore.
- Web: `localStorage` — persists across sessions.
- Safe wrappers: `getItem`, `setItem`, `removeItem` with try/catch and warnings on failure.

## API
- `getItem(key: string): Promise<string | null>`: Returns string or `null`.
- `setItem(key: string, value: string): Promise<void>`: Sets a string value.
- `removeItem(key: string): Promise<void>`: Removes a key.
- `clear(): Promise<void>`: Web-only; clears all storage. Native logs a warning.
- `getAllKeys(): Promise<readonly string[]>`: Web-only; returns keys. Native logs a warning and returns `[]`.
- `getJSON<T>(key: keyof typeof STORAGE_KEY): Promise<T | null>`: Reads string and parses JSON.
- `setJSON<T>(key: string, value: T): Promise<void>`: Stringifies and stores JSON.

## Keys
`STORAGE_KEY` constants in `utils/storage.ts`:
- `authToken`
- `tmdbSessionId`
- `tmdbSessionExpiry`
- `tmdbLinkStatus`
- `tmdbLinkData`

Use these to avoid typos where applicable:
```ts
import storage, { STORAGE_KEY } from '@/utils/storage';
await storage.setItem(STORAGE_KEY.authToken, token);
const token = await storage.getItem(STORAGE_KEY.authToken);
await storage.removeItem(STORAGE_KEY.authToken);
```

## Usage Examples
Strings:
```ts
await storage.setItem('theme', 'dark');
const theme = await storage.getItem('theme');
await storage.removeItem('theme');
```

JSON:
```ts
await storage.setJSON('userPrefs', { notifications: true, language: 'en' });
const prefs = await storage.getJSON<{ notifications: boolean; language: string }>('userPrefs');
```

Arrays:
```ts
await storage.setJSON('favorites', [1, 2, 3]);
const favorites = await storage.getJSON<number[]>('favorites');
```

## Platform Notes
- Web-only helpers: `clear()` and `getAllKeys()` — do not rely on them in native code paths.
- Native uses encrypted storage; treat keys as sensitive identifiers.

## Conventions
- Prefer `setJSON/getJSON` for objects and arrays.
- Keep keys centralized via `STORAGE_KEY` when relevant.
- Handle `null` returns from `getItem/getJSON` gracefully in components.

## Error Handling
- Utility logs warnings on failures; propagate user-facing errors at the feature level if needed.

## Common Use Cases
- Auth tokens: `STORAGE_KEY.authToken`
- TMDb session: `STORAGE_KEY.tmdbSessionId`, `STORAGE_KEY.tmdbSessionExpiry`
- Linking status/data: `STORAGE_KEY.tmdbLinkStatus`, `STORAGE_KEY.tmdbLinkData`

## Do's & Don'ts
- Do: Use JSON helpers for structured data.
- Do: Avoid storing highly dynamic keys; use constants.
- Don't: Depend on web-only APIs in native code paths.
- Don't: Store extremely large payloads; consider server-side or database.

## Quick Reference
- File: `utils/storage.ts`
- Import: `import storage, { STORAGE_KEY } from '@/utils/storage'`
