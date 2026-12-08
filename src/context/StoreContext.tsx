import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  DEFAULT_CATEGORIES,
  DEFAULT_CUSTOMERS,
  DEFAULT_ORDERS,
  DEFAULT_PRODUCTS,
  DEFAULT_STORE_CONFIG,
  FONT_PRESETS,
  PALETTE_PRESETS,
} from '../data/templateDefaults';
import type {
  CartItem,
  Category,
  Customer,
  Order,
  OrderStatus,
  Product,
  StoreConfig,
} from '../types/store';

interface PlaceOrderPayload {
  customerName: string;
  customerEmail: string;
  shippingAddress: string;
  city: string;
  postalCode: string;
  paymentMethod: 'Credit Card' | 'Cash on Delivery' | 'Apple Pay';
}

interface StoreContextValue {
  config: StoreConfig;
  updateConfig: (partial: Partial<StoreConfig>) => void;
  resetConfig: () => void;
  categories: Category[];
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => Product;
  updateProduct: (id: string, partial: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  adjustStock: (id: string, delta: number) => void;
  cart: CartItem[];
  addToCart: (productId: string, color: string, size: string, quantity?: number) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  updateCartQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  appliedPromo: string;
  promoDiscountRate: number;
  applyPromoCode: (code: string) => { valid: boolean; message: string };
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  orders: Order[];
  placeOrder: (payload: PlaceOrderPayload) => Order;
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  customers: Customer[];
  isCartDrawerOpen: boolean;
  setIsCartDrawerOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isCustomizerOpen: boolean;
  setIsCustomizerOpen: (open: boolean) => void;
  announcementDismissed: boolean;
  setAnnouncementDismissed: (dismissed: boolean) => void;
  formatPrice: (amount: number) => string;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  config: 'shopnexa_config_v1',
  products: 'shopnexa_products_v1',
  cart: 'shopnexa_cart_v1',
  wishlist: 'shopnexa_wishlist_v1',
  orders: 'shopnexa_orders_v1',
  customers: 'shopnexa_customers_v1',
  promo: 'shopnexa_promo_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<StoreConfig>(() =>
    readStorage<StoreConfig>(STORAGE_KEYS.config, DEFAULT_STORE_CONFIG),
  );
  const [products, setProducts] = useState<Product[]>(() =>
    readStorage<Product[]>(STORAGE_KEYS.products, DEFAULT_PRODUCTS),
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, [
      {
        productId: 'prod-01',
        selectedColor: 'Obsidian / Gold',
        selectedSize: '38mm',
        quantity: 1,
      },
    ]),
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, ['prod-02', 'prod-04']),
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    readStorage<Order[]>(STORAGE_KEYS.orders, DEFAULT_ORDERS),
  );
  const [customers, setCustomers] = useState<Customer[]>(() =>
    readStorage<Customer[]>(STORAGE_KEYS.customers, DEFAULT_CUSTOMERS),
  );
  const [appliedPromo, setAppliedPromo] = useState<string>(() =>
    readStorage<string>(STORAGE_KEYS.promo, ''),
  );

  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [announcementDismissed, setAnnouncementDismissed] = useState(false);

  // Sync theme variables dynamically whenever config changes
  useEffect(() => {
    const palette = PALETTE_PRESETS[config.palettePreset] ?? PALETTE_PRESETS['obsidian-gold'];
    const fonts = FONT_PRESETS[config.fontPreset] ?? FONT_PRESETS['cormorant-jakarta'];
    const root = document.documentElement.style;

    root.setProperty('--sn-bg', palette.bg);
    root.setProperty('--sn-surface', palette.surface);
    root.setProperty('--sn-surface-beige', palette.surfaceBeige);
    root.setProperty('--sn-surface-ink', palette.surfaceInk);
    root.setProperty('--sn-text', palette.text);
    root.setProperty('--sn-text-muted', palette.textMuted);
    root.setProperty('--sn-border', palette.border);
    root.setProperty('--sn-accent', config.customAccentHex || palette.accent);
    root.setProperty('--sn-accent-hover', palette.accentHover);
    root.setProperty('--sn-accent-contrast', palette.accentContrast);
    root.setProperty('--sn-font-display', fonts.display);
    root.setProperty('--sn-font-body', fonts.body);
    document.title = `${config.brandName} — ${config.tagline}`;
  }, [config]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.config, JSON.stringify(config));
  }, [config]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.products, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.customers, JSON.stringify(customers));
  }, [customers]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(appliedPromo));
  }, [appliedPromo]);

  const updateConfig = (partial: Partial<StoreConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  };

  const resetConfig = () => {
    setConfig(DEFAULT_STORE_CONFIG);
  };

  const addProduct = (product: Omit<Product, 'id'>): Product => {
    const newProduct: Product = {
      ...product,
      id: `prod-${Date.now().toString(36)}`,
    };
    setProducts((prev) => [newProduct, ...prev]);
    return newProduct;
  };

  const updateProduct = (id: string, partial: Partial<Product>) => {
    setProducts((prev) => prev.map((p) => (p.id === id ? { ...p, ...partial } : p)));
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((item) => item.productId !== id));
    setWishlist((prev) => prev.filter((wId) => wId !== id));
  };

  const adjustStock = (id: string, delta: number) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, stock: Math.max(0, p.stock + delta) } : p)),
    );
  };

  const addToCart = (productId: string, color: string, size: string, quantity = 1) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === productId && i.selectedColor === color && i.selectedSize === size,
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { productId, selectedColor: color, selectedSize: size, quantity }];
    });
    setIsCartDrawerOpen(true);
  };

  const removeFromCart = (productId: string, color: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (i) => !(i.productId === productId && i.selectedColor === color && i.selectedSize === size),
      ),
    );
  };

  const updateCartQuantity = (
    productId: string,
    color: string,
    size: string,
    quantity: number,
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.selectedColor === color && i.selectedSize === size
          ? { ...i, quantity }
          : i,
      ),
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [...prev, productId],
    );
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = products.find((p) => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart, products]);

  const promoDiscountRate = useMemo(() => {
    const code = appliedPromo.trim().toUpperCase();
    if (code === 'NEXA10') return 0.1;
    if (code === 'ATELIER15' || code === config.promoCode.trim().toUpperCase()) return 0.15;
    return 0;
  }, [appliedPromo, config.promoCode]);

  const applyPromoCode = (code: string): { valid: boolean; message: string } => {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      setAppliedPromo('');
      return { valid: true, message: 'Promotional code cleared.' };
    }
    if (
      normalized === 'NEXA10' ||
      normalized === 'ATELIER15' ||
      normalized === config.promoCode.trim().toUpperCase()
    ) {
      setAppliedPromo(normalized);
      return {
        valid: true,
        message: `${normalized} applied (${normalized === 'NEXA10' ? '10%' : '15%'} privilege).`,
      };
    }
    return {
      valid: false,
      message: `Code "${normalized}" not recognized. Try NEXA10 or ${config.promoCode}.`,
    };
  };

  const placeOrder = (payload: PlaceOrderPayload): Order => {
    const items = cart
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
          color: item.selectedColor,
          size: item.selectedSize,
          imageUrl: product.imageUrl,
          svgArtworkId: product.svgArtworkId,
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const subtotal = items.reduce((s, item) => s + item.price * item.quantity, 0);
    const discount = Math.round(subtotal * promoDiscountRate);
    const shipping = subtotal - discount >= config.freeShippingThreshold || subtotal === 0 ? 0 : 25;
    const total = Math.max(0, subtotal - discount + shipping);

    const nextNum = 1052 + orders.length;
    const newOrder: Order = {
      id: `SN-${nextNum}`,
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      shippingAddress: payload.shippingAddress,
      city: payload.city,
      postalCode: payload.postalCode,
      paymentMethod: payload.paymentMethod,
      items,
      subtotal,
      discount,
      shipping,
      total,
      status: 'Processing',
      createdAt: new Date().toISOString(),
    };

    setOrders((prev) => [newOrder, ...prev]);

    // Decrement product inventory
    setProducts((prev) =>
      prev.map((prod) => {
        const purchasedQty = items
          .filter((i) => i.productId === prod.id)
          .reduce((q, i) => q + i.quantity, 0);
        return purchasedQty > 0
          ? { ...prod, stock: Math.max(0, prod.stock - purchasedQty) }
          : prod;
      }),
    );

    // Update or create customer record
    setCustomers((prev) => {
      const existingIdx = prev.findIndex(
        (c) => c.email.toLowerCase() === payload.customerEmail.toLowerCase(),
      );
      const today = new Date().toISOString().slice(0, 10);
      if (existingIdx >= 0) {
        const next = [...prev];
        const existing = next[existingIdx];
        const newSpent = existing.totalSpent + total;
        next[existingIdx] = {
          ...existing,
          ordersCount: existing.ordersCount + 1,
          totalSpent: newSpent,
          lastOrderDate: today,
          tier: newSpent >= 2500 ? 'Private Client' : newSpent >= 1000 ? 'Collector' : 'Member',
        };
        return next;
      }
      return [
        {
          id: `cust-${Date.now().toString(36)}`,
          name: payload.customerName,
          email: payload.customerEmail,
          city: payload.city,
          ordersCount: 1,
          totalSpent: total,
          lastOrderDate: today,
          tier: total >= 1000 ? 'Collector' : 'Member',
        },
        ...prev,
      ];
    });

    setCart([]);
    setAppliedPromo('');
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
  };

  const formatPrice = (amount: number) => {
    return `${config.currencySymbol}${amount.toLocaleString('en-US')}`;
  };

  return (
    <StoreContext.Provider
      value={{
        config,
        updateConfig,
        resetConfig,
        categories: DEFAULT_CATEGORIES,
        products,
        addProduct,
        updateProduct,
        deleteProduct,
        adjustStock,
        cart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        appliedPromo,
        promoDiscountRate,
        applyPromoCode,
        wishlist,
        toggleWishlist,
        isInWishlist,
        orders,
        placeOrder,
        updateOrderStatus,
        customers,
        isCartDrawerOpen,
        setIsCartDrawerOpen,
        isSearchOpen,
        setIsSearchOpen,
        isCustomizerOpen,
        setIsCustomizerOpen,
        announcementDismissed,
        setAnnouncementDismissed,
        formatPrice,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
