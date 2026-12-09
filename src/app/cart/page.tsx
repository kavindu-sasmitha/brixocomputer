'use client';

import React, { useState } from 'react';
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
import {
  Trash2,
  ArrowRight,
  ShoppingBag,
  Truck,
  CheckCircle,
  Tag,
  ChevronRight,
  MessageCircle,
} from 'lucide-react';

export default function CartPage() {
  const router = useRouter();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartTotal,
    freeShippingProgress,
    showToast,
  } = useStore();

  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  const remainingForFreeShipping = Math.max(
    0,
    STORE_INFO.freeShippingThreshold - cartTotal
  );

  const shippingCost = remainingForFreeShipping === 0 || cart.length === 0 ? 0 : 750;
  const finalTotal = Math.max(0, cartTotal + shippingCost - discountAmount);
  const kokoInstallment = calculateKokoInstallment(finalTotal);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponCode.toUpperCase() === 'BRIXO10') {
      setDiscountAmount(10000);
      showToast('Promo code BRIXO10 applied! LKR 10,000 discount applied.', 'success');
    } else {
      showToast('Invalid coupon code. Try code "BRIXO10"', 'warning');
    }
  };

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Shopping Cart</span>
        </div>

        <h1 style={{ fontSize: '2.4rem', marginBottom: '28px' }}>Your Cart</h1>

        {cart.length === 0 ? (
          <div
            style={{
              textAlign: 'center',
              padding: '80px 20px',
              backgroundColor: '#0A0A0A',
              border: '1px solid #222222',
              clipPath: 'var(--corner-cut)',
            }}
          >
            <ShoppingBag size={54} color="#333333" style={{ margin: '0 auto 16px' }} />
            <h3 style={{ fontSize: '1.4rem', marginBottom: '8px' }}>Your shopping cart is currently empty</h3>
            <p style={{ color: '#888888', marginBottom: '24px', fontSize: '13.5px' }}>
              Looks like you haven&apos;t added any gaming laptops or PC components to your cart yet.
            </p>
            <Link href="/shop" className="btn btn-primary btn-cut-sm">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '36px' }}>
            {/* Left: Cart Items Table */}
            <div>
              {/* Free Island-wide Delivery Meter */}
              <div
                style={{
                  padding: '16px 20px',
                  backgroundColor: '#0C0C0C',
                  border: '1px solid #222222',
                  marginBottom: '24px',
                  clipPath: 'var(--corner-cut-sm)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', marginBottom: '8px' }}>
                  {remainingForFreeShipping > 0 ? (
                    <>
                      <Truck size={16} color="#2F6BFF" />
                      <span>
                        Add <strong>{formatLKR(remainingForFreeShipping)}</strong> more to get <strong>FREE Island-wide Delivery</strong>!
                      </span>
                    </>
                  ) : (
                    <>
                      <CheckCircle size={16} color="#10B981" />
                      <span style={{ color: '#10B981', fontWeight: 600 }}>
                        Awesome! You qualify for FREE Island-wide Delivery.
                      </span>
                    </>
                  )}
                </div>

                <div style={{ width: '100%', height: '6px', backgroundColor: '#222222', borderRadius: '3px', overflow: 'hidden' }}>
                  <div
                    style={{
                      height: '100%',
                      background: 'linear-gradient(90deg, #2F6BFF, #00F0FF)',
                      width: `${freeShippingProgress}%`,
                      transition: 'width 0.3s ease',
                    }}
                  />
                </div>
              </div>

              {/* Table */}
              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13.5px' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid #1F1F1F', color: '#888888', fontSize: '12px', textTransform: 'uppercase' }}>
                      <th style={{ padding: '16px', textAlign: 'left' }}>Product</th>
                      <th style={{ padding: '16px', textAlign: 'center' }}>Price</th>
                      <th style={{ padding: '16px', textAlign: 'center' }}>Quantity</th>
                      <th style={{ padding: '16px', textAlign: 'right' }}>Total</th>
                      <th style={{ padding: '16px', textAlign: 'center' }}></th>
                    </tr>
                  </thead>
                  <tbody>
                    {cart.map((item) => (
                      <tr key={item.product.id} style={{ borderBottom: '1px solid #141414' }}>
                        <td style={{ padding: '20px 16px' }}>
                          <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              style={{ width: '70px', height: '70px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #222' }}
                            />
                            <div>
                              <Link href={`/product/${item.product.id}`} style={{ fontWeight: 600, color: '#FFFFFF' }}>
                                {item.product.name}
                              </Link>
                              <div style={{ fontSize: '11.5px', color: '#888888', marginTop: '4px' }}>
                                {item.selectedRam || item.selectedStorage || item.product.condition}
                              </div>
                            </div>
                          </div>
                        </td>

                        <td style={{ padding: '20px 16px', textAlign: 'center', fontWeight: 600 }}>
                          {formatLKR(item.product.cashPrice)}
                        </td>

                        <td style={{ padding: '20px 16px', textAlign: 'center' }}>
                          <div className="qty-control" style={{ margin: '0 auto', display: 'inline-flex' }}>
                            <button
                              className="qty-btn"
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            >
                              -
                            </button>
                            <span className="qty-val">{item.quantity}</span>
                            <button
                              className="qty-btn"
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            >
                              +
                            </button>
                          </div>
                        </td>

                        <td style={{ padding: '20px 16px', textAlign: 'right', fontWeight: 700, color: '#2F6BFF' }}>
                          {formatLKR(item.product.cashPrice * item.quantity)}
                        </td>

                        <td style={{ padding: '20px 16px', textAlign: 'center' }}>
                          <button
                            onClick={() => removeFromCart(item.product.id)}
                            style={{ color: '#EF4444', cursor: 'pointer' }}
                            title="Remove item"
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right: Order Summary */}
            <div>
              <div
                style={{
                  backgroundColor: '#0A0A0A',
                  border: '1px solid #222222',
                  padding: '28px',
                  clipPath: 'var(--corner-cut)',
                }}
              >
                <h3 style={{ fontSize: '1.3rem', marginBottom: '20px' }}>Order Summary</h3>

                {/* Coupon Code Input */}
                <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                  <input
                    type="text"
                    placeholder="Promo code (e.g. BRIXO10)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    style={{
                      flex: 1,
                      backgroundColor: '#141414',
                      border: '1px solid #2A2A2A',
                      padding: '10px 14px',
                      fontSize: '13px',
                      color: '#FFFFFF',
                      borderRadius: '4px',
                    }}
                  />
                  <button type="submit" className="btn btn-primary btn-cut-sm">
                    Apply
                  </button>
                </form>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '13.5px', color: '#A3A3A3', marginBottom: '20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Items Subtotal</span>
                    <span style={{ color: '#FFFFFF', fontWeight: 600 }}>{formatLKR(cartTotal)}</span>
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span>Island-wide Delivery</span>
                    <span>
                      {shippingCost === 0 ? (
                        <strong style={{ color: '#10B981' }}>FREE</strong>
                      ) : (
                        formatLKR(shippingCost)
                      )}
                    </span>
                  </div>

                  {discountAmount > 0 && (
                    <div style={{ display: 'flex', justifyContent: 'space-between', color: '#10B981' }}>
                      <span>Discount (Coupon BRIXO10)</span>
                      <span>-{formatLKR(discountAmount)}</span>
                    </div>
                  )}

                  <div
                    style={{
                      paddingTop: '16px',
                      borderTop: '1px solid #222222',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: '#FFFFFF',
                    }}
                  >
                    <span>Cash Total</span>
                    <span style={{ color: '#2F6BFF' }}>{formatLKR(finalTotal)}</span>
                  </div>
                </div>

                <div style={{ fontSize: '12px', color: '#888888', textAlign: 'center', marginBottom: '20px' }}>
                  or 3 payments of <strong>{formatLKR(kokoInstallment)}</strong> with Koko / Mintpay
                </div>

                <button
                  className="btn btn-accent btn-cut"
                  onClick={() => router.push('/checkout')}
                  style={{ width: '100%' }}
                >
                  Proceed to 3-Step Checkout <ArrowRight size={16} />
                </button>

                <a
                  href={buildWhatsAppUrl(buildCartWhatsAppMessage(cart, finalTotal))}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-cut-sm"
                  style={{
                    width: '100%',
                    marginTop: '10px',
                    backgroundColor: '#25D366',
                    color: '#FFFFFF',
                    fontWeight: 700,
                  }}
                >
                  <MessageCircle size={16} /> Order via WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
