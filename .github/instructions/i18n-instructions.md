# Internationalization (i18n) Instructions

This project uses `i18next` + `react-i18next` for internationalization with English (`en`) and Vietnamese (`vi`). Translations live in `locales/en.json` and `locales/vi.json`. Initialization occurs once in `utils/i18n.ts` and is imported in `app/_layout.tsx`.

## Goals
- Provide consistent translation keys across features and screens.
- Persist and switch language at runtime without app reload.
- Keep a single `translation` namespace for simplicity.

## Where Things Live
- `utils/i18n.ts`: i18n initialization and resource registration.
- `contexts/LanguageContext.tsx`: Language state, persistence, and `i18n.changeLanguage` wiring.
- `locales/en.json` and `locales/vi.json`: Translation dictionaries.
- `app/_layout.tsx`: Imports `../utils/i18n` once and wraps app with `LanguageProvider`.

## Initialization Pattern
Already implemented (do not duplicate):
```ts
// utils/i18n.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from '../locales/en.json';
import vi from '../locales/vi.json';

const resources = { en: { translation: en }, vi: { translation: vi } };

i18n.use(initReactI18next).init({
	resources,
	lng: 'en',
	fallbackLng: 'en',
	interpolation: { escapeValue: false },
	react: { useSuspense: false },
});

export default i18n;
```

## Language Management
- Use `LanguageProvider` from `contexts/LanguageContext.tsx` at the root. It:
	- Loads saved language from `utils/storage` using key `language`.
	- Sets `i18n.changeLanguage(lang)` when switching.
	- Persists updates back to storage.

Access in components:
```ts
import { useLanguage } from '@/contexts/LanguageContext';
const { language, setLanguage, isLoading } = useLanguage();
await setLanguage('vi'); // or 'en'
```

## Using Translations in Components
```tsx
import { useTranslation } from 'react-i18next';

export default function Example() {
	const { t } = useTranslation();
	return <Text>{t('common.loading')}</Text>;
}
```

## Key Structure & Conventions
- Group keys by feature/screen: `common`, `auth`, `navigation`, `profile`, `home`, `explore`, `modal`, `theme`.
- Prefer descriptive, stable keys over dynamic strings.
- For interpolation, use double braces: `t('auth.loginWith', { provider: 'Google' })`.
- Keep `en.json` and `vi.json` in sync: add the same keys to both files.

## Adding New Translations
1. Choose the appropriate group (or create a new top-level group sparingly).
2. Add the key/value to `locales/en.json` and `locales/vi.json`.
3. Use the key via `t('group.key')` in code.
4. If removing a key, remove it from both files and search usages.

## Device Locale (Optional)
If you want to default to device locale on first run:
- Detect locale (e.g., via `expo-localization`) and pick `'en'` or `'vi'`.
- Set initial state accordingly in `LanguageProvider` before calling `i18n.changeLanguage`.
Note: Keep `fallbackLng: 'en'` to ensure stable behavior.

## Testing & Linting
- Manually switch languages in the Profile screen and verify all UI strings change.
- Run `pnpm run lint` to catch accidental typos in keys.

## Dos & Don'ts
- Do: Always wrap user-facing text with `t('...')`.
- Do: Keep keys consistent and avoid duplicates across groups.
- Do: Use interpolation for variable content and avoid string concatenation.
- Don't: Import `utils/i18n` in every component; it is already imported in `app/_layout.tsx`.
- Don't: Store language state outside `LanguageProvider`.

## Quick Examples
- Interpolation: `t('profile.version', { version: '1.2.3' })`
- Plurals (simple count usage already present): `t('explore.ratingsCount', { count: 10 })`
- Buttons: `t('common.save')`, `t('common.cancel')`

## Maintenance Checklist
- When adding a feature, create keys under that feature group.
- Ensure both `en.json` and `vi.json` are updated.
- Prefer reuse of `common` keys for generic UI labels.
- Verify `LanguageProvider` remains at the app root.

## Troubleshooting
- Missing translation: Check key path matches JSON structure.
- Wrong language: Confirm `language` value in storage and `useLanguage()` state.
- Suspense/render issues: Ensure `react.useSuspense: false` remains set.

## References
- `react-i18next` docs: https://react.i18next.com/
- `i18next` docs: https://www.i18next.com/
No 