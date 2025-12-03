# Theming Instructions

## Overview
- Purple-forward light/dark theme inspired by Duolingo Max and Linear.
- Central colors in `shared/constants/theme.ts`; context in `shared/contexts/ThemeContext.tsx`.
- Theme-aware hooks: `useTheme`, `useThemeColor`; components: `ThemedView`, `ThemedText`, `ThemedButton`, `ThemedCard`, `ThemedModal`, `ThemedTextInput`.
- Fonts resolved via `Fonts` in `shared/constants/theme.ts` using `Platform.select`.

## Theme Context
- Provider: `ThemeProvider` (`shared/contexts/ThemeContext.tsx`).
- Modes: `light` | `dark` | `system`; resolved color scheme stored as `colorScheme`.
- Persistence: saves user preference under key `user_theme_preference` via `utils/storage`.
- Public API:
	- `theme`: preferred mode (`light` | `dark` | `system`).
	- `colorScheme`: resolved `'light' | 'dark'` based on device or preference.
	- `setTheme(newTheme)`: updates and persists preference.
	- `isDark`: boolean for dark mode.

Usage:
```ts
import { useThemeContext } from '@/shared/contexts/ThemeContext';
const { theme, colorScheme, setTheme, isDark } = useThemeContext();
setTheme('dark');
```

## Colors
- Source: `shared/constants/theme.ts`.
- Two exports:
	- `colors`: direct runtime palette based on `Appearance.getColorScheme()` (legacy compatibility).
	- `Colors`: structured palettes `light` and `dark` used across hooks and components.
- Helper: `colorsFor(mode)` returns `Colors.light` or `Colors.dark`.
- Primary palette:
	- Light: background `#FAF7FF`, card `#FFFFFF`, primary `#7B2FF7`, text `#2A0256`.
	- Dark: background `#0F071A`, card `#1A0F2C`, primary `#B176FF`, text `#FFFFFF`.
- Gradients: light `#7B2FF7 → #E100FF`, dark `#B176FF → #FF54FF`.

## Fonts
- `Fonts` via `Platform.select()`:
	- iOS: `system-ui`, `ui-serif`, `ui-rounded`, `ui-monospace`.
	- Web: extended stacks for `sans`, `serif`, `rounded`, `mono`.
	- Default: reasonable fallbacks.

## Hooks
- `useTheme()` (`shared/hooks/use-theme.ts`): returns `{ colors, fonts, isDark, mode, theme, setTheme }` based on `ThemeContext`.
- `useThemeColor(props, colorName)` (`shared/hooks/use-theme-color.ts`): resolves a color by name with optional light/dark overrides.

Examples:
```ts
import { useTheme } from '@/shared/hooks/use-theme';
const { colors, fonts, isDark } = useTheme();

import { useThemeColor } from '@/shared/hooks/use-theme-color';
const background = useThemeColor({}, 'background');
const customText = useThemeColor({ light: '#333', dark: '#eee' }, 'text');
```

## Themed Components
- `ThemedView`: background-aware container using `background` color.
- `ThemedText`: text color aware; props: `type` (`default | title | defaultSemiBold | subtitle | link`), `align`, `block`, `lightColor`, `darkColor`.
- Additional themed components exist in `shared/components/` (`themed-button`, `themed-card`, `themed-modal`, `themed-text-input`).

Usage:
```tsx
import ThemedView from '@/shared/components/themed-view';
import ThemedText from '@/shared/components/themed-text';

<ThemedView style={{ padding: 16 }}>
	<ThemedText type="title">Hello</ThemedText>
	<ThemedText type="default" align="center">Body text</ThemedText>
</ThemedView>
```

## Patterns & Conventions
- Always import `useColorScheme` from `@/shared/hooks/use-color-scheme` within shared components; do not use React Native's directly outside context.
- Prefer `useThemeColor` for resolving palette values vs hardcoding.
- Theme-aware props: components often accept `lightColor`/`darkColor` overrides.
- Keep styles in `StyleSheet.create` and reference theme via hooks.

### Recommended Styling Pattern: `createStyles` Function
For better theme integration and type safety, use the `createStyles` pattern instead of inline styles:

```tsx
import { useTheme } from '@/shared/hooks/use-theme';
import { colorsFor } from '@/shared/constants/theme';
import { StyleSheet } from 'react-native';

// Define createStyles function that accepts theme colors
function createStyles(colors: ReturnType<typeof colorsFor>) {
  return StyleSheet.create({
    container: {
      backgroundColor: colors.background,
      padding: 16,
    },
    text: {
      color: colors.text,
      fontSize: 16,
    },
    button: {
      backgroundColor: colors.primary,
      borderRadius: 8,
      padding: 12,
    },
    buttonText: {
      color: colors.primaryText,
      fontWeight: '600',
    },
  });
}

// Use in component
export default function MyComponent() {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.text}>Hello World</ThemedText>
      <Pressable style={styles.button}>
        <ThemedText style={styles.buttonText}>Press Me</ThemedText>
      </Pressable>
    </ThemedView>
  );
}
```

**Benefits:**
- **Type Safety**: `colors` parameter is fully typed with available theme colors
- **Performance**: Styles are recreated only when colors change (theme switch)
- **Maintainability**: All theme-dependent styles in one place
- **IntelliSense**: Auto-completion for available color properties
- **Consistency**: Enforces using theme colors instead of hardcoded values

**When to Use:**
- Components with multiple theme-dependent styles
- Complex styling that needs theme colors in multiple places
- When you want better TypeScript support for color properties

**Migration from Inline Styles:**
```tsx
// ❌ Old pattern with hardcoded colors
const styles = StyleSheet.create({
  container: {
    backgroundColor: '#111', // Hardcoded
  },
  text: {
    color: 'white', // Hardcoded
  },
});

// ✅ New pattern with createStyles
function createStyles(colors: ReturnType<typeof colorsFor>) {
  return StyleSheet.create({
    container: {
      backgroundColor: colors.background, // Theme-aware
    },
    text: {
      color: colors.text, // Theme-aware
    },
  });
}
```

## Route & Provider Integration
- App providers wrap navigation in `app/_layout.tsx` (Redux → ThemeProvider → AuthProvider → LanguageProvider → PaperProvider → NavigationThemeProvider).
- Ensure `ThemeProvider` is present for hooks/components to work; `useThemeContext` throws if missing.

## Extending the Theme
- Add new color keys in both `Colors.light` and `Colors.dark`.
- Expose via `useThemeColor` by referencing the new key.
- If component needs a new variant, add style branch within it with minimal duplication.

## Testing & Debugging
- Toggle themes via `setTheme('light'|'dark'|'system')` from any screen.
- Verify persistence: theme choice survives app restart via SecureStore/localStorage.
- On web, check colors in dev tools and ensure CSS doesn’t override RN styles.

## Quick Tips
- Use `primary` for actionable elements, `surface`/`backgroundSecondary` for cards.
- Keep contrast: `primaryText` is white for readability on primary.
- Gradients: match palette using `colors.gradient.start/end` if needed.

