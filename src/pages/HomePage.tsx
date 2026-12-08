import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { HERO_EDITORIAL_IMAGE, TESTIMONIALS } from '../data/templateDefaults';
import { ProductCard } from '../components/ProductCard';
import { ProductVisual } from '../components/ProductVisual';

export const HomePage: React.FC = () => {
  const { config, categories, products } = useStore();
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 3);
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 3);
  const featuredCategories = categories.slice(0, 4);

  const handleCopyCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(config.promoCode);
      setCodeCopied(true);
      setTimeout(() => setCodeCopied(false), 2200);
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* 1. Hero Editorial Showcase */}
      <section className="relative bg-[var(--sn-surface-beige)] border-b border-[var(--sn-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
              <p className="text-xs uppercase tracking-[0.22em] text-[var(--sn-accent)] font-medium">
                {config.heroEyebrow}
              </p>
              <h1
                className="font-display text-4xl sm:text-5xl lg:text-[56px] font-medium leading-[1.06] tracking-tight text-[var(--sn-text)]"
                style={{ textWrap: 'balance' }}
              >
                {config.heroHeadline}
              </h1>
              <p className="text-base text-[var(--sn-text-muted)] leading-relaxed max-w-lg">
                {config.heroSubheadline}
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--sn-accent)] transition-colors whitespace-nowrap"
                >
                  <span>{config.heroPrimaryCta}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/categories"
                  className="inline-flex items-center gap-2 px-7 py-3.5 border border-[var(--sn-text)] text-[var(--sn-text)] text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--sn-surface)] transition-colors whitespace-nowrap"
                >
                  <span>{config.heroSecondaryCta}</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] lg:h-full lg:aspect-auto min-h-[340px] lg:min-h-[460px] overflow-hidden border border-[var(--sn-border)] bg-[var(--sn-surface)]">
                <img
                  src={HERO_EDITORIAL_IMAGE}
                  alt="ShopNexa luxury handbag, brushed gold wristwatch, and ceramic vessel on travertine stone"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--sn-border)]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
              Curated Departments
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
              Featured Categories
            </h2>
          </div>
          <Link
            to="/categories"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[var(--sn-text)] hover:text-[var(--sn-accent)] transition-colors whitespace-nowrap"
          >
            <span>All Departments</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
          {featuredCategories.map((cat) => (
            <Link
              key={cat.id}
              to={`/shop?category=${encodeURIComponent(cat.name)}`}
              className="group block border border-[var(--sn-border)] bg-[var(--sn-surface)] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--sn-surface-beige)]">
                <ProductVisual
                  imageUrl={cat.imageUrl}
                  svgArtworkId={cat.svgArtworkId}
                  alt={cat.name}
                  className="transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[var(--sn-text-muted)]">
                    {cat.itemCountLabel}
                  </p>
                  <h3 className="font-display text-2xl font-medium mt-0.5 group-hover:text-[var(--sn-accent)] transition-colors">
                    {cat.name}
                  </h3>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--sn-text-muted)] group-hover:text-[var(--sn-accent)] group-hover:translate-x-1 transition-all shrink-0" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Best-Selling Products */}
      <section className="bg-[var(--sn-surface)] border-y border-[var(--sn-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--sn-border)]">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
                Client Favorites
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
                Best-Selling Pieces
              </h2>
            </div>
            <Link
              to="/shop?sort=bestseller"
              className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[var(--sn-text)] hover:text-[var(--sn-accent)] transition-colors whitespace-nowrap"
            >
              <span>Shop All Bestsellers</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
            {bestSellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Special Promotional Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="bg-[var(--sn-surface-ink)] text-white border border-[var(--sn-border)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-12 lg:p-16 flex flex-col justify-center space-y-5">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--sn-accent)]">
              {config.promoEyebrow}
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-tight"
              style={{ textWrap: 'balance' }}
            >
              {config.promoTitle}
            </h2>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-xl">
              {config.promoDescription}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/shop"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[var(--sn-accent)] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--sn-accent-hover)] transition-colors whitespace-nowrap"
              >
                <span>{config.promoCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <button
                type="button"
                onClick={handleCopyCode}
                className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/25 text-xs font-mono-tabular tracking-wider hover:border-[var(--sn-accent)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {codeCopied ? <Check className="w-3.5 h-3.5 text-[var(--sn-accent)]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{codeCopied ? 'Copied' : `Code: ${config.promoCode}`}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[280px] relative overflow-hidden">
            <img
              src="/src/assets/images/product_fragrance_flacon_1796751285392.jpg"
              alt="Seasonal Collector Edition Fragrance"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* 5. New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--sn-border)]">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
              Just Released
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
              New Arrivals
            </h2>
          </div>
          <Link
            to="/shop?sort=newest"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[var(--sn-text)] hover:text-[var(--sn-accent)] transition-colors whitespace-nowrap"
          >
            <span>Explore New Season</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 6. Customer Testimonials */}
      <section className="bg-[var(--sn-surface-beige)] border-y border-[var(--sn-border)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <div className="pb-8 border-b border-[var(--sn-border)]">
            <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
              Collector Perspectives
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-medium mt-1">
              Client Testimonials
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-8">
            {TESTIMONIALS.map((t) => (
              <blockquote
                key={t.id}
                className="bg-[var(--sn-surface)] border border-[var(--sn-border)] p-7 flex flex-col justify-between gap-6"
              >
                <p className="text-sm text-[var(--sn-text)] leading-relaxed">“{t.quote}”</p>
                <footer className="pt-4 border-t border-[var(--sn-border)] space-y-1">
                  <p className="text-sm font-semibold text-[var(--sn-text)]">{t.author}</p>
                  <p className="text-xs text-[var(--sn-text-muted)]">
                    {t.role} · {t.city}
                  </p>
                  <p className="text-[11px] uppercase tracking-wider text-[var(--sn-accent)] pt-1">
                    Verified Purchase: {t.purchasedItem}
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Newsletter Subscription */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 lg:py-20 text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-accent)]">
          Private Dispatch
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-medium mt-2">
          Receive Atelier Releases & Seasonal Lookbooks
        </h2>
        <p className="text-sm text-[var(--sn-text-muted)] mt-3 max-w-lg mx-auto">
          Subscribe for early access to numbered runs, private studio previews, and seasonal object
          essays. No automated clutter.
        </p>

        {newsletterDone ? (
          <div className="mt-7 inline-flex items-center gap-2 px-6 py-3.5 bg-[var(--sn-surface-beige)] border border-[var(--sn-border)] text-sm font-medium text-[var(--sn-text)]">
            <Check className="w-4 h-4 text-[var(--sn-accent)]" />
            <span>Welcome to the Private Dispatch. Your 10% welcome code is NEXA10.</span>
          </div>
        ) : (
          <form
            onSubmit={handleNewsletter}
            className="mt-7 flex flex-col sm:flex-row items-stretch max-w-md mx-auto border border-[var(--sn-text)] bg-[var(--sn-surface)]"
          >
            <input
              type="email"
              required
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your email address"
              aria-label="Email address for newsletter"
              className="flex-1 px-4 py-3.5 text-sm bg-transparent focus:outline-none"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-[0.16em] font-medium hover:bg-[var(--sn-accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
      </section>
    </div>
  );
};
