import type { StaticImageData } from 'next/image';
import heroGanachePour from '@/public/images/hero_ganache_pour.jpg';
import storyDecorating from '@/public/images/story_decorating.jpg';
import showcaseCustomCake from '@/public/images/showcase_custom_cake.jpg';
import showcaseWeddingCake from '@/public/images/showcase_wedding_cake.jpg';
import visitBakeryDisplay from '@/public/images/visit_bakery_display.jpg';
import artisanIngredientsFusion from '@/public/images/artisan_ingredients_fusion.jpg';
import galleryMirrorGlaze from '@/public/images/gallery_mirror_glaze.jpg';
import galleryCupcakeBox from '@/public/images/gallery_cupcake_box.jpg';
import galleryBerryDrip from '@/public/images/gallery_berry_drip.jpg';
import galleryAnniversaryTier from '@/public/images/gallery_anniversary_tier.jpg';
import galleryRasmalaiFusion from '@/public/images/gallery_rasmalai_fusion.jpg';
import galleryBentoCake from '@/public/images/gallery_bento_cake.jpg';

export const STUDIO_IMAGES = {
  heroGanachePour,
  storyDecorating,
  showcaseCustomCake,
  showcaseWeddingCake,
  visitBakeryDisplay,
  artisanIngredientsFusion,
  galleryMirrorGlaze,
  galleryCupcakeBox,
  galleryBerryDrip,
  galleryAnniversaryTier,
  galleryRasmalaiFusion,
  galleryBentoCake,
};

export const STUDIO_INFO = {
  name: 'Cake Studio',
  phoneDisplayShort: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+919822000000',
  whatsappNumber: '919822000000',
  address: 'Zero Mile Stone, Nagpur, Maharashtra',
  shortLocation: 'Zero Mile · Nagpur',
  landmark: 'Zero Mile, Nagpur',
  hours: 'Open Daily · 10:00 AM – 10:00 PM',
  rating: '4.8★',
  reviewCount: '1,957+',
  googleMapsSearchQuery: 'Zero Mile Stone, Nagpur, Maharashtra, India',
  googleMapsFallbackUrl:
    'https://www.google.com/maps/search/?api=1&query=Zero+Mile+Stone+Nagpur+Maharashtra',
};

export interface SignatureCollection {
  id: string;
  number: string;
  title: string;
  description: string;
  categoryValue: string;
  defaultFlavour: string;
  image: StaticImageData;
  imageAlt: string;
  imagePosition?: string;
}

export const SIGNATURE_COLLECTIONS: SignatureCollection[] = [
  {
    id: 'custom-theme',
    number: '01',
    title: 'Custom Theme Cakes',
    description: 'Sculpted tiers, hand-piped florals, and bespoke birthday centrepieces.',
    categoryValue: 'Custom Theme Cake',
    defaultFlavour: 'Roasted Hazelnut Praline',
    image: showcaseCustomCake,
    imageAlt: 'Custom sculpted celebration cake with caramel drip and gold leaf',
    imagePosition: 'center',
  },
  {
    id: 'belgian-truffle',
    number: '02',
    title: 'Belgian Truffle Series',
    description: 'Rich dark cocoa sponge layered with glossy slow-poured ganache.',
    categoryValue: 'Belgian Chocolate Truffle',
    defaultFlavour: 'Belgian Dark Truffle',
    image: heroGanachePour,
    imageAlt: 'Belgian dark chocolate truffle cake with mirror ganache glaze',
    imagePosition: '60% center',
  },
  {
    id: 'wedding-tiers',
    number: '03',
    title: 'Wedding & Milestone Tiers',
    description: 'Architectural multi-tier cakes crafted for receptions and anniversaries.',
    categoryValue: 'Wedding / Multi-Tier',
    defaultFlavour: 'Biscoff Salted Caramel',
    image: showcaseWeddingCake,
    imageAlt: 'Three-tier ivory and gold-flecked wedding cake',
    imagePosition: 'center',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  flavour: string;
  weightSuggestion: string;
  description: string;
  image: StaticImageData;
  imageAlt: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'mirror-glaze-truffle',
    title: 'Mirror Glaze Belgian Truffle',
    category: 'Belgian Chocolate Truffle',
    flavour: 'Belgian Dark Truffle',
    weightSuggestion: '1 kg',
    description:
      'Triple-layer dark couverture sponge sealed under a warm mirror glaze with chocolate shards and gold macarons.',
    image: galleryMirrorGlaze,
    imageAlt: 'Sleek dark Belgian chocolate mirror-glaze celebration cake with gold macarons',
    objectPosition: 'center center',
  },
  {
    id: 'cupcake-gift-box',
    title: 'Luxury Cupcake Gift Box',
    category: 'Cupcake Gift Box',
    flavour: 'Roasted Hazelnut Praline',
    weightSuggestion: '0.5 kg',
    description:
      'Six handcrafted gourmet cupcakes piped with Belgian dark ganache, salted caramel rosettes, and hazelnut praline crumble.',
    image: galleryCupcakeBox,
    imageAlt: 'Open matte black gift box with six gourmet chocolate and caramel cupcakes',
    objectPosition: 'center center',
  },
  {
    id: 'berry-drip-cake',
    title: 'Dark Chocolate Berry Drip',
    category: 'Custom Theme Cake',
    flavour: 'Belgian Dark Truffle',
    weightSuggestion: '1.5 kg',
    description:
      'Velvety cocoa sponge layered with berry compote, rich chocolate drip, fresh blackberries, raspberries, and dark chocolate curls.',
    image: galleryBerryDrip,
    imageAlt: 'Dark chocolate ganache berry drip cake topped with blackberries and raspberries',
    objectPosition: 'center center',
  },
  {
    id: 'anniversary-tier',
    title: 'Champagne Blush Two-Tier',
    category: 'Wedding / Multi-Tier',
    flavour: 'Biscoff Salted Caramel',
    weightSuggestion: '3 kg+',
    description:
      'Palette-knife ridged ivory and soft blush buttercream tiers accented with torn gold leaf and dried botanicals.',
    image: galleryAnniversaryTier,
    imageAlt: 'Two-tier champagne ivory and blush buttercream anniversary cake with gold leaf',
    objectPosition: 'center 35%',
  },
  {
    id: 'rasmalai-fusion',
    title: 'Saffron Pistachio Rasmalai',
    category: 'Custom Theme Cake',
    flavour: 'Saffron Pistachio Rasmalai',
    weightSuggestion: '1 kg',
    description:
      'Fragrant cardamom cream sponge layered with saffron milk soak, crushed green pistachios, rose petals, and edible gold leaf.',
    image: galleryRasmalaiFusion,
    imageAlt: 'Saffron pistachio rasmalai fusion cake garnished with rose petals and pistachios',
    objectPosition: 'center center',
  },
  {
    id: 'bento-gift-cake',
    title: 'Petite Ribbon Bento Cake',
    category: 'Photo Print Cake',
    flavour: 'Classic Fresh Pineapple',
    weightSuggestion: '0.5 kg',
    description:
      'Minimalist celebration bento cake presented in a matte black gift box tied with a champagne satin ribbon.',
    image: galleryBentoCake,
    imageAlt: 'Minimalist round chocolate cream bento cake in a black gift box with ribbon',
    objectPosition: 'center center',
  },
];

