export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'Aperitive' | 'Feluri Principale' | 'Deserturi' | 'Băuturi';
  image: string;
  allergens: string[];
  featured?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Bruschetta Clasică',
    description: 'Pâine prăjită cu roșii proaspete, busuioc, usturoi și ulei de măsline extra virgin',
    price: 48,
    category: 'Aperitive',
    image: 'bruschetta',
    allergens: ['Gluten', 'Usturoi'],
    featured: true,
  },
  {
    id: 2,
    name: 'Calamari Crocant',
    description: 'Inele de calamari ușor prăjite, servite cu sos marinara și lămâie',
    price: 64,
    category: 'Aperitive',
    image: 'calamari',
    allergens: ['Fructe de Mare', 'Gluten'],
    featured: true,
  },
  {
    id: 3,
    name: 'Salată de Grădină',
    description: 'Verdeață mixtă, roșii cherry, castraveți și vinegretă balsamică',
    price: 40,
    category: 'Aperitive',
    image: 'salad',
    allergens: [],
  },
  {
    id: 4,
    name: 'Somon la Grătar',
    description: 'File de somon atlantic cu legume la cuptor și sos de lămâie cu unt',
    price: 128,
    category: 'Feluri Principale',
    image: 'salmon',
    allergens: ['Pește', 'Lactate'],
    featured: true,
  },
  {
    id: 5,
    name: 'File de Vită Mignon',
    description: 'File de vită fragedă cu piure de cartofi cu usturoi, sparanghel și reducție de vin roșu',
    price: 168,
    category: 'Feluri Principale',
    image: 'filet',
    allergens: ['Lactate', 'Usturoi'],
    featured: true,
  },
  {
    id: 6,
    name: 'Paste Carbonara',
    description: 'Paste cremoase cu pancetta, parmezan și piper negru',
    price: 96,
    category: 'Feluri Principale',
    image: 'carbonara',
    allergens: ['Gluten', 'Lactate', 'Ouă', 'Porc'],
    featured: true,
  },
  {
    id: 7,
    name: 'Prăjitură cu Ciocolată',
    description: 'Prăjitură decadentă de ciocolată cu interior topit, servită cu înghețată de vanilie',
    price: 48,
    category: 'Deserturi',
    image: 'lava-cake',
    allergens: ['Gluten', 'Lactate', 'Ouă'],
    featured: true,
  },
  {
    id: 8,
    name: 'Tiramisu Clasic',
    description: 'Straturi de pișcoturi înmuiate în cafea și cremă de mascarpone, pudrate cu cacao',
    price: 44,
    category: 'Deserturi',
    image: 'tiramisu',
    allergens: ['Gluten', 'Lactate', 'Ouă', 'Cofeină'],
  },
  {
    id: 9,
    name: 'Cocktail Signature',
    description: 'Blend special al casei cu spirtoase premium și ingrediente proaspete',
    price: 56,
    category: 'Băuturi',
    image: 'cocktail',
    allergens: ['Alcool'],
  },
];

export const allergenCategories = [
  {
    name: 'Gluten',
    dishes: ['Bruschetta Clasică', 'Calamari Crocant', 'Paste Carbonara', 'Prăjitură cu Ciocolată', 'Tiramisu Clasic'],
  },
  {
    name: 'Lactate',
    dishes: ['Somon la Grătar', 'File de Vită Mignon', 'Paste Carbonara', 'Prăjitură cu Ciocolată', 'Tiramisu Clasic'],
  },
  {
    name: 'Fructe de Mare',
    dishes: ['Calamari Crocant'],
  },
  {
    name: 'Pește',
    dishes: ['Somon la Grătar'],
  },
  {
    name: 'Ouă',
    dishes: ['Paste Carbonara', 'Prăjitură cu Ciocolată', 'Tiramisu Clasic'],
  },
  {
    name: 'Nuci',
    dishes: [],
  },
  {
    name: 'Usturoi',
    dishes: ['Bruschetta Clasică', 'File de Vită Mignon'],
  },
  {
    name: 'Porc',
    dishes: ['Paste Carbonara'],
  },
  {
    name: 'Alcool',
    dishes: ['Cocktail Signature'],
  },
  {
    name: 'Cofeină',
    dishes: ['Tiramisu Clasic'],
  },
];
