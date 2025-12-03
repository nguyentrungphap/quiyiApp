# Copilot Instructions for React Native Expo Project

## Project Overview
This is a React Native mobile app built with Expo SDK 54 and Expo Router 6 for file-based routing. The project uses TypeScript (strict mode), React 19, and targets iOS, Android, and web platforms with the new React Native architecture enabled. The app is a movie browsing application powered by TMDb API with Firebase authentication.

**Package Manager:** Use `pnpm` exclusively (specified in `package.json` via `packageManager` field).

> See also: `./structure-instructions.md` for project structure, API placement, and module conventions.

> See also: `./react-native-instructions.md` for React Native specific guidelines.

> See also: `./firebase-instructions.md` for Firebase integration details.

> See also: `./redux-instructions.md` for Redux Toolkit state management patterns.

> See also: `./theming-instructions.md` for theming and styled components.

> See also: `./i18n-instructions.md` for internationalization setup.

> See also: `./api-instructions.md` for API client configuration and usage.

> See also: `./storage-instructions.md` for storage utility details.

> See also: `./tech-stack-instructions.md` for key dependencies and libraries used.

> See also: `./typescript-instructions.md` for TypeScript best practices.

> See also: `./hooks-instructions.md` for custom hooks available in the project.

> See also: `./component-instructions.md` for common themed components and usage patterns.

> See also: `./cloudinary-instructions.md` for Cloudinary image upload flow.

> See also `./firebase-instructions.md` for Firebase authentication and Firestore usage.

## Quick Reference

### Most Common Imports
```typescript
// Routing
import { router } from 'expo-router';
router.push('/(tabs)/home');

// State Management
import { useAppDispatch, useAppSelector } from '@/hooks';
const dispatch = useAppDispatch();

// Authentication
import { useAuth } from '@/features/auth/context';
const { isAuthenticated, user, login, logout } = useAuth();

// Theming
import { useTheme } from '@/shared/hooks/use-theme';
const { colors, fonts, isDark } = useTheme();

// i18n
import { useTranslation } from 'react-i18next';
const { t } = useTranslation();

// Storage
import storage from '@/utils/storage';
await storage.setItem('key', 'value');
await storage.setJSON('key', { complex: 'object' });
```

### Project Structure Quick Map
- `app/` → Screens (file-based routing)
- `api/` → External API modules (themoviedb, etc.)
- `config/` → Environment and provider configs (Cloudinary, ENV)
- `constants/` → App-wide constants (theme, routes, etc.)
- `contexts/` → React contexts (ThemeContext, LanguageContext)
- `assets/` → Static assets (images, icons)
- `features/` → Feature modules (auth, explore, home, profile)
- `shared/` → Reusable components, hooks, contexts, constants
- `store/` → Redux slices (auth, movies, profile)
- `utils/` → Utilities (api, storage, firebase, i18n, cloudinary)
- `hooks/` → Custom hooks (useToggle, useDebounce, useMount, etc.)
- `locales/` → Translation files (en.json, vi.json)
- `types/` → TypeScript global types and interfaces

## Architecture & Key Patterns

### File-Based Routing (Expo Router)
- Routes live in `app/` directory with special naming conventions:
  - `_layout.tsx` defines nested navigation structure
  - `(tabs)/` creates a tab navigation group (parentheses hide from URL)
  - `modal.tsx` displays as a modal presentation
- Entry point is `app/_layout.tsx` which wraps app in multiple providers (Redux Provider → ThemeProvider → AuthProvider → LanguageProvider → PaperProvider → NavigationThemeProvider)
- Typed routes enabled via `experiments.typedRoutes` in `app.json`
- **Route Protection**: `AppContent` component checks `isAuthenticated` from `AuthContext` and redirects:
  - Authenticated users on auth routes → `/(tabs)/home`
  - Unauthenticated users on protected routes → `/onboarding`
  - Auth routes: `/login`, `/signup`, `/onboarding`, `/forgot-password`, `/check-email`, `/reset-password`

### Theme System
- **Purple-themed color palette** inspired by Duolingo Max, Linear app, and AI tools
- Light mode: Background `#FAF7FF`, Cards `#FFFFFF`, Primary `#7B2FF7` (Violet)
- Dark mode: Background `#0F071A`, Cards `#1A0F2C`, Primary `#B176FF` (Light Violet)
- Gradient options: `#7B2FF7` → `#E100FF` (light), `#B176FF` → `#FF54FF` (dark)
- Platform-specific font system using `Platform.select()`
- Theme-aware components pattern:
  - `ThemedText` and `ThemedView` accept `lightColor`/`darkColor` props
  - Use `useThemeColor` hook for dynamic color resolution
  - Always import `useColorScheme` from `@/hooks/use-color-scheme` (not React Native directly)