export const TESTIMONIALS = [
  {
    id: 'rohan',
    initial: 'R',
    name: 'Rohan Kulkarni',
    source: 'Google Review · Dharampeth',
    quote:
      '“Ordered a 2 kg eggless Belgian truffle cake for my parents’ anniversary. The ganache was velvety, not overly sweet, and the gold lettering matched our invite.”',
  },
  {
    id: 'ananya',
    initial: 'A',
    name: 'Ananya Deshpande',
    source: 'Google Review · Zero Mile',
    quote:
      '“Best custom cake studio near Zero Mile! I sent a reference photo on WhatsApp at noon and picked up an identical, super-fresh cake by 6 PM.”',
  },
  {
    id: 'siddharth',
    initial: 'S',
    name: 'Siddharth Joshi',
    source: 'Google Review · Civil Lines',
    quote:
      '“Their saffron rasmalai fusion cake and hazelnut truffle cupcakes are a ritual for every family celebration in our home. Always fresh and reliable.”',
  },
];

export const FAQ_ITEMS = [
  {
    id: 'eggless',
    question: 'Are all your cakes available in 100% eggless options?',
    answer:
      'Yes. Every signature sponge—from Belgian dark chocolate truffle to saffron rasmalai and Biscoff caramel—is baked 100% eggless in dedicated trays on request.',
  },
  {
    id: 'lead-time',
    question: 'How early should I place a custom theme cake inquiry?',
    answer:
      'We recommend 24–48 hours for custom sculpted or photo cakes, and 5 days for multi-tier wedding cakes. Selected signature flavours are also available for same-day pickup.',
  },
  {
    id: 'delivery',
    question: 'Do you deliver across Nagpur or only near Zero Mile?',
    answer:
      'We offer store pickup near Zero Mile, Nagpur, as well as scheduled doorstep delivery across Dharampeth, Civil Lines, Sitabuldi, Bajaj Nagar, and wider Nagpur.',
  },
  {
    id: 'whatsapp-quote',
    question: 'Why is a phone number required when sending an inquiry?',
    answer:
      'A valid phone or WhatsApp number helps our pastry team confirm genuine orders, coordinate pickup if plans change, and discuss exact design details before baking starts.',
  },
];

export const CAKE_CATEGORIES = [
  'Custom Theme Cake',
  'Belgian Chocolate Truffle',
  'Wedding / Multi-Tier',
  'Photo Print Cake',
  'Cupcake Gift Box',
] as const;

export const CAKE_FLAVOURS = [
  'Belgian Dark Truffle',
  'Roasted Hazelnut Praline',
  'Biscoff Salted Caramel',
  'Saffron Pistachio Rasmalai',
  'Classic Fresh Pineapple',
] as const;

export const CAKE_WEIGHTS = ['0.5 kg', '1 kg', '1.5 kg', '2 kg', '3 kg+'] as const;

export const TIME_SLOTS = [
  '11:00 AM – 01:00 PM',
  '02:00 PM – 05:00 PM',
  '05:00 PM – 08:00 PM',
  '08:00 PM – 10:00 PM',
] as const;

export const MARQUEE_ITEMS = [
  { label: 'CUSTOM CAKES', accent: true },
  { label: 'CHOCOLATE TRUFFLE', accent: false },
  { label: 'EGGLESS FRESH', accent: false },
  { label: 'WEDDING TIERS', accent: false },
  { label: 'PHOTO CAKES', accent: false },
  { label: 'CUPCAKES', accent: false },
  { label: 'SAME-DAY PICKUP', accent: true },
];

export const SPECIALTY_TAGS = [
  'Custom Tiers',
  '100% Eggless',
  'Same-Day Pickup',
  'Belgian Truffle',
  'Photo Cakes',
  'Midnight Delivery',
];
