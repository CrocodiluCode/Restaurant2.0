import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { UtensilsCrossed, BookOpen, AlertCircle, Calendar, Phone } from 'lucide-react';
import heroImage from '@assets/generated_images/Cozy_restaurant_hero_background_1eb73e09.png';

export default function Home() {
  const pages = [
    {
      title: 'Meniu',
      description: 'Explorează selecția noastră de preparate italiene clasice și creații contemporane',
      icon: UtensilsCrossed,
      path: '/menu',
      color: 'bg-primary',
    },
    {
      title: 'Alergeni',
      description: 'Informații detaliate despre alergeni pentru fiecare preparat din meniul nostru',
      icon: AlertCircle,
      path: '/allergens',
      color: 'bg-accent',
    },
    {
      title: 'Rezervări',
      description: 'Rezervă-ți masa și lasă-ne să pregătim o experiență culinară de neuitat',
      icon: Calendar,
      path: '/reservations',
      color: 'bg-secondary',
    },
    {
      title: 'Contact',
      description: 'Contactează-ne pentru întrebări, feedback sau cereri speciale',
      icon: Phone,
      path: '/contact',
      color: 'bg-primary',
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative h-screen flex items-center justify-center" data-testid="section-hero">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroImage})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl">
          <h1 className="font-serif text-5xl md:text-7xl font-bold text-white mb-4" data-testid="text-hero-title">
            Bella Cucina
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-8 font-light" data-testid="text-hero-tagline">
            Unde Tradiția Întâlnește Excelența
          </p>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            Experimentați bucătăria italiană autentică, preparată cu pasiune, servită într-o atmosferă de căldură și eleganță
          </p>
        </div>
      </section>

      <section className="py-20 px-4 bg-background" data-testid="section-pages">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-center mb-6" data-testid="text-pages-title">Explorează Bella Cucina</h2>
          <p className="text-center text-muted-foreground text-lg mb-16 max-w-2xl mx-auto">
            Descoperă tot ce avem de oferit - de la meniul nostru savuros la informații importante despre alergeni
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pages.map((page) => (
              <Link key={page.path} href={page.path}>
                <Card className="h-full hover-elevate transition-all duration-300 cursor-pointer group" data-testid={`card-page-${page.title.toLowerCase()}`}>
                  <CardContent className="p-8 flex flex-col items-center text-center h-full">
                    <div className={`${page.color} p-4 rounded-lg mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <page.icon className="h-12 w-12 text-white" />
                    </div>
                    <h3 className="font-serif text-2xl font-bold mb-3">{page.title}</h3>
                    <p className="text-muted-foreground mb-6 flex-grow">
                      {page.description}
                    </p>
                    <Button variant="outline" className="mt-auto" data-testid={`button-${page.title.toLowerCase()}`}>
                      Vizitează Pagina
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-card" data-testid="section-about">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-center mb-8" data-testid="text-about-title">Despre Bella Cucina</h2>
          <Card>
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed mb-4">
                Bine ați venit la Bella Cucina, unde fiecare masă este o sărbătoare a tradiției culinare italiene. 
                Restaurantul nostru reunește căldura ospitalității italiene cu cele mai fine ingrediente de proveniență locală 
                pentru a crea experiențe culinare de neuitat.
              </p>
              <p className="text-lg leading-relaxed mb-4">
                Fondat de Chef Giovanni Rossi, care s-a format în bucătăriile din Roma și Florența, Bella Cucina 
                servește comunitatea de peste un deceniu. Angajamentul nostru față de autenticitate, calitate și 
                inovație ne-a transformat într-o destinație îndrăgită de iubitorii de mâncare bună.
              </p>
              <p className="text-lg leading-relaxed">
                De la pastele noastre preparate manual până la pizzele coapte în cuptor cu lemne, de la fructele de mare proaspete 
                până la deserturile decadente, fiecare preparat este realizat cu dragoste și atenție la detalii. Vă invităm 
                să vă alăturați mesei familiei noastre și să savurați diferența pe care o face pasiunea.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="py-12 px-4 bg-background" data-testid="section-hours">
        <div className="max-w-4xl mx-auto">
          <Card className="bg-primary/10 border-primary">
            <CardContent className="p-8">
              <h3 className="font-serif text-3xl font-bold text-center mb-6">Deschis:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-center">
                <div>
                  <h4 className="font-semibold text-xl mb-2">Luni - Joi</h4>
                  <p className="text-lg text-muted-foreground">17:00 - 22:00</p>
                </div>
                <div>
                  <h4 className="font-semibold text-xl mb-2">Vineri - Duminică</h4>
                  <p className="text-lg text-muted-foreground">17:00 - 23:00</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