### Internationalization (i18n)
- Uses `react-i18next` and `i18next` for multi-language support
- Supported languages: English (`en`) and Vietnamese (`vi`)
- Translation files located in `locales/` directory (`en.json`, `vi.json`)
- Language context in `contexts/LanguageContext.tsx` manages language state and persistence
- Use `useTranslation` hook to access `t()` function for translating strings
- Example: `const { t } = useTranslation(); <Text>{t('common.loading')}</Text>`
- Language is persisted using AsyncStorage and automatically loaded on app start
- Language can be changed via the Profile screen's Language modal
- **All user-facing text in the app has been internationalized** including:
  - Authentication screens (login, signup)
  - Profile screen and modals (edit profile, change password, language, theme)
  - Navigation tabs
  - Onboarding carousel
  - Modal screens
  - Home and Explore screens

### Feature-Based Architecture
The codebase follows a feature-based modular structure:
- **`features/`** - Feature modules with self-contained components, contexts, layouts
  - `auth/` - Authentication flows (SplashScreen, Onboarding, login/signup)
  - `explore/` - Movie browsing (List + Detail views)
  - `home/` - Home screen content
  - `profile/` - User profile management (EditProfileModal, ChangePasswordModal)
- **`shared/`** - Reusable components, contexts, hooks, layouts, UI primitives
  - `components/` - Themed wrappers (ThemedView, ThemedText, ThemedButton, etc.)
  - `ui/` - Platform-specific primitives (icon-symbol, collapsible)
  - `contexts/` - ThemeContext for app-wide theme management
  - `hooks/` - Theme-specific hooks (useColorScheme, useTheme, useThemeColor)
- **`app/`** - Route screens and layouts (file-based routing via Expo Router)
- **Pattern**: iOS uses SF Symbols (`icon-symbol.ios.tsx`), Android/web map to Material Icons via `MAPPING` object (`icon-symbol.tsx`)

### Common Themed Components
The project uses a consistent set of themed components that automatically adapt to light/dark mode and follow iOS design principles (rounded corners, subtle shadows):

#### Core Components
- **`ThemedView`**: Container with theme-aware background
- **`ThemedText`**: Text with theme-aware color, optional type variants, and alignment support (`align: 'left' | 'center' | 'right' | 'justify'`)
- **`ThemedButton`**: Interactive button with modern styling (rounded corners, subtle shadows, Duolingo Max-inspired design), variants (primary/secondary/danger/outline/gradient), sizes (sm/md/lg), loading states, text alignment (`align: 'left' | 'center' | 'right'`), and cross-platform elevation

#### Form Components
- **`ThemedTextInput`**: Text input field with theme-aware styling, rounded borders, and subtle shadows
  ```typescript
  <ThemedTextInput
    placeholder="Enter text"
    value={value}
    onChangeText={setValue}
    containerStyle={{ marginVertical: 10 }}
  />
  ```

#### Layout Components
- **`ThemedCard`**: Card container with elevation/shadow variants and flex alignment support (`align: 'flex-start' | 'center' | 'flex-end' | 'stretch'`, `justify: 'flex-start' | 'center' | 'flex-end' | 'space-between' | 'space-around' | 'space-evenly'`)
  ```typescript
  <ThemedCard variant="elevated">
    <ThemedText>Card content</ThemedText>
  </ThemedCard>
  ```

#### Overlay Components
- **`ThemedModal`**: Modal dialog with iOS-style presentation (slide up from bottom)
  ```typescript
  <ThemedModal visible={isVisible} onRequestClose={() => setVisible(false)}>
    <ThemedText>Modal content</ThemedText>
  </ThemedModal>
  ```

#### Usage Pattern
```typescript
import ThemedButton from '@/shared/components/themed-button';
import ThemedTextInput from '@/shared/components/themed-text-input';
import ThemedCard from '@/shared/components/themed-card';
import ThemedModal from '@/shared/components/themed-modal';

// Use in components for consistent theming
<ThemedCard variant="elevated">
  <ThemedTextInput placeholder="Email" />
  <ThemedButton title="Submit" variant="primary" />
</ThemedCard>
```

