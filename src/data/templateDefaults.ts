import type {
  Category,
  Customer,
  FaqItem,
  FontPresetId,
  Order,
  PalettePresetId,
  Product,
  StoreConfig,
  Testimonial,
} from '../types/store';

export const HERO_EDITORIAL_IMAGE =
  '/src/assets/images/hero_luxury_editorial_1796751283176.jpg';

export const PALETTE_PRESETS: Record<
  PalettePresetId,
  {
    label: string;
    bg: string;
    surface: string;
    surfaceBeige: string;
    surfaceInk: string;
    text: string;
    textMuted: string;
    border: string;
    accent: string;
    accentHover: string;
    accentContrast: string;
  }
> = {
  'obsidian-gold': {
    label: 'Obsidian & Champagne Gold',
    bg: '#FAF8F5',
    surface: '#FFFFFF',
    surfaceBeige: '#F2ECE1',
    surfaceInk: '#111111',
    text: '#141414',
    textMuted: '#5C5852',
    border: '#E5DEC9',
    accent: '#B59449',
    accentHover: '#9C7D37',
    accentContrast: '#FFFFFF',
  },
  'travertine-espresso': {
    label: 'Warm Travertine & Espresso',
    bg: '#F7F3EC',
    surface: '#FFFDF9',
    surfaceBeige: '#EAE2D3',
    surfaceInk: '#231B15',
    text: '#231B15',
    textMuted: '#6A5E53',
    border: '#DDD2C0',
    accent: '#9E7847',
    accentHover: '#846134',
    accentContrast: '#FFFFFF',
  },
  'midnight-platinum': {
    label: 'Midnight Onyx & Warm Brass',
    bg: '#F8F9FA',
    surface: '#FFFFFF',
    surfaceBeige: '#EDEBE6',
    surfaceInk: '#0D1117',
    text: '#111827',
    textMuted: '#525866',
    border: '#E2DFD7',
    accent: '#A6894A',
    accentHover: '#8B7039',
    accentContrast: '#FFFFFF',
  },
  'ivory-bronze': {
    label: 'Ivory Chalk & Antique Bronze',
    bg: '#FDFCF9',
    surface: '#FFFFFF',
    surfaceBeige: '#F1EDE4',
    surfaceInk: '#171715',
    text: '#181816',
    textMuted: '#605D56',
    border: '#E6E1D5',
    accent: '#8C6D3F',
    accentHover: '#745931',
    accentContrast: '#FFFFFF',
  },
};

export const FONT_PRESETS: Record<
  FontPresetId,
  {
    label: string;
    display: string;
    body: string;
  }
