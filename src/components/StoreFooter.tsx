import React from 'react';
import { Link } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const StoreFooter: React.FC = () => {
  const { config, categories, setIsCustomizerOpen } = useStore();

  return (
    <footer className="bg-[var(--sn-surface-ink)] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span className="w-7 h-7 flex items-center justify-center border border-white/30 font-display text-sm tracking-wider">
                {config.logoMonogram}
              </span>
              <span className="font-display text-2xl font-semibold tracking-tight">
                {config.brandName}
              </span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              {config.tagline}. Crafted for discerning retail brands seeking editorial poise,
              tactile commerce performance, and effortless customization.
            </p>
            <button
              type="button"
              onClick={() => setIsCustomizerOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 border border-white/25 text-xs uppercase tracking-widest text-white/90 hover:border-[var(--sn-accent)] hover:text-[var(--sn-accent)] transition-colors cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Customize Template</span>
            </button>
          </div>

          {/* Shop Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-white/50 font-sans">
              Collections
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/shop" className="hover:text-[var(--sn-accent)] transition-colors">
                  All Pieces
                </Link>
              </li>
              {categories.slice(0, 5).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/shop?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-[var(--sn-accent)] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Client Care */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-white/50 font-sans">
              Atelier
            </h3>
            <ul className="space-y-2.5 text-sm text-white/80">
              <li>
                <Link to="/about" className="hover:text-[var(--sn-accent)] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[var(--sn-accent)] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-[var(--sn-accent)] transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[var(--sn-accent)] transition-colors">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[var(--sn-accent)] transition-colors">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-[var(--sn-accent)] transition-colors">
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Flagship Contact */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs uppercase tracking-[0.18em] text-white/50 font-sans">
              Concierge & Flagship
            </h3>
            <div className="space-y-2 text-sm text-white/80">
              <p>{config.contactAddress}</p>
              <p>{config.studioHours}</p>
              <p className="pt-1">
                <a
                  href={`mailto:${config.contactEmail}`}
                  className="underline decoration-white/30 hover:text-[var(--sn-accent)]"
                >
                  {config.contactEmail}
                </a>
              </p>
              <p className="font-tabular">{config.contactPhone}</p>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/55">
          <p>
            © {new Date().getFullYear()} {config.brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link to="/faq" className="hover:text-white transition-colors">
              Shipping & Returns
            </Link>
            <Link to="/about" className="hover:text-white transition-colors">
              Craftsmanship Guarantee
            </Link>
            <Link to="/admin" className="hover:text-white transition-colors">
              Merchant Console
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