### API Setup (Axios)
- Centralized HTTP client in `utils/api.ts` using Axios
- **Base URL**: Configured via `EXPO_PUBLIC_API_URL` environment variable
- **Authentication**: Automatic Bearer token injection from SecureStore (`authToken` key)
- **Error Handling**: Response interceptor handles 401 (unauthorized), 5xx (server errors), and network errors
- **Timeout**: 10 seconds default timeout
- **Usage**: Import `api` from `@/utils/api` and use standard Axios methods
- Example: `const response = await api.get('/endpoint');`
- **TMDb API**: Separate `tmdbApi` instance for The Movie Database with API key and Read Access Token configured via `EXPO_PUBLIC_TMDB_API_KEY` and `EXPO_PUBLIC_TMDB_ACCESS_TOKEN` environment variables
- Example: `const response = await tmdbApi.get('/movie/popular');`

### Storage Utility (`utils/storage.ts`)
Unified storage interface using **Expo SecureStore** for secure, encrypted data persistence across all platforms.

#### Platform-Specific Implementation
- **Web**: Uses `localStorage` (persists across sessions)
- **Native (iOS/Android)**: Uses `expo-secure-store` (encrypted keychain/keystore)

All data is stored securely with encryption on native platforms, making it suitable for both sensitive data (tokens, passwords) and regular app data (preferences, cache, favorites).

#### Basic Usage
```typescript
import storage from '@/utils/storage';

// String values
await storage.setItem('theme', 'dark');
const theme = await storage.getItem('theme');
await storage.removeItem('theme');

// JSON objects (recommended for complex data)
await storage.setJSON('userPrefs', { notifications: true, language: 'en' });
const prefs = await storage.getJSON<{ notifications: boolean; language: string }>('userPrefs');

// Arrays
await storage.setJSON('favorites', [1, 2, 3]);
const favorites = await storage.getJSON<number[]>('favorites');
```

#### Common Use Cases
**Authentication:**
```typescript
await storage.setItem('authToken', token);
const token = await storage.getItem('authToken');
await storage.removeItem('authToken');
```

**User Preferences:**
```typescript
await storage.setJSON('userPrefs', { theme: 'dark', language: 'en' });
const prefs = await storage.getJSON<UserPrefs>('userPrefs');
```

**Complex Data (favorites, comments):**
```typescript
await storage.setJSON('@favorites', favoriteMovies);
const favorites = await storage.getJSON<FavoriteMovie[]>('@favorites');

await storage.setJSON('@comments', commentsObject);
const comments = await storage.getJSON<{ [movieId: number]: MovieComments }>('@comments');
```

#### Utility Methods
```typescript
// Get all keys (web only)
const keys = await storage.getAllKeys();

// Clear all storage (web only)
await storage.clear();
```

> **Note:** `getAllKeys()` and `clear()` are only supported on web. On native platforms, SecureStore doesn't support listing or clearing all keys.

#### Named Exports
All functions are also available as named exports:
```typescript
import { getItem, setItem, removeItem, getJSON, setJSON } from '@/utils/storage';
```

#### Migration Notes
- Replaced `@react-native-async-storage/async-storage` with `expo-secure-store`
- All data is now encrypted on native platforms
- API remains similar for easy migration
- Use `storage.getJSON()` / `storage.setJSON()` for objects and arrays

### Custom Hooks
The project includes several custom hooks for common functionality:

#### ✅ **Fully Implemented Hooks**
- **`useAppDispatch`**: Typed dispatch hook for Redux actions
- **`useAppSelector`**: Typed selector hook for Redux state
- **`useToggle(initialValue?)`**: Boolean toggle state management
  ```typescript
  const [isOpen, toggleOpen, setOpen] = useToggle(false);
  ```
- **`useBoolean(initial?)`**: Boolean state with convenient methods
  ```typescript
  const { value, setTrue, setFalse, toggle } = useBoolean(false);
  ```
- **`useOnClickOutside(ref, callback, enabled?)`**: Detect clicks outside elements (web-focused)
  ```typescript
  const ref = useRef(null);
  useOnClickOutside(ref, () => setIsOpen(false));
  ```
- **`useDebounce(value, delay?)`**: Debounce values for search/API calls
  ```typescript
  const debouncedSearch = useDebounce(searchTerm, 500);
  ```
- **`useMounted()`**: Check if component is mounted
  ```typescript
  const isMounted = useMounted();
  if (isMounted.current) setState(data);
  ```
- **`useTheme()`**: Access current theme colors and fonts
  ```typescript
  const { colors, fonts, isDark } = useTheme();
  ```

