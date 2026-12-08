import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from './ProductVisual';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products, categories, formatPrice } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q),
      )
      .slice(0, 6);
  }, [query, products]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[var(--sn-surface)]/98 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Search catalog"
    >
      <div className="max-w-5xl w-full mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <span className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
            Search Atelier Catalog
          </span>
          <button
            type="button"
            onClick={() => setIsSearchOpen(false)}
            aria-label="Close search"
            className="w-10 h-10 flex items-center justify-center border border-[var(--sn-border)] hover:border-[var(--sn-text)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="relative border-b-2 border-[var(--sn-text)] pb-3">
          <Search className="w-5 h-5 absolute left-0 top-1/2 -translate-y-1/2 text-[var(--sn-text-muted)]" />
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search timepieces, leather totes, cashmere, vessels..."
            className="w-full pl-9 pr-24 py-2 bg-transparent font-display text-2xl md:text-3xl text-[var(--sn-text)] placeholder:text-[var(--sn-text-muted)]/60 focus:outline-none"
          />
          <button
            type="submit"
            className="absolute right-0 top-1/2 -translate-y-1/2 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-medium text-[var(--sn-text)] hover:text-[var(--sn-accent)] cursor-pointer"
          >
            <span>See All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </form>

        <div className="mt-8 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-[var(--sn-text-muted)] mr-2">Categories:</span>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              onClick={() => setIsSearchOpen(false)}
              className="px-3 py-1.5 bg-[var(--sn-surface-beige)] text-[var(--sn-text)] hover:bg-[var(--sn-surface-ink)] hover:text-white transition-colors"
            >
              {cat.name}
            </Link>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {matches.map((item) => (
            <Link
              key={item.id}
              to={`/product/${item.slug}`}
              onClick={() => setIsSearchOpen(false)}
              className="flex items-center gap-4 p-3 border border-[var(--sn-border)] bg-[var(--sn-bg)] hover:border-[var(--sn-accent)] transition-colors"
            >
              <div className="w-20 h-16 shrink-0 bg-[var(--sn-surface-beige)] overflow-hidden">
                <ProductVisual
                  imageUrl={item.imageUrl}
                  svgArtworkId={item.svgArtworkId}
                  alt={item.name}
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-[var(--sn-text-muted)]">
                  {item.category}
                </p>
                <p className="text-sm font-medium text-[var(--sn-text)] truncate">{item.name}</p>
                <p className="text-xs font-semibold font-tabular mt-0.5">{formatPrice(item.price)}</p>
              </div>
            </Link>
          ))}
          {matches.length === 0 && (
            <p className="col-span-full text-sm text-[var(--sn-text-muted)] py-8">
              No pieces matched "{query}". Try searching for leather, brass, or fragrance.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
