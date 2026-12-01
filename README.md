# CampusStore

A campus-essentials browsing app (Expo + React Native + TypeScript + Expo Router).
It is a browsing interface only: no checkout, no cart.

Run it: `npm install` then `npx expo start`.

## Change summary

### A1 – Home shell
- New Expo project with Expo Router (`src/app`).
- Home screen with a header (app name, location badge in a `flexDirection: 'row'`, tagline).
- Search `TextInput` (uncontrolled) with a helpful placeholder.
- `ScrollView` with the "Shop by Category" title and intro text.
- `SafeAreaView` and `StyleSheet.create` for all styles.