#### 📋 **Basic Implementation Hooks** (Need TypeScript improvements)
- **`useAppState()`**: Monitor app state (active/background/inactive)
  ```typescript
  const appState = useAppState(); // 'active' | 'background' | 'inactive'
  ```
- **`useBackHandler(handler)`**: Handle Android back button
  ```typescript
  useBackHandler(() => {
    // Handle back press
    return true; // Prevent default
  });
  ```
- **`useFetch(url, options?)`**: Basic fetch hook with loading/error states
  ```typescript
  const { data, loading, error } = useFetch('/api/data');
  ```
- **`useInterval(callback, delay?)`**: Set up intervals that clean up automatically
- **`useTimeout(callback, delay?)`**: Set up timeouts that clean up automatically
- **`usePrevious(value)`**: Get previous value of a state/prop
- **`useFirstRender()`**: Check if this is the first render

#### 🚧 **Empty/Stub Hooks** (Need implementation)
- `useAppFocus` - App focus/blur detection
- `useClipboardSync` - Clipboard synchronization
- `useDimensionsChange` - Screen dimensions changes
- `useEventListener` - DOM event listeners
- `useIsMounted` - Alternative mount check (similar to useMounted)
- `useKeyboard` - Keyboard visibility monitoring
- `useMount` - Mount effect (similar to useEffect with [])
- `useOnlineStatus` - Network connectivity status
- `useRetry` - Retry logic for failed operations
- `useStepper` - Step-by-step wizard state
- `useThrottle` - Throttle function calls

#### 🎨 **Theme Hooks** (Shared)
- **`useColorScheme()`**: Get current color scheme ('light' | 'dark')
- **`useThemeColor(props, colorName)`**: Get theme-aware color with overrides
  ```typescript
  const backgroundColor = useThemeColor({}, 'background');
  const customColor = useThemeColor({ light: '#fff', dark: '#000' }, 'text');
  ```

#### 📖 **Usage Pattern**
```typescript
import { useToggle, useBoolean, useDebounce, useTheme } from '@/hooks';

// Combine multiple hooks
const SearchComponent = () => {
  const { value: isLoading, setTrue: startLoading, setFalse: stopLoading } = useBoolean();
  const [isModalOpen, toggleModal] = useToggle();
  const debouncedQuery = useDebounce(searchQuery, 300);
  const { colors } = useTheme();

  // Use in component...
};
```

### Path Aliases
- Use `@/*` for absolute imports (configured in `tsconfig.json`)
- Example: `import { Colors } from '@/constants/theme'`

## Development Workflow

### Running the App (Use pnpm)
- `pnpm start` - Start Expo dev server with QR code
- `pnpm run ios` - Launch in iOS simulator
- `pnpm run android` - Launch in Android emulator  
- `pnpm run web` - Run in browser
- `pnpm run lint` - Run ESLint via Expo

### Dev Tools Access
- iOS simulator: `Cmd + D`
- Android emulator: `Cmd + M`
- Web: `F12`

### Project Reset
- `pnpm run reset-project` - Moves current `app/` to `app-example/` and creates blank starter

### Environment Variables
Create a `.env` file in project root with:
```bash
EXPO_PUBLIC_API_URL=https://api.example.com
EXPO_PUBLIC_TMDB_API_KEY=your_tmdb_api_key
EXPO_PUBLIC_TMDB_ACCESS_TOKEN=your_tmdb_access_token
EXPO_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
# Firebase config (optional - currently hardcoded)
EXPO_FIREBASE_API_KEY=...
EXPO_FIREBASE_PROJECT_ID=...
EXPO_FIREBASE_APP_ID=...
```
- Variables prefixed with `EXPO_PUBLIC_` are exposed to client code via `process.env`
- Configured in `app.config.js` using `dotenv/config`

## Common Development Patterns

### Adding a New Redux Slice
1. Create folder in `store/slices/<feature>/`
2. Define types (`types.ts`), actions (`actions.ts` with `createAsyncThunk`), reducer (`reducer.ts`), selectors (`selectors.ts`)
3. Export via `index.ts` barrel file
4. Add reducer to `store/index.ts` configure store
5. Pattern: Async thunks call API → update slice state → components read via selectors

### Adding a New Feature Module
1. Create folder `features/<feature>/`
2. Structure: `components/`, `context/` (if needed), `layouts/` (if complex routing)
3. Create corresponding screen in `app/` that imports from feature module
4. Feature modules are self-contained with their own components and logic
5. Share common components via `shared/components/` instead of duplicating

