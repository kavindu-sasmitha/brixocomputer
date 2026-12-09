import React from 'react';
import Link from 'next/link';
import { Truck, ShieldCheck, Clock, MapPin, ChevronRight } from 'lucide-react';

export default function DeliveryPage() {
  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Island-Wide Delivery</span>
        </div>

        <div
          style={{
            background: 'radial-gradient(circle at 80% 50%, rgba(47, 107, 255, 0.15) 0%, #0A0A0A 70%)',
            border: '1px solid #222222',
            padding: '40px',
            marginBottom: '40px',
            clipPath: 'var(--corner-cut)',
          }}
        >
          <div className="section-tag">Transit Logistics</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            Island-Wide Fast Delivery & Rates
          </h1>
          <p style={{ color: '#A3A3A3', maxWidth: '640px', fontSize: '13.5px' }}>
            We ship high-end computers safely across all 25 districts in Sri Lanka with full courier transit insurance and bubble-cushioned packaging.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px' }}>
          <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222', padding: '24px', clipPath: 'var(--corner-cut-sm)' }}>
            <Clock size={28} color="#2F6BFF" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>Colombo Express (Same-Day)</h3>
            <p style={{ fontSize: '13px', color: '#AAA', lineHeight: 1.6 }}>
              Delivery in 4-6 hours via dedicated Brixo express delivery riders across Colombo 01-15 and immediate suburbs.
            </p>
          </div>

          <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222', padding: '24px', clipPath: 'var(--corner-cut-sm)' }}>
            <Truck size={28} color="#10B981" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>Outstation Insured Courier</h3>
            <p style={{ fontSize: '13px', color: '#AAA', lineHeight: 1.6 }}>
              Delivered in 24-48 hours to Kandy, Galle, Matara, Kurunegala, Negombo, Jaffna via Domex & Pronto with tracking numbers.
            </p>
          </div>

          <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222', padding: '24px', clipPath: 'var(--corner-cut-sm)' }}>
            <MapPin size={28} color="#60A5FA" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '6px' }}>Showroom Pickup</h3>
            <p style={{ fontSize: '13px', color: '#AAA', lineHeight: 1.6 }}>
              Collect directly from our Galle Road, Colombo showroom within 1 hour of placing your order online.
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222', padding: '30px' }}>
          <h3 style={{ fontSize: '1.3rem', color: '#FFF', marginBottom: '12px' }}>Free Island-wide Shipping Policy</h3>
          <p style={{ color: '#AAA', fontSize: '13.5px', lineHeight: 1.6 }}>
            All orders totaling over <strong>LKR 50,000</strong> automatically qualify for 100% FREE Island-wide Delivery. For orders below LKR 50,000, standard flat courier fee of LKR 650-750 applies.
          </p>
        </div>
      </div>
    </div>
  );
}
