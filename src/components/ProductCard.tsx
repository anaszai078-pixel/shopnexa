import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Product } from '../types/store';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, formatPrice } = useStore();
  const wishlisted = isInWishlist(product.id);

  const discountPercent =
    product.compareAtPrice && product.compareAtPrice > product.price
      ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
      : 0;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const defaultColor = product.colors[0]?.name ?? 'Standard';
    const defaultSize = product.sizes[0] ?? 'One Size';
    addToCart(product.id, defaultColor, defaultSize, 1);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <article className="group flex flex-col">
      <Link
        to={`/product/${product.slug}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-[var(--sn-surface-beige)] border border-[var(--sn-border)]"
      >
        <ProductVisual
          imageUrl={product.imageUrl}
          svgArtworkId={product.svgArtworkId}
          alt={product.name}
          className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />

        {/* Subtle single text tag in top-left only when meaningful */}
        {(discountPercent > 0 || product.isNewArrival) && (
          <span className="absolute top-3 left-3 bg-[var(--sn-surface)]/92 backdrop-blur-xs px-2.5 py-1 text-[11px] font-medium tracking-wider uppercase text-[var(--sn-text)] border border-[var(--sn-border)]">
            {discountPercent > 0 ? `Save ${discountPercent}%` : 'New Arrival'}
          </span>
        )}

        {/* Wishlist affordance */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-[var(--sn-surface)]/92 text-[var(--sn-text)] border border-[var(--sn-border)] transition-colors hover:border-[var(--sn-accent)] cursor-pointer"
        >
          <Heart
            className="w-4 h-4"
            fill={wishlisted ? 'var(--sn-accent)' : 'none'}
            stroke={wishlisted ? 'var(--sn-accent)' : 'currentColor'}
          />
        </button>

        {/* Quick add button */}
        <button
          type="button"
          onClick={handleQuickAdd}
          disabled={product.stock === 0}
          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 bg-[var(--sn-surface-ink)] text-white px-3.5 py-2 text-xs font-medium tracking-wide opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus-visible:opacity-100 transition-opacity duration-200 hover:bg-[var(--sn-accent)] disabled:opacity-50 cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>{product.stock === 0 ? 'Sold Out' : 'Quick Add'}</span>
        </button>
      </Link>

      {/* Clean editorial metadata: zero-pill discipline */}
      <div className="pt-3.5 flex flex-col gap-1">
        <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-[0.12em] text-[var(--sn-text-muted)]">
          <span className="truncate">{product.category}</span>
          {product.stock <= 5 && product.stock > 0 && (
            <span className="text-[var(--sn-accent)] shrink-0">Only {product.stock} left</span>
          )}
        </div>

        <Link
          to={`/product/${product.slug}`}
          className="text-[16px] font-medium text-[var(--sn-text)] leading-snug hover:text-[var(--sn-accent)] transition-colors line-clamp-1"
        >
          {product.name}
        </Link>

        <div className="flex items-center justify-between gap-3 pt-0.5">
          <div className="flex items-baseline gap-2 font-tabular text-[15px]">
            <span className="font-semibold text-[var(--sn-text)]">{formatPrice(product.price)}</span>
            {product.compareAtPrice && product.compareAtPrice > product.price && (
              <span className="text-xs line-through text-[var(--sn-text-muted)]">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5" aria-label="Available finishes">
            {product.colors.slice(0, 3).map((c) => (
              <span
                key={c.name}
                title={c.name}
                className="w-3 h-3 rounded-full border border-black/20"
                style={{ backgroundColor: c.hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};
