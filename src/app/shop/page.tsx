'use client';

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { PRODUCTS, CATEGORIES, BRANDS, Product, formatLKR } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import {
  SlidersHorizontal,
  Grid,
  List,
  ChevronRight,
  X,
  RotateCcw,
  Search,
} from 'lucide-react';

function ShopContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category') || 'all';
  const initialBrand = searchParams.get('brand') || 'all';

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand);
  const [priceRange, setPriceRange] = useState<number>(1500000);
  const [selectedCondition, setSelectedCondition] = useState<string>('all');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      // Category filter
      if (selectedCategory !== 'all' && p.category !== selectedCategory) {
        return false;
      }
      // Brand filter
      if (selectedBrand !== 'all' && !p.brand.toLowerCase().includes(selectedBrand.toLowerCase())) {
        return false;
      }
      // Condition filter
      if (selectedCondition === 'new' && p.category === 'pre-owned') {
        return false;
      }
      if (selectedCondition === 'pre-owned' && p.category !== 'pre-owned') {
        return false;
      }
      // In stock
      if (inStockOnly && !p.inStock) {
        return false;
      }
      // Price
      if (p.cashPrice > priceRange) {
        return false;
      }
      // Search
      if (searchQuery.trim().length > 0) {
        const q = searchQuery.toLowerCase();
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.shortDesc.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.cashPrice - b.cashPrice;
      if (sortBy === 'price-high') return b.cashPrice - a.cashPrice;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      return 0; // featured default
    });
  }, [selectedCategory, selectedBrand, selectedCondition, inStockOnly, priceRange, searchQuery, sortBy]);

  const resetFilters = () => {
    setSelectedCategory('all');
    setSelectedBrand('all');
    setPriceRange(1500000);
    setSelectedCondition('all');
    setInStockOnly(false);
    setSearchQuery('');
    setSortBy('featured');
  };

  const hasActiveFilters =
    selectedCategory !== 'all' ||
    selectedBrand !== 'all' ||
    selectedCondition !== 'all' ||
    inStockOnly ||
    priceRange < 1500000 ||
    searchQuery.length > 0;

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Shop All Products</span>
          {selectedCategory !== 'all' && (
            <>
              <ChevronRight size={12} />
              <span style={{ color: '#2F6BFF', textTransform: 'capitalize' }}>{selectedCategory}</span>
            </>
          )}
        </div>

        {/* Shop Category Hero Header */}
        <div
          style={{
            background: 'radial-gradient(circle at 80% 50%, rgba(47, 107, 255, 0.12) 0%, #0A0A0A 70%)',
            border: '1px solid #222222',
            padding: '40px',
            marginBottom: '36px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div className="section-tag">Flagship Inventory</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            {selectedCategory === 'all' ? 'All Hardware & Systems' : selectedCategory.toUpperCase()}
          </h1>
          <p style={{ color: '#A3A3A3', maxWidth: '640px', fontSize: '13.5px' }}>
            Browse Sri Lanka&apos;s most complete range of gaming laptops, custom workstations, high-end GPUs, and certified pre-owned tech with Cash Discount pricing.
          </p>
        </div>

        {/* Top Filter & Sort Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            padding: '16px 20px',
            backgroundColor: '#0A0A0A',
            border: '1px solid #222222',
            marginBottom: '28px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
            {/* Mobile Filter Toggle */}
            <button
              className="btn btn-outline btn-cut-sm"
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              style={{ display: 'inline-flex', gap: '6px' }}
            >
              <SlidersHorizontal size={14} />
              <span>Filters {hasActiveFilters ? '• Active' : ''}</span>
            </button>

            <span style={{ fontSize: '13px', color: '#888888' }}>
              Showing <strong>{filteredProducts.length}</strong> products
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {/* Sort Dropdown */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#888888' }}>
              <span>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                style={{
                  backgroundColor: '#141414',
                  border: '1px solid #2A2A2A',
                  color: '#FFFFFF',
                  padding: '6px 12px',
                  borderRadius: '4px',
                  fontSize: '13px',
                }}
              >
                <option value="featured">Featured / Best Match</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Customer Rating</option>
                <option value="newest">New Arrivals First</option>
              </select>
            </div>

            {/* View Mode Switcher */}
            <div style={{ display: 'flex', border: '1px solid #2A2A2A', borderRadius: '4px', overflow: 'hidden' }}>
              <button
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '6px 10px',
                  backgroundColor: viewMode === 'grid' ? '#2F6BFF' : '#141414',
                  color: '#FFFFFF',
                }}
                aria-label="Grid View"
              >
                <Grid size={15} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                style={{
                  padding: '6px 10px',
                  backgroundColor: viewMode === 'list' ? '#2F6BFF' : '#141414',
                  color: '#FFFFFF',
                }}
                aria-label="List View"
              >
                <List size={15} />
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Sidebar + Product Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '32px' }}>
          {/* Left Filter Sidebar */}
          <aside
            style={{
              backgroundColor: '#0A0A0A',
              border: '1px solid #222222',
              padding: '24px',
              height: 'fit-content',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '12px', borderBottom: '1px solid #1A1A1A' }}>
              <h3 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.06em', color: '#FFFFFF' }}>
                Filter Catalog
              </h3>
              {hasActiveFilters && (
                <button
                  onClick={resetFilters}
                  style={{
                    fontSize: '11px',
                    color: '#FF334B',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                    cursor: 'pointer',
                  }}
                >
                  <RotateCcw size={11} /> Reset
                </button>
              )}
            </div>

            {/* Keyword Search */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '11.5px', textTransform: 'uppercase', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '8px' }}>
                Keyword Search
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  placeholder="e.g. OLED, RTX 4080..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{
                    width: '100%',
                    backgroundColor: '#121212',
                    border: '1px solid #2A2A2A',
                    padding: '8px 12px 8px 32px',
                    fontSize: '12.5px',
                    color: '#FFFFFF',
                    borderRadius: '4px',
                  }}
                />
                <Search size={14} color="#666666" style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            {/* Category Filter */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '11.5px', textTransform: 'uppercase', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '10px' }}>
                Category
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <button
                  onClick={() => setSelectedCategory('all')}
                  style={{
                    textAlign: 'left',
                    fontSize: '13px',
                    padding: '6px 8px',
                    borderRadius: '4px',
                    backgroundColor: selectedCategory === 'all' ? '#1E293B' : 'transparent',
                    color: selectedCategory === 'all' ? '#2F6BFF' : '#CCCCCC',
                    fontWeight: selectedCategory === 'all' ? 700 : 500,
                  }}
                >
                  All Products
                </button>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    style={{
                      textAlign: 'left',
                      fontSize: '13px',
                      padding: '6px 8px',
                      borderRadius: '4px',
                      backgroundColor: selectedCategory === cat.id ? '#1E293B' : 'transparent',
                      color: selectedCategory === cat.id ? '#2F6BFF' : '#CCCCCC',
                      fontWeight: selectedCategory === cat.id ? 700 : 500,
                    }}
                  >
                    {cat.name} ({cat.count})
                  </button>
                ))}
              </div>
            </div>

            {/* Price Dual Slider / Filter */}
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <label style={{ fontSize: '11.5px', textTransform: 'uppercase', color: '#888888', fontWeight: 700 }}>
                  Max Price
                </label>
                <span style={{ fontSize: '12px', fontWeight: 700, color: '#2F6BFF' }}>
                  {formatLKR(priceRange)}
                </span>
              </div>
              <input
                type="range"
                min={30000}
                max={1500000}
                step={25000}
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#2F6BFF' }}
              />
            </div>

            {/* Brand Filter */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '11.5px', textTransform: 'uppercase', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '10px' }}>
                Brand
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', maxHeight: '180px', overflowY: 'auto' }}>
                <label style={{ fontSize: '12.5px', color: '#CCCCCC', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                  <input
                    type="radio"
                    name="brand"
                    checked={selectedBrand === 'all'}
                    onChange={() => setSelectedBrand('all')}
                  />
                  <span>All Brands</span>
                </label>
                {BRANDS.map((brand, i) => (
                  <label key={i} style={{ fontSize: '12.5px', color: '#CCCCCC', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="brand"
                      checked={selectedBrand === brand}
                      onChange={() => setSelectedBrand(brand)}
                    />
                    <span>{brand}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Condition Filter */}
            <div style={{ marginBottom: '24px' }}>
              <label style={{ fontSize: '11.5px', textTransform: 'uppercase', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '10px' }}>
                Condition
              </label>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {[
                  { id: 'all', label: 'All Conditions' },
                  { id: 'new', label: 'Brand New Sealed' },
                  { id: 'pre-owned', label: 'Certified Pre-Owned' },
                ].map((cond) => (
                  <label key={cond.id} style={{ fontSize: '12.5px', color: '#CCCCCC', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <input
                      type="radio"
                      name="cond"
                      checked={selectedCondition === cond.id}
                      onChange={() => setSelectedCondition(cond.id)}
                    />
                    <span>{cond.label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Stock Availability */}
            <div>
              <label style={{ fontSize: '12.5px', color: '#FFFFFF', display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                <input
                  type="checkbox"
                  checked={inStockOnly}
                  onChange={(e) => setInStockOnly(e.target.checked)}
                />
                <span>In Stock items only</span>
              </label>
            </div>
          </aside>

          {/* Product Results Grid */}
          <div>
            {/* Active Filter Chips Bar */}
            {hasActiveFilters && (
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
                <span style={{ fontSize: '12px', color: '#888888' }}>Active Filters:</span>
                {selectedCategory !== 'all' && (
                  <span className="badge badge-certified" style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                    Category: {selectedCategory}
                    <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSelectedCategory('all')} />
                  </span>
                )}
                {selectedBrand !== 'all' && (
                  <span className="badge badge-certified" style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                    Brand: {selectedBrand}
                    <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSelectedBrand('all')} />
                  </span>
                )}
                {selectedCondition !== 'all' && (
                  <span className="badge badge-certified" style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                    Condition: {selectedCondition}
                    <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSelectedCondition('all')} />
                  </span>
                )}
                {inStockOnly && (
                  <span className="badge badge-new" style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                    In Stock Only
                    <X size={12} style={{ cursor: 'pointer' }} onClick={() => setInStockOnly(false)} />
                  </span>
                )}
                {searchQuery && (
                  <span className="badge badge-certified" style={{ display: 'inline-flex', gap: '4px', alignItems: 'center' }}>
                    &quot;{searchQuery}&quot;
                    <X size={12} style={{ cursor: 'pointer' }} onClick={() => setSearchQuery('')} />
                  </span>
                )}
                <button
                  onClick={resetFilters}
                  style={{ fontSize: '12px', color: '#2F6BFF', textDecoration: 'underline', marginLeft: '6px' }}
                >
                  Clear All
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div
                style={{
                  textAlign: 'center',
                  padding: '80px 20px',
                  backgroundColor: '#0A0A0A',
                  border: '1px solid #222222',
                  clipPath: 'var(--corner-cut)',
                }}
              >
                <h3 style={{ fontSize: '1.4rem', marginBottom: '10px' }}>No products match your filters</h3>
                <p style={{ color: '#888888', marginBottom: '24px', fontSize: '13.5px' }}>
                  Try resetting your price slider or broadening your brand and category filters.
                </p>
                <button className="btn btn-primary btn-cut-sm" onClick={resetFilters}>
                  Reset All Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-3">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    style={{
                      display: 'flex',
                      gap: '24px',
                      backgroundColor: '#111111',
                      border: '1px solid #222222',
                      padding: '20px',
                      clipPath: 'var(--corner-cut)',
                    }}
                  >
                    <div style={{ width: '200px', flexShrink: 0 }}>
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        style={{ width: '100%', height: '180px', objectFit: 'cover' }}
                      />
                    </div>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '11px', color: '#2F6BFF', fontWeight: 700, textTransform: 'uppercase' }}>
                        {product.brand} • {product.condition}
                      </span>
                      <Link href={`/product/${product.id}`}>
                        <h3 style={{ fontSize: '1.25rem', margin: '4px 0 8px' }}>{product.name}</h3>
                      </Link>
                      <p style={{ fontSize: '13px', color: '#AAAAAA', marginBottom: '12px', lineHeight: 1.5 }}>
                        {product.shortDesc}
                      </p>
                      <div style={{ fontSize: '12px', color: '#888888', marginTop: 'auto' }}>
                        Warranty: <strong>{product.warranty}</strong>
                      </div>
                    </div>
                    <div style={{ width: '220px', textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                      <div style={{ fontSize: '13px', color: '#888888', textDecoration: 'line-through' }}>
                        {formatLKR(product.regularPrice)}
                      </div>
                      <div style={{ fontSize: '1.4rem', fontWeight: 800, color: '#FFFFFF', margin: '4px 0' }}>
                        {formatLKR(product.cashPrice)}
                      </div>
                      <div style={{ fontSize: '10.5px', fontWeight: 700, color: '#2F6BFF', textTransform: 'uppercase', marginBottom: '12px' }}>
                        Cash Discount Price
                      </div>
                      <Link href={`/product/${product.id}`} className="btn btn-primary btn-cut-sm">
                        View Details
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div style={{ padding: '60px', textAlign: 'center' }}>Loading Shop...</div>}>
      <ShopContent />
    </Suspense>
  );
}
