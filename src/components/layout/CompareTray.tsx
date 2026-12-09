'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS } from '@/data/products';
import { GitCompare, X, ArrowRight } from 'lucide-react';

export function CompareTray() {
  const { compareList, removeFromCompare, clearCompare } = useStore();

  if (compareList.length === 0) return null;

  const compareProducts = PRODUCTS.filter((p) => compareList.includes(p.id));

  return (
    <div className={`compare-tray ${compareList.length > 0 ? 'active' : ''}`}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <GitCompare size={18} color="#2F6BFF" />
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#FFFFFF' }}>
          Compare ({compareList.length}/4)
        </span>
      </div>

      <div className="compare-tray-items">
        {compareProducts.map((p) => (
          <div key={p.id} style={{ position: 'relative' }}>
            <img
              src={p.images[0]}
              alt={p.name}
              className="compare-tray-thumb"
            />
            <button
              onClick={() => removeFromCompare(p.id)}
              style={{
                position: 'absolute',
                top: '-6px',
                right: '-6px',
                width: '16px',
                height: '16px',
                borderRadius: '50%',
                backgroundColor: '#EF4444',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: 'none',
                cursor: 'pointer',
              }}
              title="Remove"
              aria-label="Remove from compare"
            >
              <X size={10} />
            </button>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Link href="/compare" className="btn btn-accent btn-cut-sm">
          Compare Now <ArrowRight size={14} />
        </Link>
        <button
          onClick={clearCompare}
          style={{ fontSize: '12px', color: '#888888', cursor: 'pointer' }}
        >
          Clear
        </button>
      </div>
    </div>
  );
}
