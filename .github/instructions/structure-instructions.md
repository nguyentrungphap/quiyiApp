# Project Structure Instructions

These instructions define how to organize code in this React Native Expo project, where to place new modules, and how to reference them consistently.

## Folder Roles
- `app/`: Screens and layouts using Expo Router (file-based). Group tabs under `app/(tabs)/`. Define navigation in `_layout.tsx` files.
- `features/`: Feature modules with self-contained components, contexts, and layouts (e.g., `auth`, `explore`, `home`, `profile`). Business/UI logic specific to a feature lives here.
- `shared/`: Reusable building blocks used across features: themed components, contexts, hooks, layouts, and UI primitives.
- `store/`: Redux Toolkit setup and slices. Each slice lives under `store/slices/<name>/` with actions, reducer, selectors, and index barrel.
- `api/`: External API modules. Group by provider/domain, e.g., `api/themoviedb/`. Avoid placing new API code under `utils/`.
- `utils/`: Cross-cutting utilities (storage, i18n, firebase init, image helpers). No feature-specific or REST endpoint code here.
- `hooks/`: Generic hooks usable across the app (state, lifecycle, platform helpers).
- `config/`: Environment config and provider configs (e.g., Cloudinary, ENV manager).
- `locales/`: i18n translation JSON files.
- `assets/`: Images and static assets.

## API Modules
- Use axios instances from `utils/api.ts` (`api` for backend, `tmdbApi` for TMDb).
- Place TMDb movie-related endpoints in `api/themoviedb/movie.ts`.
- Co-locate API types with the module to simplify imports.
- Do not store sensitive session IDs in remote services; use `utils/storage.ts` and helpers in `utils/tmdb-session-helper.ts`.

### Current TMDb Placement
- Session/auth helpers: `utils/tmdb-session-helper.ts`.
- Firebase link + session ensure: `utils/firebase-tmdb-sync.ts`.
- Favorites + account APIs: `api/themoviedb/movie.ts`.

## Path Aliases
- Always use `@/*` imports. Examples:
  - `@/api/themoviedb/movie`
  - `@/shared/components/themed-button`
  - `@/store/slices/favorites`
  - `@/utils/storage`

## Redux Slice Pattern
- Location: `store/slices/<slice>/`.
- Files:
  - `actions.ts`: Async thunks via `createAsyncThunk` calling API modules.
  - `index.ts`: Slice definition, reducers, extraReducers, exports of actions/selectors.
  - `selectors.ts`: Memoized selectors for components.
  - `types.ts`: Types for slice state and payloads.
- Register reducer in `store/index.ts`.

## Feature Modules
- Keep feature-specific components and contexts in `features/<feature>/`.
- Screens reference feature modules; avoid embedding heavy logic in `app/` screens.
- Shareable UI belongs in `shared/components/` and `shared/ui/`.

## Theming & i18n
- Use themed components from `shared/components`.
- All user-facing text must use `useTranslation()` and keys from `locales/*`.

## Environment & Config
- Manage env via `config/env.ts`; reference `ENV` instead of raw `process.env`.
- Cloudinary config under `config/cloudinary.ts`.

## Conventions
- Package manager: `pnpm` only.
- TypeScript strict mode; avoid `any`.
- Prefer named exports in utilities and APIs.
- Internationalize strings; no hardcoded UI text.
- Use `@/hooks` typed Redux hooks for state access.

## Migration Notes
- TMDb favorites APIs have moved from `utils/tmdb-favorites.ts` to `api/themoviedb/movie.ts`.
- Legacy `api/themoviedb/favorite.ts` is removed; import from `@/api/themoviedb/movie` going forward.

## Examples
- Component using favorites slice:
  - Dispatch thunks from `store/slices/favorites/actions.ts`.
  - Select state via `store/slices/favorites/selectors.ts`.
  - API calls come from `@/api/themoviedb/movie`.

## Do’s and Don’ts
- Do place external API logic under `api/<provider>/`.
- Do keep utilities generic under `utils/`.
- Don’t put REST endpoint code under `utils/`.
- Don’t reference `process.env` directly in code; use `ENV`.
