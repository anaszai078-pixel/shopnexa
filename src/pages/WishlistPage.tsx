import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';

export const WishlistPage: React.FC = () => {
  const { wishlist, products, toggleWishlist, addToCart, formatPrice } = useStore();
  const savedProducts = products.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="pb-8 border-b border-[var(--sn-border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
            Saved Curations
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium mt-1">Your Wishlist</h1>
        </div>
        <span className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)] font-tabular">
          {savedProducts.length} saved {savedProducts.length === 1 ? 'piece' : 'pieces'}
        </span>
      </div>

      {savedProducts.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <Heart className="w-8 h-8 mx-auto text-[var(--sn-text-muted)]" />
          <h2 className="font-display text-3xl">Your wishlist is empty</h2>
          <p className="text-sm text-[var(--sn-text-muted)] max-w-md mx-auto">
            Select the heart icon on any atelier piece to save favorites for later comparison.
          </p>
          <Link
            to="/shop"
            className="inline-block px-7 py-3.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest hover:bg-[var(--sn-accent)] transition-colors"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {savedProducts.map((product) => (
            <div
              key={product.id}
              className="border border-[var(--sn-border)] bg-[var(--sn-surface)] flex flex-col"
            >
              <Link
                to={`/product/${product.slug}`}
                className="aspect-[4/3] w-full bg-[var(--sn-surface-beige)] overflow-hidden"
              >
                <ProductVisual
                  imageUrl={product.imageUrl}
                  svgArtworkId={product.svgArtworkId}
                  alt={product.name}
                />
              </Link>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <p className="text-[11px] uppercase tracking-widest text-[var(--sn-text-muted)]">
                    {product.category}
                  </p>
                  <Link
                    to={`/product/${product.slug}`}
                    className="font-display text-2xl font-medium mt-1 block hover:text-[var(--sn-accent)]"
                  >
                    {product.name}
                  </Link>
                  <p className="text-sm font-semibold font-tabular mt-1">
                    {formatPrice(product.price)}
                  </p>
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[var(--sn-border)]">
                  <button
                    type="button"
                    onClick={() =>
                      addToCart(
                        product.id,
                        product.colors[0]?.name ?? 'Standard',
                        product.sizes[0] ?? 'One Size',
                        1,
                      )
                    }
                    disabled={product.stock === 0}
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-wider hover:bg-[var(--sn-accent)] transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Move to Bag</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    aria-label={`Remove ${product.name} from wishlist`}
                    className="w-10 h-10 flex items-center justify-center border border-[var(--sn-border)] hover:border-red-700 hover:text-red-700 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
