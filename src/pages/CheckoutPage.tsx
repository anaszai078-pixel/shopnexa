import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, Lock, Package, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import type { Order } from '../types/store';
import { ProductVisual } from '../components/ProductVisual';

export const CheckoutPage: React.FC = () => {
  const {
    cart,
    products,
    config,
    cartSubtotal,
    promoDiscountRate,
    appliedPromo,
    placeOrder,
    formatPrice,
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [shippingAddress, setShippingAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Credit Card' | 'Cash on Delivery' | 'Apple Pay'>(
    'Credit Card',
  );
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const discountAmount = Math.round(cartSubtotal * promoDiscountRate);
  const discountedSubtotal = Math.max(0, cartSubtotal - discountAmount);
  const shippingCost =
    cart.length === 0 || discountedSubtotal >= config.freeShippingThreshold ? 0 : 25;
  const orderTotal = discountedSubtotal + shippingCost;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = placeOrder({
      customerName,
      customerEmail,
      shippingAddress,
      city,
      postalCode,
      paymentMethod,
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-24">
        <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-8 sm:p-12 space-y-8">
          <div className="flex items-start gap-4 pb-6 border-b border-[var(--sn-border)]">
            <CheckCircle2 className="w-8 h-8 text-[var(--sn-accent)] shrink-0 mt-1" />
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-accent)] font-medium">
                Order Confirmed — Preparing Shipment
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                Thank you, {confirmedOrder.customerName}
              </h1>
              <p className="text-sm text-[var(--sn-text-muted)] mt-2">
                Confirmation sent to <strong>{confirmedOrder.customerEmail}</strong>. Reference{' '}
                <span className="font-mono-tabular text-[var(--sn-text)] font-medium">
                  #{confirmedOrder.id}
                </span>
                .
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)] mb-1">
                Delivery Destination
              </p>
              <p>{confirmedOrder.shippingAddress}</p>
              <p>
                {confirmedOrder.city}, {confirmedOrder.postalCode}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)] mb-1">
                Payment Method & Status
              </p>
              <p>{confirmedOrder.paymentMethod}</p>
              <p className="text-[var(--sn-accent)] font-medium mt-0.5">
                Status: {confirmedOrder.status}
              </p>
            </div>
          </div>

          <div className="border-t border-[var(--sn-border)] pt-6 space-y-3">
            <p className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)]">
              Order Receipt
            </p>
            {confirmedOrder.items.map((item, idx) => (
              <div
                key={`${item.productId}-${idx}`}
                className="flex items-center justify-between text-sm py-1.5"
              >
                <span>
                  {item.quantity} × {item.name}{' '}
                  <span className="text-[var(--sn-text-muted)]">
                    ({item.color}, {item.size})
                  </span>
                </span>
                <span className="font-tabular font-medium">
                  {formatPrice(item.price * item.quantity)}
                </span>
              </div>
            ))}
            <div className="pt-3 border-t border-[var(--sn-border)] flex justify-between text-base font-semibold">
              <span>Total Paid</span>
              <span className="font-tabular">{formatPrice(confirmedOrder.total)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/shop"
              className="px-6 py-3.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest hover:bg-[var(--sn-accent)] transition-colors"
            >
              Continue Shopping
            </Link>
            <Link
              to="/admin"
              className="px-6 py-3.5 border border-[var(--sn-border)] text-xs uppercase tracking-widest hover:border-[var(--sn-text)] transition-colors"
            >
              View Order in Admin
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <Package className="w-8 h-8 mx-auto text-[var(--sn-text-muted)]" />
        <h1 className="font-display text-4xl">Nothing to Checkout</h1>
        <p className="text-sm text-[var(--sn-text-muted)]">
          Add pieces to your shopping bag before proceeding to checkout.
        </p>
        <Link
          to="/shop"
          className="inline-block px-7 py-3.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="pb-8 border-b border-[var(--sn-border)] flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
            Client Fulfillment
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium mt-1">Checkout</h1>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-[var(--sn-text-muted)]">
          <Lock className="w-3.5 h-3.5 text-[var(--sn-accent)]" />
          <span>Encrypted Order Verification</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10 items-start">
        <div className="lg:col-span-7 space-y-8">
          {/* Contact & Shipping */}
          <section className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-medium pb-3 border-b border-[var(--sn-border)]">
              1. Client & Courier Details
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Clara Vance"
                  className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="clara@atelier.com"
                  className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                Street Address
              </label>
              <input
                type="text"
                required
                value={shippingAddress}
                onChange={(e) => setShippingAddress(e.target.value)}
                placeholder="742 Madison Avenue, Suite 9A"
                className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                  City
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="New York"
                  className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                  Postal Code
                </label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="10065"
                  className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm"
                />
              </div>
            </div>
          </section>

          {/* Payment Selection */}
          <section className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-6 sm:p-8 space-y-5">
            <h2 className="font-display text-2xl font-medium pb-3 border-b border-[var(--sn-border)]">
              2. Payment Selection
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['Credit Card', 'Apple Pay', 'Cash on Delivery'] as const).map((method) => {
                const active = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`p-4 border text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[var(--sn-text)] bg-[var(--sn-surface-beige)]'
                        : 'border-[var(--sn-border)] hover:border-[var(--sn-text-muted)]'
                    }`}
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold">
                      {method === 'Cash on Delivery' ? (
                        <Truck className="w-4 h-4 text-[var(--sn-accent)]" />
                      ) : (
                        <CreditCard className="w-4 h-4 text-[var(--sn-accent)]" />
                      )}
                      <span>{method}</span>
                    </div>
                  </button>
                );
              })}
            </div>

            {paymentMethod === 'Credit Card' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs text-[var(--sn-text-muted)] mb-1">
                    Card Number (Demo Verification)
                  </label>
                  <input
                    type="text"
                    defaultValue="4242 •••• •••• 4242"
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--sn-text-muted)] mb-1">Expiry</label>
                  <input
                    type="text"
                    defaultValue="09/29"
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm font-mono-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[var(--sn-text-muted)] mb-1">CVC</label>
                  <input
                    type="text"
                    defaultValue="842"
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-sm font-mono-tabular"
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'Cash on Delivery' && (
              <p className="text-xs text-[var(--sn-text-muted)] bg-[var(--sn-surface-beige)] p-3.5 border border-[var(--sn-border)]">
                Pay the courier upon parcel inspection. Total amount due on delivery:{' '}
                <strong className="text-[var(--sn-text)] font-tabular">{formatPrice(orderTotal)}</strong>.
              </p>
            )}
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5 border border-[var(--sn-border)] bg-[var(--sn-surface)] p-6 sm:p-8 space-y-5">
          <h2 className="font-display text-2xl font-medium pb-3 border-b border-[var(--sn-border)]">
            Order Summary
          </h2>

          <div className="space-y-4 max-h-80 overflow-y-auto pr-1">
            {cart.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.selectedColor}-${item.selectedSize}`}
                  className="flex items-center gap-3.5"
                >
                  <div className="w-16 h-14 shrink-0 bg-[var(--sn-surface-beige)] border border-[var(--sn-border)] overflow-hidden">
                    <ProductVisual
                      imageUrl={product.imageUrl}
                      svgArtworkId={product.svgArtworkId}
                      alt={product.name}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{product.name}</p>
                    <p className="text-xs text-[var(--sn-text-muted)]">
                      Qty {item.quantity} · {item.selectedColor}
                    </p>
                  </div>
                  <span className="text-sm font-tabular font-medium">
                    {formatPrice(product.price * item.quantity)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="space-y-2.5 text-sm pt-4 border-t border-[var(--sn-border)]">
            <div className="flex justify-between">
              <span className="text-[var(--sn-text-muted)]">Subtotal</span>
              <span className="font-tabular">{formatPrice(cartSubtotal)}</span>
            </div>
            {discountAmount > 0 && (
              <div className="flex justify-between text-[var(--sn-accent)]">
                <span>Privilege ({appliedPromo})</span>
                <span className="font-tabular">-{formatPrice(discountAmount)}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-[var(--sn-text-muted)]">Courier Shipping</span>
              <span className="font-tabular">
                {shippingCost === 0 ? 'Complimentary' : formatPrice(shippingCost)}
              </span>
            </div>
            <div className="flex justify-between pt-3 border-t border-[var(--sn-border)] text-lg font-semibold">
              <span>Total</span>
              <span className="font-tabular">{formatPrice(orderTotal)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 px-6 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--sn-accent)] transition-colors cursor-pointer"
          >
            Place Order · {formatPrice(orderTotal)}
          </button>
        </aside>
      </form>
    </div>
  );
};
