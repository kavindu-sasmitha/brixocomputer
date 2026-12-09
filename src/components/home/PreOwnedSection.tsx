'use client';

import React from 'react';
import Link from 'next/link';
import { PRODUCTS } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { ShieldCheck, BatteryCharging, CheckCircle, ArrowRight } from 'lucide-react';

export function PreOwnedSection() {
  const preOwnedProducts = PRODUCTS.filter((p) => p.category === 'pre-owned');

  return (
    <section style={{ padding: '75px 0', borderTop: '1px solid var(--border-subtle)', backgroundColor: '#060606' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag" style={{ color: '#60A5FA' }}>
              <ShieldCheck size={14} />
              <span>Brixo Certified Certified Pre-Owned</span>
            </div>
            <h2 className="section-title">Pre-Owned. Like New, Tested to Perfection.</h2>
            <p className="section-subtitle">
              Every device passes our rigorous 42-point hardware stress test, certified battery health verification, and comes with written store warranty.
            </p>
          </div>

          <Link href="/shop?category=pre-owned" className="section-link">
            <span>Browse Certified Pre-Owned</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Diagnostic Feature Banner */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '20px',
            backgroundColor: '#0F0F0F',
            border: '1px solid #222222',
            padding: '24px',
            marginBottom: '32px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '4px',
                backgroundColor: '#1E293B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#60A5FA',
                flexShrink: 0,
              }}
            >
              <CheckCircle size={20} />
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#FFFFFF' }}>
                42-Point Diagnostic Test
              </div>
              <div style={{ fontSize: '12px', color: '#888888', marginTop: '2px' }}>
                Motherboard voltages, screen uniformity, keyboard matrices, thermals and ports verified.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '4px',
                backgroundColor: '#1E293B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#60A5FA',
                flexShrink: 0,
              }}
            >
              <BatteryCharging size={20} />
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#FFFFFF' }}>
                90%+ Battery Health Guarantee
              </div>
              <div style={{ fontSize: '12px', color: '#888888', marginTop: '2px' }}>
                Only laptops with healthy original battery cycle counts are certified.
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '14px', alignItems: 'flex-start' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '4px',
                backgroundColor: '#1E293B',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#60A5FA',
                flexShrink: 0,
              }}
            >
              <ShieldCheck size={20} />
            </div>
            <div>
              <div style={{ fontSize: '13.5px', fontWeight: 700, color: '#FFFFFF' }}>
                6 Months Written Warranty
              </div>
              <div style={{ fontSize: '12px', color: '#888888', marginTop: '2px' }}>
                Full parts & labor warranty plus 30-day 1-to-1 hardware replacement guarantee.
              </div>
            </div>
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2">
          {preOwnedProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
