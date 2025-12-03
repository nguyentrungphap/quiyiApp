# React Native Setup Instructions (Latest Version 0.82)

## Overview
This document provides instructions for setting up and working with the latest version of React Native (0.82). React Native allows you to build native mobile apps using JavaScript and React.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 20.19.x or later. Download from [nodejs.org](https://nodejs.org/).
- **Watchman** (macOS only): Install via Homebrew: `brew install watchman`
- **Xcode** (macOS for iOS development): Version 16.1 or later. Download from the Mac App Store.
- **Android Studio** (for Android development): Download from [developer.android.com](https://developer.android.com/studio).
  - Install Android SDK, Android SDK Platform, and Android Virtual Device.
- **Java Development Kit (JDK)**: Version 17 or later.

## Creating a New React Native Project

### Using React Native CLI (Recommended for full control)

```bash
npx react-native init MyApp --version 0.82
```

This creates a new project with the latest stable version of React Native.

### Using Expo (Easier for beginners and web support)

```bash
npx create-expo-app MyApp
```

Expo provides a managed workflow and supports iOS, Android, and web from a single codebase.

## Project Structure

After creating the project, you'll have:

- `android/`: Android-specific code
- `ios/`: iOS-specific code
- `src/` or `app/`: Your JavaScript/React code
- `package.json`: Dependencies and scripts
- `metro.config.js`: Metro bundler configuration

## Running the App

Navigate to your project directory:

```bash
cd MyApp
```

### iOS (macOS only)

```bash
npm run ios
```

This opens the iOS Simulator and runs the app.

### Android

```bash
npm run android
```

This opens the Android Emulator and runs the app.

### Web (if using Expo)

```bash
npm run web
```

This starts a development server and opens the app in your browser.

## Development Workflow

- **Hot Reloading**: Changes are automatically reflected in the app.
- **Debugging**: Use Chrome DevTools or Flipper for debugging.
- **Testing**: Use Jest for unit tests: `npm test`

## Key Features in Version 0.82

- Improved performance with the new React Native architecture
- Better TypeScript support
- Enhanced debugging tools
- Updated dependencies for better stability

## Troubleshooting

- If you encounter issues with Metro bundler, try clearing the cache: `npx react-native start --reset-cache`
- For Android build issues, ensure your Android SDK is properly configured.
- Check the [official documentation](https://reactnative.dev/docs/getting-started) for more help.

## Resources

- [React Native Official Docs](https://reactnative.dev/)
- [React Native Community](https://reactnative.dev/community/overview)
- [Expo Docs](https://docs.expo.dev/)</content>
<parameter name="filePath">c:\Users\nhatnguyena\Documents\Learn\learn_react_native_expo\.github\instructions\react-native-instructions.md
