'use client';

import React from 'react';
import Link from 'next/link';
import { PRODUCTS, formatLKR } from '@/data/products';

interface MegaMenuProps {
  category: string;
}

export function MegaMenu({ category }: MegaMenuProps) {
  // Curated links for each mega-menu
  const menus: Record<
    string,
    {
      subcategories: string[];
      topBrands: string[];
      featuredId: string;
    }
  > = {
    laptops: {
      subcategories: [
        'Gaming Laptops',
        'Business & Corporate',
        'Ultrabooks & Slim',
        'Apple MacBooks',
        'Student Laptops',
        'Certified Refurbished',
      ],
      topBrands: ['ASUS ROG', 'Apple', 'Lenovo Legion', 'Dell XPS', 'MSI Gaming', 'HP Omen'],
      featuredId: 'BX-LPT-001',
    },
    desktops: {
      subcategories: [
        'Custom Gaming Rigs',
        'Creator Workstations',
        'All-in-One PCs',
        'Compact Mini PCs',
        'Office & Home PCs',
        'Custom Liquid Cooled',
      ],
      topBrands: ['Brixo Signature Rigs', 'ASUS ROG', 'Corsair One', 'MSI Aegis'],
      featuredId: 'BX-PC-001',
    },
    components: {
      subcategories: [
        'Processors (CPUs)',
        'Motherboards',
        'Graphics Cards (GPUs)',
        'DDR5 / DDR4 RAM',
        'M.2 NVMe SSDs',
        'Power Supplies (PSU)',
        'PC Chassis & Cases',
        'AIO Liquid Coolers',
      ],
      topBrands: ['NVIDIA', 'AMD', 'Intel', 'ASUS ROG', 'Samsung', 'Corsair', 'Lian Li'],
      featuredId: 'BX-GPU-001',
    },
  };

  const current = menus[category] || menus.laptops;
  const featuredProduct = PRODUCTS.find((p) => p.id === current.featuredId) || PRODUCTS[0];

  return (
    <div className="mega-menu">
      <div className="mega-menu-grid">
        {/* Subcategories column */}
        <div>
          <div className="mega-menu-col-title">Categories</div>
          <div className="mega-links-list">
            {current.subcategories.map((sub, i) => (
              <Link
                key={i}
                href={`/shop?category=${category}&sub=${encodeURIComponent(sub)}`}
                className="mega-link"
              >
                <span>{sub}</span>
                <span style={{ fontSize: '11px', color: '#666666' }}>→</span>
              </Link>
            ))}
          </div>
        </div>

        {/* Top Brands column */}
        <div>
          <div className="mega-menu-col-title">Top Brands</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {current.topBrands.map((brand, i) => (
              <Link
                key={i}
                href={`/shop?brand=${encodeURIComponent(brand)}`}
                className="mega-link"
              >
                {brand}
              </Link>
            ))}
          </div>
        </div>

        {/* Featured Product Column */}
        <div>
          <div className="mega-menu-col-title">Spotlight Feature</div>
          <Link href={`/product/${featuredProduct.id}`} className="mega-featured-card">
            <img
              src={featuredProduct.images[0]}
              alt={featuredProduct.name}
              className="mega-card-img"
            />
            <div className="mega-card-title">{featuredProduct.name}</div>
            <div className="mega-card-price">{formatLKR(featuredProduct.cashPrice)}</div>
            <span style={{ fontSize: '11px', color: '#888888' }}>
              Official Warranty • Island-wide Delivery
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}