> = {
  'cormorant-jakarta': {
    label: 'Cormorant Garamond + Plus Jakarta Sans',
    display: '"Cormorant Garamond", Georgia, serif',
    body: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  'playfair-dm': {
    label: 'Playfair Display + DM Sans',
    display: '"Playfair Display", Georgia, serif',
    body: '"DM Sans", system-ui, sans-serif',
  },
  'bodoni-manrope': {
    label: 'Bodoni Moda + Manrope',
    display: '"Bodoni Moda", Georgia, serif',
    body: '"Manrope", system-ui, sans-serif',
  },
};

export const DEFAULT_STORE_CONFIG: StoreConfig = {
  brandName: 'ShopNexa',
  logoMonogram: 'SN',
  tagline: 'Curated Objects of Quiet Permanence',
  currencySymbol: '$',
  freeShippingThreshold: 250,
  announcementEnabled: true,
  announcementText:
    'Complimentary express courier shipping on orders over $250 — Code NEXA10 for 10% off your first order',
  heroEyebrow: 'Winter Atelier Collection',
  heroHeadline: 'Discover Your Style. Shop Your World.',
  heroSubheadline:
    'Architectural leather goods, mechanical horology, fine cashmere tailoring, and sculptural objects crafted in small numbered batches.',
  heroPrimaryCta: 'Shop Now',
  heroSecondaryCta: 'Explore Collection',
  promoEyebrow: 'Private Seasonal Release',
  promoTitle: 'The Collector Privilege — 15% Off Curated Sets',
  promoDescription:
    'Pair any timepiece, fragrance, or leather carryall this season and receive privileged atelier pricing with complimentary gift presentation.',
  promoCode: 'ATELIER15',
  promoCta: 'Shop the Edit',
  contactEmail: 'concierge@shopnexa.com',
  contactPhone: '+1 (212) 555-0184',
  contactAddress: '418 Mercer Street, Suite 4B, New York, NY 10013',
  studioHours: 'Monday – Saturday, 10:00 AM – 7:00 PM EST',
  palettePreset: 'obsidian-gold',
  customAccentHex: '#B59449',
  fontPreset: 'cormorant-jakarta',
};

export const DEFAULT_CATEGORIES: Category[] = [
  {
    id: 'cat-timepieces',
    name: 'Timepieces',
    slug: 'Timepieces',
    description: 'Swiss automatic movements encased in brushed champagne brass and sapphire crystal.',
    imageUrl: '/src/assets/images/product_watch_chronograph_1796751284367.jpg',
    itemCountLabel: 'Horology Edition',
  },
  {
    id: 'cat-leather',
    name: 'Leather Goods',
    slug: 'Leather Goods',
    description: 'Full-grain Italian calfskin totes, briefcases, and architectural carryalls.',
    imageUrl: '/src/assets/images/product_leather_tote_1796751283643.jpg',
    itemCountLabel: 'Milanese Saddle Craft',
  },
  {
    id: 'cat-home',
    name: 'Home Objects',
    slug: 'Home Objects',
    description: 'Hand-thrown stoneware vessels, raw brass luminaires, and travertine table pieces.',
    imageUrl: '/src/assets/images/product_ceramic_vessel_1796751284582.jpg',
    itemCountLabel: 'Atelier Interiors',
  },
  {
    id: 'cat-apparel',
    name: 'Apparel & Silk',
    slug: 'Apparel & Silk',
    description: 'Double-faced cashmere overcoats, merino knitwear, and rolled-edge Como silk.',
    imageUrl: '/src/assets/images/product_cashmere_coat_1796751284372.jpg',
    itemCountLabel: 'Tailored Essentials',
  },
  {
    id: 'cat-fragrance',
    name: 'Fragrance',
    slug: 'Fragrance',
    description: 'Small-batch botanical extraits housed in faceted smoked crystal flacons.',
    imageUrl: '/src/assets/images/product_fragrance_flacon_1796751285392.jpg',
    itemCountLabel: 'Grasse Extrait',
  },
  {
    id: 'cat-accessories',
    name: 'Eyewear & Audio',
    slug: 'Eyewear & Audio',
    description: 'Japanese titanium eyewear and acoustic brushed-aluminum listening objects.',
    svgArtworkId: 'eyewear',
    itemCountLabel: 'Studio Precision',
  },
];

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: 'prod-01',
    slug: 'aeterna-chronograph-38',
    name: 'Aeterna Minimalist Watch 38mm',
    brand: 'ShopNexa Horology',
    category: 'Timepieces',
    price: 890,
    compareAtPrice: 1050,
    description:
      'Machined from 316L stainless steel with a brushed champagne gold bezel and matte obsidian sunray dial. Powered by a regulated automatic caliber with a 48-hour power reserve.',
    craftsmanship:
      'Domed anti-reflective sapphire crystal, vegetable-tanned Italian calfskin strap, 5 ATM water resistance, assembled and pressure-tested by hand.',
    imageUrl: '/src/assets/images/product_watch_chronograph_1796751284367.jpg',
    colors: [
      { name: 'Obsidian / Gold', hex: '#1B1B1B' },
      { name: 'Warm Sand / Steel', hex: '#C8B99E' },
    ],
    sizes: ['38mm', '41mm'],
    stock: 14,
    sku: 'SN-HR-3801',
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 42,
  },
  {
    id: 'prod-02',
    slug: 'mercer-architectural-tote',
    name: 'Mercer Architectural Leather Tote',
    brand: 'ShopNexa Pelletteria',
    category: 'Leather Goods',
    price: 640,
    compareAtPrice: 760,
    description:
      'Structured dual-tone tote crafted in full-grain pebble calfskin with hand-painted edge trim and custom brushed brass feet. Accommodates a 15-inch laptop effortlessly.',
    craftsmanship:
      'Tanned in Tuscany using vegetable extracts, lined in organic cotton herringbone twill with dual interior zip compartments.',
    imageUrl: '/src/assets/images/product_leather_tote_1796751283643.jpg',
    colors: [
      { name: 'Cognac & Obsidian', hex: '#8F5332' },
      { name: 'Pure Obsidian', hex: '#141414' },
      { name: 'Warm Chalk', hex: '#E6DEC8' },
    ],
    sizes: ['Standard', 'Oversized'],
    stock: 9,
    sku: 'SN-LG-2204',
    isBestSeller: true,
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 31,
  },
  {
    id: 'prod-03',
    slug: 'solis-travertine-vessel-duo',
    name: 'Solis Ceramic & Brass Vessel Set',
    brand: 'ShopNexa Objects',
    category: 'Home Objects',
    price: 245,
    description:
      'A serene architectural pairing combining a hand-thrown raw ivory stoneware amphora with a spun solid brass candle vessel poured with cedarwood and amber soy wax.',
    craftsmanship:
      'Kiln-fired at 1240°C in small studio runs; solid brass develops a rich natural patina over years of use. Includes honed travertine plinth.',
    imageUrl: '/src/assets/images/product_ceramic_vessel_1796751284582.jpg',
    colors: [
      { name: 'Chalk & Brushed Brass', hex: '#EAE3D2' },
      { name: 'Basalt & Smoked Brass', hex: '#383633' },
    ],
    sizes: ['2-Piece Set'],
    stock: 22,
    sku: 'SN-HO-1109',
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 58,
  },
  {
    id: 'prod-04',
    slug: 'atelier-double-cashmere-overcoat',
    name: 'Atelier Double-Faced Cashmere Coat',
    brand: 'ShopNexa Sartoria',
    category: 'Apparel & Silk',
    price: 1280,
    compareAtPrice: 1490,
    description:
      'Tailored relaxed trench silhouette woven from 100% Inner Mongolian Grade-A cashmere. Unlined double-faced construction delivers weightless warmth and fluid drape.',
    craftsmanship:
      'Hand-finished blind-stitched seams requiring 14 hours of artisan tailoring per garment. Horn buttons and detachable tonal waist tie.',
    imageUrl: '/src/assets/images/product_cashmere_coat_1796751284372.jpg',
    colors: [
      { name: 'Warm Camel', hex: '#B98E5C' },
      { name: 'Obsidian Noir', hex: '#181818' },
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    stock: 7,
    sku: 'SN-AP-4012',
    isBestSeller: true,
    isNewArrival: true,
    rating: 5.0,
    reviewCount: 19,
  },
  {
    id: 'prod-05',
    slug: 'lor-blanc-extrait-parfum',
    name: "L'Or Blanc Eau de Parfum 75ml",
    brand: 'ShopNexa Parfums',
    category: 'Fragrance',
    price: 295,
    description:
      'A luminous woody-amber composition balancing Calabrian bergamot, white iris butter, smoked Haitian vetiver, and warm Mysore sandalwood at 28% parfum concentration.',
    craftsmanship:
      'Macerated for twelve weeks in Grasse and bottled in heavy faceted smoked glass crowned with a knurled solid brass atomizer cap.',
    imageUrl: '/src/assets/images/product_fragrance_flacon_1796751285392.jpg',
    colors: [{ name: 'Smoked Crystal / Gold', hex: '#B59449' }],
    sizes: ['50ml', '75ml', '100ml'],
    stock: 34,
    sku: 'SN-FR-0750',
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 64,
  },
  {
    id: 'prod-06',
    slug: 'heritage-top-handle-satchel',
    name: 'Heritage Top-Handle Calfskin Bag',
    brand: 'ShopNexa Pelletteria',
    category: 'Leather Goods',
    price: 780,
    description:
      'Sculptural trapezoid silhouette rendered in matte black grain calfskin with concealed champagne gold clasp and detachable crossbody leather strap.',
    craftsmanship:
      'Reinforced gusset architecture holds its clean geometric profile indefinitely. Suede-lined interior with dedicated card sleeve.',
    imageUrl: HERO_EDITORIAL_IMAGE,
    colors: [
      { name: 'Obsidian / Gold', hex: '#141414' },
      { name: 'Espresso', hex: '#4A3628' },
    ],
    sizes: ['Mini', 'Atelier Medium'],
    stock: 6,
    sku: 'SN-LG-2280',
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.9,
    reviewCount: 23,
  },
  {
    id: 'prod-07',
    slug: 'kyoto-titanium-sunglasses',
    name: 'Kyoto Brushed Titanium Eyewear',
    brand: 'ShopNexa Optical',
    category: 'Eyewear & Audio',
    price: 385,
    compareAtPrice: 440,
    description:
      'Featherweight architectural frames milled from Japanese beta-titanium in Sabae, fitted with mineral glass polarized lenses in warm champagne-sepia tint.',
    craftsmanship:
      'Custom screwless hinge engineering, hypoallergenic titanium nose pads, and hand-stitched pebble leather hard case included.',
    svgArtworkId: 'eyewear',
    colors: [
      { name: 'Champagne Gold', hex: '#C2A35D' },
      { name: 'Matte Gunmetal', hex: '#3B3D40' },
    ],
    sizes: ['49-21-145'],
    stock: 18,
    sku: 'SN-EA-5102',
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.7,
    reviewCount: 15,
  },
  {
    id: 'prod-08',
    slug: 'como-hand-rolled-silk-scarf',
    name: 'Como Archival Silk Twill Carré',
    brand: 'ShopNexa Sartoria',
    category: 'Apparel & Silk',
    price: 215,
    description:
      'Ninety-centimeter square foulard screen-printed across fourteen color plates on heavyweight 18-momme mulberry silk twill in warm ivory, obsidian, and gold.',
    craftsmanship:
      'Printed in Como, Italy and finished with meticulous hand-rolled edges by master seamstresses.',
    svgArtworkId: 'silk',
    colors: [
      { name: 'Ivory & Obsidian', hex: '#F2ECE1' },
      { name: 'Noir & Champagne', hex: '#201F1D' },
    ],
    sizes: ['90 × 90 cm'],
    stock: 27,
    sku: 'SN-AP-4090',
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 28,
  },
  {
    id: 'prod-09',
    slug: 'atelier-spun-brass-table-lamp',
    name: 'Monolith Spun Brass Desk Lamp',
    brand: 'ShopNexa Objects',
    category: 'Home Objects',
    price: 495,
    compareAtPrice: 560,
    description:
      'Weighted architectural task luminaire featuring a spun solid brass dome, matte black steel stem, and stepless rotary warm-dimming driver (2200K–2700K).',
    craftsmanship:
      'Braided linen cord, high-CRI 95+ LED diffuser that eliminates glare across reading desks and bedside tables.',
    svgArtworkId: 'lamp',
    colors: [
      { name: 'Brushed Brass / Noir', hex: '#B59449' },
      { name: 'Anodized Bronze', hex: '#5D4C38' },
    ],
    sizes: ['Tabletop 36cm'],
    stock: 4,
    sku: 'SN-HO-1420',
    isBestSeller: true,
    isNewArrival: false,
    rating: 4.9,
    reviewCount: 37,
  },
  {
    id: 'prod-10',
    slug: 'klang-anodized-wireless-speaker',
    name: 'Klang Anodized Acoustic Speaker',
    brand: 'ShopNexa Audio',
    category: 'Eyewear & Audio',
    price: 720,
    description:
      'CNC-milled solid aluminum wireless acoustic system draped in woven Danish wool grille fabric. Delivers effortless room-filling clarity with zero visual clutter.',
    craftsmanship:
      'Dual-driver Class-D amplification, Wi-Fi lossless streaming, USB-C line-in, and tactile knurled brass volume dial.',
    svgArtworkId: 'audio',
    colors: [
      { name: 'Warm Sand / Gold', hex: '#D8CFBF' },
      { name: 'Obsidian Anodized', hex: '#1C1C1C' },
    ],
    sizes: ['Studio Compact'],
    stock: 11,
    sku: 'SN-EA-5880',
    isBestSeller: false,
    isNewArrival: true,
    rating: 4.8,
    reviewCount: 21,
  },
];

