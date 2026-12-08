import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'bestseller' | 'newest' | 'price-asc' | 'price-desc';

export const ShopPage: React.FC = () => {
  const { products, categories, formatPrice } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = searchParams.get('q') || '';
  const initialSort = (searchParams.get('sort') as SortOption) || 'featured';

  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchQuery, setSearchQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>(initialSort);
  const [maxPrice, setMaxPrice] = useState<number>(1500);

  useEffect(() => {
    const cat = searchParams.get('category') || 'All';
    const q = searchParams.get('q') || '';
    const s = (searchParams.get('sort') as SortOption) || 'featured';
    setSelectedCategory(cat);
    setSearchQuery(q);
    setSortBy(s);
  }, [searchParams]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'All') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesPrice = p.price <= maxPrice;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesPrice && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'bestseller') {
      list = [...list].sort((a, b) => Number(b.isBestSeller) - Number(a.isBestSeller));
    } else if (sortBy === 'newest') {
      list = [...list].sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    }

    return list;
  }, [products, selectedCategory, searchQuery, sortBy, maxPrice]);

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setMaxPrice(1500);
    setSearchParams({}, { replace: true });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      {/* Page Header */}
      <div className="pb-8 border-b border-[var(--sn-border)] flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-[var(--sn-text-muted)]">
            Atelier Collection
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-medium mt-1">
            {selectedCategory === 'All' ? 'All Curated Pieces' : selectedCategory}
          </h1>
        </div>
        <p className="text-xs uppercase tracking-widest text-[var(--sn-text-muted)] font-tabular">
          Showing {filteredProducts.length} of {products.length} pieces
        </p>
      </div>

      {/* Category & Filter Bar */}
      <div className="py-6 border-b border-[var(--sn-border)] space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => handleCategoryChange('All')}
            className={`px-4 py-2 text-xs uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
              selectedCategory === 'All'
                ? 'bg-[var(--sn-surface-ink)] text-white border-[var(--sn-surface-ink)]'
                : 'bg-[var(--sn-surface)] text-[var(--sn-text)] border-[var(--sn-border)] hover:border-[var(--sn-text)]'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.name)}
              className={`px-4 py-2 text-xs uppercase tracking-wider border transition-colors cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.name
                  ? 'bg-[var(--sn-surface-ink)] text-white border-[var(--sn-surface-ink)]'
                  : 'bg-[var(--sn-surface)] text-[var(--sn-text)] border-[var(--sn-border)] hover:border-[var(--sn-text)]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center pt-1">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--sn-text-muted)]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter by product name, material, or brand..."
              aria-label="Search shop products"
              className="w-full pl-10 pr-9 py-2.5 bg-[var(--sn-surface)] border border-[var(--sn-border)] text-sm focus:border-[var(--sn-text)] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--sn-text-muted)] hover:text-[var(--sn-text)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Max Price Slider */}
          <div className="md:col-span-4 flex items-center gap-3 px-4 py-2 bg-[var(--sn-surface)] border border-[var(--sn-border)]">
            <SlidersHorizontal className="w-4 h-4 text-[var(--sn-text-muted)] shrink-0" />
            <label htmlFor="price-cap" className="text-xs text-[var(--sn-text-muted)] whitespace-nowrap">
              Up to <strong className="text-[var(--sn-text)] font-tabular">{formatPrice(maxPrice)}</strong>
            </label>
            <input
              id="price-cap"
              type="range"
              min={200}
              max={1500}
              step={50}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="flex-1 accent-[var(--sn-accent)] cursor-pointer"
            />
          </div>

          {/* Sort Select */}
          <div className="md:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="w-full px-3.5 py-2.5 bg-[var(--sn-surface)] border border-[var(--sn-border)] text-sm focus:border-[var(--sn-text)] focus:outline-none cursor-pointer"
            >
              <option value="featured">Sort: Featured</option>
              <option value="bestseller">Sort: Best Sellers</option>
              <option value="newest">Sort: New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center space-y-4">
          <p className="font-display text-3xl text-[var(--sn-text)]">No matching pieces found</p>
          <p className="text-sm text-[var(--sn-text-muted)]">
            Adjust your category selection, price cap, or search query to view the catalog.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="px-6 py-3 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-widest hover:bg-[var(--sn-accent)] transition-colors cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