### Implementing Protected Routes
- Auth protection handled in `app/_layout.tsx` via `AppContent` component
- Check `isAuthenticated` from `useAuth()` hook
- Redirect logic: authenticated → tabs, unauthenticated → onboarding
- Add new protected routes by ensuring they're not in `authRoutes` array

### Adding Pagination to Lists
See `features/explore/List/index.tsx` for pattern:
```typescript
const [page, setPage] = useState(1);
const loadMore = () => {
  const nextPage = page + 1;
  setPage(nextPage);
  dispatch(fetchPopularMovies({ page: nextPage }));
};
// Use FlashList onEndReached prop
<FlashList onEndReached={loadMore} onEndReachedThreshold={0.5} />
```

### Image Upload Flow
1. Use `expo-image-picker` to select image → get local URI
2. Call `uploadToCloudinary(uri, config)` from `utils/cloudinary.ts`
3. Receive public URL from Cloudinary
4. Update profile/state with new URL
5. Example: `uploadProfilePhotoAndUpdate` thunk in `store/slices/profile/actions.ts`

## Important Configuration Details

### Expo Config (`app.json` + `app.config.js`)
- **New Architecture** enabled via `newArchEnabled: true` (Fabric renderer + TurboModules)
- **React Compiler** experimental feature enabled (automatic memoization)
- **Edge-to-edge** mode on Android
- Custom URL scheme: `learnreactnativeexpo://`
- **Dynamic Config**: `app.config.js` reads env vars via `dotenv/config` and exposes via `extra` field

### TypeScript
- Strict mode enabled (`strict: true` in `tsconfig.json`)
- Expo-specific types auto-generated in `.expo/types/`
- Path aliases `@/*` map to project root folders (e.g., `@/hooks` → `./hooks/`)
- Firebase auth types: Import from `@firebase/auth` (mapped to React Native distribution)

### ESLint
- Uses flat config format (`eslint.config.js` not `.eslintrc`)
- Based on `eslint-config-expo/flat`
- Ignores `dist/*`

## Troubleshooting Common Issues

### Metro Bundler Errors
- Clear cache: `pnpm start -- --clear`
- Delete `.expo` folder and restart
- Ensure `react-native-reanimated` imported at top of `app/_layout.tsx`

### Authentication Issues
- Check Firebase config in `utils/firebase.ts` matches your Firebase project
- Verify token stored in SecureStore: use React Native Debugger to inspect
- Auth state sync: `AuthContext` listener → Redux profile slice → storage

### API Request Failures
- TMDb API: Verify `EXPO_PUBLIC_TMDB_ACCESS_TOKEN` is valid (check `.env` and `app.config.js`)
- Generic API: Check `EXPO_PUBLIC_API_URL` points to correct backend
- Network errors: Test on device vs simulator (different network contexts)

### Storage Issues (SecureStore)
- **Web**: Uses `localStorage` - check browser dev tools
- **Native**: Uses encrypted keychain/keystore - no direct inspection
- Debug: Add console logs in `utils/storage.ts` wrapper functions

### Build Errors
- TypeScript errors: Run `pnpm run lint` to catch before build
- Missing dependencies: Clear `node_modules`, reinstall with `pnpm install`
- iOS: Check Xcode version (requires 16.1+), run `pod install` in `ios/` folder
- Android: Verify Android SDK installed, check `ANDROID_HOME` env var

## Code Conventions

### Git Commit Messages (Conventional Commits)
Follow the format: `<type>[(scope)]: <description>`
- **Types**: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`
- **Breaking Changes**: Add `!` after type/scope (e.g., `feat(api)!: change auth endpoints`)
- **Examples**: `feat(auth): add login functionality`, `fix(movies): resolve pagination bug`
- See `.github/guidelines/commit-convention.md` for full spec

### Creating New Screens
1. Add `.tsx` file in appropriate `app/` subdirectory
2. Use `ThemedView` for containers, `ThemedText` for text
3. Export default function component
4. Update parent `_layout.tsx` if adding to navigation stack/tabs
5. **Always internationalize**: Use `useTranslation()` hook for user-facing text
   ```typescript
   const { t } = useTranslation();
   <ThemedText>{t('screens.home.title')}</ThemedText>
   ```

### Icon Usage
- Import `IconSymbol` from `@/components/ui/icon-symbol`
- Add new icons to `MAPPING` object in both `icon-symbol.tsx` and `icon-symbol.ios.tsx`
- Use SF Symbol names as primary, map to Material Icon equivalent

### Styling
- Use `StyleSheet.create()` at component level
- Theme colors accessed via `useThemeColor` hook or `Colors` constant from `shared/constants/theme.ts`
- Platform differences handled via `Platform.select()`
- Purple theme palette: Primary `#7B2FF7` (light) / `#B176FF` (dark)

