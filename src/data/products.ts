// Shape of one product; categoryId points to Category.id
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number; // plain number in rupees; the ₹ sign is added in the UI
  quantity: string; // pack size
  image: string;
};

// Local mock data: every categoryId matches a real category
export const products: Product[] = [
  {
    id: 'p1',
    categoryId: '1',
    name: 'Ruled Notebook A4, Maple Hall Edition',
    price: 85,
    quantity: '200 pages',
    image: 'https://placehold.co/400x300/1f4d57/ffd166/png?text=Ruled+Notebook+A4',
  },
  {
    id: 'p2',
    categoryId: '1',
    name: 'Gel Pens, Midnight Blue',
    price: 60,
    quantity: 'Pack of 5',
    image: 'https://placehold.co/400x300/1f4d57/ffd166/png?text=Gel+Pens',
  },
  {
    id: 'p3',
    categoryId: '2',
    name: 'Roasted Peanut Chikki Bars',
    price: 45,
    quantity: 'Pack of 6',
    image: 'https://placehold.co/400x300/c8553d/fff1d6/png?text=Roasted+Peanut+Chikki+Bars',
  },
  {
    id: 'p4',
    categoryId: '2',
    name: 'Masala Makhana Late-Night Pack',
    price: 70,
    quantity: '100 g',
    image: 'https://placehold.co/400x300/c8553d/fff1d6/png?text=Masala+Makhana+Late-Night+Pack',
  },
  {
    id: 'p5',
    categoryId: '3',
    name: 'Highlighter Set for Exam Week',
    price: 120,
    quantity: 'Set of 4',
    image: 'https://placehold.co/400x300/3d5a80/e0fbfc/png?text=Highlighter+Set+for+Exam+Week',
  },
  {
    id: 'p6',
    categoryId: '3',
    name: 'Foldable Laptop Stand',
    price: 499,
    quantity: '1 piece',
    image: 'https://placehold.co/400x300/3d5a80/e0fbfc/png?text=Foldable+Laptop+Stand',
  },
  {
    id: 'p7',
    categoryId: '4',
    name: 'Steel Water Bottle, Lecture Hall Blue',
    price: 350,
    quantity: '750 ml',
    image: 'https://placehold.co/400x300/2a9d8f/ffffff/png?text=Steel+Water+Bottle',
  },
  {
    id: 'p8',
    categoryId: '4',
    name: 'Insulated Tea Flask',
    price: 420,
    quantity: '500 ml',
    image: 'https://placehold.co/400x300/2a9d8f/ffffff/png?text=Insulated+Tea+Flask',
  },
  {
    id: 'p9',
    categoryId: '5',
    name: 'Clip-On Desk Lamp',
    price: 299,
    quantity: '1 piece',
    image: 'https://placehold.co/400x300/6d597a/ffd6a5/png?text=Clip-On+Desk+Lamp',
  },
  {
    id: 'p10',
    categoryId: '5',
    name: 'Hostel Door Hook Organiser',
    price: 149,
    quantity: 'Set of 3',
    image: 'https://placehold.co/400x300/6d597a/ffd6a5/png?text=Hostel+Door+Hook+Organiser',
  },
];