export const DEFAULT_ORDERS: Order[] = [
  {
    id: 'SN-1048',
    customerName: 'Clara Vance',
    customerEmail: 'clara.vance@ateliermail.com',
    shippingAddress: '742 Madison Avenue, Apt 9A',
    city: 'New York',
    postalCode: '10065',
    paymentMethod: 'Credit Card',
    items: [
      {
        productId: 'prod-01',
        name: 'Aeterna Minimalist Watch 38mm',
        price: 890,
        quantity: 1,
        color: 'Obsidian / Gold',
        size: '38mm',
        imageUrl: '/src/assets/images/product_watch_chronograph_1796751284367.jpg',
      },
      {
        productId: 'prod-05',
        name: "L'Or Blanc Eau de Parfum 75ml",
        price: 295,
        quantity: 1,
        color: 'Smoked Crystal / Gold',
        size: '75ml',
        imageUrl: '/src/assets/images/product_fragrance_flacon_1796751285392.jpg',
      },
    ],
    subtotal: 1185,
    discount: 0,
    shipping: 0,
    total: 1185,
    status: 'Delivered',
    createdAt: '2026-12-03T14:22:00Z',
  },
  {
    id: 'SN-1049',
    customerName: 'Julian Mercer',
    customerEmail: 'j.mercer@northbridge.co',
    shippingAddress: '2108 Pacific Heights Blvd',
    city: 'San Francisco',
    postalCode: '94115',
    paymentMethod: 'Apple Pay',
    items: [
      {
        productId: 'prod-04',
        name: 'Atelier Double-Faced Cashmere Coat',
        price: 1280,
        quantity: 1,
        color: 'Warm Camel',
        size: 'L',
        imageUrl: '/src/assets/images/product_cashmere_coat_1796751284372.jpg',
      },
    ],
    subtotal: 1280,
    discount: 128,
    shipping: 0,
    total: 1152,
    status: 'Shipped',
    createdAt: '2026-12-05T10:15:00Z',
  },
  {
    id: 'SN-1050',
    customerName: 'Elena Rostova',
    customerEmail: 'elena@rostovastudio.com',
    shippingAddress: '88 Walton Street, Knightsbridge',
    city: 'London',
    postalCode: 'SW3 2HP',
    paymentMethod: 'Credit Card',
    items: [
      {
        productId: 'prod-02',
        name: 'Mercer Architectural Leather Tote',
        price: 640,
        quantity: 1,
        color: 'Cognac & Obsidian',
        size: 'Standard',
        imageUrl: '/src/assets/images/product_leather_tote_1796751283643.jpg',
      },
      {
        productId: 'prod-03',
        name: 'Solis Ceramic & Brass Vessel Set',
        price: 245,
        quantity: 2,
        color: 'Chalk & Brushed Brass',
        size: '2-Piece Set',
        imageUrl: '/src/assets/images/product_ceramic_vessel_1796751284582.jpg',
      },
    ],
    subtotal: 1130,
    discount: 0,
    shipping: 0,
    total: 1130,
    status: 'Processing',
    createdAt: '2026-12-07T16:40:00Z',
  },
  {
    id: 'SN-1051',
    customerName: 'Marcus Sterling',
    customerEmail: 'msterling@harborcapital.io',
    shippingAddress: '1400 Oak Brook Lane',
    city: 'Chicago',
    postalCode: '60611',
    paymentMethod: 'Cash on Delivery',
    items: [
      {
        productId: 'prod-09',
        name: 'Monolith Spun Brass Desk Lamp',
        price: 495,
        quantity: 1,
        color: 'Brushed Brass / Noir',
        size: 'Tabletop 36cm',
        svgArtworkId: 'lamp',
      },
    ],
    subtotal: 495,
    discount: 0,
    shipping: 0,
    total: 495,
    status: 'Processing',
    createdAt: '2026-12-08T08:12:00Z',
  },
];

