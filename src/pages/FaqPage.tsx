import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';
import { FAQ_ITEMS } from '../data/templateDefaults';

export const FaqPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  const categories = ['All', 'Orders & Shipping', 'Returns & Craft Care', 'Template & Licensing'];
  const visibleFaqs =
    selectedCategory === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="pb-8 border-b border-[var(--sn-border)]">
        <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
          Client & Merchant Guide
        </p>
        <h1 className="font-display text-4xl sm:text-5xl font-medium mt-1">
          Frequently Asked Questions
        </h1>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 py-6 border-b border-[var(--sn-border)]">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 text-xs uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === cat
                ? 'bg-[var(--sn-surface-ink)] text-white border-[var(--sn-surface-ink)]'
                : 'bg-[var(--sn-surface)] text-[var(--sn-text)] border-[var(--sn-border)] hover:border-[var(--sn-text)]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Accordion List */}
      <div className="divide-y divide-[var(--sn-border)] border-b border-[var(--sn-border)]">
        {visibleFaqs.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="py-5">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <div>
                  <span className="block text-[11px] uppercase tracking-widest text-[var(--sn-accent)] mb-1">
                    {item.category}
                  </span>
                  <span className="font-display text-2xl font-medium text-[var(--sn-text)]">
                    {item.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 shrink-0 text-[var(--sn-text-muted)] transition-transform ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <p className="mt-3 text-sm text-[var(--sn-text-muted)] leading-relaxed max-w-2xl">
                  {item.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <div className="mt-12 p-8 border border-[var(--sn-border)] bg-[var(--sn-surface-beige)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-medium">Still have a specific question?</h2>
          <p className="text-sm text-[var(--sn-text-muted)] mt-1">
            Our concierge desk is available Monday through Saturday.
          </p>
        </div>
        <Link
          to="/contact"
          className="px-6 py-3 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest hover:bg-[var(--sn-accent)] transition-colors whitespace-nowrap"
        >
          Contact Us
        </Link>
      </div>
    </div>
  );
};
