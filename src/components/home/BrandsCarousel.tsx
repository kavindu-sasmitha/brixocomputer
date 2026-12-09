'use client';

import React from 'react';
import Link from 'next/link';
import { BRANDS } from '@/data/products';

export function BrandsCarousel() {
  return (
    <section className="brands-strip">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '24px' }}>
          <span style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#666666', fontWeight: 700 }}>
            Official Authorized Dealer & Direct Importer
          </span>
        </div>

        <div className="brands-grid">
          {BRANDS.map((brand, i) => (
            <Link
              key={i}
              href={`/shop?brand=${encodeURIComponent(brand)}`}
              className="brand-pill"
            >
              {brand}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
