import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    products,
    config,
    cartSubtotal,
    isCartDrawerOpen,
    setIsCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
    formatPrice,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const remainingForFreeShipping = Math.max(0, config.freeShippingThreshold - cartSubtotal);
  const shippingProgress = Math.min(
    100,
    Math.round((cartSubtotal / Math.max(1, config.freeShippingThreshold)) * 100),
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs transition-opacity"
        onClick={() => setIsCartDrawerOpen(false)}
      />

      <aside className="relative z-10 w-full max-w-md bg-[var(--sn-surface)] text-[var(--sn-text)] h-full flex flex-col border-l border-[var(--sn-border)] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[var(--sn-border)]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[var(--sn-accent)]" />
            <h2 className="font-display text-2xl font-medium">Shopping Bag</h2>
          </div>
          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="w-10 h-10 flex items-center justify-center border border-[var(--sn-border)] hover:border-[var(--sn-text)] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Complimentary shipping indicator */}
        <div className="px-6 py-3.5 bg-[var(--sn-surface-beige)] border-b border-[var(--sn-border)]">
          <p className="text-xs text-[var(--sn-text)] mb-2">
            {remainingForFreeShipping === 0
              ? 'Complimentary express courier shipping unlocked.'
              : `Add ${formatPrice(remainingForFreeShipping)} more for complimentary express shipping.`}
          </p>
          <div className="w-full h-1 bg-black/10 overflow-hidden">
            <div
              className="h-full bg-[var(--sn-accent)] transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
          {cart.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <p className="font-display text-2xl text-[var(--sn-text)]">Your bag is currently empty</p>
              <p className="text-sm text-[var(--sn-text-muted)]">
                Explore our seasonal pieces crafted in leather, cashmere, brass, and horology.
              </p>
              <Link
                to="/shop"
                onClick={() => setIsCartDrawerOpen(false)}
                className="inline-block px-6 py-3 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest hover:bg-[var(--sn-accent)] transition-colors"
              >
                Explore Shop
              </Link>
            </div>
          ) : (
            cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`}
                  className="flex gap-4 pb-5 border-b border-[var(--sn-border)] last:border-b-0"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    onClick={() => setIsCartDrawerOpen(false)}
                    className="w-24 h-20 shrink-0 bg-[var(--sn-surface-beige)] border border-[var(--sn-border)] overflow-hidden"
                  >
                    <ProductVisual
                      imageUrl={product.imageUrl}
                      svgArtworkId={product.svgArtworkId}
                      alt={product.name}
                    />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setIsCartDrawerOpen(false)}
                          className="text-sm font-medium text-[var(--sn-text)] hover:text-[var(--sn-accent)] line-clamp-1"
                        >
                          {product.name}
                        </Link>
                        <p className="text-xs text-[var(--sn-text-muted)] mt-0.5">
                          {item.selectedColor} · {item.selectedSize}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.productId, item.selectedColor, item.selectedSize)
                        }
                        aria-label={`Remove ${product.name}`}
                        className="p-1 text-[var(--sn-text-muted)] hover:text-red-700 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[var(--sn-border)]">
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.selectedColor,
                              item.selectedSize,
                              item.quantity - 1,
                            )
                          }
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center hover:bg-[var(--sn-surface-beige)] cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-8 text-center text-xs font-tabular font-medium">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            updateCartQuantity(
                              item.productId,
                              item.selectedColor,
                              item.selectedSize,
                              item.quantity + 1,
                            )
                          }
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center hover:bg-[var(--sn-surface-beige)] cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="text-sm font-semibold font-tabular">
                        {formatPrice(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[var(--sn-border)] bg-[var(--sn-bg)] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[var(--sn-text-muted)]">Subtotal</span>
              <span className="text-lg font-semibold font-tabular">{formatPrice(cartSubtotal)}</span>
            </div>
            <p className="text-xs text-[var(--sn-text-muted)]">
              Promotional codes and courier preferences calculated at checkout.
            </p>
            <div className="grid grid-cols-2 gap-3">
              <Link
                to="/cart"
                onClick={() => setIsCartDrawerOpen(false)}
                className="py-3 px-4 text-center text-xs uppercase tracking-widest font-medium border border-[var(--sn-text)] text-[var(--sn-text)] hover:bg-[var(--sn-surface-beige)] transition-colors whitespace-nowrap"
              >
                View Bag
              </Link>
              <Link
                to="/checkout"
                onClick={() => setIsCartDrawerOpen(false)}
                className="py-3 px-4 text-center text-xs uppercase tracking-widest font-medium bg-[var(--sn-surface-ink)] text-white hover:bg-[var(--sn-accent)] transition-colors whitespace-nowrap"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
