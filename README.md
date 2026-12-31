# expo-audio on Android 7

A minimal app for a bug report to Expo: with `expo-audio` 59.0.4, an SDK 59 app crashes at launch on Android 7
(`NoClassDefFoundError: android.media.AudioFocusRequest`).

It is the blank SDK 59 template with `expo-audio` and `expo-asset` added.

1. `npm install`
2. `npx expo prebuild --platform android`
3. `cd android && ./gradlew :app:assembleRelease`
4. Install the APK on an Android 7.0 (API 24) emulator and open it.

Expected: the app shows "expo-audio loaded". Actual: it crashes at launch.
