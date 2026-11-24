export interface GalleryItem {
  id: string;
  title: string;
  category:
    | 'Food Photography'
    | 'Restaurant Interior'
    | 'Restaurant Exterior'
    | 'Chef Activities'
    | 'Dining Experiences'
    | 'Special Events';
  caption: string;
  image: string;
  imagePosition?: string;
  imageScale?: number;
  aspectRatio: 'landscape' | 'portrait' | 'square';
  detailTag: string;
}

const IMG_SPREAD = '/src/assets/images/hero_dining_spread_1794759551546.jpg';
const IMG_INDIAN = '/src/assets/images/dish_saffron_biryani_1794759552595.jpg';
const IMG_CONTINENTAL = '/src/assets/images/dish_truffle_risotto_1794759555157.jpg';
const IMG_INTERIOR = '/src/assets/images/restaurant_interior_ambience_1794759556399.jpg';

export const GALLERY_CATEGORIES = [
  'All',
  'Food Photography',
  'Restaurant Interior',
  'Restaurant Exterior',
  'Chef Activities',
  'Dining Experiences',
  'Special Events',
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Main Arch Dining Hall at Dusk',
    category: 'Restaurant Interior',
    caption: 'Warm terracotta plaster arches, handcrafted walnut tables, and deep burgundy velvet banquettes bathed in brass pendant glow.',
    image: `${IMG_INTERIOR}?gallery=main-arch-hall`,
    imagePosition: '50% 50%',
    imageScale: 1.0,
    aspectRatio: 'landscape',
    detailTag: 'Main Dining Room · 68 Seats',
  },
  {
    id: 'gal-2',
    title: 'Copper Handi Dum Biryani & Kashmiri Rogan Josh',
    category: 'Food Photography',
    caption: 'Our signature Awadhi Dum Biryani and slow-braised Rogan Josh served in hand-hammered copper vessels with burani raita.',
    image: `${IMG_INDIAN}?gallery=copper-handi-biryani`,
    imagePosition: '50% 50%',
    imageScale: 1.0,
    aspectRatio: 'landscape',
    detailTag: 'Indian Specials · Signature Course',
  },
  {
    id: 'gal-3',
    title: 'Wild Chanterelle Risotto & Crisp Sea Bass',
    category: 'Food Photography',
    caption: 'Acquerello carnaroli rice with shaved Umbrian black winter truffle, golden chanterelles, and herb-crusted Mediterranean sea bass.',
    image: `${IMG_CONTINENTAL}?gallery=chanterelle-risotto`,
    imagePosition: '50% 55%',
    imageScale: 1.0,
    aspectRatio: 'landscape',
    detailTag: 'Continental · Evening Tasting',
  },
  {
    id: 'gal-4',
    title: 'Chef’s Table Full Tasting Spread',
    category: 'Dining Experiences',
    caption: 'A communal feast bringing together clay-oven sourdough naan, heirloom salads, truffle ravioli, and traditional curries.',
    image: `${IMG_SPREAD}?gallery=chefs-table-spread`,
    imagePosition: '50% 55%',
    imageScale: 1.0,
    aspectRatio: 'landscape',
    detailTag: 'Communal Dining · Candlelit Table',
  },
  {
    id: 'gal-5',
    title: 'Open Kitchen Culinary Pass & Chef Brigade',
    category: 'Chef Activities',
    caption: 'Our culinary brigade finishing plates to order at the open brass-hooded kitchen pass in the rear arch gallery.',
    image: `${IMG_INTERIOR}?gallery=open-kitchen-pass`,
    imagePosition: '76% 48%',
    imageScale: 1.45,
    aspectRatio: 'landscape',
    detailTag: 'Open Kitchen · Live Plating',
  },
  {
    id: 'gal-6',
    title: 'Street-Side Pavilion & Window Table View',
    category: 'Restaurant Exterior',
    caption: 'Natural golden-hour light streaming through our floor-to-ceiling heritage brick and steel-framed street facade.',
    image: `${IMG_SPREAD}?gallery=window-pavilion`,
    imagePosition: '82% 28%',
    imageScale: 1.32,
    aspectRatio: 'landscape',
    detailTag: 'Heritage Facade · Golden Hour',
  },
  {
    id: 'gal-7',
    title: 'Private Wine & Celebration Alcove',
    category: 'Special Events',
    caption: 'Intimate velvet banquette seating arranged for anniversary dinners, private wine pairings, and milestone celebrations.',
    image: `${IMG_INTERIOR}?gallery=private-wine-alcove`,
    imagePosition: '24% 68%',
    imageScale: 1.35,
    aspectRatio: 'landscape',
    detailTag: 'Private Events · Up to 18 Guests',
  },
  {
    id: 'gal-8',
    title: 'Artisanal Hand-Laminated Truffle Pasta Plating',
    category: 'Chef Activities',
    caption: 'Precision garnishing of sheep-milk ricotta ravioli with shaved black winter truffle and micro-herbs before service.',
    image: `${IMG_SPREAD}?gallery=truffle-pasta-plating`,
    imagePosition: '80% 74%',
    imageScale: 1.45,
    aspectRatio: 'landscape',
    detailTag: 'Culinary Craft · Handmade Pasta',
  },
  {
    id: 'gal-9',
    title: 'Candlelit Evening Wine & Tasting Service',
    category: 'Dining Experiences',
    caption: 'Curated old-world and new-world wine pairings poured alongside multi-course seasonal menus.',
    image: `${IMG_CONTINENTAL}?gallery=wine-pairing-service`,
    imagePosition: '75% 25%',
    imageScale: 1.32,
    aspectRatio: 'landscape',
    detailTag: 'Sommelier Curation · Cellar Selection',
  },
];
