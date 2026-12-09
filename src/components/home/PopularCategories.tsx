'use client';

import React from 'react';
import Link from 'next/link';
import { CATEGORIES } from '@/data/products';
import { ArrowRight } from 'lucide-react';

export function PopularCategories() {
  return (
    <section className="categories-section">
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Explore Catalog</div>
            <h2 className="section-title">Popular Categories</h2>
            <p className="section-subtitle">
              Browse our handpicked inventory of performance hardware and certified gear.
            </p>
          </div>

          <Link href="/shop" className="section-link">
            <span>View All Categories</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="category-tiles-grid">
          {CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={`/shop?category=${cat.id}`}
              className="category-tile-card"
            >
              <div className="category-tile-img-box">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <span className="category-tile-name">{cat.name}</span>
              <span className="category-tile-count">{cat.count} Products Available</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
