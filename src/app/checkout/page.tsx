'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useStore } from '@/context/StoreContext';
import {
  STORE_INFO,
  formatLKR,
  calculateKokoInstallment,
  buildWhatsAppUrl,
  buildCartWhatsAppMessage,
  WhatsAppCartLineItem,
} from '@/data/products';
import {
  CheckCircle2,
  CreditCard,
  Truck,
  MapPin,
  ShieldCheck,
  ChevronRight,
  ArrowRight,
  MessageCircle,
} from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart, showToast } = useStore();

  const [step, setStep] = useState<number>(1);

  // Form Fields
  const [formData, setFormData] = useState({
    fullName: 'Kavindu Sasmitha',
    phone: '+94 77 123 4567',
    email: 'kavindu@example.com',
    address: 'No. 45, Flower Road',
    city: 'Colombo 07',
    district: 'Colombo',
    postalCode: '00700',
    notes: 'Please call before arrival.',
  });

  const [shippingMethod, setShippingMethod] = useState<'express' | 'courier' | 'pickup'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'koko' | 'mintpay' | 'bank' | 'cod'>('koko');
  const [isOrderPlaced, setIsOrderPlaced] = useState<boolean>(false);
  const [orderNumber, setOrderNumber] = useState<string>('');
  const [placedOrderItems, setPlacedOrderItems] = useState<WhatsAppCartLineItem[]>([]);
  const [placedOrderTotal, setPlacedOrderTotal] = useState<number>(0);

  const shippingCost = shippingMethod === 'pickup' ? 0 : shippingMethod === 'express' ? 950 : 650;
  const finalTotal = cartTotal + shippingCost;
  const kokoAmount = calculateKokoInstallment(finalTotal);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const newOrderNo = `BX-${Math.floor(100000 + Math.random() * 900000)}`;
    setPlacedOrderItems(cart);
    setPlacedOrderTotal(finalTotal);
    setOrderNumber(newOrderNo);
    setIsOrderPlaced(true);
    clearCart();
    showToast(`Order #${newOrderNo} placed successfully!`, 'success');
  };

  const orderWhatsAppUrl = buildWhatsAppUrl(
    [
      buildCartWhatsAppMessage(
        placedOrderItems,
        placedOrderTotal,
        `Hi Brixo Computers! I just placed order *${orderNumber}*:`
      ),
      '',
      `*Customer:* ${formData.fullName} (${formData.phone})`,
      `*Address:* ${formData.address}, ${formData.city} (${formData.district})`,
      `*Payment:* ${paymentMethod.toUpperCase()}`,
    ].join('\n')
  );

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <Link href="/cart" style={{ color: '#AAAAAA' }}>Cart</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Checkout</span>
        </div>

        <h1 style={{ fontSize: '2.4rem', marginBottom: '24px' }}>Secure 3-Step Checkout</h1>

        {/* Step Indicator */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '36px', flexWrap: 'wrap' }}>
          {[
            { num: 1, label: 'Delivery Details' },
            { num: 2, label: 'Shipping Method' },
            { num: 3, label: 'Payment & Confirm' },
          ].map((s) => (
            <div
              key={s.num}
              onClick={() => step > s.num && setStep(s.num)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                padding: '12px 20px',
                backgroundColor: step === s.num ? '#141414' : '#0A0A0A',
                border: `1px solid ${step === s.num ? '#2F6BFF' : '#222222'}`,
                color: step >= s.num ? '#FFFFFF' : '#666666',
                cursor: step > s.num ? 'pointer' : 'default',
                clipPath: 'var(--corner-cut-sm)',
              }}
            >
              <span
                style={{
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  backgroundColor: step === s.num ? '#2F6BFF' : step > s.num ? '#10B981' : '#222222',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 700,
                }}
              >
                {step > s.num ? '✓' : s.num}
              </span>
              <span style={{ fontSize: '13.5px', fontWeight: 600 }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Two-Column Checkout Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '36px' }}>
          {/* Left: Wizard Steps */}
          <div>
            {step === 1 && (
              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', clipPath: 'var(--corner-cut)' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <MapPin size={22} color="#2F6BFF" />
                  <span>Step 1: Contact & Delivery Address</span>
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                  <div>
                    <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      type="text"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                    />
                  </div>
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                  />
                </div>

                <div style={{ marginBottom: '16px' }}>
                  <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                    Street Address *
                  </label>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    required
                    style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginBottom: '24px' }}>
                  <div>
                    <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                      District *
                    </label>
                    <select
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                    >
                      <option value="Colombo">Colombo</option>
                      <option value="Gampaha">Gampaha</option>
                      <option value="Kalutara">Kalutara</option>
                      <option value="Kandy">Kandy</option>
                      <option value="Galle">Galle</option>
                      <option value="Kurunegala">Kurunegala</option>
                      <option value="Matara">Matara</option>
                    </select>
                  </div>

                  <div>
                    <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                      City / Suburb *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                    />
                  </div>

                  <div>
                    <label style={{ fontSize: '12px', color: '#888888', fontWeight: 700, display: 'block', marginBottom: '6px' }}>
                      Postal Code
                    </label>
                    <input
                      type="text"
                      name="postalCode"
                      value={formData.postalCode}
                      onChange={handleInputChange}
                      style={{ width: '100%', backgroundColor: '#141414', border: '1px solid #2A2A2A', padding: '12px', color: '#FFF' }}
                    />
                  </div>
                </div>

                <button className="btn btn-accent btn-cut" onClick={() => setStep(2)}>
                  Continue to Shipping <ArrowRight size={16} />
                </button>
              </div>
            )}

            {step === 2 && (
              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', clipPath: 'var(--corner-cut)' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Truck size={22} color="#2F6BFF" />
                  <span>Step 2: Choose Shipping Method</span>
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
                  {[
                    {
                      id: 'express',
                      title: 'Colombo Same-Day Express Dispatch',
                      desc: 'Guaranteed delivery within 4-6 hours across Colombo & Greater Suburbs.',
                      cost: 950,
                    },
                    {
                      id: 'courier',
                      title: 'Island-wide Insured Courier (Domex / Pronto)',
                      desc: 'Delivered in 24-48 hours with full transit loss insurance.',
                      cost: 650,
                    },
                    {
                      id: 'pickup',
                      title: 'Direct Pickup at Colombo Flagship Showroom',
                      desc: 'Ready within 1 hour. No. 142/B, Galle Road, Colombo 03.',
                      cost: 0,
                    },
                  ].map((opt) => (
                    <label
                      key={opt.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '16px 20px',
                        backgroundColor: shippingMethod === opt.id ? '#141414' : '#0E0E0E',
                        border: `1px solid ${shippingMethod === opt.id ? '#2F6BFF' : '#222222'}`,
                        cursor: 'pointer',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                        <input
                          type="radio"
                          name="shipping"
                          checked={shippingMethod === opt.id}
                          onChange={() => setShippingMethod(opt.id as any)}
                        />
                        <div>
                          <div style={{ fontSize: '14px', fontWeight: 600, color: '#FFFFFF' }}>{opt.title}</div>
                          <div style={{ fontSize: '12px', color: '#888888', marginTop: '2px' }}>{opt.desc}</div>
                        </div>
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 700, color: '#2F6BFF' }}>
                        {opt.cost === 0 ? 'FREE' : formatLKR(opt.cost)}
                      </div>
                    </label>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '14px' }}>
                  <button className="btn btn-outline btn-cut-sm" onClick={() => setStep(1)}>
                    Back
                  </button>
                  <button className="btn btn-accent btn-cut" onClick={() => setStep(3)}>
                    Continue to Payment <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', clipPath: 'var(--corner-cut)' }}>
                <h3 style={{ fontSize: '1.4rem', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <CreditCard size={22} color="#2F6BFF" />
                  <span>Step 3: Select Payment Option</span>
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '28px' }}>
                  {[
                    {
                      id: 'koko',
                      title: 'Koko (Pay in 3 Interest-Free Installments)',
                      badge: 'Most Popular',
                      desc: `Pay 3 X ${formatLKR(kokoAmount)} automatically each month. Instant debit card approval.`,
                    },
                    {
                      id: 'card',
                      title: 'Visa / Mastercard / AMEX (PayHere Secure Gateway)',
                      badge: 'Instant',
                      desc: 'Zero payment processing surcharge. 3D Secure 256-bit encrypted checkout.',
                    },
                    {
                      id: 'mintpay',
                      title: 'Mintpay (Buy Now, Pay Later)',
                      badge: '0% Interest',
                      desc: 'Flexible 3 installment splits with zero hidden charges.',
                    },
                    {
                      id: 'bank',
                      title: 'Direct Bank Transfer (Commercial Bank / HNB)',
                      badge: 'Cash Discount',
                      desc: 'Transfer directly to Brixo Computers (Pvt) Ltd and upload your slip on WhatsApp.',
                    },
                    {
                      id: 'cod',
                      title: 'Cash on Delivery (COD)',
                      badge: 'Colombo Only',
                      desc: 'Pay cash directly to our rider upon inspection.',
                    },
                  ].map((pay) => (
                    <label
                      key={pay.id}
                      style={{
                        padding: '16px 20px',
                        backgroundColor: paymentMethod === pay.id ? '#141414' : '#0E0E0E',
                        border: `1px solid ${paymentMethod === pay.id ? '#2F6BFF' : '#222222'}`,
                        cursor: 'pointer',
                        display: 'block',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <input
                            type="radio"
                            name="payment"
                            checked={paymentMethod === pay.id}
                            onChange={() => setPaymentMethod(pay.id as any)}
                          />
                          <span style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>{pay.title}</span>
                        </div>
                        <span className="badge badge-sale" style={{ fontSize: '10px' }}>{pay.badge}</span>
                      </div>
                      <p style={{ fontSize: '12px', color: '#888888', marginLeft: '26px' }}>{pay.desc}</p>
                    </label>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '14px' }}>
                  <button className="btn btn-outline btn-cut-sm" onClick={() => setStep(2)}>
                    Back
                  </button>
                  <button className="btn btn-accent btn-cut" onClick={handlePlaceOrder}>
                    <ShieldCheck size={18} /> Place Order ({formatLKR(finalTotal)})
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Right: Order Summary Preview */}
          <div>
            <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '24px', clipPath: 'var(--corner-cut)' }}>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Order Overview</h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px', maxHeight: '260px', overflowY: 'auto' }}>
                {cart.map((item) => (
                  <div key={item.product.id} style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: '4px', border: '1px solid #222' }}
                    />
                    <div style={{ flex: 1, fontSize: '12.5px' }}>
                      <div style={{ fontWeight: 600, color: '#FFF' }}>{item.product.name}</div>
                      <div style={{ color: '#888' }}>Qty: {item.quantity}</div>
                    </div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#2F6BFF' }}>
                      {formatLKR(item.product.cashPrice * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ borderTop: '1px solid #1F1F1F', paddingTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px', color: '#A3A3A3' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Items Total</span>
                  <span style={{ color: '#FFFFFF' }}>{formatLKR(cartTotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Shipping</span>
                  <span>{shippingCost === 0 ? 'FREE' : formatLKR(shippingCost)}</span>
                </div>
                <div
                  style={{
                    paddingTop: '12px',
                    borderTop: '1px solid #222222',
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '1.2rem',
                    fontWeight: 800,
                    color: '#FFFFFF',
                  }}
                >
                  <span>Total Due</span>
                  <span style={{ color: '#2F6BFF' }}>{formatLKR(finalTotal)}</span>
                </div>
              </div>

              {/* Warranty Guarantee */}
              <div style={{ marginTop: '20px', padding: '12px', backgroundColor: '#111111', border: '1px solid #222222', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <ShieldCheck size={20} color="#10B981" />
                <div style={{ fontSize: '11.5px', color: '#CCCCCC' }}>
                  Protected by Brixo Official Warranty & 7-Day DOA Replacement Guarantee.
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Placed Success Confirmation Modal */}
        {isOrderPlaced && (
          <div className="quick-view-overlay active">
            <div className="quick-view-modal" style={{ maxWidth: '580px', padding: '40px', textAlign: 'center' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: '#064E3B',
                  color: '#10B981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                }}
              >
                <CheckCircle2 size={36} />
              </div>

              <h2 style={{ fontSize: '1.8rem', marginBottom: '8px' }}>Order Placed Successfully!</h2>
              <p style={{ color: '#AAAAAA', fontSize: '13.5px', marginBottom: '20px' }}>
                Thank you, <strong>{formData.fullName}</strong>. Your order has been registered in our system.
              </p>

              <div style={{ padding: '16px', backgroundColor: '#141414', border: '1px solid #2A2A2A', marginBottom: '24px', textAlign: 'left' }}>
                <div style={{ fontSize: '12px', color: '#888' }}>Order Reference:</div>
                <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#2F6BFF', marginBottom: '10px' }}>
                  {orderNumber}
                </div>
                <div style={{ fontSize: '12.5px', color: '#CCC' }}>
                  Delivery Address: {formData.address}, {formData.city} ({formData.district})
                </div>
                <div style={{ fontSize: '12.5px', color: '#CCC', marginTop: '4px' }}>
                  Payment: {paymentMethod.toUpperCase()} • Dispatch ETA: Tomorrow
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', justifyContent: 'center' }}>
                <a
                  href={orderWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent btn-cut"
                  style={{ backgroundColor: '#25D366' }}
                >
                  <MessageCircle size={16} /> Send Order via WhatsApp
                </a>
                <Link href="/" className="btn btn-outline btn-cut">
                  Back to Store
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
