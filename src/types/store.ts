export type PalettePresetId =
  | 'obsidian-gold'
  | 'travertine-espresso'
  | 'midnight-platinum'
  | 'ivory-bronze';

export type FontPresetId =
  | 'cormorant-jakarta'
  | 'playfair-dm'
  | 'bodoni-manrope';

export interface StoreConfig {
  brandName: string;
  logoMonogram: string;
  tagline: string;
  currencySymbol: string;
  freeShippingThreshold: number;
  announcementEnabled: boolean;
  announcementText: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  promoEyebrow: string;
  promoTitle: string;
  promoDescription: string;
  promoCode: string;
  promoCta: string;
  contactEmail: string;
  contactPhone: string;
  contactAddress: string;
  studioHours: string;
  palettePreset: PalettePresetId;
  customAccentHex: string;
  fontPreset: FontPresetId;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  imageUrl?: string;
  svgArtworkId?: 'eyewear' | 'silk' | 'lamp' | 'audio';
  itemCountLabel: string;
}

export interface ProductColor {
  name: string;
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  price: number;
  compareAtPrice?: number;
  description: string;
  craftsmanship: string;
  imageUrl?: string;
  svgArtworkId?: 'eyewear' | 'silk' | 'lamp' | 'audio';
  colors: ProductColor[];
  sizes: string[];
  stock: number;
  sku: string;
  isBestSeller: boolean;
  isNewArrival: boolean;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  productId: string;
  selectedColor: string;
  selectedSize: string;
  quantity: number;
}

export type OrderStatus = 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';

export interface OrderItemSnapshot {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  color: string;
  size: string;
  imageUrl?: string;
  svgArtworkId?: 'eyewear' | 'silk' | 'lamp' | 'audio';
}

export interface Order {
  id: string;
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  city: string;
  postalCode: string;
  paymentMethod: 'Credit Card' | 'Cash on Delivery' | 'Apple Pay';
  items: OrderItemSnapshot[];
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
  status: OrderStatus;
  createdAt: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  city: string;
  ordersCount: number;
  totalSpent: number;
  lastOrderDate: string;
  tier: 'Private Client' | 'Collector' | 'Member';
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  city: string;
  purchasedItem: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  category: 'Orders & Shipping' | 'Returns & Craft Care' | 'Template & Licensing';
  question: string;
  answer: string;
}
