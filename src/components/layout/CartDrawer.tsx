'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import {
  formatLKR,
  calculateKokoInstallment,
  STORE_INFO,
  buildWhatsAppUrl,
  buildCartWhatsAppMessage,
} from '@/data/products';
import { X, Trash2, ShoppingBag, ArrowRight, Truck, CheckCircle, MessageCircle } from 'lucide-react';

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartTotal,
    freeShippingProgress,
  } = useStore();

  const router = useRouter();

  const remainingForFreeShipping = Math.max(
    0,
    STORE_INFO.freeShippingThreshold - cartTotal
  );

  const kokoInstallment = calculateKokoInstallment(cartTotal);

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    router.push('/checkout');
  };

  const handleViewCartClick = () => {
    setIsCartOpen(false);
    router.push('/cart');
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`cart-drawer-overlay ${isCartOpen ? 'active' : ''}`}
        onClick={() => setIsCartOpen(false)}
      />

      {/* Drawer */}
      <div className={`cart-drawer ${isCartOpen ? 'active' : ''}`}>
        {/* Header */}
        <div className="cart-drawer-header">
          <div className="cart-drawer-title">
            <ShoppingBag size={20} color="#2F6BFF" />
            <span>Shopping Cart ({cartCount})</span>
          </div>
          <button
            className="cart-drawer-close"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close Cart"
          >
            <X size={18} />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div className="free-shipping-meter">
          <div className="meter-text">
            {remainingForFreeShipping > 0 ? (
              <>
                <Truck size={15} color="#2F6BFF" />
                <span>
                  Add <strong>{formatLKR(remainingForFreeShipping)}</strong> more for <strong>FREE Delivery</strong>
                </span>
              </>
            ) : (
              <>
                <CheckCircle size={15} color="#10B981" />
                <span style={{ color: '#10B981', fontWeight: 600 }}>
                  You have unlocked FREE Island-wide Delivery!
                </span>
              </>
            )}
          </div>
          <div className="meter-track">
            <div
              className="meter-fill"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Items List */}
        <div className="cart-drawer-items">
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: '#888888' }}>
              <ShoppingBag size={48} style={{ margin: '0 auto 16px', opacity: 0.3 }} />
              <p style={{ fontSize: '1.1rem', fontWeight: 600, color: '#FFFFFF', marginBottom: '8px' }}>
                Your cart is empty
              </p>
              <p style={{ fontSize: '13px', marginBottom: '24px' }}>
                Explore our flagship laptops, custom gaming rigs, and high-performance components.
              </p>
              <button
                className="btn btn-accent btn-cut-sm"
                onClick={() => {
                  setIsCartOpen(false);
                  router.push('/shop');
                }}
              >
                Browse Shop
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.product.id} className="cart-item-row">
                <img
                  src={item.product.images[0]}
                  alt={item.product.name}
                  className="cart-item-thumb"
                />
                <div className="cart-item-details">
                  <Link
                    href={`/product/${item.product.id}`}
                    className="cart-item-title"
                    onClick={() => setIsCartOpen(false)}
                  >
                    {item.product.name}
                  </Link>
                  <div style={{ fontSize: '11px', color: '#888888', marginBottom: '4px' }}>
                    {item.selectedRam || item.selectedStorage || item.selectedColor || item.product.condition}
                  </div>
                  <div className="cart-item-price">
                    {formatLKR(item.product.cashPrice)}
                  </div>

                  <div className="cart-item-controls">
                    <div className="qty-control">
                      <button
                        className="qty-btn"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="qty-val">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="cart-item-remove"
                      onClick={() => removeFromCart(item.product.id)}
                      title="Remove item"
                      aria-label="Remove item"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer & Checkout CTA */}
        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-summary-line">
              <span>Subtotal</span>
              <span>{formatLKR(cartTotal)}</span>
            </div>
            <div className="cart-summary-line">
              <span>Island-wide Delivery</span>
              <span>
                {remainingForFreeShipping === 0 ? (
                  <strong style={{ color: '#10B981' }}>FREE</strong>
                ) : (
                  formatLKR(750)
                )}
              </span>
            </div>

            <div className="cart-total-line">
              <span>Cash Total</span>
              <span>
                {formatLKR(
                  remainingForFreeShipping === 0 ? cartTotal : cartTotal + 750
                )}
              </span>
            </div>

            <div style={{ fontSize: '11px', color: '#A3A3A3', marginBottom: '14px', textAlign: 'center' }}>
              or 3 installments of <strong>{formatLKR(kokoInstallment)}</strong> with Koko
            </div>

            <div className="cart-drawer-actions">
              <button
                className="btn btn-accent btn-cut"
                onClick={handleCheckoutClick}
              >
                Proceed to Checkout <ArrowRight size={16} />
              </button>
              <a
                href={buildWhatsAppUrl(
                  buildCartWhatsAppMessage(
                    cart,
                    remainingForFreeShipping === 0 ? cartTotal : cartTotal + 750
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cut-sm"
                style={{
                  backgroundColor: '#25D366',
                  color: '#FFFFFF',
                  fontWeight: 700,
                }}
              >
                <MessageCircle size={15} /> Order Cart via WhatsApp
              </a>
              <button
                className="btn btn-outline btn-cut-sm"
                onClick={handleViewCartClick}
              >
                View Full Cart
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
