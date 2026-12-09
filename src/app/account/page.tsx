'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import { PRODUCTS, formatLKR } from '@/data/products';
import {
  User,
  Package,
  Heart,
  MapPin,
  LogOut,
  ChevronRight,
  ShieldCheck,
  Truck,
} from 'lucide-react';

export default function AccountPage() {
  const { wishlist, removeFromCart, showToast } = useStore();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'orders' | 'wishlist' | 'addresses'>('dashboard');
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  const mockOrders = [
    {
      id: 'BX-9821',
      date: '02 Oct 2026',
      total: 819990,
      status: 'Dispatched via Domex',
      tracking: 'DOMEX-LK-994821',
      product: 'ASUS ROG Zephyrus G16 (2024) OLED Gaming Laptop',
    },
    {
      id: 'BX-8450',
      date: '15 Sep 2026',
      total: 44990,
      status: 'Delivered',
      tracking: 'PRONTO-LK-481902',
      product: 'Logitech G PRO X SUPERLIGHT 2 Wireless Gaming Mouse',
    },
  ];

  const wishlistProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>My Account</span>
        </div>

        <h1 style={{ fontSize: '2.4rem', marginBottom: '28px' }}>Customer Portal</h1>

        <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: '32px' }}>
          {/* Navigation Sidebar */}
          <aside
            style={{
              backgroundColor: '#0A0A0A',
              border: '1px solid #222222',
              padding: '24px',
              height: 'fit-content',
              clipPath: 'var(--corner-cut-sm)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #1C1C1C' }}>
              <div
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  backgroundColor: '#1E293B',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#2F6BFF',
                }}
              >
                <User size={22} />
              </div>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#FFFFFF' }}>Kavindu Sasmitha</div>
                <div style={{ fontSize: '11px', color: '#888888' }}>VIP Tier Member</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {[
                { id: 'dashboard', label: 'Dashboard Overview', icon: <User size={16} /> },
                { id: 'orders', label: `My Orders (${mockOrders.length})`, icon: <Package size={16} /> },
                { id: 'wishlist', label: `Saved Wishlist (${wishlist.length})`, icon: <Heart size={16} /> },
                { id: 'addresses', label: 'Delivery Addresses', icon: <MapPin size={16} /> },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as any)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '10px 14px',
                    fontSize: '13px',
                    fontWeight: 600,
                    borderRadius: '4px',
                    textAlign: 'left',
                    backgroundColor: activeTab === item.id ? '#161616' : 'transparent',
                    color: activeTab === item.id ? '#2F6BFF' : '#CCCCCC',
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              ))}

              <button
                onClick={() => {
                  showToast('Signed out of session', 'info');
                  setIsLoggedIn(false);
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '10px 14px',
                  fontSize: '13px',
                  color: '#EF4444',
                  marginTop: '16px',
                  borderTop: '1px solid #1C1C1C',
                  cursor: 'pointer',
                }}
              >
                <LogOut size={16} />
                <span>Log Out</span>
              </button>
            </div>
          </aside>

          {/* Main Content Area */}
          <div>
            {activeTab === 'dashboard' && (
              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', clipPath: 'var(--corner-cut)' }}>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '8px' }}>Hello, Kavindu!</h2>
                <p style={{ color: '#888888', fontSize: '13.5px', marginBottom: '28px' }}>
                  From your Brixo account dashboard you can view your recent hardware purchases, track live island-wide courier shipments, and manage warranty certificates.
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '32px' }}>
                  <div style={{ padding: '20px', backgroundColor: '#111111', border: '1px solid #222' }}>
                    <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>Total Orders</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#FFF', marginTop: '4px' }}>
                      {mockOrders.length}
                    </div>
                  </div>
                  <div style={{ padding: '20px', backgroundColor: '#111111', border: '1px solid #222' }}>
                    <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>Saved in Wishlist</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#2F6BFF', marginTop: '4px' }}>
                      {wishlist.length}
                    </div>
                  </div>
                  <div style={{ padding: '20px', backgroundColor: '#111111', border: '1px solid #222' }}>
                    <div style={{ fontSize: '12px', color: '#888', textTransform: 'uppercase' }}>Active Warranties</div>
                    <div style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10B981', marginTop: '4px' }}>
                      2 Units
                    </div>
                  </div>
                </div>

                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px' }}>Recent Order</h3>
                <div style={{ padding: '20px', backgroundColor: '#141414', border: '1px solid #2A2A2A' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <span style={{ fontWeight: 700, color: '#FFFFFF' }}>Order #{mockOrders[0].id}</span>
                    <span className="badge badge-sale">{mockOrders[0].status}</span>
                  </div>
                  <div style={{ fontSize: '13.5px', color: '#CCC', marginBottom: '8px' }}>
                    {mockOrders[0].product}
                  </div>
                  <div style={{ fontSize: '12px', color: '#888' }}>
                    Tracking Number: <strong>{mockOrders[0].tracking}</strong> • Total: <strong>{formatLKR(mockOrders[0].total)}</strong>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', clipPath: 'var(--corner-cut)' }}>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>Your Purchase History</h2>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {mockOrders.map((ord) => (
                    <div key={ord.id} style={{ padding: '20px', backgroundColor: '#121212', border: '1px solid #222' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <div>
                          <span style={{ fontWeight: 800, color: '#2F6BFF', marginRight: '10px' }}>#{ord.id}</span>
                          <span style={{ fontSize: '12px', color: '#888' }}>Placed on {ord.date}</span>
                        </div>
                        <span className="badge badge-sale">{ord.status}</span>
                      </div>
                      <div style={{ fontSize: '14px', fontWeight: 600, color: '#FFF', margin: '6px 0' }}>
                        {ord.product}
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#888', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #1C1C1C' }}>
                        <span>Tracking: {ord.tracking}</span>
                        <span style={{ fontWeight: 700, color: '#FFF' }}>{formatLKR(ord.total)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', clipPath: 'var(--corner-cut)' }}>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>Saved Wishlist</h2>

                {wishlistProducts.length === 0 ? (
                  <p style={{ color: '#888' }}>You haven&apos;t added any items to your wishlist yet.</p>
                ) : (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    {wishlistProducts.map((p) => (
                      <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: '#121212', border: '1px solid #222' }}>
                        <div style={{ display: 'flex', gap: '14px', alignItems: 'center' }}>
                          <img src={p.images[0]} alt={p.name} style={{ width: '50px', height: '50px', objectFit: 'cover' }} />
                          <div>
                            <div style={{ fontWeight: 600, color: '#FFF' }}>{p.name}</div>
                            <div style={{ color: '#2F6BFF', fontWeight: 700, fontSize: '13px' }}>{formatLKR(p.cashPrice)}</div>
                          </div>
                        </div>
                        <Link href={`/product/${p.id}`} className="btn btn-primary btn-cut-sm">
                          View Product
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222222', padding: '32px', clipPath: 'var(--corner-cut)' }}>
                <h2 style={{ fontSize: '1.6rem', marginBottom: '20px' }}>Saved Delivery Addresses</h2>
                <div style={{ padding: '20px', backgroundColor: '#121212', border: '1px solid #222', maxWidth: '400px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                    <strong style={{ color: '#FFF' }}>Primary Residence</strong>
                    <span className="badge badge-sale">Default</span>
                  </div>
                  <div style={{ fontSize: '13px', color: '#AAA', lineHeight: 1.6 }}>
                    Kavindu Sasmitha<br />
                    No. 45, Flower Road<br />
                    Colombo 07, Sri Lanka<br />
                    Phone: +94 77 123 4567
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
