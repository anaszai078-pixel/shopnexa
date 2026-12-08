import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HERO_EDITORIAL_IMAGE } from '../data/templateDefaults';

export const AboutPage: React.FC = () => {
  const { config } = useStore();

  return (
    <div>
      {/* Editorial Intro */}
      <section className="bg-[var(--sn-surface-beige)] border-b border-[var(--sn-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--sn-accent)]">
              Our Heritage & Standard
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl font-medium leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Quiet Permanence Across Every Object
            </h1>
            <p className="text-base text-[var(--sn-text-muted)] leading-relaxed">
              {config.brandName} was conceived to bridge architectural restraint and everyday utility.
              Rather than releasing disposable seasonal trends, we collaborate directly with heritage
              workshops in Milan, Grasse, Sabae, and Zurich on numbered small-batch editions.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[16/10] border border-[var(--sn-border)] overflow-hidden">
            <img
              src={HERO_EDITORIAL_IMAGE}
              alt="ShopNexa studio curation on travertine plinth"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Three Craftsmanship Pillars */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--sn-accent)]">01. Provenance</p>
            <h2 className="font-display text-2xl font-medium">Traceable Raw Materials</h2>
            <p className="text-sm text-[var(--sn-text-muted)] leading-relaxed">
              Vegetable-tanned Tuscan hides, Grade-A Inner Mongolian cashmere, and solid brushed
              brass are selected for how gracefully they age across decades of daily carry.
            </p>
          </div>

          <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--sn-accent)]">02. Proportion</p>
            <h2 className="font-display text-2xl font-medium">Architectural Discipline</h2>
            <p className="text-sm text-[var(--sn-text-muted)] leading-relaxed">
              Every buckle, bezel, seam, and ceramic curve is calibrated to remove visual clutter
              so each object pairs effortlessly across home interiors and personal wardrobes.
            </p>
          </div>

          <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-8 space-y-3">
            <p className="text-xs uppercase tracking-[0.18em] text-[var(--sn-accent)]">03. Stewardship</p>
            <h2 className="font-display text-2xl font-medium">Lifetime Atelier Care</h2>
            <p className="text-sm text-[var(--sn-text-muted)] leading-relaxed">
              From mechanical watch regulation to leather re-conditioning, our studio supports
              clients long after unboxing through direct concierge service.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-10 border-t border-[var(--sn-border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-3xl font-medium">Visit the Flagship or Browse Online</h3>
            <p className="text-sm text-[var(--sn-text-muted)] mt-1">
              {config.contactAddress} · {config.studioHours}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest hover:bg-[var(--sn-accent)] transition-colors"
            >
              <span>Shop Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-[var(--sn-border)] text-xs uppercase tracking-widest hover:border-[var(--sn-text)] transition-colors"
            >
              <span>Contact Concierge</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
