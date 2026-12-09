'use client';

import React from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { Cpu, ShieldCheck, Flame, Wrench, ArrowRight } from 'lucide-react';

export function FeaturedDesktops() {
  const desktopProducts = PRODUCTS.filter((p) => p.category === 'desktops');

  return (
    <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-subtle)', backgroundColor: '#050505' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Pure Desktop Muscle</div>
            <h2 className="section-title">Desktops & Handcrafted Gaming Rigs</h2>
            <p className="section-subtitle">
              Built by certified Brixo technicians, stress-tested for 24 hours, and guaranteed with 3-year warranty.
            </p>
          </div>

          <Link href="/shop?category=desktops" className="section-link">
            <span>View All Desktop PCs</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Spec Strip Bar */}
        <div className="specs-strip-bar corner-cut-sm">
          <div className="spec-strip-item">
            <Cpu size={18} />
            <div>
              <strong>Architecture</strong>: AMD Ryzen 7000X3D / Intel 14th Gen
            </div>
          </div>
          <div className="spec-strip-item">
            <Flame size={18} />
            <div>
              <strong>Thermals</strong>: 360mm AIO Custom Liquid Loops & Sub-65°C
            </div>
          </div>
          <div className="spec-strip-item">
            <Wrench size={18} />
            <div>
              <strong>Craftsmanship</strong>: Handcrafted Custom Sleeved Cables
            </div>
          </div>
          <div className="spec-strip-item">
            <ShieldCheck size={18} />
            <div>
              <strong>Testing</strong>: 24h AIDA64 & FurMark Stress Certification
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2">
          {desktopProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
