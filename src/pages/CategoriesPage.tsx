import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductVisual } from '../components/ProductVisual';

export const CategoriesPage: React.FC = () => {
  const { categories, products } = useStore();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="pb-8 border-b border-[var(--sn-border)]">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
          Storefront Directory
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium mt-1">
          Curated Categories
        </h1>
        <p className="text-sm sm:text-base text-[var(--sn-text-muted)] mt-3 max-w-2xl">
          Every department in our atelier is structured around enduring materials—vegetable-tanned
          calfskin, brushed brass, Inner Mongolian cashmere, and Swiss automatic horology.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
        {categories.map((cat) => {
          const count = products.filter((p) => p.category === cat.name).length;
          return (
            <Link
              key={cat.id}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group border border-[var(--sn-border)] bg-[var(--sn-surface)] flex flex-col overflow-hidden hover:-translate-y-0.5 transition-transform duration-200"
            >
              <div className="aspect-[4/3] w-full bg-[var(--sn-surface-beige)] overflow-hidden">
                <ProductVisual
                  imageUrl={cat.imageUrl}
                  svgArtworkId={cat.svgArtworkId}
                  alt={cat.name}
                  className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-6 flex-1 flex flex-col justify-between gap-4">
                <div>
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.14em] text-[var(--sn-text-muted)]">
                    <span>{cat.itemCountLabel}</span>
                    <span className="font-tabular">{count} pieces</span>
                  </div>
                  <h2 className="font-display text-3xl font-medium mt-1.5 group-hover:text-[var(--sn-accent)] transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-sm text-[var(--sn-text-muted)] mt-2 leading-relaxed">
                    {cat.description}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-widest font-medium text-[var(--sn-text)] pt-3 border-t border-[var(--sn-border)]">
                  <span>Explore {cat.name}</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
