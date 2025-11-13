# Restaurant Website Design Guidelines

## Design Approach
**Reference-Based**: Drawing inspiration from modern restaurant websites like Union Square Cafe, Eleven Madison Park, and boutique hospitality sites that balance warmth with elegance.

## Core Design Elements

### Typography
- **Headers**: Elegant serif font (Playfair Display or Cormorant Garamond) for restaurant name, page titles, and section headings
- **Body**: Clean sans-serif (Inter or Lato) for descriptions, menu items, and form labels
- **Hierarchy**: Hero titles (text-5xl to text-7xl), Section headers (text-3xl to text-4xl), Card titles (text-xl to text-2xl), Body text (text-base to text-lg)

### Color Palette
- **Primary**: Warm beige (#F5F1E8) for backgrounds
- **Accent**: Soft gold (#D4AF37) for highlights and CTAs
- **Secondary**: Rich brown (#8B4513) for text and borders
- **Tertiary**: Muted red (#C65D57) for emphasis elements
- **Neutral**: Off-white (#FDFCFA) and charcoal (#2C2C2C) for contrast

### Layout System
**Spacing**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm (e.g., p-8, mb-12, gap-6)
- Mobile: Smaller padding (p-4 to p-6), single column layouts
- Tablet: Medium spacing (p-8 to p-12), 2-column grids
- Desktop: Generous spacing (p-16 to p-24), 3-4 column grids where appropriate

### Component Library

**Navigation Bar**
- Sticky header with transparent-to-solid transition on scroll
- Logo on left, navigation links center/right
- Subtle shadow and backdrop blur when scrolled
- Mobile: Hamburger menu with smooth slide-in drawer

**Hero Section (Home)**
- Full-viewport height (min-h-screen) with warm, inviting restaurant interior image
- Centered content: Restaurant name in large serif, tagline below
- Two CTA buttons (Menu, Reservations) with blurred backgrounds
- Subtle overlay gradient for text readability

**Cards (Menu Items, Featured Dishes)**
- Rounded corners (rounded-lg), soft shadows (shadow-md)
- Image at top, content below with clean spacing
- Allergen tags as small pills with icons
- Hover: Gentle lift effect (transform translate-y)

**Forms (Reservations, Contact)**
- Generous input padding (p-4), rounded borders
- Focus states with gold accent rings
- Clear labels above inputs
- Submit buttons with gold background, hover darkening
- Validation messages in muted red

**Footer**
- Three-column layout on desktop (Contact Info | Quick Links | Social Icons)
- Single column stack on mobile
- Soft top border, warm beige background
- Social icons with subtle hover color transitions

## Page-Specific Design

### Home Page
- Hero with full-width background image, centered text overlay
- Featured dishes section: 3-column grid (desktop), showcasing 6 popular items with images
- About Us section: Single column, max-width prose, warm background
- CTA section: Centered with reservation and menu buttons

### Menu Page
- Category tabs/filter buttons at top (sticky on scroll)
- Grid layout: 3 columns (desktop), 2 (tablet), 1 (mobile)
- Each item card: Square image, title, description (2-3 lines), price, allergen tags

### Allergens Page
- Accordion-style sections for each allergen type
- Clean typography-focused layout with generous line-height
- Dish names in list format under each allergen category
- Icons for quick visual allergen identification

### Reservations Page
- Centered form (max-w-2xl), two-column grid for related fields
- Date picker and time dropdown with custom styling
- Guest counter with +/- buttons
- Success confirmation modal with animation

### Contact Page
- Two-column layout: Left (contact form), Right (info + map)
- Embedded Google Maps iframe with rounded corners
- Contact details with icons (phone, email, address)
- Form matches reservation styling for consistency

## Animations
- Fade-in on scroll for sections (opacity + translate-y)
- Smooth hover transitions on buttons and cards (0.3s ease)
- Page transitions with fade effect
- Form input focus animations

## Images Section

**Hero Image (Home Page)**
- Warm, candlelit restaurant interior shot showing tables and ambiance
- High-quality, professional photography
- Aspect ratio: 16:9 or wider for desktop, cropped appropriately for mobile

**Menu Item Images**
- Professional food photography for 20-30 dishes
- Square aspect ratio (1:1) for consistent grid
- Well-lit, appetizing close-ups with shallow depth of field
- Warm color grading matching brand palette

**About Section (Home)**
- Interior shot of restaurant or chef portrait
- Landscape orientation, placed beside text content

**Footer/Contact**
- Small logo mark or icon
- Social media platform icons (Instagram, Facebook, Twitter)

All images should maintain the warm, inviting aesthetic with natural lighting and cozy tones.