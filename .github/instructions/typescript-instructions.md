# TypeScript Instructions for React Native Expo Project

## Overview
This project uses TypeScript for type safety and better developer experience. All new code should be written in TypeScript (.tsx for components, .ts for utilities).

## Configuration

### tsconfig.json
The project extends `expo/tsconfig.base` with the following customizations:
- **Strict mode**: Enabled for maximum type safety
- **Path aliases**: `@/*` maps to the project root for clean imports
- **Includes**: All .ts/.tsx files, Expo types, and environment declarations

## Key TypeScript Practices

### Component Typing
- Use functional components with proper prop types
- Define interfaces for props, especially for complex objects
- Use `React.FC` sparingly; prefer explicit typing

```typescript
interface MyComponentProps {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
}

export default function MyComponent({ title, onPress, isLoading = false }: MyComponentProps) {
  // Component logic
}
```

### Expo Router Typing
- Routes are typed automatically via `experiments.typedRoutes` in `app.json`
- Use the generated types for navigation

```typescript
import { router } from 'expo-router';

router.push('/(tabs)/explore');
```

### Platform-Specific Code
- Use union types for platform differences
- Leverage `Platform.select()` with typed objects

```typescript
import { Platform } from 'react-native';

const styles = StyleSheet.create({
  container: {
    ...Platform.select({
      ios: { paddingTop: 20 },
      android: { paddingTop: 0 },
      default: { paddingTop: 0 },
    }),
  },
});
```

### Hook Typing
- Define return types for custom hooks
- Use generics for reusable hooks

```typescript
function useCustomHook<T>(initialValue: T): [T, (value: T) => void] {
  const [state, setState] = useState<T>(initialValue);
  return [state, setState];
}
```

### Theme and Constants
- Type the theme objects for autocompletion
- Use `as const` for literal types

```typescript
// In constants/theme.ts
export const Colors = {
  light: { background: '#ffffff', text: '#000000' },
  dark: { background: '#000000', text: '#ffffff' },
} as const;

export type ColorScheme = keyof typeof Colors;
```

### Import/Export
- Use absolute imports with `@/` alias
- Prefer named exports over default exports for better tree-shaking

```typescript
import { Colors, Fonts } from '@/constants/theme';
import { ThemedText } from '@/components/ThemedText';
```

## Best Practices

### Type Safety
- Avoid `any` type; use `unknown` if necessary
- Use `null` vs `undefined` consistently (prefer `null` for optional values)
- Leverage utility types like `Partial<T>`, `Pick<T>`, `Omit<T>`

### Performance
- Use `React.memo()` with proper typing for expensive components
- Type event handlers correctly to avoid unnecessary re-renders

### Error Handling
- Type error objects and async operations
- Use `try/catch` with typed errors

```typescript
try {
  const result = await someAsyncOperation();
} catch (error) {
  if (error instanceof Error) {
    console.error(error.message);
  }
}
```

### Testing
- Type test utilities and mocks
- Use `@types/*` packages for third-party libraries

## Common Patterns

### Screen Components
```typescript
import { Stack } from 'expo-router';

export default function Screen() {
  return (
    <>
      <Stack.Screen options={{ title: 'My Screen' }} />
      {/* Screen content */}
    </>
  );
}
```

### API Calls
```typescript
interface ApiResponse<T> {
  data: T;
  error?: string;
}

async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  // Implementation
}
```

### Context Providers
```typescript
interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
}
```

## Tools and Extensions
- Install TypeScript and React extensions in VS Code
- Use the TypeScript language server for accurate IntelliSense
- Enable "TypeScript: Strict" workspace setting

## Troubleshooting
- If types are not resolving, restart the TypeScript server (Cmd/Ctrl + Shift + P > "TypeScript: Restart TS Server")
- Check `.expo/types/` for generated Expo types
- Ensure all dependencies have corresponding `@types/*` packages</content>
<parameter name="filePath">c:\Users\nhatnguyena\Documents\Learn\learn_react_native_expo\.github\instructions\typescript.instruction.md
