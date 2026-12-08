import React, { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

export const ProductDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { products, addToCart, toggleWishlist, isInWishlist, formatPrice, config } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug) ?? products[0],
    [products, slug],
  );

  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name ?? 'Standard');
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] ?? 'One Size');
  const [quantity, setQuantity] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<'craft' | 'shipping' | null>('craft');
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name ?? 'Standard');
      setSelectedSize(product.sizes[0] ?? 'One Size');
      setQuantity(1);
      setAddedFeedback(false);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center space-y-4">
        <h1 className="font-display text-4xl">Piece Not Found</h1>
        <Link
          to="/shop"
          className="inline-block px-6 py-3 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.isBestSeller))
    .slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product.id, selectedColor, selectedSize, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="text-xs text-[var(--sn-text-muted)] flex items-center gap-2 mb-8">
        <Link to="/" className="hover:text-[var(--sn-text)]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          to={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[var(--sn-text)]"
        >
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-[var(--sn-text)] truncate">{product.name}</span>
      </nav>

      {/* Main Split: Sticky Visual Left, Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
          <div className="aspect-[4/3] w-full bg-[var(--sn-surface-beige)] border border-[var(--sn-border)] overflow-hidden">
            <ProductVisual
              imageUrl={product.imageUrl}
              svgArtworkId={product.svgArtworkId}
              alt={product.name}
            />
          </div>

          <div className="grid grid-cols-3 gap-4 text-xs text-[var(--sn-text-muted)] border border-[var(--sn-border)] bg-[var(--sn-surface)] p-4">
            <div>
              <span className="block uppercase tracking-wider text-[10px]">Reference</span>
              <span className="font-mono-tabular text-[var(--sn-text)] mt-0.5 block">{product.sku}</span>
            </div>
            <div>
              <span className="block uppercase tracking-wider text-[10px]">Availability</span>
              <span className="text-[var(--sn-text)] mt-0.5 block">
                {product.stock > 0 ? `${product.stock} in Atelier` : 'Sold Out'}
              </span>
            </div>
            <div>
              <span className="block uppercase tracking-wider text-[10px]">Dispatch</span>
              <span className="text-[var(--sn-text)] mt-0.5 block">24-Hour Insured</span>
            </div>
          </div>
        </div>

        {/* Purchase Module */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 pb-5 border-b border-[var(--sn-border)]">
            <div className="flex items-center justify-between gap-2 text-xs uppercase tracking-[0.16em] text-[var(--sn-text-muted)]">
              <span>{product.brand}</span>
              <div className="flex items-center gap-1 font-tabular text-[var(--sn-text)]">
                <Star className="w-3.5 h-3.5 fill-[var(--sn-accent)] text-[var(--sn-accent)]" />
                <span>{product.rating.toFixed(1)}</span>
                <span className="text-[var(--sn-text-muted)]">({product.reviewCount})</span>
              </div>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-medium leading-tight text-[var(--sn-text)]">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-3 pt-2 font-tabular">
              <span className="text-2xl font-semibold text-[var(--sn-text)]">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && product.compareAtPrice > product.price && (
                <>
                  <span className="text-base line-through text-[var(--sn-text-muted)]">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  <span className="text-xs uppercase tracking-wider font-medium text-[var(--sn-accent)]">
                    Save {discountPercent}%
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-base text-[var(--sn-text-muted)] leading-relaxed">
            {product.description}
          </p>

          {/* Color Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-widest text-[var(--sn-text-muted)]">Finish</span>
              <span className="font-medium text-[var(--sn-text)]">{selectedColor}</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {product.colors.map((c) => {
                const active = selectedColor === c.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={`Select finish ${c.name}`}
                    className={`flex items-center gap-2 px-3.5 py-2 border text-xs transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--sn-text)] bg-[var(--sn-surface-beige)] font-medium'
                        : 'border-[var(--sn-border)] bg-[var(--sn-surface)] hover:border-[var(--sn-text-muted)]'
                    }`}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/20"
                      style={{ backgroundColor: c.hex }}
                    />
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="uppercase tracking-widest text-[var(--sn-text-muted)]">Dimension / Size</span>
              <span className="font-medium text-[var(--sn-text)]">{selectedSize}</span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 border text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-[var(--sn-surface-ink)] text-white border-[var(--sn-surface-ink)]'
                        : 'bg-[var(--sn-surface)] text-[var(--sn-text)] border-[var(--sn-border)] hover:border-[var(--sn-text)]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity + Primary CTAs */}
          <div className="pt-2 space-y-3">
            <div className="flex items-stretch gap-3">
              <div className="inline-flex items-center border border-[var(--sn-border)] bg-[var(--sn-surface)]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-12 flex items-center justify-center hover:bg-[var(--sn-surface-beige)] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-10 text-center text-sm font-tabular font-medium">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(Math.max(1, product.stock), q + 1))}
                  aria-label="Increase quantity"
                  className="w-11 h-12 flex items-center justify-center hover:bg-[var(--sn-surface-beige)] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--sn-accent)] transition-colors disabled:opacity-50 cursor-pointer"
              >
                {addedFeedback ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
                <span>
                  {product.stock === 0
                    ? 'Out of Stock'
                    : addedFeedback
                    ? 'Added to Bag'
                    : 'Add to Cart'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                className="w-12 h-12 flex items-center justify-center border border-[var(--sn-border)] bg-[var(--sn-surface)] hover:border-[var(--sn-accent)] transition-colors cursor-pointer"
              >
                <Heart
                  className="w-4 h-4"
                  fill={wishlisted ? 'var(--sn-accent)' : 'none'}
                  stroke={wishlisted ? 'var(--sn-accent)' : 'currentColor'}
                />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[var(--sn-text-muted)]">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-[var(--sn-accent)] shrink-0" />
                <span>Free express shipping over {formatPrice(config.freeShippingThreshold)}</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[var(--sn-accent)] shrink-0" />
                <span>30-day complimentary returns</span>
              </div>
            </div>
          </div>

          {/* Accordion Details */}
          <div className="pt-4 border-t border-[var(--sn-border)] divide-y divide-[var(--sn-border)]">
            <div>
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === 'craft' ? null : 'craft')}
                className="w-full py-4 flex items-center justify-between text-left text-xs uppercase tracking-widest font-medium cursor-pointer"
              >
                <span>Materials & Craftsmanship</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === 'craft' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'craft' && (
                <p className="pb-4 text-sm text-[var(--sn-text-muted)] leading-relaxed">
                  {product.craftsmanship}
                </p>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenAccordion(openAccordion === 'shipping' ? null : 'shipping')}
                className="w-full py-4 flex items-center justify-between text-left text-xs uppercase tracking-widest font-medium cursor-pointer"
              >
                <span>Delivery & Packaging</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openAccordion === 'shipping' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openAccordion === 'shipping' && (
                <p className="pb-4 text-sm text-[var(--sn-text-muted)] leading-relaxed">
                  Every order arrives in signature linen dust bags and rigid warm-stone presentation
                  boxing with numbered certificate of provenance.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-20 pt-14 border-t border-[var(--sn-border)]">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
              Complementary Selection
            </p>
            <h2 className="font-display text-3xl font-medium mt-1">Related Pieces</h2>
          </div>
          <Link
            to="/shop"
            className="text-xs uppercase tracking-widest underline decoration-[var(--sn-border)] hover:text-[var(--sn-accent)]"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
};
