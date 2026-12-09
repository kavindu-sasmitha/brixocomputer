import React from 'react';
import Link from 'next/link';
import { ShieldCheck, CheckCircle2, AlertCircle, ChevronRight } from 'lucide-react';

export default function WarrantyPage() {
  return (
    <div style={{ padding: '30px 0 80px' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#888888', marginBottom: '24px' }}>
          <Link href="/" style={{ color: '#AAAAAA' }}>Home</Link>
          <ChevronRight size={12} />
          <span style={{ color: '#FFFFFF', fontWeight: 600 }}>Official Warranty Policy</span>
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
          <div className="section-tag">Authentic Protection</div>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '8px' }}>
            Official Warranty & Returns Policy
          </h1>
          <p style={{ color: '#A3A3A3', maxWidth: '640px', fontSize: '13.5px' }}>
            Every computer and component purchased from Brixo Computers (Pvt) Ltd is backed by genuine manufacturer warranties and direct local service backing.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px' }}>
          <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222', padding: '24px', clipPath: 'var(--corner-cut-sm)' }}>
            <ShieldCheck size={28} color="#2F6BFF" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Brand New Laptops</h3>
            <p style={{ fontSize: '13px', color: '#AAA', lineHeight: 1.6 }}>
              1 to 3 Years Official Brand Warranty (ASUS Global, Apple Care, Lenovo Legion Ultimate, Dell ProSupport).
            </p>
          </div>

          <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222', padding: '24px', clipPath: 'var(--corner-cut-sm)' }}>
            <ShieldCheck size={28} color="#10B981" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Brixo Custom Rigs</h3>
            <p style={{ fontSize: '13px', color: '#AAA', lineHeight: 1.6 }}>
              3 Years Comprehensive On-Site Warranty covering parts, labor, liquid-cooling maintenance, and lifetime technical phone support.
            </p>
          </div>

          <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222', padding: '24px', clipPath: 'var(--corner-cut-sm)' }}>
            <ShieldCheck size={28} color="#60A5FA" style={{ marginBottom: '12px' }} />
            <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Certified Pre-Owned</h3>
            <p style={{ fontSize: '13px', color: '#AAA', lineHeight: 1.6 }}>
              6 Months Written Store Hardware Warranty + 1 Month 1-to-1 Unit Replacement Guarantee on hardware defects.
            </p>
          </div>
        </div>

        <div style={{ backgroundColor: '#0A0A0A', border: '1px solid #222', padding: '36px', lineHeight: 1.7, color: '#CCC' }}>
          <h2 style={{ fontSize: '1.5rem', color: '#FFF', marginBottom: '16px' }}>How to Claim Warranty:</h2>
          <ol style={{ paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><strong>Bring your Invoice / Serial Number:</strong> You don&apos;t need original paper invoices; your phone number or digital order reference is sufficient.</li>
            <li><strong>Diagnostic Turnaround:</strong> Our Colombo laboratory performs instant diagnostics. Minor issues are fixed within 24-48 hours.</li>
            <li><strong>7-Day Dead on Arrival (DOA) Replacement:</strong> If a brand new machine fails within 7 days of purchase, it is replaced with an unopened fresh box immediately.</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
