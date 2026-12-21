import React, { useState, useMemo, useEffect } from 'react';
import { Filter, SlidersHorizontal, RotateCcw, Search, ChevronDown } from 'lucide-react';
import { PRODUCTS, CATEGORIES, BRANDS } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Product, FilterState } from '../types';

export type CatalogCollection = 'all' | 'new' | 'sale';

interface CatalogViewProps {
  collection: CatalogCollection;
  initialCategory?: string;
  onSelectProduct: (product: Product) => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  all: 'All Categories',
  outerwear: 'Outerwear',
  apparel: 'Apparel',
  footwear: 'Footwear',
  accessories: 'Accessories',
  jewelry: 'Jewelry',
};

const COLLECTION_HEADINGS: Record<CatalogCollection, string> = {
  all: 'Catalog',
  new: 'New Arrivals',
  sale: 'Private Sale Collection',
};

const DEFAULT_MAX_PRICE = 2000;

function createDefaultFilters(category = 'all'): FilterState {
  return {
    searchQuery: '',
    category,
    brand: 'all',
    gender: 'all',
    size: 'all',
    sortBy: 'featured',
    minPrice: 0,
    maxPrice: DEFAULT_MAX_PRICE,
    onlyNew: false,
    onlySale: false,
  };
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  collection,
  initialCategory,
  onSelectProduct,
}) => {
  // User-selected filters are strictly separated from route-level `collection`
  const [filters, setFilters] = useState<FilterState>(() =>
    createDefaultFilters(initialCategory || 'all')
  );
  const [visibleCount, setVisibleCount] = useState(12);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Sync user filters when navigating between collections or direct category links
  useEffect(() => {
    setFilters(createDefaultFilters(initialCategory || 'all'));
    setVisibleCount(12);
  }, [collection, initialCategory]);

  // Base product collection derived strictly from the route/collection context
  const baseProducts = useMemo(() => {
    if (collection === 'new') return PRODUCTS.filter((p) => p.isNewArrival);
    if (collection === 'sale') return PRODUCTS.filter((p) => p.isSale);
    return PRODUCTS;
  }, [collection]);

  // Page heading derived strictly from the route/collection context
  const pageHeading = COLLECTION_HEADINGS[collection];

  // Available Sizes across products
  const allSizes = useMemo(() => {
    const sizeSet = new Set<string>();
    PRODUCTS.forEach((p) => p.sizes.forEach((s) => sizeSet.add(s.name)));
    return Array.from(sizeSet);
  }, []);

  // Apply user-selected filters on top of the immutable route-level base collection
  const filteredProducts = useMemo(() => {
    const query = filters.searchQuery.trim().toLowerCase();

    return baseProducts
      .filter((product) => {
        // Search
        if (
          query &&
          !product.title.toLowerCase().includes(query) &&
          !product.description.toLowerCase().includes(query) &&
          !product.brand.name.toLowerCase().includes(query)
        ) {
          return false;
        }

        // Category
        if (filters.category !== 'all' && product.category.slug !== filters.category) {
          return false;
        }

        // Brand
        if (filters.brand !== 'all' && product.brand.slug !== filters.brand) {
          return false;
        }

        // Gender
        if (filters.gender && filters.gender !== 'all' && product.gender !== filters.gender) {
          return false;
        }

        // Size
        if (
          filters.size !== 'all' &&
          !product.sizes.some((s) => s.name === filters.size && s.available)
        ) {
          return false;
        }

        // Price Range
        if (
          product.price < (filters.minPrice ?? 0) ||
          product.price > (filters.maxPrice ?? DEFAULT_MAX_PRICE)
        ) {
          return false;
        }

        // Optional sub-collection refinements (never override route collection)
        if (collection !== 'new' && filters.onlyNew && !product.isNewArrival) return false;
        if (collection !== 'sale' && filters.onlySale && !product.isSale) return false;

        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === 'price-asc') return a.price - b.price;
        if (filters.sortBy === 'price-desc') return b.price - a.price;
        if (filters.sortBy === 'newest') return (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0);
        return 0; // featured default
      });
  }, [baseProducts, collection, filters]);

  // Reset ONLY user-selected filters; never modify route/collection or heading
  const handleResetFilters = () => {
    setFilters(createDefaultFilters('all'));
    setVisibleCount(12);
  };

  const getCategoryName = (categorySlug: string) => {
    return (
      CATEGORY_LABELS[categorySlug] ||
      CATEGORIES.find((c) => c.slug === categorySlug)?.name ||
      categorySlug
    );
  };

  return (
    <div className="pt-24 md:pt-28 pb-20 max-w-[1440px] mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 space-y-10">
      {/* Header Banner */}
      <div className="space-y-6 border-b border-[#2A2A2D] pb-8">
        <div className="space-y-3">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D4AF37] font-semibold">
            AVENOR Archive &amp; Atelier
          </span>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white uppercase">
            {pageHeading}
          </h1>
          <p className="text-xs text-[#A5A5A5] max-w-xl">
            Discover structured double-faced cashmere overcoats, tailored silk shirts, Italian leather footwear, and minimalist silver objects.
          </p>
        </div>

        {/* Sub-navigation Tabs: ALL, MEN, WOMEN, UNISEX */}
        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          {[
            { id: 'all', label: 'ALL' },
            { id: 'men', label: 'MEN' },
            { id: 'women', label: 'WOMEN' },
            { id: 'unisex', label: 'UNISEX' },
          ].map((tab) => {
            const isActive = (filters.gender || 'all') === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setFilters((f) => ({ ...f, gender: tab.id }))}
                className={`px-4 sm:px-5 py-2 text-xs font-bold uppercase tracking-widest border transition-colors ${
                  isActive
                    ? 'bg-white text-black border-white'
                    : 'bg-[#18181A] text-[#A5A5A5] border-[#2A2A2D] hover:text-white hover:border-[#444449]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Top Filter Bar Controls */}
      <div className="flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-[#18181A] border border-[#2A2A2D] p-4">
        {/* Search input in catalog */}
        <div className="flex items-center gap-2 bg-[#0F0F10] border border-[#2A2A2D] px-3 py-2 flex-1 max-w-md min-w-0">
          <Search className="w-4 h-4 text-[#A5A5A5] shrink-0" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => setFilters((f) => ({ ...f, searchQuery: e.target.value }))}
            placeholder="Search products..."
            className="bg-transparent text-xs text-white outline-none w-full min-w-0 placeholder:text-[#A5A5A5]"
          />
        </div>

        {/* Filter Badges & Sorts */}
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            className="md:hidden px-4 py-2 bg-[#0F0F10] border border-[#2A2A2D] text-xs font-semibold text-white flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4 text-[#D4AF37]" /> Filter By
          </button>

          {/* Quick Category Selector */}
          <div className="relative max-w-full">
            <select
              aria-label="Filter by category"
              value={filters.category}
              onChange={(e) => setFilters((f) => ({ ...f, category: e.target.value }))}
              className="appearance-none rounded-none bg-[#0F0F10] border border-[#2A2A2D] text-xs text-white pl-4 pr-12 py-2 outline-none cursor-pointer focus:border-white uppercase tracking-wider max-w-full"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.slug}>
                  {getCategoryName(c.slug)}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              className="w-[18px] h-[18px] text-[#A5A5A5] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>

          {/* Sort Selector */}
          <div className="relative max-w-full">
            <select
              aria-label="Sort products"
              value={filters.sortBy}
              onChange={(e) =>
                setFilters((f) => ({ ...f, sortBy: e.target.value as FilterState['sortBy'] }))
              }
              className="appearance-none rounded-none bg-[#0F0F10] border border-[#2A2A2D] text-xs text-white pl-4 pr-12 py-2 outline-none cursor-pointer focus:border-white uppercase tracking-wider max-w-full"
            >
              <option value="featured">Sort By: Featured</option>
              <option value="newest">Sort By: Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
            <ChevronDown
              aria-hidden="true"
              className="w-[18px] h-[18px] text-[#A5A5A5] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>

          {/* Reset Filters */}
          <button
            type="button"
            onClick={handleResetFilters}
            className="p-2 text-[#A5A5A5] hover:text-white transition-colors"
            title="Reset filters"
            aria-label="Reset filters"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Layout: Sidebar Filters + Products Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Desktop Sidebar Filters */}
        <aside
          className={`space-y-6 md:block ${
            showMobileFilters ? 'block' : 'hidden md:block'
          } bg-[#18181A] border border-[#2A2A2D] p-6 h-fit`}
        >
          <div className="flex justify-between items-center pb-4 border-b border-[#2A2A2D]">
            <span className="text-xs font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <Filter className="w-4 h-4 text-[#D4AF37]" /> Filter By
            </span>
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-[11px] text-[#A5A5A5] hover:text-white uppercase tracking-wider"
            >
              Clear
            </button>
          </div>

          {/* Gender Filter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Gender</h4>
            <div className="space-y-1.5 text-xs text-[#A5A5A5]">
              {[
                { id: 'all', label: 'ALL' },
                { id: 'men', label: 'MEN' },
                { id: 'women', label: 'WOMEN' },
                { id: 'unisex', label: 'UNISEX' },
              ].map((g) => (
                <label key={g.id} className="flex items-center gap-2 cursor-pointer hover:text-white">
                  <input
                    type="radio"
                    name="gender"
                    checked={(filters.gender || 'all') === g.id}
                    onChange={() => setFilters((f) => ({ ...f, gender: g.id }))}
                    className="accent-[#D4AF37]"
                  />
                  {g.label}
                </label>
              ))}
            </div>
          </div>

          {/* Brand Filter */}
          <div className="space-y-3 pt-4 border-t border-[#2A2A2D]">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Brand</h4>
            <div className="space-y-1.5 text-xs text-[#A5A5A5]">
              <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                <input
                  type="radio"
                  name="brand"
                  checked={filters.brand === 'all'}
                  onChange={() => setFilters((f) => ({ ...f, brand: 'all' }))}
                  className="accent-[#D4AF37]"
                />
                All Brands
              </label>
              {BRANDS.map((b) => (
                <label key={b.id} className="flex items-center gap-2 cursor-pointer hover:text-white">
                  <input
                    type="radio"
                    name="brand"
                    checked={filters.brand === b.slug}
                    onChange={() => setFilters((f) => ({ ...f, brand: b.slug }))}
                    className="accent-[#D4AF37]"
                  />
                  {b.name}
                </label>
              ))}
            </div>
          </div>

          {/* Size Filter */}
          <div className="space-y-3 pt-4 border-t border-[#2A2A2D]">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider">Size</h4>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setFilters((f) => ({ ...f, size: 'all' }))}
                className={`px-2.5 py-1 text-xs border ${
                  filters.size === 'all'
                    ? 'bg-white text-black font-bold border-white'
                    : 'bg-[#0F0F10] text-[#A5A5A5] border-[#2A2A2D] hover:text-white'
                }`}
              >
                ALL
              </button>
              {allSizes.map((size) => (
                <button
                  type="button"
                  key={size}
                  onClick={() => setFilters((f) => ({ ...f, size }))}
                  className={`px-2.5 py-1 text-xs border ${
                    filters.size === size
                      ? 'bg-white text-black font-bold border-white'
                      : 'bg-[#0F0F10] text-[#A5A5A5] border-[#2A2A2D] hover:text-white'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3 pt-4 border-t border-[#2A2A2D]">
            <div className="flex justify-between text-xs text-[#A5A5A5] uppercase">
              <span className="text-white font-bold">Price Range</span>
              <span className="text-[#D4AF37] font-bold">${filters.maxPrice}</span>
            </div>
            <input
              type="range"
              min="100"
              max={DEFAULT_MAX_PRICE}
              step="50"
              value={filters.maxPrice}
              onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
              className="w-full accent-[#D4AF37] cursor-pointer"
            />
          </div>

          {/* Optional Sub-Collection Flags (route collection rule is never editable/resettable here) */}
          <div className="space-y-2 pt-4 border-t border-[#2A2A2D] text-xs text-[#A5A5A5]">
            {collection !== 'new' && (
              <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                <input
                  type="checkbox"
                  checked={Boolean(filters.onlyNew)}
                  onChange={(e) => setFilters((f) => ({ ...f, onlyNew: e.target.checked }))}
                  className="accent-[#D4AF37]"
                />
                Only New Arrivals
              </label>
            )}
            {collection !== 'sale' && (
              <label className="flex items-center gap-2 cursor-pointer hover:text-white">
                <input
                  type="checkbox"
                  checked={Boolean(filters.onlySale)}
                  onChange={(e) => setFilters((f) => ({ ...f, onlySale: e.target.checked }))}
                  className="accent-[#D4AF37]"
                />
                Only Sale Items
              </label>
            )}
          </div>
        </aside>

        {/* Products Grid */}
        <div className="md:col-span-3 space-y-8 min-w-0">
          <div className="flex justify-between items-center text-xs text-[#A5A5A5]">
            <span>
              Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length} items
            </span>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-[#18181A] border border-[#2A2A2D] p-10 sm:p-16 text-center space-y-4">
              <p className="text-sm text-[#A5A5A5]">
                No products found matching your selected criteria.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="px-6 py-2.5 bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#D4AF37] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.slice(0, visibleCount).map((product) => (
                <ProductCard key={product.id} product={product} onSelect={onSelectProduct} />
              ))}
            </div>
          )}

          {/* Load More Button */}
          {visibleCount < filteredProducts.length && (
            <div className="text-center pt-8">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-8 py-3.5 bg-[#18181A] border border-[#2A2A2D] text-white font-bold text-xs uppercase tracking-widest hover:border-white transition-colors"
              >
                Load More Products ({filteredProducts.length - visibleCount})
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
