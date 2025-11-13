import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Card, CardContent } from '@/components/ui/card';
import { allergenCategories } from '@/data/menuData';
import { AlertCircle } from 'lucide-react';

export default function Allergens() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-bold mb-4" data-testid="text-allergens-title">Informații despre Alergeni</h1>
          <p className="text-muted-foreground text-lg">
            Luăm în serios alergiile alimentare. Vă rugăm să consultați ghidul nostru de alergeni și să informați ospătarul despre orice restricții alimentare.
          </p>
        </div>

        <Card className="mb-8 bg-accent/10 border-accent">
          <CardContent className="p-6 flex gap-4">
            <AlertCircle className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold mb-2">Notificare Importantă</h3>
              <p className="text-sm text-muted-foreground">
                Deși depunem toate eforturile pentru a acomoda restricțiile dietetice, bucătăria noastră manipulează diverși alergeni. 
                Poate apărea contaminare încrucișată. Vă rugăm să discutați cu personalul nostru despre nevoile dumneavoastră specifice.
              </p>
            </div>
          </CardContent>
        </Card>

        <Accordion type="single" collapsible className="space-y-4">
          {allergenCategories.map((category) => (
            <AccordionItem
              key={category.name}
              value={category.name}
              className="border rounded-lg px-6 bg-card"
              data-testid={`accordion-allergen-${category.name.toLowerCase()}`}
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-3">
                  <span className="font-serif text-xl font-semibold" data-testid={`text-allergen-${category.name.toLowerCase()}`}>
                    {category.name}
                  </span>
                  <span className="text-sm text-muted-foreground">
                    ({category.dishes.length} {category.dishes.length === 1 ? 'preparat' : 'preparate'})
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4">
                {category.dishes.length > 0 ? (
                  <ul className="space-y-2 pl-4">
                    {category.dishes.map((dish) => (
                      <li key={dish} className="text-foreground flex items-center gap-2" data-testid={`text-dish-${dish.toLowerCase().replace(/\s+/g, '-')}`}>
                        <span className="w-1.5 h-1.5 bg-primary rounded-full"></span>
                        {dish}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-muted-foreground italic pl-4">
                    Momentan, niciun preparat nu conține acest alergen.
                  </p>
                )}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  );
}
