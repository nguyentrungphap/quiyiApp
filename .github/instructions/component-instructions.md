## Best Practices for Writing React Native Components

1. **Use Functional Components**
	- Prefer functional components with hooks (`useState`, `useEffect`, etc.) over class components.

2. **Component Structure**
	- Keep components small, focused, and single-purpose.
	- Split complex UIs into smaller reusable components.
	- **Extract renderItem functions**: Instead of inline render functions in lists, create separate components for better reusability and testing.

3. **Props and State**
	- Use TypeScript interfaces or PropTypes to validate props.
	- Use props for external data and state for internal data.

4. **Styling**
	- Use `StyleSheet.create` for styles to optimize performance.
	- Prefer flexbox for layout and avoid inline styles for reusable components.
	- **Use createStyles pattern**: Implement `createStyles(colors: ReturnType<typeof colorsFor>)` for theme-aware components.

5. **Reusability and Composition**
	- Extract repeated UI into shared components.
	- Use composition (children, render props) for flexibility.
	- **Component Organization**: Create dedicated component folders (e.g., `features/[feature]/components/`) for feature-specific reusable components.

6. **Accessibility**
	- Add accessibility props (`accessible`, `accessibilityLabel`, etc.) to interactive elements.

7. **Performance Optimization**
	- Use `React.memo` for pure components.
	- Use hooks like `useCallback` and `useMemo` to avoid unnecessary renders.

8. **Testing**
	- Write unit tests for components using Jest and React Native Testing Library.

9. **Naming and Organization**
	- Use PascalCase for component names and file names.
	- Group related files and keep a consistent folder structure.

10. **Documentation**
	 - Add JSDoc comments for complex components and props.

11. **Error Handling**
	 - Handle errors gracefully, especially for async operations.

12. **Platform Specifics**
	 - Use `Platform.OS` for platform-specific code when needed.

13. **Imports**
	 - Group imports: external libraries, internal modules, then styles.

14. **Logic Separation**
	 - Move logic outside of JSX for readability.
	 - Extract complex render functions into separate components.

15. **Safe Defaults**
	 - Provide default props and handle missing data.

16. **Follow Project Conventions**
	 - Adhere to linting, formatting, and folder structure conventions.

### Benefits of Component Extraction
- **Testability**: Small components are easier to unit test
- **Reusability**: Can be used in multiple lists or contexts
- **Maintainability**: Changes to card logic only affect one file
- **Performance**: Can be memoized independently
- **Type Safety**: Proper TypeScript interfaces for props
- **Theme Integration**: Follows `createStyles` pattern for consistent theming
