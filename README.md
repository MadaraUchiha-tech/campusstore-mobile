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

### A2 – Interactive home + data-driven categories
- Search box is now controlled (`searchQuery` with `useState`, `value` / `onChangeText`).
- Clear button shows only when the box has text; "Searching for: ..." preview shows when `trim()` is not empty (no filtering yet).
- `src/data/categories.ts`: `Category` type and 5 campus categories.
- `src/components/CategoryCard.tsx`: reusable card (`category` + `onPress` props), accessible `Pressable`, image with a letter fallback if it fails to load.
- Home renders the grid with `categories.map` (key = `category.id`) using `flexWrap`; a tap shows an `Alert` with the category name.
