'use client';

import React from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { ArrowRight, Sparkles } from 'lucide-react';

export function LatestArrivals() {
  // 6 to 8 cards featuring new arrivals
  const latestProducts = PRODUCTS.slice(0, 8);

  return (
    <section style={{ padding: '60px 0' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">
              <Sparkles size={13} />
              <span>Just Landed in Sri Lanka</span>
            </div>
            <h2 className="section-title">The Latest. What&apos;s new right now.</h2>
            <p className="section-subtitle">
              Fresh shipments of 2026 gaming laptops, next-gen GPUs, and Apple M3 machines.
            </p>
          </div>

          <Link href="/shop?filter=new" className="section-link">
            <span>View All New Arrivals</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-4">
          {latestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
