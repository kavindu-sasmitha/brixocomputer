'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS, Product, formatLKR } from '@/data/products';
import { Search, X, ArrowRight } from 'lucide-react';

export function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const trendingTags = ['RTX 4090', 'MacBook Pro', 'OLED 240Hz', 'Ryzen 7800X3D', 'Gaming Laptop', 'Corsair DDR5'];

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isSearchOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  // Live filter results
  useEffect(() => {
    if (query.trim().length === 0) {
      setResults([]);
      return;
    }
    const q = query.toLowerCase();
    const matched = PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.shortDesc.toLowerCase().includes(q) ||
        Object.values(p.specs).some((s) => s?.toLowerCase().includes(q))
    );
    setResults(matched);
  }, [query]);

  const handleSelectProduct = (id: string) => {
    setIsSearchOpen(false);
    router.push(`/product/${id}`);
  };

  const handleTagClick = (tag: string) => {
    setQuery(tag);
  };

  if (!isSearchOpen) return null;

  return (
    <div className={`search-overlay ${isSearchOpen ? 'active' : ''}`}>
      <div className="search-overlay-header">
        <button
          className="search-close-btn"
          onClick={() => setIsSearchOpen(false)}
          aria-label="Close Search"
        >
          <X size={24} />
        </button>
      </div>

      <div className="search-overlay-content">
        <div className="search-input-wrap">
          <input
            ref={inputRef}
            type="text"
            className="search-input"
            placeholder="Search laptops, GPUs, monitors, custom rigs..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="search-input-icon">
            <Search size={28} />
          </div>
        </div>

        {/* Trending Tags */}
        <div className="search-trending-tags">
          <span className="tag-label">Trending Now:</span>
          {trendingTags.map((tag, i) => (
            <button
              key={i}
              className="search-tag"
              onClick={() => handleTagClick(tag)}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Live matching results list */}
        <div className="search-live-results">
          {query.trim().length > 0 && results.length === 0 && (
            <div style={{ padding: '30px', textAlign: 'center', color: '#888888' }}>
              No products found matching &quot;{query}&quot;. Try checking for brand or component names.
            </div>
          )}

          {results.map((product) => (
            <div
              key={product.id}
              className="search-result-row"
              onClick={() => handleSelectProduct(product.id)}
              style={{ cursor: 'pointer' }}
            >
              <img
                src={product.images[0]}
                alt={product.name}
                className="search-result-thumb"
              />
              <div className="search-result-info">
                <div className="search-result-title">{product.name}</div>
                <div style={{ fontSize: '11.5px', color: '#888888' }}>
                  {product.brand} • {product.condition}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="search-result-price">{formatLKR(product.cashPrice)}</div>
                <div style={{ fontSize: '10px', color: '#666666' }}>Cash Discount</div>
              </div>
              <ArrowRight size={16} color="#487EFF" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
