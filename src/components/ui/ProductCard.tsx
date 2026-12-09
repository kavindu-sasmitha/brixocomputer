'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Product,
  formatLKR,
  calculateKokoInstallment,
  buildWhatsAppUrl,
  buildProductWhatsAppMessage,
} from '@/data/products';
import { useStore } from '@/context/StoreContext';
import { Eye, Heart, GitCompare, ShoppingBag, Star, BellRing, MessageCircle } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const {
    addToCart,
    toggleWishlist,
    isInWishlist,
    addToCompare,
    isInCompare,
    setQuickViewProduct,
    showToast
  } = useStore();

  const isFav = isInWishlist(product.id);
  const isCompared = isInCompare(product.id);
  const kokoInstallment = calculateKokoInstallment(product.cashPrice);

  return (
    <div className={`product-card ${!product.inStock ? 'sold-out' : ''}`}>
      {/* Product Image & Badges */}
      <div className="product-img-wrap">
        <div className="product-badges">
          {product.badge && (
            <span
              className={`badge ${
                product.badgeType === 'hot'
                  ? 'badge-hot'
                  : product.badgeType === 'new'
                  ? 'badge-new'
                  : product.badgeType === 'certified'
                  ? 'badge-certified'
                  : product.badgeType === 'soldout'
                  ? 'badge-soldout'
                  : 'badge-sale'
              }`}
            >
              {product.badge}
            </span>
          )}
          {!product.inStock && (
            <span className="badge badge-soldout">Sold Out</span>
          )}
        </div>

        {/* Hover Quick Action Icons */}
        <div className="product-card-actions">
          <button
            className={`card-action-btn ${isFav ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              toggleWishlist(product.id);
            }}
            title={isFav ? 'Remove from Wishlist' : 'Add to Wishlist'}
            aria-label="Wishlist"
          >
            <Heart size={15} fill={isFav ? '#FFFFFF' : 'none'} />
          </button>
          <button
            className={`card-action-btn ${isCompared ? 'active' : ''}`}
            onClick={(e) => {
              e.preventDefault();
              addToCompare(product.id);
            }}
            title="Compare Specs"
            aria-label="Compare"
          >
            <GitCompare size={15} />
          </button>
          <button
            className="card-action-btn"
            onClick={(e) => {
              e.preventDefault();
              setQuickViewProduct(product);
            }}
            title="Quick View"
            aria-label="Quick View"
          >
            <Eye size={15} />
          </button>
        </div>

        {/* Link & Dual Images */}
        <Link href={`/product/${product.id}`} style={{ display: 'block', width: '100%', height: '100%' }}>
          <img
            src={product.images[0]}
            alt={product.name}
            className="product-img-main"
            loading="lazy"
          />
          {product.images[1] && (
            <img
              src={product.images[1]}
              alt={`${product.name} alternate view`}
              className="product-img-hover"
              loading="lazy"
            />
          )}
        </Link>
      </div>

      {/* Brand & Title */}
      <span className="product-brand">{product.brand}</span>
      <Link href={`/product/${product.id}`}>
        <h3 className="product-title" title={product.name}>
          {product.name}
        </h3>
      </Link>

      {/* Rating Row */}
      <div className="product-rating">
        <div className="stars-row">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              fill={i < Math.floor(product.rating) ? '#FBBF24' : 'none'}
              stroke={i < Math.floor(product.rating) ? '#FBBF24' : '#666666'}
            />
          ))}
        </div>
        <span className="rating-count">({product.reviewCount})</span>
      </div>

      {/* Handsfree.lk Style Price Box */}
      <div className="hf-price-wrap">
        <div className="hf-original-price">
          <del>{formatLKR(product.regularPrice)}</del>
        </div>

        <div className="hf-cash-box">
          <div className="hf-cash-price">{formatLKR(product.cashPrice)}</div>
          <div className="hf-cash-label">Cash Discount Price</div>
        </div>

        <div className="hf-koko-wrap">
          <span className="koko-badge">KOKO</span>
          <span>or 3 X <span className="koko-price">{formatLKR(kokoInstallment)}</span></span>
        </div>

        {/* CTA Buttons */}
        <div style={{ display: 'flex', gap: '8px', alignItems: 'stretch' }}>
          {product.inStock ? (
            <button
              className="btn btn-primary card-cta-btn"
              style={{ flex: 1 }}
              onClick={() => addToCart(product, 1)}
            >
              <ShoppingBag size={14} /> Add to Cart
            </button>
          ) : (
            <button
              className="btn btn-outline card-cta-btn"
              style={{ flex: 1 }}
              onClick={() => showToast(`We will notify you when "${product.name}" is back in stock!`, 'info')}
            >
              <BellRing size={14} /> Notify Me
            </button>
          )}
          <a
            href={buildWhatsAppUrl(
              product.inStock
                ? buildProductWhatsAppMessage(product, 1)
                : `Hi Brixo Computers! Is "${product.name}" (${product.id}) available or when will it be restocked?`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn card-cta-btn"
            title={product.inStock ? 'Order via WhatsApp' : 'Inquire via WhatsApp'}
            aria-label={
              product.inStock
                ? `Order ${product.name} via WhatsApp`
                : `Inquire about ${product.name} via WhatsApp`
            }
            style={{
              width: 'auto',
              padding: '10px 12px',
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px',
              flexShrink: 0,
            }}
          >
            <MessageCircle size={15} />
            {product.inStock && <span>Order</span>}
          </a>
        </div>
      </div>
    </div>
  );
}
