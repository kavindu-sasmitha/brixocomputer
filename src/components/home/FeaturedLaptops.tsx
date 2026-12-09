'use client';

import React from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import {
  Cpu,
  Layers,
  HardDrive,
  Monitor,
  BatteryCharging,
  Usb,
  ArrowRight,
} from 'lucide-react';

export function FeaturedLaptops() {
  const laptopProducts = PRODUCTS.filter((p) => p.category === 'laptops').slice(0, 4);

  return (
    <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Engineered Mobility</div>
            <h2 className="section-title">Featured Collection: Laptops</h2>
            <p className="section-subtitle">
              From ultra-thin OLED workhorses to desktop-grade esports beasts.
            </p>
          </div>

          <Link href="/shop?category=laptops" className="section-link">
            <span>Shop All Laptops (48)</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Spec Icon Row Required by Prompt */}
        <div className="specs-strip-bar corner-cut-sm">
          <div className="spec-strip-item">
            <Cpu size={18} />
            <div>
              <strong>Processor</strong>: Intel Core Ultra & M3 Max
            </div>
          </div>
          <div className="spec-strip-item">
            <Layers size={18} />
            <div>
              <strong>RAM</strong>: Up to 64GB DDR5 / Unified
            </div>
          </div>
          <div className="spec-strip-item">
            <HardDrive size={18} />
            <div>
              <strong>Storage</strong>: High-Speed PCIe 4.0 NVMe
            </div>
          </div>
          <div className="spec-strip-item">
            <Monitor size={18} />
            <div>
              <strong>Display</strong>: 240Hz OLED & Liquid Retina XDR
            </div>
          </div>
          <div className="spec-strip-item">
            <BatteryCharging size={18} />
            <div>
              <strong>Battery</strong>: Up to 22 Hours Endurance
            </div>
          </div>
          <div className="spec-strip-item">
            <Usb size={18} />
            <div>
              <strong>Ports</strong>: Thunderbolt 4 / USB4 40Gbps
            </div>
          </div>
        </div>

        {/* Product Cards Row */}
        <div className="grid grid-cols-4">
          {laptopProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