### TypeScript Best Practices
- **Strict mode enabled** - No `any` types, explicit return types for functions
- **Use interfaces** for component props and complex objects
- **Path aliases**: Import with `@/` prefix (e.g., `@/hooks`, `@/utils`, `@/store`)
- **Avoid default exports** in utility files - prefer named exports for better tree-shaking

## State Management (Redux Toolkit)
- **Store**: Configured in `store/index.ts` with three main slices: `auth`, `movies`, `profile`
- **Slices Structure**: Each slice in `store/slices/` has:
  - `actions.ts` - Async thunks using `createAsyncThunk` (e.g., `fetchPopularMovies`, `login`, `updateProfileAction`)
  - `reducer.ts` - Slice with reducers and extraReducers for async states
  - `selectors.ts` - Memoized selectors for state access
  - `types.ts` - TypeScript interfaces
  - `index.ts` - Barrel export
- **Typed Hooks**: Use `useAppDispatch()` and `useAppSelector()` from `@/hooks` instead of raw Redux hooks
- **Pattern**: Dispatch async thunks in components, handle loading/error states via slice state
  ```typescript
  const dispatch = useAppDispatch();
  const movies = useAppSelector(selectPopularMovies);
  useMount(() => { dispatch(fetchPopularMovies({ page: 1 })); });
  ```

## Firebase Integration
- **Setup**: Initialized via `utils/firebase.ts` with singleton pattern (`initFirebase()` caches services)
- **Services**: Auth (`getFirebaseAuth()`), Firestore (`getFirebaseDb()`)
- **Auth Context**: `features/auth/context/index.tsx` provides `useAuth()` hook with `isAuthenticated`, `isLoading`, `user`, `login`, `signup`, `logout`
- **Pattern**: `onAuthStateChanged` listener syncs Firebase auth state → Redux profile slice → SecureStore token storage
- **Configuration**: Firebase config hardcoded in `utils/firebase.ts` (consider moving to env vars for multi-environment support)

## External APIs
### TMDb API (`utils/api.ts`)
- **Instance**: `tmdbApi` pre-configured with base URL `https://api.themoviedb.org/3`
- **Authentication**: Bearer token from `EXPO_PUBLIC_TMDB_ACCESS_TOKEN` env var
- **Usage**: `tmdbApi.get('/movie/popular')` - no manual auth headers needed
- **Fallback**: Default API key/token hardcoded (update for production)

### Generic API Client
- **Instance**: `api` configured with `EXPO_PUBLIC_API_URL` base URL
- **Auth Interceptor**: Automatically injects Bearer token from SecureStore (`authToken` key)
- **Error Handling**: 401 → log unauthorized, 5xx → log server error, network errors logged

## Cloudinary Integration
- **Setup**: `config/cloudinary.ts` + `utils/cloudinary.ts` for image uploads
- **Pattern**: Unsigned uploads using preset (configured via `EXPO_PUBLIC_CLOUDINARY_UPLOAD_PRESET`)
- **Usage**: `uploadToCloudinary(localUri, config)` - converts file URI to base64 → uploads to Cloudinary
- **Use Case**: Profile photo uploads in `store/slices/profile/actions.ts` (`uploadProfilePhotoAndUpdate` thunk)

## Dependencies of Note
- **expo-router** (v6) - File-based navigation
- **expo-haptics** - Tactile feedback (see `HapticTab` component)
- **react-native-reanimated** (v4) - Animations (must import at top of `app/_layout.tsx`)
- **expo-symbols** - SF Symbols on iOS
- **@expo/vector-icons** - Material Icons fallback
- **axios** - HTTP client for API requests
- **@reduxjs/toolkit** (v2) + **react-redux** (v9) - State management
- **firebase** (v12) - Authentication and Firestore
- **expo-secure-store** - Encrypted storage (wrapped in `utils/storage.ts`)
- **react-i18next** + **i18next** - Internationalization (en, vi)
- **react-native-paper** (v5) - Material Design 3 components
- **@shopify/flash-list** - High-performance list rendering (see `features/explore/List/index.tsx`)
