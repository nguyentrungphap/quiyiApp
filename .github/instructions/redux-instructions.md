# Redux Toolkit Instructions

These instructions define how to work with Redux Toolkit in this project. The store is configured in `store/index.ts` and uses feature-based slices located under `store/slices/*`.

## Store Overview
- File: `store/index.ts`
- Reducers registered:
	- `auth: authReducer`
	- `movies: moviesReducer`
	- `profile: profileReducer`
	- `favorites: favoritesReducer`
- Middleware: Default RTK middleware with `serializableCheck` relaxed for `favorites.favoriteIds` (a `Set`) and the action `favorites/fetchFavoriteMovies/fulfilled`.
- Types:
	- `RootState` from `store.getState`
	- `AppDispatch` from `store.dispatch`
- Hooks:
	- `useAppDispatch` and `useAppSelector` in `hooks/` provide typed access.

## Slice Structure & Barrel
Each slice directory should follow this pattern:
- `actions.ts`: Async thunks via `createAsyncThunk`.
- `reducer.ts`: `createSlice` with `reducers` and `extraReducers` handling thunk lifecycles.
- `selectors.ts`: Memoized selectors for reading slice state.
- `types.ts`: Slice-specific TypeScript interfaces and types.
- `index.ts`: Barrel export combining actions, selectors, types, and reducer.

Example (`movies/`):
- `actions.ts` defines thunks like `fetchPopularMovies`, `searchMovies` using `tmdbApi`.
- `reducer.ts` holds `MoviesState` and handles pending/fulfilled/rejected cases.
- `index.ts` re-exports `actions`, `selectors`, `types`, and `moviesReducer`.

## Async Thunk Pattern
Use `createAsyncThunk(type, payloadCreator)` and return data; on error use `rejectWithValue` with a human-readable string.
```ts
export const fetchPopularMovies = createAsyncThunk(
	'movies/fetchPopular',
	async ({ page = 1 }: { page?: number } = {}, { rejectWithValue }) => {
		try {
			const response = await tmdbApi.get('/movie/popular', { params: { page } });
			return { results: response.data.results, page };
		} catch (error: any) {
			return rejectWithValue(error.response?.data?.status_message || 'Failed to fetch popular movies');
		}
	}
);
```

Reducers handle lifecycle states:
```ts
builder
	.addCase(fetchPopularMovies.pending, (state) => { state.loading = true; state.error = null; })
	.addCase(fetchPopularMovies.fulfilled, (state, action) => { /* update state */ state.loading = false; })
	.addCase(fetchPopularMovies.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });
```

## Favorites Slice Specifics
- State includes `favoriteIds: Set<number>` for O(1) lookups.
- Thunks: `fetchAccount`, `fetchFavoriteMovies`, `addToFavorites`, `removeFromFavorites`, `toggleFavorite` using TMDb endpoints from `api/themoviedb/movie`.
- Reducer updates `favoriteIds` on add/remove/toggle and maintains `movies`, pagination, and errors.
- Serializable check disabled for the `Set` path; do not store non-serializable types elsewhere.

## Using Redux in Components
- Import typed hooks:
```ts
import { useAppDispatch, useAppSelector } from '@/hooks';
```
- Dispatch thunks:
```ts
const dispatch = useAppDispatch();
dispatch(fetchPopularMovies({ page: 1 }));
```
- Select state via selectors:
```ts
import { selectPopularMovies } from '@/store/slices/movies';
const popular = useAppSelector(selectPopularMovies);
```

## Selectors
Place selectors in `selectors.ts` and export via slice `index.ts`. Keep selectors pure and derive minimal data needed by components.

## Error & Loading Handling
- Each thunk sets `loading` and clears `error` on `pending`.
- On `rejected`, set `error` from `action.payload`.
- Components should render UI based on `loading` and `error` flags.

## Adding a New Slice
1. Create `store/slices/<feature>/` with `actions.ts`, `reducer.ts`, `selectors.ts`, `types.ts`, `index.ts`.
2. Implement thunks in `actions.ts` and state shape in `types.ts`.
3. Build the slice with `createSlice` in `reducer.ts` and wire `extraReducers`.
4. Export `reducer` from `index.ts`.
5. Register reducer in `store/index.ts`.
6. Add typed usage in components via hooks and selectors.

## Conventions
- Use `createAsyncThunk` for all async flows.
- Prefer derived selectors over reading raw state in components.
- Keep state serializable. If using non-serializable structures (e.g., `Set`), document and exclude them in `serializableCheck`.
- Name actions with slice prefix, e.g., `movies/fetchPopular`, `favorites/addToFavorites`.

## Testing Tips
- Dispatch thunks and assert state transitions for `pending/fulfilled/rejected`.
- Mock API modules (`utils/api`, `api/themoviedb/*`) for unit tests.

## Quick Reference
- Store: `store/index.ts`
- Hooks: `hooks/useAppDispatch.ts`, `hooks/useAppSelector.ts`
- Movies slice: `store/slices/movies/*`
- Favorites slice: `store/slices/favorites/*`
- Auth/Profile slices: follow same structure.
