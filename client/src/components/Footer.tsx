import { Link } from 'wouter';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-serif text-xl font-bold mb-4" data-testid="text-footer-title">Bella Cucina</h3>
            <p className="text-secondary-foreground/80 mb-4">
              Experience authentic Italian cuisine in a cozy, elegant atmosphere. Fresh ingredients, traditional recipes, modern presentation.
            </p>
            <div className="flex gap-3">
              <a href="#" className="hover-elevate active-elevate-2 p-2 rounded-md" data-testid="link-facebook" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover-elevate active-elevate-2 p-2 rounded-md" data-testid="link-instagram" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="hover-elevate active-elevate-2 p-2 rounded-md" data-testid="link-twitter" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/">
                  <a className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-home">
                    Home
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/menu">
                  <a className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-menu">
                    Menu
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/allergens">
                  <a className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-allergens">
                    Allergens
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/reservations">
                  <a className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-reservations">
                    Reservations
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors hover-elevate px-2 py-1 rounded-md inline-block" data-testid="link-footer-contact">
                    Contact
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-lg font-semibold mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-0.5 flex-shrink-0" />
                <span className="text-secondary-foreground/80" data-testid="text-address">
                  123 Culinary Lane<br />
                  New York, NY 10001
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0" />
                <a href="tel:+12125551234" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors" data-testid="link-phone">
                  (212) 555-1234
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0" />
                <a href="mailto:info@bellacucina.com" className="text-secondary-foreground/80 hover:text-secondary-foreground transition-colors" data-testid="link-email">
                  info@bellacucina.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-secondary-foreground/20 text-center text-secondary-foreground/70">
          <p data-testid="text-copyright">&copy; {new Date().getFullYear()} Bella Cucina. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
