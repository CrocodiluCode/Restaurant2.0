export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Starters' | 'Mains' | 'Desserts' | 'Drinks';
  image: string;
  allergens: string[];
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Classic Bruschetta',
    description: 'Toasted bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil',
    price: 12,
    category: 'Starters',
    image: 'bruschetta',
    allergens: ['Gluten', 'Garlic'],
  },
  {
    id: 2,
    name: 'Crispy Calamari',
    description: 'Tender calamari rings lightly fried, served with marinara sauce and lemon',
    price: 16,
    category: 'Starters',
    image: 'calamari',
    allergens: ['Seafood', 'Gluten'],
  },
  {
    id: 3,
    name: 'Garden Fresh Salad',
    description: 'Mixed greens, cherry tomatoes, cucumber, and balsamic vinaigrette',
    price: 10,
    category: 'Starters',
    image: 'salad',
    allergens: [],
  },
  {
    id: 4,
    name: 'Grilled Salmon',
    description: 'Atlantic salmon fillet with roasted vegetables and lemon butter sauce',
    price: 32,
    category: 'Mains',
    image: 'salmon',
    allergens: ['Fish', 'Dairy'],
  },
  {
    id: 5,
    name: 'Beef Filet Mignon',
    description: 'Tender beef filet with garlic mashed potatoes, asparagus, and red wine reduction',
    price: 42,
    category: 'Mains',
    image: 'filet',
    allergens: ['Dairy', 'Garlic'],
  },
  {
    id: 6,
    name: 'Pasta Carbonara',
    description: 'Creamy pasta with pancetta, parmesan cheese, and black pepper',
    price: 24,
    category: 'Mains',
    image: 'carbonara',
    allergens: ['Gluten', 'Dairy', 'Eggs', 'Pork'],
  },
  {
    id: 7,
    name: 'Chocolate Lava Cake',
    description: 'Decadent chocolate cake with molten center, served with vanilla ice cream',
    price: 12,
    category: 'Desserts',
    image: 'lava-cake',
    allergens: ['Gluten', 'Dairy', 'Eggs'],
  },
  {
    id: 8,
    name: 'Classic Tiramisu',
    description: 'Layers of coffee-soaked ladyfingers and mascarpone cream, dusted with cocoa',
    price: 11,
    category: 'Desserts',
    image: 'tiramisu',
    allergens: ['Gluten', 'Dairy', 'Eggs', 'Caffeine'],
  },
  {
    id: 9,
    name: 'Signature Cocktail',
    description: 'House special blend with premium spirits and fresh ingredients',
    price: 14,
    category: 'Drinks',
    image: 'cocktail',
    allergens: ['Alcohol'],
  },
];

export const allergenCategories = [
  {
    name: 'Gluten',
    dishes: ['Classic Bruschetta', 'Crispy Calamari', 'Pasta Carbonara', 'Chocolate Lava Cake', 'Classic Tiramisu'],
  },
  {
    name: 'Dairy',
    dishes: ['Grilled Salmon', 'Beef Filet Mignon', 'Pasta Carbonara', 'Chocolate Lava Cake', 'Classic Tiramisu'],
  },
  {
    name: 'Seafood',
    dishes: ['Crispy Calamari'],
  },
  {
    name: 'Fish',
    dishes: ['Grilled Salmon'],
  },
  {
    name: 'Eggs',
    dishes: ['Pasta Carbonara', 'Chocolate Lava Cake', 'Classic Tiramisu'],
  },
  {
    name: 'Nuts',
    dishes: [],
  },
  {
    name: 'Garlic',
    dishes: ['Classic Bruschetta', 'Beef Filet Mignon'],
  },
  {
    name: 'Pork',
    dishes: ['Pasta Carbonara'],
  },
  {
    name: 'Alcohol',
    dishes: ['Signature Cocktail'],
  },
  {
    name: 'Caffeine',
    dishes: ['Classic Tiramisu'],
  },
];
