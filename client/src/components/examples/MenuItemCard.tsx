import MenuItemCard from '../MenuItemCard';

export default function MenuItemCardExample() {
  const mockItem = {
    id: 1,
    name: 'Classic Bruschetta',
    description: 'Toasted bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil',
    price: 12,
    category: 'Starters' as const,
    image: 'bruschetta',
    allergens: ['Gluten', 'Garlic'],
  };

  return (
    <div className="max-w-sm">
      <MenuItemCard item={mockItem} />
    </div>
  );
}
