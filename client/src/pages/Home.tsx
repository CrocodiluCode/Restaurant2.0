import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import MenuItemCard from '@/components/MenuItemCard';
import { menuItems } from '@/data/menuData';
import heroImage from '@assets/generated_images/Cozy_restaurant_hero_background_1eb73e09.png';

export default function Home() {
  const featuredItems = menuItems.slice(0, 6);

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
            Where Tradition Meets Excellence
          </p>
          <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
            Experience authentic Italian cuisine crafted with passion, served in an atmosphere of warmth and elegance
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/menu">
              <Button size="lg" variant="default" className="text-base px-8" data-testid="button-view-menu">
                View Menu
              </Button>
            </Link>
            <Link href="/reservations">
              <Button size="lg" variant="outline" className="text-base px-8 bg-background/10 backdrop-blur-sm border-white/30 text-white hover:bg-background/20" data-testid="button-make-reservation">
                Make a Reservation
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-background" data-testid="section-featured">
        <div className="max-w-7xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-center mb-4" data-testid="text-featured-title">Featured Dishes</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Discover our most beloved creations, each prepared with the finest ingredients and time-honored techniques
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {featuredItems.map((item) => (
              <MenuItemCard key={item.id} item={item} />
            ))}
          </div>

          <div className="text-center">
            <Link href="/menu">
              <Button size="lg" data-testid="button-full-menu">
                Explore Full Menu
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-card" data-testid="section-about">
        <div className="max-w-4xl mx-auto">
          <h2 className="font-serif text-4xl font-bold text-center mb-8" data-testid="text-about-title">About Bella Cucina</h2>
          <Card>
            <CardContent className="p-8">
              <p className="text-lg leading-relaxed mb-4">
                Welcome to Bella Cucina, where every meal is a celebration of Italian culinary tradition. 
                Our restaurant brings together the warmth of Italian hospitality with the finest locally-sourced 
                ingredients to create unforgettable dining experiences.
              </p>
              <p className="text-lg leading-relaxed mb-4">
                Founded by Chef Giovanni Rossi, who trained in the kitchens of Rome and Florence, Bella Cucina 
                has been serving the community for over a decade. Our commitment to authenticity, quality, and 
                innovation has made us a beloved destination for food lovers.
              </p>
              <p className="text-lg leading-relaxed">
                From our handmade pasta to our wood-fired pizzas, from our fresh seafood to our decadent desserts, 
                every dish is prepared with love and attention to detail. We invite you to join our family table 
                and taste the difference that passion makes.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
