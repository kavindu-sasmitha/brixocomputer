'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import {
  formatLKR,
  calculateKokoInstallment,
  buildWhatsAppUrl,
  buildProductWhatsAppMessage,
} from '@/data/products';
import { X, ShoppingBag, ShieldCheck, Star, ArrowRight, MessageCircle } from 'lucide-react';

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct, addToCart } = useStore();
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  if (!quickViewProduct) return null;

  const handleClose = () => {
    setQuickViewProduct(null);
    setActiveImgIndex(0);
    setQuantity(1);
  };

  const handleAddToCart = () => {
    addToCart(quickViewProduct, quantity);
    handleClose();
  };

  const kokoInstallment = calculateKokoInstallment(quickViewProduct.cashPrice);

  return (
    <div className="quick-view-overlay active" onClick={handleClose}>
      <div
        className="quick-view-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="quick-view-close"
          onClick={handleClose}
          aria-label="Close Quick View"
        >
          <X size={20} />
        </button>

        <div className="quick-view-grid">
          {/* Product Image Gallery */}
          <div>
            <div
              style={{
                width: '100%',
                aspectRatio: '1 / 1',
                backgroundColor: '#080808',
                borderRadius: '4px',
                overflow: 'hidden',
                border: '1px solid #222222',
                marginBottom: '12px',
              }}
            >
              <img
                src={quickViewProduct.images[activeImgIndex] || quickViewProduct.images[0]}
                alt={quickViewProduct.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {quickViewProduct.images.length > 1 && (
              <div style={{ display: 'flex', gap: '8px' }}>
                {quickViewProduct.images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIndex(idx)}
                    style={{
                      width: '60px',
                      height: '60px',
                      border: `1.5px solid ${activeImgIndex === idx ? '#2F6BFF' : '#222222'}`,
                      borderRadius: '4px',
                      overflow: 'hidden',
                    }}
                  >
                    <img
                      src={img}
                      alt={`Thumb ${idx}`}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info & Purchase */}
          <div>
            <span
              style={{
                fontSize: '11px',
                fontWeight: 700,
                color: '#2F6BFF',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
              }}
            >
              {quickViewProduct.brand} • {quickViewProduct.category.toUpperCase()}
            </span>

            <h2
              style={{
                fontSize: '1.5rem',
                margin: '8px 0 12px',
                lineHeight: 1.25,
              }}
            >
              {quickViewProduct.name}
            </h2>

            {/* Rating */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
              <div style={{ display: 'flex', color: '#FBBF24', gap: '2px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={13}
                    fill={i < Math.floor(quickViewProduct.rating) ? '#FBBF24' : 'none'}
                    stroke={i < Math.floor(quickViewProduct.rating) ? '#FBBF24' : '#666666'}
                  />
                ))}
              </div>
              <span style={{ fontSize: '12px', color: '#888888' }}>
                {quickViewProduct.rating} ({quickViewProduct.reviewCount} customer reviews)
              </span>
            </div>

            {/* Handsfree-style Cash Discount Box */}
            <div style={{ marginBottom: '18px' }}>
              <div style={{ fontSize: '13px', color: '#888888', textDecoration: 'line-through' }}>
                Regular Price: {formatLKR(quickViewProduct.regularPrice)}
              </div>
              <div
                style={{
                  border: '1.5px solid #2F6BFF',
                  backgroundColor: '#050505',
                  padding: '10px 14px',
                  borderRadius: '6px',
                  margin: '6px 0',
                  display: 'inline-block',
                }}
              >
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1 }}>
                  {formatLKR(quickViewProduct.cashPrice)}
                </div>
                <div style={{ fontSize: '10px', fontWeight: 700, color: '#2F6BFF', textTransform: 'uppercase', marginTop: '3px' }}>
                  Cash Discount Price
                </div>
              </div>

              <div style={{ fontSize: '12px', color: '#A3A3A3', marginTop: '4px' }}>
                or 3 installments of <strong>{formatLKR(kokoInstallment)}</strong> with Koko
              </div>
            </div>

            {/* Warranty badge */}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                backgroundColor: '#121212',
                border: '1px solid #222222',
                fontSize: '12px',
                color: '#E5E5E5',
                marginBottom: '18px',
              }}
            >
              <ShieldCheck size={16} color="#2F6BFF" />
              <span>{quickViewProduct.warranty}</span>
            </div>

            {/* Specs preview list */}
            <div style={{ marginBottom: '22px' }}>
              <h4 style={{ fontSize: '12px', textTransform: 'uppercase', color: '#888888', marginBottom: '8px' }}>
                Key Technical Highlights
              </h4>
              <ul style={{ fontSize: '12.5px', color: '#CCCCCC', display: 'flex', flexDirection: 'column', gap: '4px' }}>
                {quickViewProduct.specs.processor && (
                  <li>• <strong>CPU:</strong> {quickViewProduct.specs.processor}</li>
                )}
                {quickViewProduct.specs.gpu && (
                  <li>• <strong>GPU:</strong> {quickViewProduct.specs.gpu}</li>
                )}
                {quickViewProduct.specs.ram && (
                  <li>• <strong>RAM:</strong> {quickViewProduct.specs.ram}</li>
                )}
                {quickViewProduct.specs.storage && (
                  <li>• <strong>Storage:</strong> {quickViewProduct.specs.storage}</li>
                )}
                {quickViewProduct.specs.display && (
                  <li>• <strong>Display:</strong> {quickViewProduct.specs.display}</li>
                )}
              </ul>
            </div>

            {/* Quantity and Actions */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
              <div className="qty-control" style={{ height: '44px' }}>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  style={{ width: '36px', height: '44px' }}
                >
                  -
                </button>
                <span className="qty-val" style={{ width: '44px' }}>{quantity}</span>
                <button
                  className="qty-btn"
                  onClick={() => setQuantity(quantity + 1)}
                  style={{ width: '36px', height: '44px' }}
                >
                  +
                </button>
              </div>

              <button
                className="btn btn-accent btn-cut"
                onClick={handleAddToCart}
                style={{ flex: 1 }}
              >
                <ShoppingBag size={16} /> Add to Cart
              </button>
            </div>

            <a
              href={buildWhatsAppUrl(buildProductWhatsAppMessage(quickViewProduct, quantity))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cut-sm"
              style={{
                width: '100%',
                marginTop: '12px',
                backgroundColor: '#25D366',
                color: '#FFFFFF',
                fontWeight: 700,
              }}
            >
              <MessageCircle size={16} /> Order via WhatsApp
            </a>

            <div style={{ marginTop: '18px' }}>
              <Link
                href={`/product/${quickViewProduct.id}`}
                onClick={handleClose}
                style={{
                  fontSize: '13px',
                  fontWeight: 600,
                  color: '#2F6BFF',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                View Full Product Specifications & Warranty Details <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
