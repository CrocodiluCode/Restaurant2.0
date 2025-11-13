import { useState } from 'react';
import { Button } from '@/components/ui/button';
import MenuItemCard from '@/components/MenuItemCard';
import { menuItems } from '@/data/menuData';

type Category = 'All' | 'Starters' | 'Mains' | 'Desserts' | 'Drinks';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('All');

  const categories: Category[] = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

  const filteredItems = selectedCategory === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-bold mb-4" data-testid="text-menu-title">Our Menu</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our carefully curated selection of Italian classics and contemporary creations
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12 sticky top-16 z-10 bg-background/95 backdrop-blur-sm py-4 border-y border-border">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? 'default' : 'outline'}
              onClick={() => setSelectedCategory(category)}
              data-testid={`button-category-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <MenuItemCard key={item.id} item={item} />
          ))}
        </div>

        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">No items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
}
