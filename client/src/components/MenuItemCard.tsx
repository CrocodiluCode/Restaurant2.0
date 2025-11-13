import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import type { MenuItem } from '@/data/menuData';
import heroImage from '@assets/generated_images/Cozy_restaurant_hero_background_1eb73e09.png';
import bruschettalImage from '@assets/generated_images/Bruschetta_starter_dish_0d334c30.png';
import calamariImage from '@assets/generated_images/Calamari_appetizer_58e3be30.png';
import salmonImage from '@assets/generated_images/Grilled_salmon_main_2e4a69da.png';
import filetImage from '@assets/generated_images/Beef_filet_mignon_de057509.png';
import carbonaraImage from '@assets/generated_images/Pasta_carbonara_92076bb2.png';
import lavaCakeImage from '@assets/generated_images/Chocolate_lava_cake_ad84c8dc.png';
import tiramisuImage from '@assets/generated_images/Tiramisu_dessert_91a0dbd1.png';
import cocktailImage from '@assets/generated_images/Signature_cocktail_e54bbe97.png';
import saladImage from '@assets/generated_images/Garden_salad_starter_20210cad.png';

const imageMap: Record<string, string> = {
  bruschetta: bruschettalImage,
  calamari: calamariImage,
  salmon: salmonImage,
  filet: filetImage,
  carbonara: carbonaraImage,
  'lava-cake': lavaCakeImage,
  tiramisu: tiramisuImage,
  cocktail: cocktailImage,
  salad: saladImage,
};

interface MenuItemCardProps {
  item: MenuItem;
}

export default function MenuItemCard({ item }: MenuItemCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`card-menu-item-${item.id}`}>
      <div className="aspect-square overflow-hidden">
        <img
          src={imageMap[item.image] || heroImage}
          alt={item.name}
          className="w-full h-full object-cover"
          data-testid={`img-menu-${item.id}`}
        />
      </div>
      <CardContent className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-serif text-xl font-semibold" data-testid={`text-name-${item.id}`}>{item.name}</h3>
          <span className="text-lg font-semibold text-primary ml-2" data-testid={`text-price-${item.id}`}>
            {item.price} lei
          </span>
        </div>
        <p className="text-muted-foreground text-sm mb-3" data-testid={`text-description-${item.id}`}>
          {item.description}
        </p>
        {item.allergens.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.allergens.map((allergen) => (
              <Badge key={allergen} variant="secondary" className="text-xs" data-testid={`badge-allergen-${allergen.toLowerCase()}-${item.id}`}>
                {allergen}
              </Badge>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
