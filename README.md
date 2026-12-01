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

### A5 – Complete browsing experience
- Category screen now uses a two-column `FlatList`: `data={categoryProducts}`, `renderItem={({ item }) => ...}`, `keyExtractor={(item) => item.id}`, `numColumns={2}` and `columnWrapperStyle` for even spacing.
- `ListHeaderComponent` shows the category title and product count.
- `ListEmptyComponent` explains a valid category with no products. Category 6 "Festival Merch" is a real category with zero products, so this state can be checked without editing code.
- Unknown ids (e.g. `/category/999`) show a different "Category not found" view (red background, button back to Home), so it cannot be confused with the empty state.
- `SafeAreaView` with `edges` on the category screen; ADD still only shows an alert; nothing from A1–A4 was removed.

## Navigation flow

```text
Root Stack (src/app/_layout.tsx)
├── (tabs)                      tab navigator, no header
│   ├── Home  (index.tsx)       search + category grid
│   │     └─ tap a category ──► router.push('/category/[id]')
│   └── Explore (explore.tsx)   static store info
└── category/[id]               opened in the root Stack (back arrow returns)
      ├── valid id, has products   → 2-column product list
      ├── valid id, no products    → empty-state message
      └── unknown id               → "Category not found" + Back to Home
```

## Folder tree

```text
src/
  app/
    _layout.tsx          root Stack
    (tabs)/
      _layout.tsx        Home / Explore tabs
      index.tsx          Home: header, search, category grid
      explore.tsx        Explore tab
    category/
      [id].tsx           dynamic category screen (FlatList)
  components/
    CategoryCard.tsx     reusable category tile
    ProductCard.tsx      reusable product card
  data/
    categories.ts        Category type + 6 categories
    products.ts          Product type + 10 products
```

## TypeScript models

```ts
type Category = { id: string; name: string; image: string };

type Product = {
  id: string;
  categoryId: string; // matches Category.id
  name: string;
  price: number;      // number in data, ₹ added in the UI
  quantity: string;   // pack size, e.g. "Set of 4"
  image: string;
};

// Function props
// CategoryCard: onPress: (category: Category) => void  (see component)
// ProductCard:  onAdd: (product: Product) => void
```

## Test scenarios

| # | Scenario | Expected |
|---|----------|----------|
| 1 | Open the app | Home with header, search and category grid |
| 2 | Type in search, then clear | "Searching for: ..." preview appears for non-empty text; clear button only when text exists |
| 3 | Tap each of Stationery, Snacks, Study Gear, Bottles, Room Essentials | Correct title and only that category's products, two cards per row |
| 4 | Tap ADD on a product | Alert with that product's name and "Cart is coming soon!" |
| 5 | Open Festival Merch (id 6) | Empty-state message, "0 products" |
| 6 | Open `/category/999` | "Category not found" view, button returns Home |
| 7 | Back arrow from a category | Returns to Home, tabs visible |
| 8 | Open the Explore tab | Store info shown; switch back to Home works |
| 9 | Image fails to load | Letter fallback box is shown |

## Screenshots

Web-export captures (phone-sized viewport) are in `screenshots/`:
`a5-home.png`, `a5-category.png`, `a5-category-odd.png`, `a5-empty.png`, `a5-notfound.png`, `a3-explore.png`.

Checks run: `npx tsc --noEmit` (no errors) and `npx expo export --platform web` (bundles).
