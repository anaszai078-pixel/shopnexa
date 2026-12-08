import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Minus, Plus, Tag, Trash2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';

export const CartPage: React.FC = () => {
  const {
    cart,
    products,
    config,
    cartSubtotal,
    appliedPromo,
    promoDiscountRate,
    applyPromoCode,
    updateCartQuantity,
    removeFromCart,
    formatPrice,
  } = useStore();

  const [promoInput, setPromoInput] = useState(appliedPromo);
  const [promoStatus, setPromoStatus] = useState<{ valid: boolean; message: string } | null>(null);

  const discountAmount = Math.round(cartSubtotal * promoDiscountRate);
  const discountedSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const shippingCost =
    cart.length === 0 || discountedSubtotal >= config.freeShippingThreshold ? 0 : 25;
  const orderTotal = discountedSubtotal + shippingCost;

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromoCode(promoInput);
    setPromoStatus(res);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="pb-8 border-b border-[var(--sn-border)] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
            Order Review
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium mt-1">Shopping Bag</h1>
        </div>
        <Link
          to="/shop"
          className="text-xs uppercase tracking-widest underline decoration-[var(--sn-border)] hover:text-[var(--sn-accent)]"
        >
          Continue Shopping
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <h2 className="font-display text-3xl">Your shopping bag is empty</h2>
          <p className="text-sm text-[var(--sn-text-muted)]">
            Discover timeless leather goods, horology, cashmere, and home objects.
          </p>
          <Link
            to="/shop"
            className="inline-block px-7 py-3.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest hover:bg-[var(--sn-accent)] transition-colors"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10 items-start">
          {/* Cart Items Table */}
          <div className="lg:col-span-8 divide-y divide-[var(--sn-border)] border-y border-[var(--sn-border)] bg-[var(--sn-surface)]">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;

              return (
                <div
                  key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start sm:items-center"
                >
                  <Link
                    to={`/product/${product.slug}`}
                    className="w-28 h-24 shrink-0 bg-[var(--sn-surface-beige)] border border-[var(--sn-border)] overflow-hidden"
                  >
                    <ProductVisual
                      imageUrl={product.imageUrl}
                      svgArtworkId={product.svgArtworkId}
                      alt={product.name}
                    />
                  </Link>

                  <div className="flex-1 min-w-0 space-y-1">
                    <p className="text-[11px] uppercase tracking-widest text-[var(--sn-text-muted)]">
                      {product.category}
                    </p>
                    <Link
                      to={`/product/${product.slug}`}
                      className="font-display text-2xl font-medium text-[var(--sn-text)] hover:text-[var(--sn-accent)] block"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-[var(--sn-text-muted)]">
                      Finish: {item.selectedColor} · Size: {item.selectedSize}
                    </p>
                  </div>

                  <div className="flex items-center justify-between w-full sm:w-auto gap-6">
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
                        className="w-9 h-9 flex items-center justify-center hover:bg-[var(--sn-surface-beige)] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-9 text-center text-sm font-tabular">{item.quantity}</span>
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
                        className="w-9 h-9 flex items-center justify-center hover:bg-[var(--sn-surface-beige)] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right min-w-[80px]">
                      <p className="text-sm font-semibold font-tabular">
                        {formatPrice(product.price * item.quantity)}
                      </p>
                      <p className="text-[11px] text-[var(--sn-text-muted)] font-tabular">
                        {formatPrice(product.price)} each
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeFromCart(item.productId, item.selectedColor, item.selectedSize)
                      }
                      aria-label={`Remove ${product.name}`}
                      className="p-2 text-[var(--sn-text-muted)] hover:text-red-700 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Summary Sidebar */}
          <aside className="lg:col-span-4 border border-[var(--sn-border)] bg-[var(--sn-surface)] p-6 space-y-6">
            <h2 className="font-display text-2xl font-medium pb-4 border-b border-[var(--sn-border)]">
              Order Summary
            </h2>

            <form onSubmit={handlePromoSubmit} className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)] block">
                Privilege Code (NEXA10 or {config.promoCode})
              </label>
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--sn-text-muted)]" />
                  <input
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Enter code"
                    className="w-full pl-9 pr-3 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-xs uppercase tracking-wider"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 border border-[var(--sn-text)] text-xs uppercase tracking-wider font-medium hover:bg-[var(--sn-surface-ink)] hover:text-white transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {promoStatus && (
                <p
                  className={`text-xs ${
                    promoStatus.valid ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {promoStatus.message}
                </p>
              )}
            </form>

            <div className="space-y-3 text-sm pt-2 border-t border-[var(--sn-border)]">
              <div className="flex justify-between">
                <span className="text-[var(--sn-text-muted)]">Subtotal</span>
                <span className="font-tabular">{formatPrice(cartSubtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[var(--sn-accent)]">
                  <span>Discount ({appliedPromo})</span>
                  <span className="font-tabular">-{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[var(--sn-text-muted)]">Insured Express Courier</span>
                <span className="font-tabular">
                  {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[var(--sn-border)] text-base font-semibold">
                <span>Estimated Total</span>
                <span className="font-tabular">{formatPrice(orderTotal)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--sn-accent)] transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
};
