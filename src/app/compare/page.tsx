'use client';

import React from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS, formatLKR } from '@/data/products';
import { GitCompare, Trash2, ShoppingBag, ChevronRight, Plus } from 'lucide-react';

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare, addToCart, addToCompare } = useStore();

  const compareProducts = PRODUCTS.filter((p) => compareList.includes(p.id));

  const specKeys = [
    { key: 'processor', label: 'Processor (CPU)' },
    { key: 'gpu', label: 'Graphics (GPU)' },
    { key: 'ram', label: 'Memory (RAM)' },
    { key: 'storage', label: 'Storage' },
    { key: 'display', label: 'Display' },
    { key: 'battery', label: 'Battery Life' },
    { key: 'weight', label: 'Chassis / Weight' },
    { key: 'os', label: 'Operating System' },
  ];

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Compare Specifications</span>
        </div>

        <div className="section-header">
          <div>
            <div className="section-tag">Direct Hardware Matrix</div>
            <h1 className="section-title">Product Comparison</h1>
            <p className="section-subtitle">
              Analyze specs, pricing, and warranty coverage side-by-side to make the right hardware investment.
            </p>
          </div>

          {compareList.length > 0 && (
            <button
              onClick={clearCompare}
              className="btn btn-outline btn-cut-sm"
              style={{ color: '#EF4444' }}
            >
              Clear All Items
            </button>
          )}
        </div>

        {compareProducts.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 20px',
              backgroundColor: '#0A0A0A',
              border: '1px solid #222222',
              clipPath: 'var(--corner-cut)',
            }}
          >
            <GitCompare size={54} color="#333333" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>No products in comparison tray</h3>
            <p style={{ color: '#888888', marginBottom: '24px', fontSize: '13.5px' }}>
              Add up to 4 laptops or desktop PCs from any product card to see side-by-side benchmark specs.
            </p>
            <Link href="/shop" className="btn btn-primary btn-cut-sm">
              Browse Store Catalog
            </Link>
          </div>
        ) : (
          <div style={{ overflowX: 'auto', backgroundColor: '#0A0A0A', border: '1px solid #222222' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid #222222' }}>
                  <th style={{ padding: '24px', width: '220px', textAlign: 'left', color: '#888888', fontSize: '13px' }}>
                    Hardware Criteria
                  </th>
                  {compareProducts.map((p) => (
                    <th key={p.id} style={{ padding: '24px', textAlign: 'left', verticalAlign: 'top', width: '280px' }}>
                      <div style={{ position: 'relative', marginBottom: '14px' }}>
                        <img
                          src={p.images[0]}
                          alt={p.name}
                          style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #222222' }}
                        />
                        <button
                          onClick={() => removeFromCompare(p.id)}
                          style={{
                            position: 'absolute',
                            top: '8px',
                            right: '8px',
                            backgroundColor: 'rgba(0, 0, 0, 0.8)',
                            color: '#EF4444',
                            border: '1px solid #333333',
                            borderRadius: '50%',
                            width: '28px',
                            height: '28px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            cursor: 'pointer',
                          }}
                          title="Remove from comparison"
                          aria-label="Remove"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>

                      <span style={{ fontSize: '11px', color: '#2F6BFF', fontWeight: 700, textTransform: 'uppercase' }}>
                        {p.brand}
                      </span>
                      <h4 style={{ fontSize: '15px', margin: '4px 0 10px', lineHeight: 1.3 }}>{p.name}</h4>

                      <div style={{ marginBottom: '14px' }}>
                        <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#FFFFFF' }}>
                          {formatLKR(p.cashPrice)}
                        </div>
                        <div style={{ fontSize: '10px', color: '#2F6BFF', fontWeight: 700, textTransform: 'uppercase' }}>
                          Cash Discount Price
                        </div>
                      </div>

                      <button
                        className="btn btn-primary btn-cut-sm"
                        onClick={() => addToCart(p, 1)}
                        style={{ width: '100%' }}
                      >
                        <ShoppingBag size={14} /> Add to Cart
                      </button>
                    </th>
                  ))}

                  {/* Empty Slot if less than 4 */}
                  {compareProducts.length < 4 && (
                    <th style={{ padding: '24px', verticalAlign: 'middle', textAlign: 'center', color: '#666666' }}>
                      <div
                        style={{
                          border: '2px dashed #2A2A2A',
                          padding: '40px 20px',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: '12px',
                        }}
                      >
                        <Plus size={24} color="#444444" />
                        <span style={{ fontSize: '13px' }}>Add Another Product</span>
                        <Link href="/shop" className="btn btn-outline btn-cut-sm">
                          Browse Shop
                        </Link>
                      </div>
                    </th>
                  )}
                </tr>
              </thead>

              <tbody>
                {specKeys.map((item, idx) => (
                  <tr
                    key={item.key}
                    style={{
                      backgroundColor: idx % 2 === 0 ? '#0F0F0F' : '#0A0A0A',
                      borderBottom: '1px solid #1C1C1C',
                    }}
                  >
                    <td style={{ padding: '16px 24px', fontWeight: 700, color: '#A3A3A3', fontSize: '13px' }}>
                      {item.label}
                    </td>
                    {compareProducts.map((p) => (
                      <td key={p.id} style={{ padding: '16px 24px', fontSize: '13px', color: '#FFFFFF' }}>
                        {p.specs[item.key] || '—'}
                      </td>
                    ))}
                    {compareProducts.length < 4 && <td style={{ padding: '16px 24px' }}></td>}
                  </tr>
                ))}

                <tr style={{ backgroundColor: '#0A0A0A', borderBottom: '1px solid #1C1C1C' }}>
                  <td style={{ padding: '16px 24px', fontWeight: 700, color: '#A3A3A3', fontSize: '13px' }}>
                    Official Warranty
                  </td>
                  {compareProducts.map((p) => (
                    <td key={p.id} style={{ padding: '16px 24px', fontSize: '13px', color: '#2F6BFF', fontWeight: 600 }}>
                      {p.warranty}
                    </td>
                  ))}
                  {compareProducts.length < 4 && <td style={{ padding: '16px 24px' }}></td>}
                </tr>

                <tr style={{ backgroundColor: '#0F0F0F' }}>
                  <td style={{ padding: '16px 24px', fontWeight: 700, color: '#A3A3A3', fontSize: '13px' }}>
                    Condition Grade
                  </td>
                  {compareProducts.map((p) => (
                    <td key={p.id} style={{ padding: '16px 24px', fontSize: '13px', color: '#FFFFFF' }}>
                      {p.condition}
                    </td>
                  ))}
                  {compareProducts.length < 4 && <td style={{ padding: '16px 24px' }}></td>}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
