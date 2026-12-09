'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS, Product } from '@/data/products';
import { ProductCard } from '@/components/ui/ProductCard';
import { ArrowRight } from 'lucide-react';

export function ComponentsTabbedGrid() {
  const [activeTab, setActiveTab] = useState<'all' | 'cpus' | 'gpus' | 'storage' | 'peripherals'>('all');

  const filterProducts = (): Product[] => {
    switch (activeTab) {
      case 'cpus':
        return PRODUCTS.filter((p) => p.subCategory === 'Processors');
      case 'gpus':
        return PRODUCTS.filter((p) => p.subCategory === 'Graphics Cards');
      case 'storage':
        return PRODUCTS.filter((p) => p.category === 'storage' || p.subCategory === 'SSD/HDD');
      case 'peripherals':
        return PRODUCTS.filter((p) => p.category === 'peripherals');
      default:
        return PRODUCTS.filter(
          (p) => p.category === 'components' || p.category === 'peripherals' || p.category === 'storage'
        ).slice(0, 8);
    }
  };

  const displayed = filterProducts();

  const tabs = [
    { id: 'all', label: 'All Components' },
    { id: 'cpus', label: 'CPUs (Processors)' },
    { id: 'gpus', label: 'GPUs (Graphics Cards)' },
    { id: 'storage', label: 'Storage & SSDs' },
    { id: 'peripherals', label: 'Gaming Peripherals' },
  ] as const;

  return (
    <section style={{ padding: '70px 0', borderTop: '1px solid var(--border-subtle)' }}>
      <div className="container">
        <div className="section-header">
          <div>
            <div className="section-tag">Authentic Hardware</div>
            <h2 className="section-title">Components & Peripherals</h2>
            <p className="section-subtitle">
              Upgrade your rig with genuine high-bandwidth components backed by official brand warranties.
            </p>
          </div>

          <Link href="/shop?category=components" className="section-link">
            <span>Explore All Parts</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Tab Switcher */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            overflowX: 'auto',
            paddingBottom: '16px',
            marginBottom: '28px',
          }}
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`btn btn-cut-sm ${
                activeTab === t.id ? 'btn-primary' : 'btn-outline'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tabbed Grid */}
        <div className="grid grid-cols-4">
          {displayed.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
