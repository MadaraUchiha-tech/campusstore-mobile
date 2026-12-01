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

### A3 – Category navigation
- Root `src/app/_layout.tsx` is a `Stack`; `src/app/(tabs)/_layout.tsx` is the tab navigator (Home and Explore).
- New Explore tab (static store info).
- Home now uses `useRouter().push({ pathname: '/category/[id]', params: { id } })` instead of the alert.
- One dynamic screen `src/app/category/[id].tsx` reads the id with `useLocalSearchParams`, finds the category with `categories.find`, and sets the title with `category?.name ?? 'Category'`.
- An unknown id (e.g. `/category/999`) shows "Category not found" and a button back to Home; the header back arrow also works.

### A4 – Products and reusable cards
- `src/data/products.ts`: `Product` type (price is a number) and 10 products, 2 in each of the 5 categories; `categoryId` links to `Category.id`.
- `src/components/ProductCard.tsx`: props `product` and `onAdd: (product: Product) => void`; shows image, name (max 2 lines), pack size, ₹ price and an ADD `Pressable`.
- Category screen filters with `products.filter(p => p.categoryId === id)` and renders cards with `ScrollView` + `map` (key = `product.id`).
- ADD shows an alert with the product name saying the cart is coming soon. There is no cart state.
- Unknown category ids still show "Category not found".