export const DEFAULT_CUSTOMERS: Customer[] = [
  {
    id: 'cust-01',
    name: 'Clara Vance',
    email: 'clara.vance@ateliermail.com',
    city: 'New York, NY',
    ordersCount: 4,
    totalSpent: 3420,
    lastOrderDate: '2026-12-03',
    tier: 'Private Client',
  },
  {
    id: 'cust-02',
    name: 'Julian Mercer',
    email: 'j.mercer@northbridge.co',
    city: 'San Francisco, CA',
    ordersCount: 3,
    totalSpent: 2690,
    lastOrderDate: '2026-12-05',
    tier: 'Private Client',
  },
  {
    id: 'cust-03',
    name: 'Elena Rostova',
    email: 'elena@rostovastudio.com',
    city: 'London, UK',
    ordersCount: 2,
    totalSpent: 1770,
    lastOrderDate: '2026-12-07',
    tier: 'Collector',
  },
  {
    id: 'cust-04',
    name: 'Marcus Sterling',
    email: 'msterling@harborcapital.io',
    city: 'Chicago, IL',
    ordersCount: 1,
    totalSpent: 495,
    lastOrderDate: '2026-12-08',
    tier: 'Member',
  },
  {
    id: 'cust-05',
    name: 'Sora Takahashi',
    email: 'sora@monolitharch.jp',
    city: 'Tokyo, JP',
    ordersCount: 5,
    totalSpent: 4180,
    lastOrderDate: '2026-11-28',
    tier: 'Private Client',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-01',
    author: 'Claire Beaumont',
    role: 'Principal Interior Architect',
    city: 'Paris',
    purchasedItem: 'Solis Ceramic & Brass Vessel Set',
    quote:
      'Previously we sourced finishing objects across four boutiques with inconsistent patinas. ShopNexa delivered museum-weight travertine and solid brass pieces within 48 hours, elevating two residential commissions immediately.',
  },
  {
    id: 'test-02',
    author: 'Henrik Lindqvist',
    role: 'Creative Director, Nordik Studio',
    city: 'Stockholm',
    purchasedItem: 'Aeterna Minimalist Watch 38mm',
    quote:
      'I wanted an understated dress watch without ostentatious branding. The brushed champagne bezel and sapphire profile sit effortlessly under a tailored cuff, keeping within +2 seconds per day.',
  },
  {
    id: 'test-03',
    author: 'Nadia Al-Mansoor',
    role: 'Founder, Maison Kanso',
    city: 'London',
    purchasedItem: 'Atelier Double-Faced Cashmere Coat',
    quote:
      'After replacing heavy lined coats with the double-faced cashmere trench, my winter travel wardrobe dropped by half a suitcase while gaining unmistakable drape and structure.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-01',
    category: 'Orders & Shipping',
    question: 'How quickly are ShopNexa atelier orders dispatched?',
    answer:
      'All in-stock pieces are inspected, hand-wrapped in linen dust bags, and dispatched within 24 business hours via insured express courier. Orders exceeding the free-shipping threshold qualify automatically for complimentary delivery.',
  },
  {
    id: 'faq-02',
    category: 'Orders & Shipping',
    question: 'Which payment methods are supported at checkout?',
    answer:
      'Checkout supports major Credit Cards, Apple Pay, and verified Cash on Delivery (COD) for eligible regions. Promotional codes such as NEXA10 or ATELIER15 can be applied directly in the bag or at checkout.',
  },
  {
    id: 'faq-03',
    category: 'Returns & Craft Care',
    question: 'What is your return and exchange window?',
    answer:
      'Unworn items in original presentation packaging may be returned or exchanged within 30 days of delivery. Complimentary courier collection is arranged through our concierge team.',
  },
  {
    id: 'faq-04',
    category: 'Returns & Craft Care',
    question: 'How should I care for vegetable-tanned leather and solid brass?',
    answer:
      'Store calfskin goods in the supplied cotton dust bag away from direct radiators and condition lightly once per season. Unlacquered brushed brass naturally deepens in tone; buff gently with a dry microfiber cloth to restore luster.',
  },
  {
    id: 'faq-05',
    category: 'Template & Licensing',
    question: 'How do clients customize brand name, colors, typography, and catalog?',
    answer:
      'Open the Live Template Customizer from the Admin Dashboard or the bottom-right Studio Customizer button. Every change to brand name, monogram, palette preset, accent hex, font pairing, promotional banners, and product catalog updates instantaneously across all routes and can be exported as JSON.',
  },
  {
    id: 'faq-06',
    category: 'Template & Licensing',
    question: 'Can I add, edit, or replace product photography and categories?',
    answer:
      'Yes. In the Admin Dashboard under Products Management, you can add new products, edit existing prices, discount pricing, stock counts, and paste custom studio image URLs.',
  },
];
