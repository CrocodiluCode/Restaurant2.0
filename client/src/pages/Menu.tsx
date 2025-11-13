import { useState } from 'react';
import { Button } from '@/components/ui/button';
import MenuItemCard from '@/components/MenuItemCard';
import { menuItems } from '@/data/menuData';

type Category = 'Toate' | 'Aperitive' | 'Feluri Principale' | 'Deserturi' | 'Băuturi';

export default function Menu() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Toate');

  const categories: Category[] = ['Toate', 'Aperitive', 'Feluri Principale', 'Deserturi', 'Băuturi'];

  const featuredItems = menuItems.filter(item => item.featured);
  
  const filteredItems = selectedCategory === 'Toate'
    ? menuItems
    : menuItems.filter(item => item.category === selectedCategory);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-bold mb-4" data-testid="text-menu-title">Meniul Nostru</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explorează selecția noastră atent aleasă de clasice italiene și creații contemporane
          </p>
        </div>

        {featuredItems.length > 0 && (
          <section className="mb-16" data-testid="section-featured">
            <h2 className="font-serif text-3xl font-bold text-center mb-8">Preparate Recomandate</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
              {featuredItems.map((item) => (
                <MenuItemCard key={item.id} item={item} />
              ))}
            </div>
            <div className="border-t border-border my-12"></div>
          </section>
        )}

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
            <p className="text-muted-foreground text-lg">Nu s-au găsit preparate în această categorie.</p>
          </div>
        )}
      </div>
    </div>
  );
}
