import MenuItemCard from '../MenuItemCard';

export default function MenuItemCardExample() {
  const mockItem = {
    id: 1,
    name: 'Bruschetta Clasică',
    description: 'Pâine prăjită cu roșii proaspete, busuioc, usturoi și ulei de măsline extra virgin',
    price: 48,
    category: 'Aperitive' as const,
    image: 'bruschetta',
    allergens: ['Gluten', 'Usturoi'],
  };

  return (
    <div className="max-w-sm">
      <MenuItemCard item={mockItem} />
    </div>
  );
}
