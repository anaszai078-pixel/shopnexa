import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, SlidersHorizontal, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const StoreHeader: React.FC = () => {
  const {
    config,
    cartCount,
    wishlist,
    setIsCartDrawerOpen,
    setIsSearchOpen,
    setIsCustomizerOpen,
    announcementDismissed,
    setAnnouncementDismissed,
  } = useStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-[13px] tracking-[0.06em] uppercase whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b ${
      isActive
        ? 'text-[var(--sn-text)] border-[var(--sn-accent)] font-medium'
        : 'text-[var(--sn-text-muted)] border-transparent hover:text-[var(--sn-text)] hover:border-[var(--sn-border)]'
    }`;

  return (
    <header className="sticky top-0 z-40 w-full bg-[var(--sn-surface)]/95 backdrop-blur-md border-b border-[var(--sn-border)]">
      {/* Slim Dismissible Announcement Bar */}
      {config.announcementEnabled && !announcementDismissed && (
        <div className="bg-[var(--sn-surface-ink)] text-white px-4 h-8 flex items-center justify-center relative text-[11px] tracking-wide">
          <p className="truncate max-w-[85vw] text-center">{config.announcementText}</p>
          <button
            type="button"
            onClick={() => setAnnouncementDismissed(true)}
            aria-label="Dismiss announcement"
            className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-white/70 hover:text-white cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main 3-Zone Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="lg:hidden w-10 h-10 -ml-2 flex items-center justify-center text-[var(--sn-text)] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link
            to="/"
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 group"
          >
            <span className="w-7 h-7 flex items-center justify-center bg-[var(--sn-surface-ink)] text-white font-display text-sm tracking-wider">
              {config.logoMonogram}
            </span>
            <span className="font-display text-2xl font-semibold tracking-tight text-[var(--sn-text)]">
              {config.brandName}
            </span>
          </Link>
        </div>

        {/* Zone 2: Concise 5-Link Editorial Navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
          <NavLink to="/" end className={navLinkClass}>
            Home
          </NavLink>
          <NavLink to="/shop" className={navLinkClass}>
            Shop
          </NavLink>
          <NavLink to="/categories" className={navLinkClass}>
            Categories
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Zone 3: Storefront Utility Actions */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search catalog"
            className="w-10 h-10 flex items-center justify-center text-[var(--sn-text)] hover:text-[var(--sn-accent)] transition-colors cursor-pointer"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <Link
            to="/admin"
            aria-label="Admin Dashboard & Account"
            title="Admin Dashboard"
            className="w-10 h-10 flex items-center justify-center text-[var(--sn-text)] hover:text-[var(--sn-accent)] transition-colors"
          >
            <User className="w-[18px] h-[18px]" />
          </Link>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlist.length} items)`}
            className="relative w-10 h-10 flex items-center justify-center text-[var(--sn-text)] hover:text-[var(--sn-accent)] transition-colors"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlist.length > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-[var(--sn-surface-ink)] text-white text-[10px] font-tabular font-medium rounded-full flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setIsCartDrawerOpen(true)}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative w-10 h-10 flex items-center justify-center text-[var(--sn-text)] hover:text-[var(--sn-accent)] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {cartCount > 0 && (
              <span className="absolute top-1.5 right-1.5 min-w-[16px] h-4 px-1 bg-[var(--sn-accent)] text-white text-[10px] font-tabular font-medium rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
        >
          <div
            className="fixed inset-0 bg-black/45"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw] bg-[var(--sn-surface)] h-full flex flex-col justify-between p-6 border-r border-[var(--sn-border)]">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-[var(--sn-border)]">
                <span className="font-display text-2xl font-semibold">{config.brandName}</span>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 flex items-center justify-center border border-[var(--sn-border)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <nav className="mt-6 flex flex-col gap-4">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/shop', label: 'Shop All' },
                  { to: '/categories', label: 'Categories' },
                  { to: '/about', label: 'About Us' },
                  { to: '/contact', label: 'Contact Us' },
                  { to: '/faq', label: 'FAQ' },
                  { to: '/wishlist', label: 'Wishlist' },
                  { to: '/cart', label: 'Shopping Bag' },
                  { to: '/admin', label: 'Admin Dashboard' },
                ].map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-1.5 text-base font-medium text-[var(--sn-text)] hover:text-[var(--sn-accent)] border-b border-[var(--sn-border)]/50"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setIsCustomizerOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 border border-[var(--sn-border)] bg-[var(--sn-surface-beige)] text-xs uppercase tracking-widest font-medium cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize Template</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
