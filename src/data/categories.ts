// Shape of one shop category
export type Category = {
  id: string;
  name: string;
  image: string;
};

// Local mock data (no backend). Images are remote; CategoryCard has a fallback.
export const categories: Category[] = [
  { id: '1', name: 'Stationery', image: 'https://placehold.co/400x300/1f4d57/ffd166/png?text=Stationery' },
  { id: '2', name: 'Snacks', image: 'https://placehold.co/400x300/c8553d/fff1d6/png?text=Snacks' },
  { id: '3', name: 'Study Gear', image: 'https://placehold.co/400x300/3d5a80/e0fbfc/png?text=Study+Gear' },
  { id: '4', name: 'Bottles', image: 'https://placehold.co/400x300/2a9d8f/ffffff/png?text=Bottles' },
  { id: '5', name: 'Room Essentials', image: 'https://placehold.co/400x300/6d597a/ffd6a5/png?text=Room+Essentials' },
  // Valid category with no products yet (used to show the empty state)
  { id: '6', name: 'Festival Merch', image: 'https://placehold.co/400x300/e07a5f/png?text=Festival+Merch' },
];
